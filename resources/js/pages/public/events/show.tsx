import { Head } from '@inertiajs/react';
import { useState } from 'react';
import NavBar from '@/components/landing/NavBar';
import Footer from '@/components/landing/footer';
import EventHero from '@/components/public/event-hero';
import EventSidebar from '@/components/public/event-sidebar';
import SpeakerCard from '@/components/public/speaker-card';
import ActivityTimeline from '@/components/public/activity-timeline';
import RegistrationDialog from '@/components/public/registration-dialog';
import LoginDialog from '@/components/public/login-dialog';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Users } from 'lucide-react';

interface CategoryItem {
    name: string;
    slug: string;
}

interface VenueItem {
    name: string;
}

interface RoomItem {
    name: string;
}

interface SpeakerItem {
    first_name: string;
    last_name: string;
    organization: string | null;
    position: string | null;
    bio: string | null;
    photo_url: string | null;
}

interface ActivityItem {
    title: string;
    description: string | null;
    starts_at: string;
    ends_at: string;
    speakers: SpeakerItem[];
    venue: VenueItem | null;
    room: RoomItem | null;
}

interface SponsorItem {
    name: string;
    logo_url: string | null;
    website: string | null;
    sponsorship_type: string | null;
}

interface EventData {
    id: number;
    slug: string;
    title: string;
    short_description: string | null;
    description: string | null;
    starts_at: string;
    ends_at: string;
    capacity: number | null;
    confirmed_count: number;
    available_spots: number | null;
    categories: CategoryItem[];
    venue: VenueItem | null;
    room: RoomItem | null;
    sponsors: SponsorItem[];
}

interface Props {
    event: EventData;
    activities: ActivityItem[];
    speakers: SpeakerItem[];
    registrationOpen: boolean;
}

export default function PublicEventShow({
    event,
    activities,
    speakers,
    registrationOpen,
}: Props) {
    const [showRegisterDialog, setShowRegisterDialog] = useState(false);
    const [showLoginDialog, setShowLoginDialog] = useState(false);

    return (
        <>
            <Head title={event.title} />
            <div className="min-h-screen bg-background">
                <NavBar />

                <main className="pt-16">
                    {/* Hero Section */}
                    <EventHero
                        title={event.title}
                        short_description={event.short_description}
                        starts_at={event.starts_at}
                        ends_at={event.ends_at}
                        capacity={event.capacity}
                        confirmed_count={event.confirmed_count}
                        available_spots={event.available_spots}
                        categories={event.categories}
                        venue={event.venue}
                        room={event.room}
                    />

                    {/* Content */}
                    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-10">
                        <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
                            {/* Main Content */}
                            <div className="min-w-0 space-y-12">
                                {/* Description */}
                                {event.description && (
                                    <section>
                                        <h2 className="mb-4 text-xl font-semibold text-foreground">
                                            Acerca del evento
                                        </h2>
                                        <div
                                            className="prose prose-gray dark:prose-invert max-w-none"
                                            dangerouslySetInnerHTML={{
                                                __html: event.description,
                                            }}
                                        />
                                    </section>
                                )}

                                {/* Activities / Agenda */}
                                {activities.length > 0 && (
                                    <section>
                                        <h2 className="mb-6 text-xl font-semibold text-foreground">
                                            Actividades
                                        </h2>
                                        <ActivityTimeline
                                            activities={activities}
                                        />
                                    </section>
                                )}

                                {/* Speakers */}
                                {speakers.length > 0 && (
                                    <section>
                                        <h2 className="mb-4 text-xl font-semibold text-foreground">
                                            Ponentes
                                        </h2>
                                        <div className="grid gap-3 sm:grid-cols-2">
                                            {speakers.map((speaker, i) => (
                                                <SpeakerCard
                                                    key={i}
                                                    speaker={speaker}
                                                />
                                            ))}
                                        </div>
                                    </section>
                                )}

                                {/* Sponsors */}
                                {event.sponsors.length > 0 && (
                                    <section>
                                        <h2 className="mb-4 text-xl font-semibold text-foreground">
                                            Patrocinadores
                                        </h2>
                                        <div className="flex flex-wrap items-center gap-6">
                                            {event.sponsors.map(
                                                (sponsor, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center gap-3"
                                                    >
                                                        {sponsor.logo_url ? (
                                                            <img
                                                                src={
                                                                    sponsor.logo_url
                                                                }
                                                                alt={
                                                                    sponsor.name
                                                                }
                                                                className="h-10 w-auto object-contain"
                                                            />
                                                        ) : (
                                                            <div className="flex h-10 items-center rounded-lg bg-muted px-3">
                                                                <span className="text-sm font-medium text-muted-foreground">
                                                                    {
                                                                        sponsor.name
                                                                    }
                                                                </span>
                                                            </div>
                                                        )}
                                                        {sponsor.website && (
                                                            <a
                                                                href={
                                                                    sponsor.website
                                                                }
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="text-xs text-muted-foreground hover:text-[#001e38] dark:hover:text-[#dcc355]"
                                                            >
                                                                <ExternalLink
                                                                    size={14}
                                                                />
                                                            </a>
                                                        )}
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    </section>
                                )}
                            </div>

                            {/* Sidebar */}
                            <aside className="hidden lg:block">
                                <EventSidebar
                                    starts_at={event.starts_at}
                                    ends_at={event.ends_at}
                                    capacity={event.capacity}
                                    confirmed_count={event.confirmed_count}
                                    available_spots={event.available_spots}
                                    venue={event.venue}
                                    room={event.room}
                                    registrationOpen={registrationOpen}
                                    onRegister={() =>
                                        setShowRegisterDialog(true)
                                    }
                                    onLogin={() => setShowLoginDialog(true)}
                                />
                            </aside>
                        </div>
                    </div>

                    {/* Mobile sticky CTA */}
                    <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-border bg-card p-4 lg:hidden">
                        <div className="mx-auto flex max-w-7xl items-center gap-3">
                            {registrationOpen ? (
                                <>
                                    <button
                                        onClick={() =>
                                            setShowRegisterDialog(true)
                                        }
                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#001e38] px-5 py-3 text-sm font-medium text-white hover:bg-[#001e38]/90 dark:bg-[#dcc355] dark:text-[#001e38] dark:hover:bg-[#dcc355]/90"
                                    >
                                        <Users size={18} />
                                        Quiero participar
                                    </button>
                                    <button
                                        onClick={() => setShowLoginDialog(true)}
                                        className="flex items-center justify-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium text-foreground hover:bg-muted"
                                    >
                                        Ya tengo cuenta
                                    </button>
                                </>
                            ) : (
                                <div className="flex-1 rounded-lg bg-muted/50 py-3 text-center text-sm text-muted-foreground">
                                    Registro no disponible
                                </div>
                            )}
                        </div>
                    </div>
                </main>

                <Footer />

                {/* Registration Dialog */}
                {showRegisterDialog && (
                    <RegistrationDialog
                        eventId={event.id}
                        eventTitle={event.title}
                        onClose={() => setShowRegisterDialog(false)}
                    />
                )}

                {/* Login Dialog */}
                {showLoginDialog && (
                    <LoginDialog
                        eventSlug={event.slug}
                        onClose={() => setShowLoginDialog(false)}
                    />
                )}
            </div>
        </>
    );
}
