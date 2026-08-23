<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class PublicCalendarController extends Controller
{
    /**
     * Vista de calendario con eventos publicados.
     */
    public function index(Request $request): Response
    {
        $year = (int) $request->query('year', now()->year);
        $month = (int) $request->query('month', now()->month);

        // Validar rango
        $month = max(1, min(12, $month));
        $year = max(2020, min(2099, $year));

        $startOfMonth = "{$year}-{$month}-01";
        $endOfMonth = date('Y-m-t', strtotime($startOfMonth));

        // Eventos del mes
        $events = DB::table('events')
            ->select([
                'events.id',
                'events.uuid',
                'events.title',
                'events.slug',
                'events.starts_at',
                'events.ends_at',
                'events.capacity',
                'events.short_description',
                'venues.name as venue_name',
            ])
            ->leftJoin('venues', 'events.venue_id', '=', 'venues.id')
            ->where('events.status', 'published')
            ->whereBetween('events.starts_at', [
                "{$startOfMonth} 00:00:00",
                "{$endOfMonth} 23:59:59",
            ])
            ->orderBy('events.starts_at')
            ->get()
            ->map(function ($event) {
                $event->category_names = DB::table('event_category_event')
                    ->join('event_categories', 'event_category_event.category_id', '=', 'event_categories.id')
                    ->where('event_category_event.event_id', $event->id)
                    ->pluck('event_categories.name')
                    ->toArray();

                return $event;
            });

        // Días que tienen eventos (para resaltar en el grid)
        $eventDays = $events->map(function ($e) {
            return date('Y-m-d', strtotime($e->starts_at));
        })->unique()->values()->toArray();

        // Meses con eventos (para navegación)
        $availableMonths = DB::table('events')
            ->selectRaw("to_char(starts_at, 'YYYY-MM') as month, count(*) as events_count")
            ->where('status', 'published')
            ->where('starts_at', '>', now()->subMonths(3))
            ->groupByRaw("to_char(starts_at, 'YYYY-MM')")
            ->orderBy('month')
            ->get();

        return Inertia::render('public/calendar', [
            'events' => $events,
            'eventDays' => $eventDays,
            'availableMonths' => $availableMonths,
            'currentYear' => $year,
            'currentMonth' => $month,
        ]);
    }
}
