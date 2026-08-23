import { Calendar, MapPin, Clock, Users, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Link } from '@inertiajs/react';

interface EventHeroProps {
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
}

const locale = 'es-MX';

function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString(locale, {
        weekday: 'long',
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

export default function EventHero({
    title,
    short_description,
    starts_at,
    ends_at,
    categories,
    venue,
    room,
}: EventHeroProps) {
    const location = [venue?.name, room?.name].filter(Boolean).join(' — ');

    return (
        <section className="relative overflow-hidden bg-[#001e38] text-white">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-[0.03]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,white_0%,transparent_60%)]" />
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage:
                            'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
                        backgroundSize: '24px 24px',
                    }}
                />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10">
                {/* Back link */}
                <Link
                    href="/eventos"
                    className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
                >
                    <ArrowLeft size={16} />
                    Volver a eventos
                </Link>

                {/* Categories */}
                {categories.length > 0 && (
                    <div className="mb-4 flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <Badge
                                key={cat.slug}
                                variant="secondary"
                                className="border-white/20 bg-white/10 text-white"
                            >
                                {cat.name}
                            </Badge>
                        ))}
                    </div>
                )}

                {/* Title */}
                <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                    {title}
                </h1>

                {/* Description */}
                {short_description && (
                    <p className="mt-4 max-w-2xl text-lg text-white/80">
                        {short_description}
                    </p>
                )}

                {/* Meta info */}
                <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/70">
                    <div className="flex items-center gap-2">
                        <Calendar size={18} className="text-[#dcc355]" />
                        <div>
                            <div className="font-medium text-white">
                                {formatDate(starts_at)}
                            </div>
                            <div>
                                {formatTime(starts_at)}
                                {ends_at && ` — ${formatTime(ends_at)}`}
                            </div>
                        </div>
                    </div>

                    {location && (
                        <div className="flex items-center gap-2">
                            <MapPin size={18} className="text-[#dcc355]" />
                            <div>
                                <div className="font-medium text-white">
                                    {venue?.name}
                                </div>
                                {room?.name && <div>{room.name}</div>}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
