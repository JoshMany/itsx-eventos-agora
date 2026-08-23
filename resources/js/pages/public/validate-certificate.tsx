import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Search,
    ShieldCheck,
    ShieldAlert,
    Calendar,
    User,
    Award,
    ExternalLink,
    ArrowLeft,
} from 'lucide-react';
import { useState } from 'react';

interface CertificateData {
    folio: string;
    verification_code: string;
    generated_at: string;
    pdf_path: string | null;
    participant_name: string;
    participant_email: string;
    event_title: string;
    event_date: string;
}

type Props = {
    folio?: string;
    certificate?: CertificateData | null;
    notFound?: boolean;
};

const locale = 'es-MX';

export default function ValidateCertificate({
    folio: initialFolio,
    certificate,
    notFound,
}: Props) {
    const [searchFolio, setSearchFolio] = useState(initialFolio ?? '');

    return (
        <>
            <Head title="Validar Constancia" />
            <div className="min-h-screen bg-background">
                {/* Simple top bar */}
                <div className="flex h-14 items-center border-b border-border bg-card px-6">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#001e38] dark:bg-[#dcc355]">
                            <span className="text-sm font-bold text-white dark:text-[#001e38]">
                                A
                            </span>
                        </div>
                        <span className="text-sm font-bold tracking-tight text-[#001e38] dark:text-[#dcc355]">
                            AGORA
                        </span>
                    </Link>
                </div>

                <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center px-6 py-12">
                    <div className="w-full max-w-lg">
                        {/* Header */}
                        <div className="mb-8 text-center">
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#dcc355]/15 dark:bg-[#dcc355]/15">
                                <ShieldCheck
                                    size={28}
                                    className="text-[#001e38] dark:text-[#dcc355]"
                                />
                            </div>
                            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                                Validar constancia
                            </h1>
                            <p className="mt-2 text-muted-foreground">
                                Ingresa el folio para verificar la autenticidad
                                de una constancia emitida por el ITSX.
                            </p>
                        </div>

                        {/* Search Form */}
                        <Card className="rounded-xl border border-border bg-card p-5 shadow-sm">
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <Input
                                    value={searchFolio}
                                    onChange={(e) =>
                                        setSearchFolio(e.target.value)
                                    }
                                    onKeyDown={(e) => {
                                        if (
                                            e.key === 'Enter' &&
                                            searchFolio.trim()
                                        ) {
                                            router.get(
                                                `/constancias/validar/${searchFolio.trim()}`,
                                            );
                                        }
                                    }}
                                    placeholder="CON-2026-000001"
                                    className="flex-1 font-mono text-sm"
                                    aria-label="Folio de constancia"
                                />
                                <Button
                                    onClick={() => {
                                        if (searchFolio.trim()) {
                                            router.get(
                                                `/constancias/validar/${searchFolio.trim()}`,
                                            );
                                        }
                                    }}
                                    className="shrink-0 bg-[#001e38] text-white hover:bg-[#001e38]/90 dark:bg-[#dcc355] dark:text-[#001e38] dark:hover:bg-[#dcc355]/90"
                                >
                                    <Search size={16} className="mr-2" />
                                    Validar
                                </Button>
                            </div>
                        </Card>

                        {/* Result: Not Found */}
                        {notFound && (
                            <div className="mt-6 animate-in duration-300 fade-in slide-in-from-top-2">
                                <Card className="rounded-xl border border-red-200 bg-red-50/50 p-5 text-center dark:border-red-900 dark:bg-red-950/30">
                                    <ShieldAlert
                                        size={32}
                                        className="mx-auto mb-3 text-red-500"
                                    />
                                    <h2 className="text-lg font-semibold text-foreground">
                                        Constancia no encontrada
                                    </h2>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        El folio{' '}
                                        <span className="font-mono font-medium text-foreground">
                                            {initialFolio}
                                        </span>{' '}
                                        no corresponde a ninguna constancia
                                        válida emitida por el ITSX.
                                    </p>
                                    <p className="mt-3 text-xs text-muted-foreground">
                                        Verifica que el folio esté escrito
                                        correctamente. Si el problema persiste,
                                        contacta a la institución.
                                    </p>
                                </Card>
                            </div>
                        )}

                        {/* Result: Found */}
                        {certificate && (
                            <div className="mt-6 animate-in duration-300 fade-in slide-in-from-top-2">
                                <Card className="overflow-hidden rounded-xl border border-green-200 bg-card shadow-sm dark:border-green-900">
                                    {/* Valid badge */}
                                    <div className="flex items-center gap-2 bg-green-50 px-5 py-3 dark:bg-green-950/50">
                                        <ShieldCheck
                                            size={18}
                                            className="text-green-600 dark:text-green-400"
                                        />
                                        <span className="text-sm font-medium text-green-700 dark:text-green-300">
                                            Constancia válida y auténtica
                                        </span>
                                    </div>

                                    <div className="space-y-4 p-5">
                                        {/* Certificate info */}
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3 text-sm">
                                                <Award
                                                    size={16}
                                                    className="shrink-0 text-muted-foreground"
                                                />
                                                <div>
                                                    <p className="font-mono text-xs text-muted-foreground">
                                                        Folio
                                                    </p>
                                                    <p className="font-mono font-semibold text-foreground">
                                                        {certificate.folio}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3 text-sm">
                                                <User
                                                    size={16}
                                                    className="shrink-0 text-muted-foreground"
                                                />
                                                <div>
                                                    <p className="text-xs text-muted-foreground">
                                                        Participante
                                                    </p>
                                                    <p className="font-semibold text-foreground">
                                                        {
                                                            certificate.participant_name
                                                        }
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3 text-sm">
                                                <Calendar
                                                    size={16}
                                                    className="shrink-0 text-muted-foreground"
                                                />
                                                <div>
                                                    <p className="text-xs text-muted-foreground">
                                                        Evento
                                                    </p>
                                                    <p className="font-semibold text-foreground">
                                                        {
                                                            certificate.event_title
                                                        }
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {new Date(
                                                            certificate.event_date,
                                                        ).toLocaleDateString(
                                                            locale,
                                                            {
                                                                day: 'numeric',
                                                                month: 'long',
                                                                year: 'numeric',
                                                            },
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Verification code */}
                                        <div className="rounded-lg bg-muted/50 p-3">
                                            <p className="text-xs text-muted-foreground">
                                                Código de verificación
                                            </p>
                                            <p className="font-mono text-sm font-semibold text-foreground">
                                                {certificate.verification_code}
                                            </p>
                                        </div>

                                        {/* Generated date */}
                                        <p className="text-xs text-muted-foreground">
                                            Emitida el{' '}
                                            {new Date(
                                                certificate.generated_at,
                                            ).toLocaleDateString(locale, {
                                                day: 'numeric',
                                                month: 'long',
                                                year: 'numeric',
                                            })}
                                        </p>
                                    </div>
                                </Card>
                            </div>
                        )}

                        {/* Back link */}
                        <div className="mt-6 text-center">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <ArrowLeft size={14} />
                                Volver al inicio
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
