"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown, Copy, Package, Terminal } from "lucide-react";
import { GitHub } from "./icons/github";
import { installCommands } from "@/constants/install-commands";

export function Installer() {
  const [selected, setSelected] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [above, setAbove] = useState(false);
  const picker = useRef<HTMLDivElement>(null);
  const method = installCommands[selected];
  const open = active !== null;
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2200);
    return () => clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!picker.current?.contains(event.target as Node)) setActive(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function show(index = selected) {
    const rect = picker.current!.getBoundingClientRect();
    setAbove(window.innerHeight - rect.bottom < 140 && rect.top > 140);
    setActive(index);
  }

  function choose(index: number) {
    setSelected(index);
    setStatus("");
    setActive(null);
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const last = installCommands.length - 1;
    switch (event.key) {
      case "ArrowDown":
        show(open ? Math.min(active + 1, last) : selected);
        break;
      case "ArrowUp":
        show(open ? Math.max(active - 1, 0) : selected);
        break;
      case "Home":
        show(0);
        break;
      case "End":
        show(last);
        break;
      case "Escape":
        setActive(null);
        break;
      case "Enter":
      case " ":
        if (open) choose(active);
        else show();
        break;
      default: {
        const index = installCommands.findIndex(
          ({ label }) => label[0].toLowerCase() === event.key.toLowerCase(),
        );
        if (index < 0) return;
        show(index);
      }
    }
    event.preventDefault();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(method.command);
      setStatus("Copied");
    } catch {
      setStatus("Select the command to copy manually");
    }
  }

  return (
    <div className="installer" id="install">
      <div className="command">
        <div className="method-picker" ref={picker}>
          <button
            type="button"
            className="method"
            role="combobox"
            aria-label="Installation method"
            aria-expanded={open}
            aria-controls="install-options"
            aria-activedescendant={
              open ? "install-" + installCommands[active].id : undefined
            }
            onKeyDown={handleKey}
            onBlur={() => setActive(null)}
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              if (open) setActive(null);
              else show();
            }}
          >
            {method.label}
            <ChevronDown size={14} />
          </button>
          <ul
            id="install-options"
            role="listbox"
            aria-label="Installation method"
            className="method-options"
            hidden={!open}
            data-above={above}
            onMouseDown={(event) => event.preventDefault()}
          >
            {installCommands.map(({ id, label }, index) => (
              <li
                id={"install-" + id}
                key={id}
                role="option"
                aria-selected={index === selected}
                data-active={index === active}
                onPointerMove={() => setActive(index)}
                onClick={() => choose(index)}
              >
                {id === "cargo" ? (
                  <Package size={17} />
                ) : (
                  <GitHub width={17} aria-hidden />
                )}
                {label}
                {index === selected && <Check size={16} className="ml-auto" />}
              </li>
            ))}
          </ul>
        </div>
        <Terminal className="prompt shrink-0" size={17} aria-hidden />
        <code>{method.command}</code>
        <button
          type="button"
          className="icon-button"
          onClick={copy}
          aria-label="Copy install command"
          title="Copy install command"
        >
          {status === "Copied" ? (
            <Check className="accent" size={18} />
          ) : (
            <Copy size={17} />
          )}
        </button>
      </div>
      <span role="status">{status}</span>
    </div>
  );
}
