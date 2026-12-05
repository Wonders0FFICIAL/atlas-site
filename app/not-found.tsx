import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WindowChrome } from "@/components/mock/Primitives";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found – Atlas",
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden="true" />
        <div className="section relative flex min-h-screen flex-col items-center justify-center py-28 text-center">
          <p className="kicker text-accent">[ Error 404 ]</p>
          <p className="display mt-4 bg-gradient-to-b from-accent to-accent/10 bg-clip-text text-[9rem] leading-none text-transparent sm:text-[15rem]" aria-hidden="true">404</p>
          <h1 className="display text-3xl font-semibold sm:text-5xl">This message never arrived.</h1>
          <p className="mt-4 max-w-md text-muted">The page you asked for does not exist, or it has moved.</p>
          <div className="panel mt-10 w-full max-w-md overflow-hidden text-left">
            <WindowChrome title="router.log" />
            <div className="space-y-1 p-4 font-mono text-[12px]">
              <p className="text-muted">looking up requested page</p>
              <p className="text-diff">- no channel with that name</p>
              <p className="text-mint">+ route home is open</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={links.home} className="btn-pill">Back to home</a>
            <a href={links.contact} className="btn-ghost">Contact us</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
