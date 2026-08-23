import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import NavBar from '@/components/landing/NavBar';
import Footer from '@/components/landing/footer';
import {
    ChevronLeft,
    ChevronRight,
    Calendar as CalendarIcon,
    MapPin,
    Clock,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface EventItem {
    id: number;
    uuid: string;
    title: string;
    slug: string;
    starts_at: string;
    ends_at: string;
    capacity: number;
    short_description: string | null;
    venue_name: string | null;
    category_names: string[];
}

interface MonthItem {
    month: string;
    events_count: number;
}

interface Props {
    events: EventItem[];
    eventDays: string[];
    availableMonths: MonthItem[];
    currentYear: number;
    currentMonth: number;
}

const monthNames = [
    '',
    'Enero',
    'Febrero',
    'Marzo',
    'Abril',
    'Mayo',
    'Junio',
    'Julio',
    'Agosto',
    'Septiembre',
    'Octubre',
    'Noviembre',
    'Diciembre',
];

const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

function getDaysInMonth(year: number, month: number): Date[] {
    const days: Date[] = [];
    const firstDay = new Date(year, month - 1, 1);
    const lastDay = new Date(year, month, 0);

    // Start from Sunday of the week containing the 1st
    const start = new Date(firstDay);
    start.setDate(start.getDate() - start.getDay());

    // End on Saturday of the week containing the last day
    const end = new Date(lastDay);
    end.setDate(end.getDate() + (6 - end.getDay()));

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        days.push(new Date(d));
    }
    return days;
}

function formatDateKey(date: Date): string {
    return date.toISOString().slice(0, 10);
}

const locale = 'es-MX';

function formatTime(d: string): string {
    return new Date(d).toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
    });
}

