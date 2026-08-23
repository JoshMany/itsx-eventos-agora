<?php

namespace App\Http\Controllers\Participants;

use App\Http\Controllers\Controller;
use App\Models\Participant;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class ParticipantDashboardController extends Controller
{
    public function index(): Response
    {
        /** @var Participant $participant */
        $participant = Auth::guard('participant')->user();

        $registrations = $participant->eventRegistrations()
            ->with(['event.venue', 'event.categories'])
            ->latest('registered_at')
            ->get();

        $certificates = $participant->certificates()
            ->with('event')
            ->latest('generated_at')
            ->get()
            ->map(fn ($cert) => [
                'folio' => $cert->folio,
                'verification_code' => $cert->verification_code,
                'generated_at' => $cert->generated_at?->toISOString(),
                'event_title' => $cert->event?->title,
                'event_slug' => $cert->event?->slug,
            ]);

        return Inertia::render('participant/dashboard', [
            'participant' => [
                'uuid' => $participant->uuid,
                'type' => $participant->type->value,
                'first_name' => $participant->first_name,
                'last_name' => $participant->last_name,
                'email' => $participant->email,
                'phone' => $participant->phone,
                'institution' => $participant->institution,
                'student_number' => $participant->student_number,
            ],
            'registrations' => $registrations,
            'certificates' => $certificates,
        ]);
    }
}
