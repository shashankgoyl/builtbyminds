import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pt-40 pb-24">
      <div className="bg-grid absolute inset-0" aria-hidden /><div className="aurora absolute inset-0" aria-hidden />
      <Container className="relative text-center">
        <p className="font-mono text-sm text-lime">404 · route not built (yet)</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-7xl">This page doesn&apos;t exist.</h1>
        <p className="mx-auto mt-5 max-w-md text-mist">But if you need it to, we can build it.</p>
        <div className="mt-9 flex justify-center gap-3"><Link href="/" className="btn-primary">Back home</Link><Link href="/contact/" className="btn-ghost">Start a project</Link></div>
      </Container>
    </section>
  );
}
