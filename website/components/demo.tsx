"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Check,
  Eye,
  FileArchive,
  FileText,
  FolderInput,
  Image as Photo,
  Pause,
  Play,
  RotateCcw,
  Terminal,
  Undo2,
} from "lucide-react";
import { Mark } from "./brand";
import styles from "./demo.module.css";

const files = [
  {
    name: "summit.jpg",
    type: "JPEG image",
    folder: "Images",
    Icon: Photo,
    tone: "blue",
  },
  {
    name: "invoice.pdf",
    type: "PDF document",
    folder: "Documents",
    Icon: FileText,
    tone: "purple",
  },
  {
    name: "source.zip",
    type: "ZIP archive",
    folder: "Archives",
    Icon: FileArchive,
    tone: "gold",
  },
];

const steps = [
  {
    name: "Preview",
    Icon: Eye,
    command: "siftforge ~/Downloads",
    note: "3 moves planned. No files changed.",
  },
  {
    name: "Apply",
    Icon: FolderInput,
    command: "siftforge ~/Downloads --apply",
    note: "3 files organized. History saved locally.",
  },
  {
    name: "Undo",
    Icon: Undo2,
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

// Each stage occupies one unit of the timeline. Leave the last third for
// reading the result before the next command starts.
const stageSeconds = 3.8;
const stagger = 0.12;
const transit = 0.42;
function stageAt(time: number) {
  return Math.min(Math.floor(time), steps.length - 1);
}

function Connection({
  clock,
  row,
}: {
  clock: MotionValue<number>;
  row: number;
}) {
  const y = row * 50;
  const path = `M0 ${y} C30 ${y} 20 50 50 50 S70 ${y} 100 ${y}`;
  const offset = useTransform(clock, (time) => {
    const stage = stageAt(time);
    const fraction = Math.max(
      0,
      Math.min(1, (time - stage - row * stagger) / transit),
    );
    // A negative dash offset advances the highlight along the path.
    return String(0.12 - (stage === 2 ? 1 - fraction : fraction) * 1.12);
  });
  return (
    <g className={styles[files[row].tone]}>
      <path
        d={path}
        vectorEffect="non-scaling-stroke"
        strokeWidth="1.5"
        opacity=".42"
      />
      <motion.path
        d={path}
        pathLength="1"
        strokeDasharray="0.1 2"
        style={{ strokeDashoffset: offset }}
        strokeWidth="1.1"
        className={styles.pulse}
      />
    </g>
  );
}

export function Demo() {
  const panel = useRef<HTMLDivElement>(null);
  const visible = useInView(panel, { amount: 0.5 });
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(preference).matches,
    () => true,
  );
  const clock = useMotionValue(0);
  const progress = useTransform(clock, [0, steps.length], [0, 1]);
  const [stage, setStage] = useState(0);
  const [arrivals, setArrivals] = useState(0);
  // A new request restarts the tween even if two manual selections are consecutive.
  const [mode, setMode] = useState<
    "auto" | "playing" | "paused" | "ended" | { stopAt: number }
  >("auto");
  const playing =
    mode === "playing" ||
    typeof mode === "object" ||
    (mode === "auto" && !reduced);
  const step = steps[stage];

  useMotionValueEvent(clock, "change", (time) => {
    const current = stageAt(time);
    setStage(current);
    setArrivals(
      files.filter((_, row) => time - current >= transit + row * stagger)
        .length,
    );
  });

  useEffect(() => {
    if (!visible || !playing) return;
    const start = clock.get();
    const single = typeof mode === "object";
    const end = single ? mode.stopAt : steps.length;
    const playback = animate(clock, end, {
      duration: (end - start) * stageSeconds,
      ease: "linear",
      onComplete: () => setMode(single ? "paused" : "ended"),
    });
    return () => playback.stop();
  }, [clock, mode, playing, visible]);

  function choose(index: number) {
    const stopAt = index + 0.8;
    clock.jump(reduced ? stopAt : index);
    setMode(reduced ? "paused" : { stopAt });
  }

  function replay() {
    clock.jump(0);
    setMode("playing");
  }
  const finished =
    mode === "ended" ||
    (mode === "paused" &&
      stage === steps.length - 1 &&
      (reduced || arrivals === files.length));
  const Control = finished ? RotateCcw : playing ? Pause : Play;
  const complete = reduced || arrivals === files.length;

  return (
    <section id="demo" className="wrap section" aria-labelledby="demo-heading">
      <p className="eyebrow">Interactive demo</p>
      <h2 id="demo-heading">See order take shape.</h2>
      <div className={`panel ${styles.demo}`} ref={panel}>
        <div className={styles.controls}>
          {steps.map(({ name, Icon }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={stage === i}
              onClick={() => choose(i)}
            >
              <Icon size={16} />
              {name}
            </button>
          ))}
          <button
            type="button"
            aria-label={
              finished ? "Replay demo" : playing ? "Pause demo" : "Play demo"
            }
            onClick={() =>
              finished ? replay() : setMode(playing ? "paused" : "playing")
            }
          >
            <Control size={16} fill={finished ? "none" : "currentColor"} />
          </button>
          {!reduced && (
            <motion.div
              className={styles.progress}
              style={{ scaleX: progress }}
            />
          )}
        </div>
        <div className={styles.canvas}>
          <div className={styles.labels}>
            <span>~/Downloads</span>
            <span>Folders</span>
          </div>
          <div className={styles.map}>
            <svg
              className={styles.paths}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {files.map(({ name }, i) => (
                <Connection key={name} clock={clock} row={i} />
              ))}
            </svg>
            <div className={styles.forge} aria-hidden="true">
              <Mark id="demo-mark" />
            </div>
            {files.map(({ name, Icon, folder, type, tone }, i) => {
              const arrived = reduced || i < arrivals;
              const moved = stage === 1 ? arrived : stage === 2 && !arrived;
              return (
                <div className={`${styles.row} ${styles[tone]}`} key={name}>
                  <div className={styles.card} data-inactive={moved}>
                    <span className={styles.badge}>
                      <Icon size={20} />
                    </span>
                    <div>
                      <strong>{moved ? "Moved" : name}</strong>
                      <small>{stage === 2 && !moved ? "Restored" : type}</small>
                    </div>
                  </div>
                  <div className={styles.card} data-filled={moved}>
                    <span className={styles.folder} aria-hidden="true" />
                    <div>
                      <strong>{folder}</strong>
                      {moved && <small>{name}</small>}
                    </div>
                    {moved && <Check className={styles.check} size={16} />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className={styles.caption} aria-live="polite">
          <code>
            <Terminal size={17} />
            {step.command}
          </code>
          <span>
            {stage === 0 || complete
              ? step.note
              : stage === 1
                ? "Organizing files…"
                : "Restoring files…"}
          </span>
        </div>
      </div>
    </section>
  );
}
