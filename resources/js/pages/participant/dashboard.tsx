import { Head, Link, router } from '@inertiajs/react';
import {
    Calendar,
    MapPin,
    Clock,
    Award,
    ExternalLink,
    ArrowRight,
    LogOut,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type ParticipantType = 'student' | 'staff' | 'external';
type RegistrationStatus = 'pending' | 'confirmed' | 'cancelled' | 'attended';

type Participant = {
    uuid: string;
    type: ParticipantType;
    first_name: string;
    last_name: string;
    email: string;
    phone: string | null;
    institution: string | null;
    student_number: string | null;
};

type Registration = {
    uuid: string;
    status: RegistrationStatus;
    registered_at: string;
    event?: {
        title: string;
        slug: string;
        starts_at: string;
        ends_at: string;
        venue?: { name: string } | null;
        categories?: Array<{ name: string }>;
    } | null;
};

type CertificateItem = {
    folio: string;
    verification_code: string;
    generated_at: string;
    event_title: string;
    event_slug: string;
};

type Props = {
    participant: Participant;
    registrations: Registration[];
    certificates: CertificateItem[];
};

const locale = 'es-MX';

const statusLabels: Record<RegistrationStatus, string> = {
    pending: 'Pendiente',
    confirmed: 'Confirmado',
    cancelled: 'Cancelado',
    attended: 'Asistió',
};

const statusColors: Record<RegistrationStatus, string> = {
    pending:
        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    confirmed:
        'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    attended:
        'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
};

const typeLabels: Record<ParticipantType, string> = {
    student: 'Estudiante',
    staff: 'Personal',
    external: 'Externo',
};

function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

function formatTime(dateStr: string): string {
    return new Date(dateStr).toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
    });
}

