<?php

use App\Http\Controllers\Auth\MagicLinkController;
use App\Http\Controllers\Participants\ParticipantDashboardController;
use App\Http\Controllers\Participants\ParticipantRegistrationController;
use App\Http\Controllers\Public\PublicCalendarController;
use App\Http\Controllers\Public\PublicEventController;
use App\Http\Controllers\WelcomeController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

Route::get('/', WelcomeController::class)->name('home');

// Public event discovery
Route::get('/eventos', [PublicEventController::class, 'index'])->name('events.index');
Route::get('/eventos/{event:slug}', [PublicEventController::class, 'show'])->name('events.show');

// Public calendar
Route::get('/calendario', [PublicCalendarController::class, 'index'])->name('calendar');

// Public certificate validation
Route::get('/constancias', function () {
    return Inertia\Inertia::render('public/validate-certificate');
})->name('certificates.verify');

Route::get('constancias/validar/{folio}', function (string $folio) {
    $certificate = DB::table('certificates')
        ->join('participants', 'certificates.participant_id', '=', 'participants.id')
        ->join('events', 'certificates.event_id', '=', 'events.id')
        ->where('certificates.folio', $folio)
        ->whereNull('certificates.deleted_at')
        ->select([
            'certificates.folio',
            'certificates.verification_code',
            'certificates.generated_at',
            'certificates.pdf_path',
            'participants.first_name',
            'participants.last_name',
            'participants.email as participant_email',
            'events.title as event_title',
            'events.starts_at as event_date',
        ])
        ->first();

    $certificateData = null;
    if ($certificate) {
        $certificateData = [
            'folio' => $certificate->folio,
            'verification_code' => $certificate->verification_code,
            'generated_at' => $certificate->generated_at,
            'pdf_path' => $certificate->pdf_path,
            'participant_name' => "{$certificate->first_name} {$certificate->last_name}",
            'participant_email' => $certificate->participant_email,
            'event_title' => $certificate->event_title,
            'event_date' => $certificate->event_date,
        ];
    }

    return Inertia\Inertia::render('public/validate-certificate', [
        'folio' => $folio,
        'certificate' => $certificateData,
        'notFound' => $certificate === null,
    ]);
})->name('certificates.validate');

// About page
Route::get('/acerca', function () {
    return Inertia\Inertia::render('public/about');
})->name('about');

// Post-login redirect based on user roles
Route::middleware('auth')->get('/dashboard', function (Request $request) {
    $user = $request->user();

    if ($user->hasAnyRole(['Super Admin', 'Administrador', 'Coordinador', 'Organizador', 'Capturista', 'Validador', 'Consulta'])) {
        return redirect()->intended(route('admin.dashboard'));
    }

    return redirect()->intended(route('participant.dashboard'));
})->name('dashboard');

// Magic link authentication (public)
Route::prefix('auth')->name('auth.')->group(function () {
    Route::get('acceso', [MagicLinkController::class, 'show'])->name('magic-link.show');
    Route::post('acceso', [MagicLinkController::class, 'store'])->name('magic-link.store')
        ->middleware('throttle:5,1');
    Route::get('acceso/verificar/{token}', [MagicLinkController::class, 'verify'])->name('magic-link.verify');
});

// Public participant registration (no auth required)
Route::post('registros', [ParticipantRegistrationController::class, 'store'])->name('participant.register');

// Authenticated participant dashboard
Route::middleware(['auth:participant'])->prefix('mi-espacio')->name('participant.')->group(function () {
    Route::get('/', [ParticipantDashboardController::class, 'index'])->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/admin.php';
