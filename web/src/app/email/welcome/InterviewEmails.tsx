import { INK } from "./EmailShell";
import { DetailsTable, DocTemplate, field, paragraph } from "./TemplateParts";

/**
 * Interview and marketplace emails — B1 to B8 in the email templates doc.
 *
 * All go to the Talent Agent. Copy is the doc's, with the brand set as
 * TALENTnext; the headline on each sheet is its subject line, shortened.
 */

const recipientEmail = "{email}";
const APP = "https://app.talentnext.com";
const interviewUrl = `${APP}/interviews/INTERVIEW_ID`;
const dashboardUrl = `${APP}/dashboard`;
const reportUrl = `${APP}/interviews/INTERVIEW_ID/report`;

/* ------------------------------------------------------------------ B1 */

/** B1 — Interview Slot Booked: a candidate booked and paid. Sent in two
 *  versions: the candidate sees who their Talent Agent is, and the Talent
 *  Agent sees who the candidate is. Only candidates can cancel, so the
 *  agent's copy leaves that line out. */
export const B1_SUBJECT = "Your TALENTnext interview is booked";

function BookedEmail({
  personRow,
  manageCopy,
}: {
  personRow: [string, string];
  manageCopy: string;
}) {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="Your interview details are confirmed."
      heading="Your interview is booked"
      body={
        <p className="tn-lead" style={paragraph}>
          Your interview has been booked successfully. Here are your interview
          details:
        </p>
      }
      panel={
        <DetailsTable
          rows={[
            [personRow[0], field(personRow[1])],
            ["Date", field("interview_date")],
            ["Time", field("interview_time")],
            ["Duration", field("duration")],
          ]}
        />
      }
      after={
        <>
          <p style={paragraph}>
            10 minutes before your interview, we&rsquo;ll send you a reminder
            email with your{" "}
            <strong style={{ fontWeight: 700, color: INK }}>joining link</strong>.
          </p>
          <p style={paragraph}>{manageCopy}</p>
        </>
      }
      cta={{ label: "View Interview", href: interviewUrl }}
    />
  );
}

/** B1, candidate version: shows the Talent Agent's name. */
export function InterviewBookedCandidateEmail() {
  return (
    <BookedEmail
      personRow={["Talent Agent", "agent_name"]}
      manageCopy="You can review your booking and manage the interview from your TALENTnext dashboard. If you need to cancel, open Interviews and provide a cancellation reason as early as possible."
    />
  );
}

/** B1, Talent Agent version: shows the candidate's name, no cancel line. */
export function InterviewBookedAgentEmail() {
  return (
    <BookedEmail
      personRow={["Candidate", "candidate_name"]}
      manageCopy="You can review your booking and manage the interview from your TALENTnext dashboard."
    />
  );
}

/* ------------------------------------------------- Reminder, 10 minutes */

/**
 * Interview reminder, 10 minutes before — to the CANDIDATE. The only
 * reminder sent; it replaces the doc's B2 (24 hours) and B3 (1 hour).
 *
 * This is the mail B1 and the reschedule email promise: it carries the
 * joining link, so the button is the point of it and sits directly under
 * the details. It works even while the dashboard's own Join button is still
 * disabled. The raw link is repeated under the rule for clients that
 * mangle buttons.
 */
export const REMINDER_10M_SUBJECT = "Your TALENTnext interview starts in 10 minutes";

const joinUrl = `${APP}/interviews/INTERVIEW_ID/join`;

export function InterviewReminder10mEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="Your joining link is inside. Join your interview when you're ready."
      heading="Your interview starts in 10 minutes"
      body={
        <p className="tn-lead" style={paragraph}>
          Your interview with {field("agent_name")} starts at{" "}
          {field("interview_time")}. Use the button below to join. The link
          works now, even if the Join button on your dashboard isn&rsquo;t
          active yet.
        </p>
      }
      panel={
        <DetailsTable
          rows={[
            ["Talent Agent", field("agent_name")],
            ["Date", field("interview_date")],
            ["Time", field("interview_time")],
            ["Duration", field("duration")],
          ]}
        />
      }
      cta={{ label: "Join Interview", href: joinUrl }}
      footnote={
        <>
          Before you join, find a quiet place with a stable internet
          connection, and allow access to your camera and microphone. The
          interview will be recorded automatically.
          <br />
          <br />
          If the button doesn&rsquo;t work, copy this link into your browser:
          <br />
          <span style={{ color: INK, wordBreak: "break-all" }}>{joinUrl}</span>
        </>
      }
    />
  );
}

/* ------------------------------------------------------------------ B4 */

/** B4 — Interview Report Due. */
export const B4_SUBJECT = "Action needed: submit your interview report";

export function ReportDueEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader={`Your interview report is due by ${field("report_deadline")}.`}
      heading="Submit your interview report"
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            Your interview has ended. Please submit your level recommendation
            by {field("report_deadline")} so the candidate can receive their
            outcome.
          </p>
          <p className="tn-lead" style={paragraph}>
            Payment for this interview will be released once your report has
            been submitted. Please complete the recommendation as soon as you
            can.
          </p>
        </>
      }
      cta={{ label: "Write Recommendation", href: reportUrl }}
    />
  );
}

/* ------------------------------------------------------------------ B5 */

/** B5 — Interview Report Overdue. */
export const B5_SUBJECT = "Overdue: your interview report is still pending";

