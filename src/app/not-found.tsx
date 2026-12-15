import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-gutter-md bg-surface px-gutter-md text-center">
      <p className="font-mono text-mono-md text-primary">404</p>
      <h1 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
        Esta página no está en el menú
      </h1>
      <p className="max-w-prose font-body text-body-md text-on-surface-variant">
        Pero el masato de arroz casero sí. Vuelve al inicio para ver las
        presentaciones y armar tu pedido por WhatsApp.
      </p>
      <Link
        href="/"
        className="mt-gutter-sm inline-flex items-center justify-center rounded-full bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors duration-150 hover:bg-primary-container"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
