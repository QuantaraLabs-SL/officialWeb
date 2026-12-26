"use client";

import { Pause, Play } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const inputs = [
  ["Orders", "WhatsApp, PDFs, POS"],
  ["Customers", "Calls, email, walk-ins"],
  ["Inventory", "Spreadsheets, stock cards"],
  ["Reporting", "Manual daily tallies"],
] as const;

const core = [
  {
    title: "Structured intake",
    text: "Capture & validate details",
    explain:
      "Orders and enquiries enter a shared intake process with validation.",
  },
  {
    title: "Automated routing",
    text: "Assign tasks & reserve stock",
    explain: "Approved rules route work to the right person and system.",
  },
  {
    title: "System sync",
    text: "CRM, accounting & alerts",
    explain:
      "Connected tools exchange approved updates, keeping records consistent.",
  },
] as const;

const outputs = [
  ["Order visibility", "Track dispatch"],
  ["Stock visibility", "Branch stock records"],
  ["Owner clarity", "Daily operational view"],
] as const;

type Phase =
  | "idle"
  | "inputs"
  | "signals"
  | "intake"
  | "routing"
  | "sync"
  | "outputs"
  | "reset";

type Step = { phase: Phase; ms: number; selected?: number };

const DESKTOP_SEQUENCE: Step[] = [
  { phase: "inputs", ms: 900 },
  { phase: "signals", ms: 1100 },
  { phase: "intake", ms: 1000, selected: 0 },
  { phase: "routing", ms: 1100, selected: 1 },
  { phase: "sync", ms: 1100, selected: 2 },
  { phase: "outputs", ms: 1400 },
  { phase: "reset", ms: 700, selected: 0 },
];

const MOBILE_SEQUENCE: Step[] = [
  { phase: "inputs", ms: 800 },
  { phase: "signals", ms: 900 },
  { phase: "intake", ms: 900, selected: 0 },
  { phase: "routing", ms: 900, selected: 1 },
  { phase: "sync", ms: 900, selected: 2 },
  { phase: "outputs", ms: 1100 },
  { phase: "reset", ms: 600, selected: 0 },
];

type Wire = {
  id: string;
  d: string;
  kind: "in" | "out" | "flow";
};

