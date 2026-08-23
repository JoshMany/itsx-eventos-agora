<?php

namespace App\Http\Controllers\Public;

use App\Actions\Events\GetHomeStatsAction;
use App\Enums\RegistrationStatus;
use App\Http\Controllers\Controller;
use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class PublicEventController extends Controller
{
    /**
     * Listado público de eventos publicados.
     */
    public function index(Request $request): Response
    {
        $search = $request->query('search');
        $category = $request->query('category');
        $month = $request->query('month');

        $query = Event::query()
            ->where('status', 'published')
            ->where('starts_at', '>', now())
            ->with(['categories', 'venue', 'room'])
            ->orderBy('starts_at');

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'ilike', "%{$search}%")
                    ->orWhere('short_description', 'ilike', "%{$search}%");
            });
        }

        if ($category) {
            $query->whereHas('categories', function ($q) use ($category) {
                $q->where('event_categories.slug', $category);
            });
        }

        if ($month && preg_match('/^\d{4}-\d{2}$/', $month)) {
            $query->whereBetween('starts_at', [
                "{$month}-01 00:00:00",
                date('Y-m-t 23:59:59', strtotime("{$month}-01")),
            ]);
        }

        $events = $query->paginate(12)->withQueryString();

        // Enriquecer cada evento con conteo de confirmados
        $eventIds = $events->pluck('id')->toArray();
        $confirmedCounts = DB::table('event_registrations')
            ->select('event_id', DB::raw('count(*) as count'))
            ->whereIn('event_id', $eventIds)
            ->where('status', RegistrationStatus::Confirmed->value)
            ->groupBy('event_id')
            ->pluck('count', 'event_id');

        $events->getCollection()->transform(function (Event $event) use ($confirmedCounts) {
            $confirmed = $confirmedCounts->get($event->id, 0);
            $event->confirmed_count = $confirmed;
            $event->available_spots = $event->capacity
                ? max(0, $event->capacity - $confirmed)
                : null;

            return $event;
        });

        // Categorías para filtros
        $categories = DB::table('event_categories')
            ->select('event_categories.name', 'event_categories.slug', DB::raw('count(event_category_event.event_id) as events_count'))
            ->join('event_category_event', 'event_categories.id', '=', 'event_category_event.category_id')
            ->join('events', 'event_category_event.event_id', '=', 'events.id')
            ->where('events.status', 'published')
            ->where('events.starts_at', '>', now())
            ->groupBy('event_categories.id', 'event_categories.name', 'event_categories.slug')
            ->orderBy('events_count', 'desc')
            ->get();

        // Meses con eventos para filtro de calendario
        $availableMonths = DB::table('events')
            ->selectRaw("to_char(starts_at, 'YYYY-MM') as month, count(*) as events_count")
            ->where('status', 'published')
            ->where('starts_at', '>', now())
            ->groupByRaw("to_char(starts_at, 'YYYY-MM')")
            ->orderBy('month')
            ->get();

        return Inertia::render('public/events/index', [
            'events' => $events,
            'categories' => $categories,
            'availableMonths' => $availableMonths,
            'filters' => [
                'search' => $search,
                'category' => $category,
                'month' => $month,
            ],
        ]);
    }

    /**
     * Detalle público de un evento individual.
     */
    public function show(string $slug, GetHomeStatsAction $statsAction): Response
    {
        $event = Event::query()
            ->where('slug', $slug)
            ->where('status', 'published')
            ->with(['categories', 'venue', 'room', 'sponsors'])
            ->firstOrFail();

        // Actividades con ponentes
        $activities = $event->activities()
            ->with(['speakers'])
            ->orderBy('starts_at')
            ->get();

        // Ponentes
        $speakers = $event->speakers();

        // Conteo de registros confirmados
        $confirmedCount = $event->registrations()
            ->where('status', RegistrationStatus::Confirmed)
            ->count();

        $event->confirmed_count = $confirmedCount;
        $event->available_spots = $event->capacity
            ? max(0, $event->capacity - $confirmedCount)
            : null;

        // Verificar si el registro está abierto
        $registrationOpen = true;
        if ($event->registration_starts_at && $event->registration_starts_at->isFuture()) {
            $registrationOpen = false;
        }
        if ($event->registration_ends_at && $event->registration_ends_at->isPast()) {
            $registrationOpen = false;
        }
        if ($event->capacity && $event->available_spots <= 0) {
            $registrationOpen = false;
        }

        return Inertia::render('public/events/show', [
            'event' => [
                'id' => $event->id,
                'slug' => $event->slug,
                'title' => $event->title,
                'short_description' => $event->short_description,
                'description' => $event->description,
                'starts_at' => $event->starts_at->toISOString(),
                'ends_at' => $event->ends_at?->toISOString(),
                'capacity' => $event->capacity,
                'confirmed_count' => $confirmedCount,
                'available_spots' => $event->available_spots,
                'categories' => $event->categories,
                'venue' => $event->venue,
                'room' => $event->room,
                'sponsors' => $event->sponsors,
            ],
            'activities' => $activities,
            'speakers' => $speakers,
            'registrationOpen' => $registrationOpen,
        ]);
    }
}
