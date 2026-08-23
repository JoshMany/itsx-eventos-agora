import { useForm } from '@inertiajs/react';
import { X, Mail, ShieldCheck, Loader2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { store } from '@/actions/App/Http/Controllers/Auth/MagicLinkController';

interface Props {
    eventSlug: string;
    onClose: () => void;
}

export default function LoginDialog({ eventSlug, onClose }: Props) {
    const [sent, setSent] = useState(false);
    const dialogRef = useRef<HTMLDivElement>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
    });

    // Close on Escape
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, [onClose]);

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === dialogRef.current) onClose();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(store.url(), {
            onSuccess: () => setSent(true),
            preserveScroll: true,
        });
    };

    return (
        <div
            ref={dialogRef}
            onClick={handleBackdropClick}
            className="fixed inset-0 z-50 flex animate-in items-center justify-center bg-black/50 p-4 backdrop-blur-sm duration-200 fade-in"
        >
            <div className="relative w-full max-w-sm animate-in overflow-hidden rounded-2xl border border-border bg-card shadow-2xl duration-200 zoom-in-95">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label="Cerrar"
                >
                    <X size={18} />
                </button>

                <div className="p-6 pt-12">
                    {sent ? (
                        <div className="flex flex-col items-center text-center">
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 dark:bg-green-950">
                                <ShieldCheck
                                    size={24}
                                    className="text-green-600 dark:text-green-400"
                                />
                            </div>
                            <h2 className="text-lg font-semibold text-foreground">
                                ¡Enlace enviado!
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Revisa tu bandeja de entrada. Te enviamos un
                                enlace seguro para acceder a tu cuenta.
                            </p>
                            <p className="mt-3 text-xs text-muted-foreground">
                                Serás redirigido de vuelta al evento después de
                                iniciar sesión.
                            </p>
                            <button
                                onClick={onClose}
                                className="mt-6 w-full rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                            >
                                Entendido
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="mb-6 text-center">
                                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#001e38]/5 dark:bg-[#dcc355]/10">
                                    <Mail
                                        size={24}
                                        className="text-[#001e38] dark:text-[#dcc355]"
                                    />
                                </div>
                                <h2 className="text-lg font-semibold text-foreground">
                                    Accede a tu cuenta
                                </h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Te enviaremos un enlace seguro a tu correo.
                                    Sin contraseñas.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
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
                                        autoFocus
                                        placeholder="tu@correo.com"
                                        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm transition-colors outline-none focus:border-[#001e38] focus:ring-2 focus:ring-[#001e38]/10 dark:focus:border-[#dcc355]"
                                    />
                                    {errors.email && (
                                        <p className="text-xs text-red-500">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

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
                                        ? 'Enviando...'
                                        : 'Enviar enlace de acceso'}
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
