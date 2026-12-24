"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, Copy, Terminal } from "lucide-react";
import { installCommands } from "@/constants/install-commands";

export function Installer() {
  const [method, setMethod] = useState(installCommands[0]);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2200);
    return () => clearTimeout(timer);
  }, [status]);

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
        <label className="method">
          {method.label}
          <ChevronDown size={14} />
          <select
            aria-label="Installation method"
            value={method.id}
            onChange={(event) => {
              setMethod(installCommands[event.target.selectedIndex]);
              setStatus("");
            }}
          >
            {installCommands.map(({ id, label }) => (
              <option value={id} key={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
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
