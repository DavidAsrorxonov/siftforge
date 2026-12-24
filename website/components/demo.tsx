"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useInView, motion } from "framer-motion";
import {
  ArrowRight,
  FileArchive,
  FileImage,
  FileText,
  Folder,
  Pause,
  Play,
  RotateCcw,
  Terminal,
} from "lucide-react";

const files = [
  { name: "summit.jpg", folder: "Images", Icon: FileImage },
  { name: "invoice.pdf", folder: "Documents", Icon: FileText },
  { name: "source.zip", folder: "Archives", Icon: FileArchive },
];
const steps = [
  {
    name: "Preview",
    command: "siftforge ~/Downloads",
    note: "3 moves planned. Your files stay in place.",
  },
  {
    name: "Apply",
    command: "siftforge ~/Downloads --apply",
    note: "3 files organized. History saved locally.",
  },
  {
    name: "Undo",
    command: "siftforge undo",
    note: "3 files restored to Downloads.",
  },
];

const preference = "(prefers-reduced-motion: reduce)";

function subscribeMotion(notify: () => void) {
  const query = window.matchMedia(preference);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

export function Demo() {
  const panel = useRef<HTMLDivElement>(null);
  const visible = useInView(panel, { amount: 0.5 });
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(preference).matches,
    () => true,
  );
  const [index, setIndex] = useState(0);
  const [playback, setPlayback] = useState<"auto" | "playing" | "paused">(
    "auto",
  );
  const playing = playback === "auto" ? !reduced : playback === "playing";
  const done = index === steps.length - 1;
  const applied = index === 1;
  const step = steps[index];

  useEffect(() => {
    if (!playing || !visible || done) return;
    const timer = setTimeout(() => setIndex(index + 1), 3200);
    return () => clearTimeout(timer);
  }, [playing, visible, done, index]);

  function toggle() {
    if (done) {
      setIndex(0);
      setPlayback("playing");
    } else {
      setPlayback(playing ? "paused" : "playing");
    }
  }
  const action = done ? "Replay" : playing ? "Pause" : "Play";
  const Control = done ? RotateCcw : playing ? Pause : Play;

  return (
    <section id="demo" className="wrap section" aria-labelledby="demo-heading">
      <p className="eyebrow">Interactive demo</p>
      <h2 id="demo-heading">See order take shape.</h2>
      <div className="demo panel" ref={panel}>
        <div className="demo-tools flex items-center">
          {steps.map(({ name }, i) => (
            <button
              type="button"
              key={name}
              aria-pressed={i === index}
              onClick={() => {
                setPlayback("paused");
                setIndex(i);
              }}
            >
              <span>0{i + 1}</span>
              {name}
            </button>
          ))}
          <button
            type="button"
            className="icon-button ml-auto"
            aria-label={action + " demo"}
            title={action}
            onClick={toggle}
          >
            <Control size={16} />
          </button>
        </div>
        <div className="demo-body">
          <div className="columns">
            <span>~/Downloads</span>
            <span>Destination</span>
          </div>
          {files.map(({ name, folder, Icon }, i) => (
            <div key={name} className="file-row">
              <div className="slot" />
              <div className="route">
                {index === 0 && <ArrowRight size={16} />}
              </div>
              <div className="slot destination">
                <Folder size={17} />
                {folder}
              </div>
              <motion.div
                className="file"
                initial={false}
                animate={{ x: applied ? "150%" : "0%" }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : {
                        delay: i * 0.1,
                        duration: 0.65,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
              >
                <Icon size={18} />
                {name}
              </motion.div>
            </div>
          ))}
        </div>
        <div className="demo-caption" aria-live="polite">
          <code>
            <Terminal size={17} />
            {step.command}
          </code>
          <span>{step.note}</span>
        </div>
      </div>
    </section>
  );
}
