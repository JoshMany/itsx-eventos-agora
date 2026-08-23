import { Head } from '@inertiajs/react';
import NavBar from '@/components/landing/NavBar';
import Footer from '@/components/landing/footer';
import EventCard from '@/components/public/event-card';
import EventCardSkeleton from '@/components/public/event-card-skeleton';
import EventFilters from '@/components/public/event-filters';
import { Calendar, Inbox } from 'lucide-react';

interface Category {
    name: string;
    slug: string;
    events_count: number;
}

interface Month {
    month: string;
    events_count: number;
}

interface EventItem {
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
}

interface Props {
    events: {
        data: EventItem[];
        current_page: number;
        last_page: number;
        from: number | null;
        to: number | null;
        total: number;
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
    categories: Category[];
    availableMonths: Month[];
    filters: {
        search?: string;
        category?: string;
        month?: string;
    };
}

export default function PublicEventsIndex({
    events,
    categories,
    availableMonths,
    filters,
}: Props) {
    return (
        <>
            <Head title="Eventos" />
            <div className="min-h-screen bg-background">
                <NavBar />

                <main className="pt-24 pb-20">
                    <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
                        {/* Header */}
                        <div className="mb-10">
                            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                                Eventos
                            </h1>
                            <p className="mt-2 text-muted-foreground">
                                Descubre y participa en los eventos del
                                Instituto Tecnológico Superior de Xalapa
                            </p>
                        </div>

                        {/* Filters */}
                        <div className="mb-8">
                            <EventFilters
                                categories={categories}
                                availableMonths={availableMonths}
                                currentFilters={filters}
                            />
                        </div>

                        {/* Results info */}
                        {events.total > 0 && (
                            <p className="mb-6 text-sm text-muted-foreground">
                                Mostrando {events.from}–{events.to} de{' '}
                                {events.total} evento{events.total !== 1 && 's'}
                            </p>
                        )}

                        {/* Events Grid */}
                        {events.data.length > 0 ? (
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {events.data.map((event) => (
                                    <EventCard key={event.slug} event={event} />
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
                                    <Inbox
                                        size={32}
                                        className="text-muted-foreground"
                                    />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground">
                                    No se encontraron eventos
                                </h3>
                                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                                    {filters.search ||
                                    filters.category ||
                                    filters.month
                                        ? 'Intenta ajustar los filtros de búsqueda.'
                                        : 'No hay eventos programados por el momento. ¡Vuelve pronto!'}
                                </p>
                            </div>
                        )}

                        {/* Pagination */}
                        {events.last_page > 1 && (
                            <div className="mt-12 flex items-center justify-center gap-1">
                                {events.links
                                    .filter(
                                        (link) =>
                                            !link.label.includes('&laquo;') &&
                                            !link.label.includes('&raquo;'),
                                    )
                                    .map((link, i) => (
                                        <a
                                            key={i}
                                            href={link.url ?? '#'}
                                            onClick={(e) => {
                                                if (!link.url)
                                                    e.preventDefault();
                                            }}
                                            className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm font-medium transition-colors ${
                                                link.active
                                                    ? 'bg-[#001e38] text-white dark:bg-[#dcc355] dark:text-[#001e38]'
                                                    : link.url
                                                      ? 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                                      : 'cursor-default text-muted-foreground/40'
                                            }`}
                                            dangerouslySetInnerHTML={{
                                                __html: link.label,
                                            }}
                                        />
                                    ))}
                            </div>
                        )}
                    </div>
                </main>

                <Footer />
            </div>
        </>
    );
}