function subscribeMedia(query: string, onStoreChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function useMedia(query: string, serverValue: boolean) {
  return useSyncExternalStore(
    (onStoreChange) => subscribeMedia(query, onStoreChange),
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

function elbow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  vertical = false,
) {
  if (vertical) {
    const mid = (y1 + y2) / 2;
    return `M ${x1} ${y1} L ${x1} ${mid} L ${x2} ${mid} L ${x2} ${y2}`;
  }
  const mid = (x1 + x2) / 2;
  return `M ${x1} ${y1} L ${mid} ${y1} L ${mid} ${y2} L ${x2} ${y2}`;
}

export default function WorkflowDiagram() {
  const pauseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [userPaused, setUserPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [wires, setWires] = useState<Wire[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)", true);
  const mobile = useMedia("(max-width: 960px)", false);
  const live = !reducedMotion && inView && tabVisible && !userPaused && !manual;

  const measure = useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const box = grid.getBoundingClientRect();
    const next: Wire[] = [];
    const coreEl = grid.querySelector<HTMLElement>(".core");
    const inputNodes = [
      ...grid.querySelectorAll<HTMLElement>(".input-node"),
    ];
    const outputNodes = [
      ...grid.querySelectorAll<HTMLElement>(".output-node"),
    ];
    if (!coreEl || box.width === 0) return;

    const rel = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return {
        left: r.left - box.left,
        right: r.right - box.left,
        top: r.top - box.top,
        bottom: r.bottom - box.top,
        cx: r.left - box.left + r.width / 2,
        cy: r.top - box.top + r.height / 2,
      };
    };

    const coreBox = rel(coreEl);
    if (mobile) {
      const firstInput = inputNodes[0];
      const lastInput = inputNodes[inputNodes.length - 1];
      const firstOutput = outputNodes[0];
      if (firstInput && lastInput && firstOutput) {
        const inputsBox = {
          cx:
            (rel(firstInput).left + rel(lastInput).right) / 2,
          bottom: Math.max(...inputNodes.map((n) => rel(n).bottom)),
        };
        next.push({
          id: "flow-in",
          kind: "flow",
          d: elbow(inputsBox.cx, inputsBox.bottom, coreBox.cx, coreBox.top, true),
        });
        next.push({
          id: "flow-out",
          kind: "flow",
          d: elbow(
            coreBox.cx,
            coreBox.bottom,
            rel(firstOutput).cx,
            rel(firstOutput).top,
            true,
          ),
        });
      }
    } else {
      inputNodes.forEach((node, i) => {
        const n = rel(node);
        next.push({
          id: "in-" + i,
          kind: "in",
          d: elbow(n.right, n.cy, coreBox.left, coreBox.cy),
        });
      });
      outputNodes.forEach((node, i) => {
        const n = rel(node);
        next.push({
          id: "out-" + i,
          kind: "out",
          d: elbow(coreBox.right, coreBox.cy, n.left, n.cy),
        });
      });
    }

    setSize({ w: box.width, h: box.height });
    setWires(next);
  }, [mobile]);

  useEffect(() => {
    measure();
    const grid = gridRef.current;
    if (!grid) return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(grid);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabVisible(document.visibilityState === "visible");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!live) return;
    const sequence = mobile ? MOBILE_SEQUENCE : DESKTOP_SEQUENCE;
    let index = 0;
    let timer = 0;
    const tick = () => {
      const step = sequence[index];
      setPhase(step.phase);
      if (step.selected !== undefined) setSelected(step.selected);
      timer = window.setTimeout(() => {
        index = (index + 1) % sequence.length;
        tick();
      }, step.ms);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [live, mobile]);

  function chooseStep(index: number) {
    setManual(true);
    setUserPaused(true);
    setPhase("idle");
    setSelected(index);
  }

  function togglePlayback() {
    if (userPaused || manual) {
      setManual(false);
      setUserPaused(false);
      return;
    }
    setUserPaused(true);
  }

  const paused = userPaused || manual;
  const showPackets =
    !reducedMotion && (phase === "signals" || phase === "outputs");
  const inputActive = phase === "inputs" || phase === "signals";
  const outputActive = phase === "outputs";

  return (
    <div
      ref={rootRef}
      className="diagram"
      data-phase={phase}
      data-paused={paused ? "true" : "false"}
      data-wired={size.w > 0 ? "true" : "false"}
      aria-label="Illustrative connected business workflow"
    >
      <div className="diagram-head">
        <span>Operational workflow model</span>
        <div className="diagram-head-tools">
          <span className="diagram-flow-label">Inputs → Core → Visibility</span>
          <button
            type="button"
            className="diagram-pause"
            id={pauseId}
            aria-pressed={paused}
            onClick={togglePlayback}
          >
            {paused ? (
              <Play size={14} aria-hidden="true" />
            ) : (
              <Pause size={14} aria-hidden="true" />
            )}
            {paused ? "Play motion" : "Pause motion"}
          </button>
        </div>
      </div>
      <div className="diagram-grid" ref={gridRef}>
        {size.w > 0 && (
          <svg
            className="diagram-wires"
            viewBox={`0 0 ${size.w} ${size.h}`}
            width={size.w}
            height={size.h}
            aria-hidden="true"
          >
            {wires.map((wire) => (
              <path
                key={wire.id}
                d={wire.d}
                className={
                  "diagram-wire" +
                  (wire.kind === "in" && inputActive ? " is-active" : "") +
                  (wire.kind === "out" && outputActive ? " is-active" : "") +
                  (wire.kind === "flow" && (inputActive || outputActive)
                    ? " is-active"
                    : "")
                }
              />
            ))}
            {showPackets &&
              wires
                .filter((wire) =>
                  phase === "signals"
                    ? wire.kind !== "out"
                    : wire.kind !== "in",
                )
                .map((wire, i) => (
                  <circle
                    key={phase + wire.id}
                    r={mobile ? 3 : 3.5}
                    className={
                      "diagram-packet" +
                      (phase === "outputs" || wire.kind === "flow"
                        ? " is-out"
                        : "")
                    }
                    style={{
                      offsetPath: `path("${wire.d}")`,
                      animationDelay: mobile ? "0ms" : `${i * 90}ms`,
                    }}
                  />
                ))}
          </svg>
        )}
        <div className="diagram-col diagram-inputs">
          <span className="mono">Fragmented inputs</span>
          {inputs.map(([title, detail]) => (
            <div
              className={"node input-node" + (inputActive ? " is-active" : "")}
              key={title}
            >
              <b>{title}</b>
              <span>{detail}</span>
            </div>
          ))}
        </div>
        <div className="diagram-col diagram-core-col">
          <span className="mono">Coordinated workflow</span>
          <div
            className={
              "core" +
              (phase === "intake" ||
              phase === "routing" ||
              phase === "sync"
                ? " is-active"
                : "")
            }
          >
            <div className="core-title">Quantara workflow core</div>
            {core.map((step, i) => (
              <button
                key={step.title}
                className="node"
                type="button"
                data-ui-align="start"
                aria-pressed={selected === i}
                onClick={() => chooseStep(i)}
              >
                <b>
                  {i + 1}. {step.title}
                </b>
                <span>{step.text}</span>
              </button>
            ))}
            <div className="mono">Shared operational record</div>
          </div>
        </div>
        <div className="diagram-col diagram-outputs">
          <span className="mono">Connected outputs</span>
          {outputs.map(([title, detail]) => (
            <div
              className={
                "node output-node" + (outputActive ? " is-active" : "")
              }
              key={title}
            >
              <b>{title}</b>
              <span>{detail}</span>
            </div>
          ))}
        </div>
      </div>
      <div
        className="diagram-foot"
        aria-live={manual ? "polite" : "off"}
      >
        {core[selected].explain}
      </div>
    </div>
  );
}
