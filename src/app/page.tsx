import { ScrollProgress } from "@/components/scroll-progress";
import { Header } from "@/components/header";
import { Now } from "@/components/now";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />

      <main className="mx-auto max-w-3xl px-6 pb-16">
        <Now />
        <About />
        <Experience />
        <Projects />

        <footer className="border-t border-line pt-6">
          <p className="mb-3 max-w-md text-sm italic text-faint">
            Do the work well. The rest takes care of itself.
          </p>
          <p className="font-mono text-xs text-faint">
            {siteConfig.name} · {new Date().getFullYear()} · Pune, India
          </p>
        </footer>
      </main>
    </>
  );
}
