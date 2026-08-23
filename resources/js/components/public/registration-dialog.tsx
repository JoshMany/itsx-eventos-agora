import { useForm } from '@inertiajs/react';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { store } from '@/actions/App/Http/Controllers/Participants/ParticipantRegistrationController';

interface Props {
    eventId: number;
    eventTitle: string;
    onClose: () => void;
}

const participantTypes = [
    { value: 'student', label: 'Estudiante' },
    { value: 'staff', label: 'Personal ITSX' },
    { value: 'external', label: 'Externo' },
] as const;

export default function RegistrationDialog({
    eventId,
    eventTitle,
    onClose,
}: Props) {
    const [success, setSuccess] = useState(false);
    const dialogRef = useRef<HTMLDivElement>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        type: 'student' as string,
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        student_number: '',
        institution: '',
        event_id: eventId,
    });

    // Close on Escape
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, [onClose]);

    // Close on backdrop click
    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === dialogRef.current) onClose();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(store.url(), {
            onSuccess: () => setSuccess(true),
            preserveScroll: true,
        });
    };

    return (
        <div
            ref={dialogRef}
            onClick={handleBackdropClick}
            className="fixed inset-0 z-50 flex animate-in items-center justify-center bg-black/50 p-4 backdrop-blur-sm duration-200 fade-in"
        >
            <div className="relative w-full max-w-md animate-in overflow-hidden rounded-2xl border border-border bg-card shadow-2xl duration-200 zoom-in-95">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label="Cerrar"
                >
                    <X size={18} />
                </button>

                {success ? (
                    /* Success state */
                    <div className="flex flex-col items-center p-8 pt-12 text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 dark:bg-green-950">
                            <CheckCircle
                                size={32}
                                className="text-green-600 dark:text-green-400"
                            />
                        </div>
                        <h2 className="text-xl font-semibold text-foreground">
                            ¡Registro confirmado!
                        </h2>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Te has registrado exitosamente a{' '}
                            <span className="font-medium text-foreground">
                                {eventTitle}
                            </span>
                            .
                        </p>
                        <div className="mt-6 w-full rounded-xl border border-border bg-muted/30 p-4 text-left">
                            <p className="text-xs font-medium text-muted-foreground">
                                Te enviamos un correo con:
                            </p>
                            <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                                <li className="flex items-center gap-2">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#001e38]/10 text-[10px] dark:bg-[#dcc355]/10">
                                        📧
                                    </span>
                                    Detalles del evento
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#001e38]/10 text-[10px] dark:bg-[#dcc355]/10">
                                        🔗
                                    </span>
                                    Acceso a tu espacio personal
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#001e38]/10 text-[10px] dark:bg-[#dcc355]/10">
                                        📱
                                    </span>
                                    Código QR para tu check-in
                                </li>
                            </ul>
                        </div>
                        <button
                            onClick={onClose}
                            className="mt-6 w-full rounded-lg bg-[#001e38] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#001e38]/90 dark:bg-[#dcc355] dark:text-[#001e38] dark:hover:bg-[#dcc355]/90"
                        >
                            Entendido
                        </button>
                    </div>
                ) : (
                    /* Form */
                    <div className="p-6 pt-12">
                        <div className="mb-6 text-center">
                            <h2 className="text-lg font-semibold text-foreground">
                                Regístrate al evento
                            </h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Completa tus datos para participar en{' '}
                                <span className="font-medium text-foreground">
                                    {eventTitle}
                                </span>
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Type */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-foreground">
                                    Tipo de participante
                                </label>
                                <select
                                    value={data.type}
                                    onChange={(e) =>
                                        setData('type', e.target.value)
                                    }
                                    className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm transition-colors outline-none focus:border-[#001e38] focus:ring-2 focus:ring-[#001e38]/10 dark:focus:border-[#dcc355]"
                                >
                                    {participantTypes.map((t) => (
                                        <option key={t.value} value={t.value}>
                                            {t.label}
                                        </option>
                                    ))}
                                </select>
                                {errors.type && (
                                    <p className="text-xs text-red-500">
                                        {errors.type}
                                    </p>
                                )}
                            </div>

                            {/* Name */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-foreground">
                                        Nombre(s)
                                    </label>
                                    <input
                                        type="text"
                                        value={data.first_name}
                                        onChange={(e) =>
                                            setData(
                                                'first_name',
                                                e.target.value,
                                            )
                                        }
                                        required
                                        placeholder="Juan"
                                        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm transition-colors outline-none focus:border-[#001e38] focus:ring-2 focus:ring-[#001e38]/10 dark:focus:border-[#dcc355]"
                                    />
                                    {errors.first_name && (
                                        <p className="text-xs text-red-500">
                                            {errors.first_name}
                                        </p>
                                    )}
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-foreground">
                                        Apellido(s)
                                    </label>
                                    <input
                                        type="text"
                                        value={data.last_name}
                                        onChange={(e) =>
                                            setData('last_name', e.target.value)
                                        }
                                        required
                                        placeholder="Pérez"
                                        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm transition-colors outline-none focus:border-[#001e38] focus:ring-2 focus:ring-[#001e38]/10 dark:focus:border-[#dcc355]"
                                    />
                                    {errors.last_name && (
                                        <p className="text-xs text-red-500">
                                            {errors.last_name}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Email */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-foreground">
                                    Correo electrónico
                                </label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                    required
                                    placeholder="tu@correo.com"
                                    className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm transition-colors outline-none focus:border-[#001e38] focus:ring-2 focus:ring-[#001e38]/10 dark:focus:border-[#dcc355]"
                                />
                                {errors.email && (
                                    <p className="text-xs text-red-500">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Conditional fields */}
                            {data.type === 'student' && (
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-foreground">
                                        Número de control
                                    </label>
                                    <input
                                        type="text"
                                        value={data.student_number}
                                        onChange={(e) =>
                                            setData(
                                                'student_number',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="177O00636"
                                        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm transition-colors outline-none focus:border-[#001e38] focus:ring-2 focus:ring-[#001e38]/10 dark:focus:border-[#dcc355]"
                                    />
                                </div>
                            )}

                            {/* Phone (optional) */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-foreground">
                                    Teléfono{' '}
                                    <span className="text-muted-foreground">
                                        (opcional)
                                    </span>
                                </label>
                                <input
                                    type="tel"
                                    value={data.phone}
                                    onChange={(e) =>
                                        setData('phone', e.target.value)
                                    }
                                    placeholder="2281234567"
                                    className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm transition-colors outline-none focus:border-[#001e38] focus:ring-2 focus:ring-[#001e38]/10 dark:focus:border-[#dcc355]"
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#001e38] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#001e38]/90 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#dcc355] dark:text-[#001e38] dark:hover:bg-[#dcc355]/90"
                            >
                                {processing && (
                                    <Loader2
                                        size={16}
                                        className="animate-spin"
                                    />
                                )}
                                {processing
                                    ? 'Registrando...'
                                    : 'Confirmar registro'}
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
}