export function ReportOverdueEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="Submit your report so the candidate can receive their level."
      heading="Your interview report is overdue"
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            Your interview report was due by {field("report_deadline")}, but we
            haven&rsquo;t received it yet.
          </p>
          <p className="tn-lead" style={paragraph}>
            The candidate is waiting for their level recommendation, and payment
            for this interview remains on hold until the report is submitted.
            Please complete it as soon as possible.
          </p>
        </>
      }
      cta={{ label: "Write Recommendation", href: reportUrl }}
    />
  );
}

/* ------------------------------------------------------------------ B6 */

/** B6 — Proposed Level Approved by a reviewer. */
export const B6_SUBJECT = "Your level recommendation has been approved";

export function LevelApprovedEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="The proposed level has been approved by TALENTnext."
      heading="Your level recommendation is approved"
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            Your proposed level recommendation for the candidate has been
            approved by TALENTnext.
          </p>
          <p className="tn-lead" style={paragraph}>
            The candidate has been assigned the level {field("level_name")}.
            Thank you for providing a clear and thoughtful interview report.
          </p>
        </>
      }
      cta={{ label: "View Interview", href: interviewUrl }}
    />
  );
}

/* ------------------------------------------------------------------ B7 */

/** B7 — Marketplace Listing Paused by a Super Admin. */
export const B7_SUBJECT = "Your TALENTnext marketplace listing has been paused";

export function ListingPausedEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="Candidates can't book new interviews with you right now."
      heading="Your marketplace listing is paused"
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            Your TALENTnext marketplace listing has been paused by a Super
            Admin. While it&rsquo;s paused, candidates won&rsquo;t be able to
            book new interviews with you.
          </p>
          <p className="tn-lead" style={paragraph}>
            Any interviews already booked will proceed as scheduled, and held
            payments will continue to be released through the normal process.
          </p>
          <p className="tn-lead" style={paragraph}>
            If you need more information about your listing status, please
            contact support.
          </p>
        </>
      }
      cta={{ label: "Open Dashboard", href: dashboardUrl }}
    />
  );
}

/* ------------------------------------------------------------------ B8 */

/** B8 — Marketplace Listing Restored. */
export const B8_SUBJECT = "Your TALENTnext marketplace listing is live again";

export function ListingRestoredEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="Candidates can now view your listing and book available slots."
      heading="Your marketplace listing is live again"
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            Your TALENTnext marketplace listing has been restored and is
            visible to candidates again.
          </p>
          <p className="tn-lead" style={paragraph}>
            Candidates can now view your profile and book any available
            interview slots. Visit your dashboard to review your availability.
          </p>
        </>
      }
      cta={{ label: "Check Availability", href: `${APP}/availability` }}
    />
  );
}

/* ---------------------------------------------------- Level report ready */

/**
 * Level report ready — to the CANDIDATE, once their Talent Agent has
 * levelled them.
 *
 * Deliberately does not name the level. The report is where the level sits
 * alongside the agent's reasoning; a bare level in an inbox preview, with
 * none of that context, is the version most likely to be misread.
 */
export const LEVEL_REPORT_SUBJECT = "Your TALENTnext level report is ready";

export function LevelReportReadyEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="Sign in to see your level and your Talent Agent's feedback."
      heading="Your level report is ready"
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            Your Talent Agent, {field("agent_name")}, has completed your
            assessment, and your level report is now ready to view.
          </p>
          <p className="tn-lead" style={paragraph}>
            Sign in to TALENTnext to see the level you&rsquo;ve been placed
            at, your agent&rsquo;s feedback from the interview, and the
            recommended next steps for your growth.
          </p>
        </>
      }
      cta={{ label: "View My Report", href: `${APP}/reports/REPORT_ID` }}
      footnote={
        <>
          Questions about your report? Reply to this email or contact our
          support team and we&rsquo;ll help.
        </>
      }
    />
  );
}

/* --------------------------------------------------- Interview rescheduled */

/**
 * Interview rescheduled — to the CANDIDATE, when a booked interview moves.
 *
 * Built on B1's layout so the two read as a pair, with the changes a move
 * needs: the details panel shows the updated date and time, and the
 * joining-link note is repeated because the reminder now follows the
 * updated time.
 */
export const RESCHEDULED_SUBJECT = "Your TALENTnext interview has been rescheduled";

export function InterviewRescheduledEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader={`Your interview is now on ${field("interview_date")} at ${field("interview_time")}.`}
      heading="Your interview has been rescheduled"
      body={
        <p className="tn-lead" style={paragraph}>
          Your interview has been moved to a new date and time. Here are your
          updated interview details:
        </p>
      }
      panel={
        <DetailsTable
          rows={[
            ["Talent Agent", field("agent_name")],
            ["Updated date", field("interview_date")],
            ["Updated time", field("interview_time")],
            ["Duration", field("duration")],
          ]}
        />
      }
      after={
        <>
          <p style={paragraph}>
            10 minutes before your interview, we&rsquo;ll send you a reminder
            email with your{" "}
            <strong style={{ fontWeight: 700, color: INK }}>joining link</strong>.
            You can join directly from that email, even if the Join button on
            your dashboard isn&rsquo;t active yet.
          </p>
          <p style={paragraph}>
            You can review the updated booking from your TALENTnext dashboard.
            If the new time doesn&rsquo;t work for you, please contact our
            support team as early as possible.
          </p>
        </>
      }
      cta={{ label: "View Interview", href: interviewUrl }}
    />
  );
}
