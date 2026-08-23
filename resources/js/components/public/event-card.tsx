import { Link } from '@inertiajs/react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users } from 'lucide-react';

interface EventCardProps {
    event: {
        slug: string;
        title: string;
        short_description: string | null;
        starts_at: string;
        ends_at: string;
        capacity: number | null;
        confirmed_count: number;
        available_spots: number | null;
        categories: Array<{ name: string; slug: string }>;
        venue: { name: string } | null;
        room: { name: string } | null;
    };
}

const locale = 'es-MX';

function formatDateRange(start: string, end: string): string {
    const s = new Date(start);
    const e = new Date(end);

    if (
        s.getDate() === e.getDate() &&
        s.getMonth() === e.getMonth() &&
        s.getFullYear() === e.getFullYear()
    ) {
        return s.toLocaleDateString(locale, {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    }

    if (s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()) {
        const day = s.toLocaleDateString(locale, { day: 'numeric' });
        const endPart = e.toLocaleDateString(locale, {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
        return `${day} — ${endPart}`;
    }

    return `${s.toLocaleDateString(locale, { day: 'numeric', month: 'short' })} — ${e.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })}`;
}

function getSpotBadge(available: number | null, capacity: number | null) {
    if (!capacity) return null;
    if (available === 0)
        return { label: 'Lleno', variant: 'destructive' as const };
    if (available && available <= capacity * 0.2)
        return { label: 'Últimos lugares', variant: 'destructive' as const };
    return { label: `${available} lugares`, variant: 'secondary' as const };
}

export default function EventCard({ event }: EventCardProps) {
    const spotInfo = getSpotBadge(event.available_spots, event.capacity);
    const location = [event.venue?.name, event.room?.name]
        .filter(Boolean)
        .join(' — ');

    return (
        <Link href={`/eventos/${event.slug}`} className="group block">
            <Card className="h-full transition-shadow duration-200 hover:shadow-lg hover:ring-1 hover:ring-[#001e38]/10 dark:hover:ring-[#dcc355]/20">
                <div className="flex flex-col gap-3 px-4 pb-4">
                    {/* Categories */}
                    {event.categories.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                            {event.categories.slice(0, 2).map((cat) => (
                                <Badge
                                    key={cat.slug}
                                    variant="secondary"
                                    className="text-[10px]"
                                >
                                    {cat.name}
                                </Badge>
                            ))}
                        </div>
                    )}

                    {/* Title */}
                    <h3 className="text-base leading-tight font-semibold text-foreground group-hover:text-[#001e38] dark:group-hover:text-[#dcc355]">
                        {event.title}
                    </h3>

                    {/* Description */}
                    {event.short_description && (
                        <p className="line-clamp-2 text-sm text-muted-foreground">
                            {event.short_description}
                        </p>
                    )}

                    <div className="mt-auto flex flex-col gap-2">
                        {/* Date */}
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Calendar size={14} className="shrink-0" />
                            <span>
                                {formatDateRange(
                                    event.starts_at,
                                    event.ends_at,
                                )}
                            </span>
                        </div>

                        {/* Location */}
                        {location && (
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <MapPin size={14} className="shrink-0" />
                                <span className="truncate">{location}</span>
                            </div>
                        )}

                        {/* Capacity */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Users size={14} className="shrink-0" />
                                <span>
                                    {event.confirmed_count}
                                    {event.capacity
                                        ? ` / ${event.capacity}`
                                        : ''}
                                </span>
                            </div>
                            {spotInfo && (
                                <Badge
                                    variant={spotInfo.variant}
                                    className="text-[10px]"
                                >
                                    {spotInfo.label}
                                </Badge>
                            )}
                        </div>
                    </div>
                </div>
            </Card>
        </Link>
    );
}
