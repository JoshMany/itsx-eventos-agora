import { Head } from '@inertiajs/react';
import NavBar from '@/components/landing/NavBar';
import Footer from '@/components/landing/footer';

export default function PublicAbout() {
    return (
        <>
            <Head title="Acerca de" />
            <div className="min-h-screen bg-background">
                <NavBar />
                <main className="pt-24 pb-20">
                    <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-10">
                        {/* Hero */}
                        <div className="mb-16 text-center">
                            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#001e38] dark:bg-[#dcc355]">
                                <span className="text-2xl font-bold text-white dark:text-[#001e38]">
                                    A
                                </span>
                            </div>
                            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                                ÁGORA
                            </h1>
                            <p className="mt-3 text-lg text-muted-foreground">
                                Plataforma Institucional de Eventos y
                                Actividades
                            </p>
                            <p className="text-sm font-medium text-[#001e38] dark:text-[#dcc355]">
                                Instituto Tecnológico Superior de Xalapa
                            </p>
                        </div>

                        {/* About sections */}
                        <div className="space-y-16">
                            <section>
                                <h2 className="mb-4 text-xl font-semibold text-foreground">
                                    ¿Qué es ÁGORA?
                                </h2>
                                <div className="prose prose-gray dark:prose-invert max-w-none space-y-4">
                                    <p className="leading-relaxed text-muted-foreground">
                                        ÁGORA es la plataforma oficial del
                                        Instituto Tecnológico Superior de Xalapa
                                        para la gestión integral de eventos
                                        institucionales, académicos, culturales,
                                        deportivos y profesionales.
                                    </p>
                                    <p className="leading-relaxed text-muted-foreground">
                                        Nuestra misión es centralizar el ciclo
                                        de vida completo de los eventos: desde
                                        su creación y difusión, pasando por el
                                        registro de participantes y el control
                                        de asistencia, hasta la generación y
                                        validación de constancias oficiales.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <h2 className="mb-4 text-xl font-semibold text-foreground">
                                    ¿A quién sirve?
                                </h2>
                                <div className="grid gap-6 sm:grid-cols-3">
                                    {[
                                        {
                                            title: 'Estudiantes',
                                            desc: 'Descubre eventos, regístrate fácilmente, lleva el control de tu participación y descarga tus constancias oficiales.',
                                        },
                                        {
                                            title: 'Docentes y Personal',
                                            desc: 'Organiza eventos académicos, da seguimiento a la asistencia y genera certificaciones para los participantes.',
                                        },
                                        {
                                            title: 'Público Externo',
                                            desc: 'Participa en eventos abiertos a la comunidad, verifica constancias y mantente al tanto de las actividades del ITSX.',
                                        },
                                    ].map((item) => (
                                        <div
                                            key={item.title}
                                            className="rounded-xl border border-border bg-card p-5"
                                        >
                                            <h3 className="text-sm font-semibold text-foreground">
                                                {item.title}
                                            </h3>
                                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                                {item.desc}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <h2 className="mb-4 text-xl font-semibold text-foreground">
                                    Características
                                </h2>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    {[
                                        {
                                            title: 'Registro simplificado',
                                            desc: 'Regístrate a cualquier evento en segundos, sin necesidad de crear una cuenta.',
                                        },
                                        {
                                            title: 'Acceso sin contraseña',
                                            desc: 'Usa tu correo electrónico para acceder a tu espacio personal mediante un enlace seguro.',
                                        },
                                        {
                                            title: 'Constancias verificables',
                                            desc: 'Cada constancia incluye un folio único y código QR para validación en línea.',
                                        },
                                        {
                                            title: 'Control de asistencia',
                                            desc: 'Registro de check-in digital para acreditar tu participación en tiempo real.',
                                        },
                                    ].map((item) => (
                                        <div
                                            key={item.title}
                                            className="flex gap-3 rounded-xl border border-border bg-card p-4"
                                        >
                                            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#001e38]/10 dark:bg-[#dcc355]/10">
                                                <span className="text-[10px] font-bold text-[#001e38] dark:text-[#dcc355]">
                                                    ✓
                                                </span>
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-semibold text-foreground">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-1 text-sm text-muted-foreground">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className="rounded-2xl border border-border bg-card p-8 text-center">
                                <h2 className="text-xl font-semibold text-foreground">
                                    ITSX — Instituto Tecnológico Superior de
                                    Xalapa
                                </h2>
                                <p className="mt-3 leading-relaxed text-muted-foreground">
                                    El ITSX es una institución pública de
                                    educación superior comprometida con la
                                    formación integral de profesionistas, la
                                    investigación y la vinculación con la
                                    sociedad. ÁGORA es parte de nuestro
                                    compromiso con la innovación y la excelencia
                                    académica.
                                </p>
                            </section>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        </>
    );
}
