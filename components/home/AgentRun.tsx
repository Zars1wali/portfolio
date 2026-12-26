"use client";

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

/**
 * The hero panel: a replay of how Rabta AI handles a WhatsApp message.
 *
 * Node and tool names are the real ones from the Rabta code
 * (backend/app/graph/builder.py, backend/app/services/catalog_tools.py).
 * The buffer length, the fallback order and the one-hour mute are the values
 * in that code. Nothing here is timed or measured live: it is a replay, and the
 * panel says so.
 */

type Kind = "node" | "llm" | "tool" | "check" | "human";

interface Step {
  name: string;
  note: string;
  tag: string;
  kind: Kind;
  child?: boolean;
}

interface Scenario {
  id: string;
  label: string;
  inbound: { title: string; meta: string; voice?: boolean };
  steps: Step[];
  reply: { title: string; meta: string };
  human?: { title: string; meta: string };
}

const SCENARIOS: Scenario[] = [
  {
    id: "price",
    label: "Price question",
    inbound: { title: "Voice note, 0:04", meta: "WhatsApp, spoken Urdu", voice: true },
    steps: [
      { name: "gateway", note: "buffers the burst of messages", tag: "4.5 s", kind: "node" },
      { name: "transcribe", note: "Gemini, Deepgram as fallback", tag: "speech", kind: "node" },
      { name: "route_message", note: "customer thread", tag: "node", kind: "node" },
      { name: "customer_react_node", note: "Gemini picks the tools", tag: "llm", kind: "llm" },
      { name: "search_catalog", note: "246-item catalogue", tag: "tool", kind: "tool", child: true },
      { name: "get_product_photos", note: "photos of the match", tag: "tool", kind: "tool", child: true },
      { name: "output_guardrail", note: "reply checked against the database", tag: "check", kind: "check" },
    ],
    reply: { title: "Price, stock and a photo", meta: "Every figure read from the catalogue" },
  },
  {
    id: "delivery",
    label: "Delivery question",
    inbound: { title: "Asks about delivery to another city", meta: "WhatsApp, text" },
    steps: [
      { name: "gateway", note: "buffers the burst of messages", tag: "4.5 s", kind: "node" },
      { name: "route_message", note: "customer thread", tag: "node", kind: "node" },
      { name: "customer_react_node", note: "Gemini picks the tools", tag: "llm", kind: "llm" },
      { name: "check_delivery_policy", note: "the shop's own terms", tag: "tool", kind: "tool", child: true },
      { name: "escalate_delivery_quote", note: "ticket for the owner", tag: "human", kind: "human", child: true },
      { name: "output_guardrail", note: "reply checked against the database", tag: "check", kind: "check" },
    ],
    reply: { title: "Says the owner will confirm", meta: "No quote is invented" },
    human: { title: "Owner replies by hand", meta: "AI muted in this thread for 1 hour" },
  },
];

const STEP_MS = 480;
const START_MS = 650;
const WAVE = [6, 14, 20, 10, 16, 22, 12, 7, 15, 19, 9, 5];

export default function AgentRun() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [run, setRun] = useState(0);
  const scenario = SCENARIOS[scenarioIndex];
  const total = scenario.steps.length;
  // `done` counts finished steps. The server renders the finished run, so the
  // panel is complete without JavaScript and for people who prefer no motion.
  const [done, setDone] = useState(total);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let count = 0;
    let timer = window.setTimeout(function tick() {
      setDone(count);
      if (count < total) {
        count += 1;
        timer = window.setTimeout(tick, STEP_MS);
      }
    }, run === 0 ? START_MS : 0);
    return () => window.clearTimeout(timer);
  }, [run, total]);

  const select = (index: number) => {
    setScenarioIndex(index);
    setDone(SCENARIOS[index].steps.length);
    setRun((n) => n + 1);
  };

  const finished = done >= total;

  return (
    <div className="frame" role="group" aria-label="Replay of a Rabta AI agent run">
      <div className="frame__bar">
        <div className="frame__path">
          <i className="dot" aria-hidden="true" />
          <span>rabta-ai</span>
          <span aria-hidden="true">/</span>
          <b>agent run</b>
        </div>
        <div className="tabs">
          {SCENARIOS.map((s, index) => (
            <button
              key={s.id}
              type="button"
              className="tab"
              aria-pressed={index === scenarioIndex}
              onClick={() => select(index)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="run">
        <div className="bubble">
          {scenario.inbound.voice ? (
            <div className="wave" aria-hidden="true">
              {WAVE.map((h, i) => (
                <i key={i} style={{ height: h }} />
              ))}
            </div>
          ) : null}
          <div>
            {scenario.inbound.title}
            <small>{scenario.inbound.meta}</small>
          </div>
        </div>

        <ol className="trace">
          {scenario.steps.map((step, index) => {
            const state = index < done ? "done" : index === done ? "active" : "pending";
            return (
              <li
                key={`${scenario.id}-${step.name}`}
                className={step.child ? "trace__row trace__row--child" : "trace__row"}
                data-state={state}
                data-tone={step.kind === "human" ? "human" : undefined}
              >
                <i className="tick" aria-hidden="true">
                  <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 5.2 4.2 7.4 8 3" />
                  </svg>
                </i>
                <div className="trace__name">
                  <b>{step.name}</b>
                  <span>{step.note}</span>
                </div>
                <span className={step.kind === "tool" ? "kind kind--tool" : step.kind === "human" ? "kind kind--human" : "kind"}>
                  {step.tag}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="bubble bubble--out" data-shown={finished}>
          <div>
            {scenario.reply.title}
            <small>{scenario.reply.meta}</small>
          </div>
        </div>
        {scenario.human ? (
          <div className="bubble bubble--human" data-shown={finished}>
            <div>
              {scenario.human.title}
              <small>{scenario.human.meta}</small>
            </div>
          </div>
        ) : null}

        <div className="run__foot">
          <span>Replay with the real node and tool names</span>
          <button type="button" onClick={() => setRun((n) => n + 1)}>
            <RotateCcw aria-hidden="true" />
            Replay
          </button>
        </div>
      </div>
    </div>
  );
}
