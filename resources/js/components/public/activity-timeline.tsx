import { Clock, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ActivityData {
    title: string;
    description: string | null;
    starts_at: string;
    ends_at: string;
    speakers: Array<{
        first_name: string;
        last_name: string;
    }>;
    venue: { name: string } | null;
    room: { name: string } | null;
}

const locale = 'es-MX';

function formatTime(dateStr: string): string {
    return new Date(dateStr).toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
    });
}

export default function ActivityTimeline({
    activities,
}: {
    activities: ActivityData[];
}) {
    if (activities.length === 0) return null;

    return (
        <div className="relative">
            {/* Vertical line */}
            <div className="absolute top-2 bottom-2 left-[19px] w-px bg-border" />

            <div className="space-y-6">
                {activities.map((activity, i) => (
                    <div key={i} className="relative flex gap-4 pl-2">
                        {/* Dot */}
                        <div className="relative z-10 mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 border-[#dcc355] bg-background" />

                        <div className="min-w-0 flex-1 rounded-xl border border-border bg-card p-4">
                            <h4 className="text-sm font-semibold text-foreground">
                                {activity.title}
                            </h4>

                            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                                <span className="inline-flex items-center gap-1">
                                    <Clock size={12} />
                                    {formatTime(activity.starts_at)}
                                    {activity.ends_at &&
                                        ` — ${formatTime(activity.ends_at)}`}
                                </span>
                                {(activity.venue?.name ||
                                    activity.room?.name) && (
                                    <span className="inline-flex items-center gap-1">
                                        <MapPin size={12} />
                                        {[
                                            activity.venue?.name,
                                            activity.room?.name,
                                        ]
                                            .filter(Boolean)
                                            .join(' — ')}
                                    </span>
                                )}
                            </div>

                            {activity.speakers.length > 0 && (
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                    {activity.speakers.map((speaker, j) => (
                                        <Badge
                                            key={j}
                                            variant="secondary"
                                            className="text-[10px]"
                                        >
                                            {speaker.first_name}{' '}
                                            {speaker.last_name}
                                        </Badge>
                                    ))}
                                </div>
                            )}

                            {activity.description && (
                                <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                                    {activity.description}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
