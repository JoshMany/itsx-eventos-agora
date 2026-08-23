import { router } from '@inertiajs/react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useCallback, useState } from 'react';
import { Button } from '@/components/ui/button';

interface Category {
    name: string;
    slug: string;
    events_count: number;
}

interface Month {
    month: string;
    events_count: number;
}

interface EventFiltersProps {
    categories: Category[];
    availableMonths: Month[];
    currentFilters: {
        search?: string;
        category?: string;
        month?: string;
    };
}

const monthLabels: Record<string, string> = {
    '01': 'Enero',
    '02': 'Febrero',
    '03': 'Marzo',
    '04': 'Abril',
    '05': 'Mayo',
    '06': 'Junio',
    '07': 'Julio',
    '08': 'Agosto',
    '09': 'Septiembre',
    '10': 'Octubre',
    '11': 'Noviembre',
    '12': 'Diciembre',
};

function formatMonth(month: string): string {
    const [, m] = month.split('-');
    const year = month.split('-')[0];
    return `${monthLabels[m] ?? m} ${year}`;
}

export default function EventFilters({
    categories,
    availableMonths,
    currentFilters,
}: EventFiltersProps) {
    const [search, setSearch] = useState(currentFilters.search ?? '');
    const [showFilters, setShowFilters] = useState(false);

    const hasActiveFilters =
        currentFilters.search ||
        currentFilters.category ||
        currentFilters.month;

    const applySearch = useCallback(() => {
        router.get(
            '/eventos',
            { ...currentFilters, search: search || undefined },
            { preserveState: true, replace: true },
        );
    }, [search, currentFilters]);

    const applyFilter = (key: string, value: string | undefined) => {
        router.get(
            '/eventos',
            {
                ...currentFilters,
                [key]: value || undefined,
                page: undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    const clearFilters = () => {
        setSearch('');
        router.get('/eventos', {}, { preserveState: true, replace: true });
    };

    return (
        <div className="space-y-4">
            {/* Search bar */}
            <div className="flex gap-3">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && applySearch()}
                        placeholder="Buscar eventos..."
                        className="w-full rounded-lg border border-border bg-background py-2.5 pr-4 pl-10 text-sm transition-colors outline-none focus:border-[#001e38] focus:ring-2 focus:ring-[#001e38]/10 dark:focus:border-[#dcc355]"
                    />
                </div>
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setShowFilters(!showFilters)}
                    className={
                        showFilters
                            ? 'border-[#001e38] dark:border-[#dcc355]'
                            : ''
                    }
                    aria-label="Filtros"
                >
                    <SlidersHorizontal size={18} />
                </Button>
            </div>

            {/* Expandable filters */}
            {showFilters && (
                <div className="animate-in rounded-xl border border-border bg-card p-4 duration-200 fade-in slide-in-from-top-2">
                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">
                            Filtrar por
                        </span>
                        {hasActiveFilters && (
                            <button
                                onClick={clearFilters}
                                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                            >
                                <X size={14} />
                                Limpiar filtros
                            </button>
                        )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {/* Categories */}
                        {categories.map((cat) => (
                            <button
                                key={cat.slug}
                                onClick={() =>
                                    applyFilter(
                                        'category',
                                        currentFilters.category === cat.slug
                                            ? undefined
                                            : cat.slug,
                                    )
                                }
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                                    currentFilters.category === cat.slug
                                        ? 'border-[#001e38] bg-[#001e38] text-white dark:border-[#dcc355] dark:bg-[#dcc355] dark:text-[#001e38]'
                                        : 'border-border bg-background text-muted-foreground hover:border-[#001e38]/30 hover:text-foreground dark:hover:border-[#dcc355]/30'
                                }`}
                            >
                                {cat.name}
                                <span className="opacity-60">
                                    ({cat.events_count})
                                </span>
                            </button>
                        ))}

                        {/* Divider */}
                        {categories.length > 0 &&
                            availableMonths.length > 0 && (
                                <div className="my-1 w-full border-t border-border" />
                            )}

                        {/* Months */}
                        {availableMonths.map((m) => (
                            <button
                                key={m.month}
                                onClick={() =>
                                    applyFilter(
                                        'month',
                                        currentFilters.month === m.month
                                            ? undefined
                                            : m.month,
                                    )
                                }
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                                    currentFilters.month === m.month
                                        ? 'border-[#001e38] bg-[#001e38] text-white dark:border-[#dcc355] dark:bg-[#dcc355] dark:text-[#001e38]'
                                        : 'border-border bg-background text-muted-foreground hover:border-[#001e38]/30 hover:text-foreground dark:hover:border-[#dcc355]/30'
                                }`}
                            >
                                {formatMonth(m.month)}
                                <span className="opacity-60">
                                    ({m.events_count})
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Active filter chips */}
            {hasActiveFilters && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Filtros activos:</span>
                    <button
                        onClick={clearFilters}
                        className="text-xs text-[#001e38] hover:underline dark:text-[#dcc355]"
                    >
                        Limpiar todo
                    </button>
                </div>
            )}
        </div>
    );
}
