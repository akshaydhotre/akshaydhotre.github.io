import { ScrollProgress } from "@/components/scroll-progress";
import { Logo } from "@/components/logo";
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

        <footer className="flex flex-col items-center border-t border-line pt-14 text-center">
          <Logo className="h-14 w-14 text-ink" />
          <p lang="sa" className="mt-6 text-lg text-ink">
            कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।
          </p>
          <p className="mt-1 text-sm italic text-soft">
            Do the work well. The rest takes care of itself.
          </p>
          <p className="mt-1 text-xs text-soft">Bhagavad Gita 2.47</p>
          <p className="mt-10 font-mono text-xs text-faint">
            {siteConfig.name} · {new Date().getFullYear()} · Pune, India
          </p>
        </footer>
      </main>
    </>
  );
}