export default function ParticipantDashboard({
    participant,
    registrations,
    certificates,
}: Props) {
    const fullName =
        `${participant.first_name} ${participant.last_name}`.trim();
    const upcoming = registrations.filter(
        (r) =>
            r.status === 'confirmed' &&
            r.event &&
            new Date(r.event.starts_at) > new Date(),
    );
    const past = registrations.filter(
        (r) => r.event && new Date(r.event.starts_at) <= new Date(),
    );

    return (
        <>
            <Head title="Mi espacio – ÁGORA" />

            <div className="min-h-screen bg-background">
                {/* Header */}
                <header className="sticky top-0 z-30 border-b border-border bg-card/80 backdrop-blur-sm">
                    <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
                        <div>
                            <p className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
                                ÁGORA
                            </p>
                            <h1 className="text-base font-semibold text-foreground">
                                Mi espacio
                            </h1>
                        </div>
                        <div className="flex items-center gap-3">
                            <Link
                                href="/eventos"
                                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                            >
                                Explorar eventos
                            </Link>
                            <Link
                                href="/"
                                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                            >
                                Inicio
                            </Link>
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
                    {/* Profile card */}
                    <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#001e38] text-lg font-semibold text-white dark:bg-[#dcc355] dark:text-[#001e38]">
                                {(fullName ||
                                    participant.email)[0].toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                                <h2 className="font-semibold text-foreground">
                                    {fullName || 'Participante'}
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    {participant.email}
                                </p>
                                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                                    <Badge
                                        variant="secondary"
                                        className="text-[10px]"
                                    >
                                        {typeLabels[participant.type]}
                                    </Badge>
                                    {participant.student_number && (
                                        <Badge
                                            variant="outline"
                                            className="font-mono text-[10px]"
                                        >
                                            {participant.student_number}
                                        </Badge>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Upcoming events */}
                    {upcoming.length > 0 && (
                        <section>
                            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                                <Calendar
                                    size={16}
                                    className="text-[#dcc355]"
                                />
                                Próximos eventos
                            </h2>
                            <div className="space-y-3">
                                {upcoming.map((reg) => (
                                    <Link
                                        key={reg.uuid}
                                        href={`/eventos/${reg.event?.slug}`}
                                        className="block rounded-xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="min-w-0 flex-1">
                                                <h3 className="text-sm font-semibold text-foreground">
                                                    {reg.event?.title}
                                                </h3>
                                                {reg.event?.starts_at && (
                                                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                                                        <span className="inline-flex items-center gap-1">
                                                            <Clock size={12} />
                                                            {formatDate(
                                                                reg.event
                                                                    .starts_at,
                                                            )}
                                                            {' · '}
                                                            {formatTime(
                                                                reg.event
                                                                    .starts_at,
                                                            )}
                                                        </span>
                                                        {reg.event?.venue
                                                            ?.name && (
                                                            <span className="inline-flex items-center gap-1">
                                                                <MapPin
                                                                    size={12}
                                                                />
                                                                {
                                                                    reg.event
                                                                        .venue
                                                                        .name
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                            <Badge
                                                variant="secondary"
                                                className="shrink-0 text-[10px]"
                                            >
                                                {statusLabels[reg.status]}
                                            </Badge>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* All registrations */}
                    <section>
                        <h2 className="mb-3 text-sm font-semibold text-foreground">
                            Mis registros
                        </h2>
                        {registrations.length === 0 ? (
                            <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border p-10 text-center">
                                <Calendar
                                    size={28}
                                    className="text-muted-foreground"
                                />
                                <div>
                                    <p className="text-sm font-medium text-foreground">
                                        Sin registros aún
                                    </p>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Todavía no te has registrado a ningún
                                        evento.
                                    </p>
                                </div>
                                <Link
                                    href="/eventos"
                                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#001e38] hover:underline dark:text-[#dcc355]"
                                >
                                    Explorar eventos
                                    <ArrowRight size={14} />
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {registrations.map((reg) => (
                                    <div
                                        key={reg.uuid}
                                        className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm"
                                    >
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-2">
                                                <h3 className="truncate text-sm font-medium text-foreground">
                                                    {reg.event?.title ??
                                                        'Evento'}
                                                </h3>
                                                <Badge
                                                    variant="secondary"
                                                    className={`shrink-0 text-[10px] ${statusColors[reg.status]}`}
                                                >
                                                    {statusLabels[reg.status]}
                                                </Badge>
                                            </div>
                                            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                                <span>
                                                    {formatDate(
                                                        reg.registered_at,
                                                    )}
                                                </span>
                                                {reg.event?.starts_at && (
                                                    <>
                                                        <span>·</span>
                                                        <span>
                                                            {formatDate(
                                                                reg.event
                                                                    .starts_at,
                                                            )}
                                                        </span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                        {reg.event?.slug && (
                                            <Link
                                                href={`/eventos/${reg.event.slug}`}
                                                className="shrink-0 rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                            >
                                                <ExternalLink size={14} />
                                            </Link>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Certificates */}
                    <section>
                        <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                            <Award size={16} className="text-[#dcc355]" />
                            Mis constancias
                        </h2>
                        {certificates.length === 0 ? (
                            <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border p-10 text-center">
                                <Award
                                    size={28}
                                    className="text-muted-foreground"
                                />
                                <div>
                                    <p className="text-sm font-medium text-foreground">
                                        Sin constancias aún
                                    </p>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Tus constancias aparecerán aquí cuando
                                        se generen.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {certificates.map((cert) => (
                                    <div
                                        key={cert.folio}
                                        className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm"
                                    >
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-2">
                                                <h3 className="truncate text-sm font-medium text-foreground">
                                                    {cert.event_title}
                                                </h3>
                                            </div>
                                            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                                <span className="font-mono">
                                                    {cert.folio}
                                                </span>
                                                <span>·</span>
                                                <span>
                                                    {formatDate(
                                                        cert.generated_at,
                                                    )}
                                                </span>
                                            </div>
                                        </div>
                                        <Link
                                            href={`/constancias/validar/${cert.folio}`}
                                            className="shrink-0 rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                            title="Ver constancia"
                                        >
                                            <ExternalLink size={14} />
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </main>
            </div>
        </>
    );
}
