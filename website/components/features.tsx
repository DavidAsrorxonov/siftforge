import {
  ArrowRight,
  Check,
  FileText,
  Folder,
  History,
  Undo2,
} from "lucide-react";

export function Features() {
  return (
    <section className="wrap section" aria-labelledby="feature-heading">
      <p className="eyebrow">Built for safety</p>
      <h2 id="feature-heading">You control every move.</h2>
      <div className="features">
        <article className="panel">
          <div className="sketch" aria-hidden>
            <span>
              <FileText />
              notes.pdf
            </span>
            <ArrowRight />
            <span>
              <Folder />
              Documents
            </span>
          </div>
          <h3>Preview first</h3>
          <p>
            See every proposed move before you commit. Files only move when you
            add <code>--apply</code>.
          </p>
        </article>
        <article className="panel">
          <div className="sketch stack" aria-hidden>
            <span>report.pdf</span>
            <span>
              report (1).pdf <Check />
            </span>
          </div>
          <h3>Never overwrite</h3>
          <p>
            If a name is taken, SiftForge adds a number and keeps both files
            intact.
          </p>
        </article>
        <article className="panel">
          <div className="sketch" aria-hidden>
            <History />
            <span>
              <Undo2 />
              siftforge undo
            </span>
          </div>
          <h3>Undo locally</h3>
          <p>
            History stays on your machine. Restore the latest move without
            overwriting new files.
          </p>
        </article>
        <article className="panel">
          <div className="sketch" aria-hidden>
            <pre>
              <b>categories:</b>
              {"\n  Screenshots:\n    filename_starts_with: [Screenshot]"}
            </pre>
          </div>
          <h3>Your rules</h3>
          <p>
            Define folders in YAML and sort files by extension, prefix, or a
            word in the filename.
          </p>
        </article>
      </div>
    </section>
  );
}
