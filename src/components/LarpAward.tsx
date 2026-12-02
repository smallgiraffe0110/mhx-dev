"use client";

import Link from "next/link";
import type { PointerEvent } from "react";
import "./larp-award.css";

// Prototype. One award, one recipient; add entries here as more are given.
const recipient = {
  number: "001",
  name: "Mikey Wessman",
  role: "Founder & CEO, Wessman Technologies",
  awarded: "December 2026",
};

const criteria = [
  ["01", "Say it before it’s true."],
  ["02", "Act like it already is."],
  ["03", "Keep going until it is."],
];

const sealText = "Larped so hard it became a reality · MHX · ";

export function LarpAward() {
  // The filled word carries a small foil halo that follows the pointer,
  // the same idea as the colour reveal on the home photo field.
  const trackPointer = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--x",
      `${event.clientX - box.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--y",
      `${event.clientY - box.top}px`,
    );
  };
  const clearPointer = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--x", "-999px");
    event.currentTarget.style.setProperty("--y", "-999px");
  };

  return (
    <div className="site larp">
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="MHX home">
          mhx.
        </Link>
        <span className="overline">Award No. {recipient.number}</span>
      </header>

      <main className="larp-stage">
        <p className="overline larp-kicker">The MHX LARP Award</p>

        <div className="larp-top">
          <h1
            className="larp-word"
            aria-label="LARP"
            onPointerMove={trackPointer}
            onPointerLeave={clearPointer}
          >
            <span className="larp-hollow" aria-hidden="true">
              LARP
            </span>
            <span className="larp-solid" aria-hidden="true">
              LARP
            </span>
          </h1>
          <p className="larp-citation">
            For those who larped so hard it became a reality.
          </p>
        </div>

        <div className="larp-scale" aria-hidden="true">
          <span>larp</span>
          <i />
          <span>reality</span>
        </div>

        <section className="larp-plaque" aria-label="Recipient">
          <div className="larp-recipient">
            <p className="overline">Presented to</p>
            <h2>{recipient.name}</h2>
            <p className="larp-role">{recipient.role}</p>
            <p className="overline larp-date">
              Inaugural recipient · {recipient.awarded}
            </p>
          </div>

          <svg
            className="larp-seal"
            viewBox="0 0 200 200"
            role="img"
            aria-label="MHX LARP Award seal, number 001"
          >
            <defs>
              <path
                id="larp-seal-ring"
                d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
              />
            </defs>
            <circle cx="100" cy="100" r="97" />
            <circle cx="100" cy="100" r="60" />
            <g className="larp-seal-spin">
              <text>
                <textPath href="#larp-seal-ring" textLength="486">
                  {sealText.toUpperCase()}
                </textPath>
              </text>
            </g>
            <text className="larp-seal-number" x="100" y="97">
              {recipient.number}
            </text>
            <text className="larp-seal-mark" x="100" y="122">
              MHX
            </text>
          </svg>
        </section>

        <ol className="larp-criteria">
          {criteria.map(([step, line]) => (
            <li key={step}>
              <span>{step}</span>
              {line}
            </li>
          ))}
        </ol>
      </main>

      <footer className="site-footer">
        <span>Given, never applied for.</span>
        <span>MHX © 2026</span>
      </footer>
    </div>
  );
}
