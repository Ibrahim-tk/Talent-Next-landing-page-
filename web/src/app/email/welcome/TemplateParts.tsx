import type { ReactNode } from "react";

import {
  BODY,
  EmailButton,
  EmailRule,
  EmailShell,
  FONT,
  INK,
  MUTED,
  ROSE,
  RULE,
  SUNKEN,
} from "./EmailShell";

/**
 * Building blocks for the documented templates (A1–A4B, B1–B8 in the
 * "TalentNext Email Templates" doc).
 *
 * Every one of those has the same skeleton — headline, "Hi {first_name},",
 * a few short paragraphs, at most one button, then the sign-off and the
 * support address — so the skeleton lives here once and each template is
 * just its copy. Same table-and-inline-style vocabulary as `EmailShell`.
 */

export const SUPPORT_EMAIL = "support@talentnext.io";

export const paragraph = {
  margin: "20px 0 0",
  fontFamily: FONT,
  fontSize: "16px",
  lineHeight: "26px",
  color: BODY,
} as const;

/** Dynamic fields render as the doc writes them: `{first_name}` etc. */
export const field = (name: string) => `{${name}}`;

/**
 * Copy the doc marks as conditional — "[If role_name is Talent Agent: …]".
 *
 * The preview shows every branch so all of them can be reviewed at once,
 * each under a small rose label naming its condition. THE LABEL IS PREVIEW
 * ANNOTATION, NOT EMAIL COPY: when this is lifted into the sending provider,
 * wrap the paragraph in the provider's own conditional and drop the label.
 */
export function Conditional({ when, children }: { when: string; children: ReactNode }) {
  return (
    <div
      style={{
        margin: "20px 0 0",
        paddingLeft: "14px",
        borderLeft: `2px dashed ${ROSE}`,
      }}
    >
      <p
        style={{
          margin: 0,
          fontFamily: FONT,
          fontSize: "12px",
          lineHeight: "16px",
          fontWeight: 700,
          letterSpacing: "0.02em",
          color: ROSE,
        }}
      >
        If {when}
      </p>
      <p style={{ ...paragraph, margin: "4px 0 0" }}>{children}</p>
    </div>
  );
}

/** Label / value rows on a sunken panel — the interview details in B1, B2. */
export function DetailsTable({ rows }: { rows: [label: string, value: ReactNode][] }) {
  return (
    <table
      role="presentation"
      cellPadding={0}
      cellSpacing={0}
      border={0}
      width="100%"
      {...{ bgcolor: SUNKEN }}
      style={{
        borderCollapse: "collapse",
        backgroundColor: SUNKEN,
        border: `1px solid ${RULE}`,
      }}
    >
      <tbody>
        {rows.map(([label, value], i) => (
          <tr key={label}>
            <td
              valign="top"
              className="tn-meta-term"
              style={{
                padding: `${i === 0 ? 20 : 8}px 0 ${i === rows.length - 1 ? 20 : 8}px 24px`,
                width: "38%",
                fontFamily: FONT,
                fontSize: "14px",
                lineHeight: "22px",
                color: MUTED,
              }}
            >
              {label}
            </td>
            <td
              valign="top"
              className="tn-meta-value"
              style={{
                padding: `${i === 0 ? 20 : 8}px 24px ${i === rows.length - 1 ? 20 : 8}px 24px`,
                fontFamily: FONT,
                fontSize: "15px",
                lineHeight: "22px",
                color: INK,
              }}
            >
              {value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * The whole documented skeleton.
 *
 *   heading → greeting → `body` → optional `panel` (code or details) →
 *   optional `after` copy → optional button → rule → sign-off + support.
 */
export function DocTemplate({
  recipientEmail,
  preheader,
  heading,
  firstName = field("first_name"),
  body,
  panel,
  after,
  cta,
  footnote,
}: {
  recipientEmail: string;
  preheader: string;
  heading: ReactNode;
  firstName?: string;
  body: ReactNode;
  panel?: ReactNode;
  after?: ReactNode;
  cta?: { label: string; href: string };
  /** Below the rule, above the sign-off — the "wasn't you?" line. */
  footnote?: ReactNode;
}) {
  return (
    <EmailShell recipientEmail={recipientEmail} preheader={preheader}>
      <tr>
        <td className="tn-pad" style={{ padding: "28px 40px 0" }}>
          <h1
            className="tn-h1"
            style={{
              margin: 0,
              fontFamily: FONT,
              fontSize: "36px",
              lineHeight: "44px",
              fontWeight: 400,
              letterSpacing: "-0.01em",
              color: INK,
            }}
          >
            {heading}
          </h1>
          <p className="tn-lead" style={paragraph}>
            Hi {firstName},
          </p>
          {body}
        </td>
      </tr>

      {panel ? (
        <tr>
          <td className="tn-pad" style={{ padding: "32px 40px 0" }}>
            {panel}
          </td>
        </tr>
      ) : null}

      {after ? (
        <tr>
          <td className="tn-pad" style={{ padding: "12px 40px 0" }}>
            {after}
          </td>
        </tr>
      ) : null}

      {cta ? (
        <tr>
          <td className="tn-pad" style={{ padding: "36px 40px 0" }}>
            <EmailButton href={cta.href} label={cta.label} />
          </td>
        </tr>
      ) : null}

      <tr>
        <td className="tn-pad" style={{ padding: "40px 40px 0" }}>
          <EmailRule />
        </td>
      </tr>

      <tr>
        <td className="tn-pad" style={{ padding: "24px 40px 48px" }}>
          {footnote ? (
            <p style={{ ...paragraph, margin: "0 0 20px" }}>{footnote}</p>
          ) : null}
          <p style={{ ...paragraph, margin: 0 }}>
            The TALENTnext team
            <br />
            <a
              className="tn-link"
              href={`mailto:${SUPPORT_EMAIL}`}
              style={{ color: INK, textDecoration: "underline" }}
            >
              {SUPPORT_EMAIL}
            </a>
          </p>
        </td>
      </tr>
    </EmailShell>
  );
}
