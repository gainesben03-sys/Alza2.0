import { C } from "@/lib/colors";
import { ElevationRule } from "@/components/brand";

const BOOK_CONV = "mailto:hello@alza.group?subject=Elevation%20Conversation";
const BOOK_LEAD = "mailto:hello@alza.group?subject=Leadership%20Conversation";

const CATEGORIES = [
  {
    label: "Leadership Alignment",
    statements: [
      "Leadership isn't fully aligned on priorities",
      "Decision-making is slow or unclear",
      "There's visible tension or misalignment at the leadership level",
    ],
  },
  {
    label: "People & Talent",
    statements: [
      "Hiring is reactive rather than planned",
      "We struggle to retain key people",
      "Roles and responsibilities are unclear",
    ],
  },
  {
    label: "Operations & Systems",
    statements: [
      "Processes are inconsistent or undocumented",
      "Work depends heavily on specific individuals",
      "Workflows break when key people are absent",
    ],
  },
  {
    label: "Culture & Communication",
    statements: [
      "Communication breakdowns happen often",
      "Teams are unclear on priorities",
      "Accountability is inconsistent across teams",
    ],
  },
];

export default function Assessment() {
  return (
    <section className="asmt asmt-intro">
      <div className="asmt-wrap">
        <span className="eyebrow" style={{ color: C.blue }}>
          Organizational Diagnostic
        </span>
        <h1 className="asmt-title">Organizational Pulse Assessment&#8482;</h1>
        <p className="asmt-sub">
          A quick read on where your organization may be out of alignment &mdash;
          across leadership, people, operations, and culture. See which of these
          sound true for yours.
        </p>
        <div className="asmt-rule">
          <ElevationRule width={150} />
        </div>

        <div style={{ marginTop: "3.5rem" }}>
          {CATEGORIES.map((cat) => (
            <div key={cat.label} style={{ marginBottom: "2.75rem" }}>
              <h2 className="prose-h">{cat.label}</h2>
              <ul className="includes" style={{ gridTemplateColumns: "1fr" }}>
                {cat.statements.map((s) => (
                  <li key={s}>
                    <span className="tick" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="rapid-principle" style={{ marginTop: "1rem" }}>
          If even one of these sounds like your organization, it&#39;s worth a
          conversation.
        </p>

        <div
          className="hero-actions"
          style={{ marginTop: "2.5rem", alignItems: "center" }}
        >
          <a className="btn btn-primary" href={BOOK_CONV}>
            Book an Elevation Conversation
          </a>
          <a className="textlink" href={BOOK_LEAD}>
            Schedule a Leadership Conversation
            <span className="textlink-arrow">&#8594;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