function formatDateRange(start: string, end: string): string {
    const s = new Date(start);
    const e = new Date(end);
    const day = s.toLocaleDateString(locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
    if (!end || start.slice(0, 10) === end.slice(0, 10)) {
        return `${day} · ${formatTime(start)} — ${formatTime(end || start)}`;
    }
    return day;
}

export default function PublicCalendar({
    events,
    eventDays,
    availableMonths,
    currentYear,
    currentMonth,
}: Props) {
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const days = getDaysInMonth(currentYear, currentMonth);
    const today = formatDateKey(new Date());

    const prevMonth = currentMonth === 1 ? 12 : currentMonth - 1;
    const prevYear = currentMonth === 1 ? currentYear - 1 : currentYear;
    const nextMonth = currentMonth === 12 ? 1 : currentMonth + 1;
    const nextYear = currentMonth === 12 ? currentYear + 1 : currentYear;

    const filteredEvents = selectedDate
        ? events.filter((e) => e.starts_at.slice(0, 10) === selectedDate)
        : events;

    return (
        <>
            <Head title="Calendario" />
            <div className="min-h-screen bg-background">
                <NavBar />
                <main className="pt-24 pb-20">
                    <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
                        {/* Header */}
                        <div className="mb-10">
                            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                                Calendario
                            </h1>
                            <p className="mt-2 text-muted-foreground">
                                Explora los eventos del ITSX por fecha
                            </p>
                        </div>

                        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
                            {/* Calendar Grid */}
                            <div>
                                {/* Month Navigation */}
                                <div className="mb-6 flex items-center justify-between">
                                    <a
                                        href={`/calendario?year=${prevYear}&month=${prevMonth}`}
                                        className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                    >
                                        <ChevronLeft size={18} />
                                        {monthNames[prevMonth]}
                                    </a>
                                    <h2 className="text-xl font-semibold text-foreground">
                                        {monthNames[currentMonth]} {currentYear}
                                    </h2>
                                    <a
                                        href={`/calendario?year=${nextYear}&month=${nextMonth}`}
                                        className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                    >
                                        {monthNames[nextMonth]}
                                        <ChevronRight size={18} />
                                    </a>
                                </div>

                                {/* Day headers */}
                                <div className="mb-2 grid grid-cols-7">
                                    {dayNames.map((d) => (
                                        <div
                                            key={d}
                                            className="py-2 text-center text-xs font-medium text-muted-foreground"
                                        >
                                            {d}
                                        </div>
                                    ))}
                                </div>

                                {/* Day cells */}
                                <div className="grid grid-cols-7 overflow-hidden rounded-xl border border-border">
                                    {days.map((date, i) => {
                                        const key = formatDateKey(date);
                                        const isCurrentMonth =
                                            date.getMonth() + 1 ===
                                            currentMonth;
                                        const isToday = key === today;
                                        const hasEvents =
                                            eventDays.includes(key);
                                        const isSelected = key === selectedDate;

                                        return (
                                            <button
                                                key={i}
                                                onClick={() =>
                                                    isCurrentMonth &&
                                                    setSelectedDate(
                                                        isSelected ? null : key,
                                                    )
                                                }
                                                className={`relative flex flex-col items-center border-border py-3 text-sm transition-colors ${i % 7 !== 6 ? 'border-r' : ''} ${i < days.length - 7 ? 'border-b' : ''} ${
                                                    isCurrentMonth
                                                        ? isSelected
                                                            ? 'bg-[#001e38] text-white dark:bg-[#dcc355] dark:text-[#001e38]'
                                                            : isToday
                                                              ? 'bg-[#001e38]/5 text-foreground dark:bg-[#dcc355]/10'
                                                              : 'text-foreground hover:bg-muted'
                                                        : 'cursor-default text-muted-foreground/40'
                                                } `}
                                            >
                                                <span
                                                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm ${isToday && !isSelected ? 'font-bold text-[#001e38] dark:text-[#dcc355]' : ''} `}
                                                >
                                                    {date.getDate()}
                                                </span>
                                                {hasEvents &&
                                                    isCurrentMonth && (
                                                        <span
                                                            className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                                                                isSelected
                                                                    ? 'bg-white dark:bg-[#001e38]'
                                                                    : 'bg-[#dcc355]'
                                                            } `}
                                                        />
                                                    )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Events List */}
                            <div>
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="text-sm font-semibold text-foreground">
                                        {selectedDate
                                            ? new Date(
                                                  selectedDate + 'T12:00:00',
                                              ).toLocaleDateString(locale, {
                                                  weekday: 'long',
                                                  day: 'numeric',
                                                  month: 'long',
                                              })
                                            : `Eventos en ${monthNames[currentMonth]}`}
                                    </h3>
                                    {selectedDate && (
                                        <button
                                            onClick={() =>
                                                setSelectedDate(null)
                                            }
                                            className="text-xs text-[#001e38] hover:underline dark:text-[#dcc355]"
                                        >
                                            Ver todo el mes
                                        </button>
                                    )}
                                </div>

                                {filteredEvents.length === 0 ? (
                                    <div className="flex flex-col items-center gap-3 py-12 text-center">
                                        <CalendarIcon
                                            size={32}
                                            className="text-muted-foreground"
                                        />
                                        <p className="text-sm text-muted-foreground">
                                            {selectedDate
                                                ? 'No hay eventos en esta fecha.'
                                                : 'No hay eventos este mes.'}
                                        </p>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {filteredEvents.map((event) => (
                                            <Link
                                                key={event.id}
                                                href={`/eventos/${event.slug}`}
                                                className="block rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md"
                                            >
                                                <div className="flex items-start justify-between gap-2">
                                                    <div className="min-w-0 flex-1">
                                                        <h4 className="text-sm font-semibold text-foreground">
                                                            {event.title}
                                                        </h4>
                                                        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                                            <span className="inline-flex items-center gap-1">
                                                                <Clock
                                                                    size={12}
                                                                />
                                                                {formatDateRange(
                                                                    event.starts_at,
                                                                    event.ends_at,
                                                                )}
                                                            </span>
                                                            {event.venue_name && (
                                                                <span className="inline-flex items-center gap-1">
                                                                    <MapPin
                                                                        size={
                                                                            12
                                                                        }
                                                                    />
                                                                    {
                                                                        event.venue_name
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                {event.category_names.length >
                                                    0 && (
                                                    <div className="mt-2 flex flex-wrap gap-1">
                                                        {event.category_names.map(
                                                            (cat, i) => (
                                                                <Badge
                                                                    key={i}
                                                                    variant="secondary"
                                                                    className="text-[10px]"
                                                                >
                                                                    {cat}
                                                                </Badge>
                                                            ),
                                                        )}
                                                    </div>
                                                )}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        </>
    );
}
