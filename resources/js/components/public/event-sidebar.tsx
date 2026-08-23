import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin, Users, UserPlus, LogIn } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface EventSidebarProps {
    starts_at: string;
    ends_at: string;
    capacity: number | null;
    confirmed_count: number;
    available_spots: number | null;
    venue: { name: string } | null;
    room: { name: string } | null;
    registrationOpen: boolean;
    onRegister: () => void;
    onLogin: () => void;
}

const locale = 'es-MX';

function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString(locale, {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
    });
}

function formatTime(dateStr: string): string {
    return new Date(dateStr).toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
    });
}

export default function EventSidebar({
    starts_at,
    ends_at,
    capacity,
    confirmed_count,
    available_spots,
    venue,
    room,
    registrationOpen,
    onRegister,
    onLogin,
}: EventSidebarProps) {
    const location = [venue?.name, room?.name].filter(Boolean).join(' — ');
    const progressPct = capacity
        ? Math.round((confirmed_count / capacity) * 100)
        : 0;

    return (
        <div className="sticky top-24 space-y-6 rounded-2xl border border-border bg-card p-6 shadow-sm">
            {/* Registration CTA */}
            {registrationOpen ? (
                <div className="space-y-3">
                    <Button
                        onClick={onRegister}
                        size="lg"
                        className="w-full bg-[#001e38] text-white hover:bg-[#001e38]/90 dark:bg-[#dcc355] dark:text-[#001e38] dark:hover:bg-[#dcc355]/90"
                    >
                        <UserPlus size={18} />
                        Quiero participar
                    </Button>
                    <Button
                        onClick={onLogin}
                        variant="outline"
                        size="lg"
                        className="w-full"
                    >
                        <LogIn size={18} />
                        Ya tengo cuenta
                    </Button>
                </div>
            ) : (
                <div className="rounded-xl bg-muted/50 p-4 text-center">
                    <p className="text-sm font-medium text-muted-foreground">
                        {capacity && available_spots === 0
                            ? 'Este evento ha alcanzado su cupo máximo'
                            : 'El registro no está disponible en este momento'}
                    </p>
                </div>
            )}

            {/* Event details */}
            <div className="space-y-4 border-t border-border pt-4">
                {/* Date & Time */}
                <div className="flex gap-3">
                    <Calendar
                        size={20}
                        className="mt-0.5 shrink-0 text-muted-foreground"
                    />
                    <div>
                        <p className="text-sm font-medium text-foreground">
                            {formatDate(starts_at)}
                        </p>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock size={14} />
                            <span>
                                {formatTime(starts_at)}
                                {ends_at && ` — ${formatTime(ends_at)}`}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Location */}
                {location && (
                    <div className="flex gap-3">
                        <MapPin
                            size={20}
                            className="mt-0.5 shrink-0 text-muted-foreground"
                        />
                        <div>
                            <p className="text-sm font-medium text-foreground">
                                {venue?.name}
                            </p>
                            {room?.name && (
                                <p className="text-sm text-muted-foreground">
                                    {room.name}
                                </p>
                            )}
                        </div>
                    </div>
                )}

                {/* Capacity */}
                {capacity && (
                    <div className="flex gap-3">
                        <Users
                            size={20}
                            className="mt-0.5 shrink-0 text-muted-foreground"
                        />
                        <div className="flex-1">
                            <div className="flex items-center justify-between text-sm">
                                <span className="font-medium text-foreground">
                                    {confirmed_count} / {capacity}
                                </span>
                                <span className="text-muted-foreground">
                                    {available_spots} disponibles
                                </span>
                            </div>
                            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                                <div
                                    className="h-full rounded-full bg-[#dcc355] transition-all duration-500"
                                    style={{ width: `${progressPct}%` }}
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
