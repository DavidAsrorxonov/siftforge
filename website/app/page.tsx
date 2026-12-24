import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Mark, Flow } from "@/components/brand";
import { Installer } from "@/components/installer";
import { Demo } from "@/components/demo";
import { Features } from "@/components/features";
import { GitHub } from "@/components/icons/github";
import { repository, docs, siteLinks } from "@/constants/site-links";

export default function Home() {
  return (
    <div id="top">
      <Navigation />
      <main>
        <section className="hero">
          <div className="art">
            <Flow />
            <Mark hero />
          </div>
          <h1>
            Forge order
            <br />
            <span>from clutter</span>
            <em>.</em>
          </h1>
          <p>
            A safe, reversible file organizer for your terminal.
            <br className="hidden sm:block" /> Preview every move. Undo with one
            command.
          </p>
          <Installer />
          <div className="hero-links">
            <a href={repository}>
              <GitHub width={17} />
              View on GitHub
            </a>
            <a href={docs}>
              Read the docs <ArrowUpRight size={16} />
            </a>
          </div>
          <a
            className="scroll-cue"
            href="#demo"
            aria-label="See the interactive demo"
          >
            <ArrowDown size={20} />
          </a>
        </section>
        <Demo />
        <Features />
        <section className="closing section">
          <h2>Ready to get organized?</h2>
          <a className="button" href="#install">
            Install SiftForge <ArrowUpRight size={17} />
          </a>
        </section>
      </main>
      <footer className="wrap">
        <a href="#top" className="brand">
          SiftForge
        </a>
        {siteLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </footer>
    </div>
  );
}
