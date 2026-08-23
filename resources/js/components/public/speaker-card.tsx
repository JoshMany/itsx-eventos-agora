import { Avatar, AvatarFallback } from '@/components/ui/avatar';

function getInitials(fullName: string): string {
    const names = fullName.trim().split(' ');
    if (names.length === 0) return '';
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return `${names[0].charAt(0)}${names[names.length - 1].charAt(0)}`.toUpperCase();
}

interface SpeakerData {
    first_name: string;
    last_name: string;
    organization: string | null;
    position: string | null;
    bio: string | null;
    photo_url: string | null;
}

export default function SpeakerCard({ speaker }: { speaker: SpeakerData }) {
    const fullName = `${speaker.first_name} ${speaker.last_name}`;

    return (
        <div className="flex gap-4 rounded-xl border border-border bg-card p-4">
            <Avatar className="h-12 w-12 shrink-0 rounded-xl">
                {speaker.photo_url ? (
                    <img
                        src={speaker.photo_url}
                        alt={fullName}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <AvatarFallback className="rounded-xl bg-[#001e38] text-white dark:bg-[#dcc355] dark:text-[#001e38]">
                        {getInitials(fullName)}
                    </AvatarFallback>
                )}
            </Avatar>
            <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-foreground">
                    {fullName}
                </h4>
                {(speaker.position || speaker.organization) && (
                    <p className="text-xs text-muted-foreground">
                        {[speaker.position, speaker.organization]
                            .filter(Boolean)
                            .join(' · ')}
                    </p>
                )}
                {speaker.bio && (
                    <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
                        {speaker.bio}
                    </p>
                )}
            </div>
        </div>
    );
}
