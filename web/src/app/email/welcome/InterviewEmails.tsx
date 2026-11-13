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

/** B1 — Interview Slot Booked: a candidate booked and paid. */
export const B1_SUBJECT = "Your TALENTnext interview is booked";

export function InterviewBookedEmail() {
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
            ["Candidate", field("candidate_name")],
            ["Date", field("interview_date")],
            ["Time", field("interview_time")],
            ["Type", field("interview_type")],
            ["Topic", field("interview_topic")],
            ["Duration", field("duration")],
          ]}
        />
      }
      after={
        <p style={paragraph}>
          You can review your booking and manage the interview from your
          TALENTnext dashboard. If you need to cancel, open Interviews and
          provide a cancellation reason as early as possible.
        </p>
      }
      cta={{ label: "View Interview", href: interviewUrl }}
    />
  );
}

/* ------------------------------------------------------------------ B2 */

/** B2 — Interview Reminder, 24 hours before. */
export const B2_SUBJECT = "Reminder: your TALENTnext interview is tomorrow";

export function InterviewReminder24hEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader={`Your interview is scheduled for ${field("interview_date")}.`}
      heading="Your interview is tomorrow"
      body={
        <p className="tn-lead" style={paragraph}>
          This is a reminder that your TALENTnext interview is scheduled for
          tomorrow. Please review the details below:
        </p>
      }
      panel={
        <DetailsTable
          rows={[
            ["Candidate", field("candidate_name")],
            ["Date", field("interview_date")],
            ["Time", field("interview_time")],
            ["Topic", field("interview_topic")],
          ]}
        />
      }
      after={
        <p style={paragraph}>
          Open your dashboard to review the interview. You&rsquo;ll be able to
          join one minute before the scheduled start time.
        </p>
      }
      cta={{ label: "View Interview", href: interviewUrl }}
    />
  );
}

/* ------------------------------------------------------------------ B3 */

/** B3 — Interview Reminder, 1 hour before. */
export const B3_SUBJECT = "Your TALENTnext interview starts in 1 hour";

export function InterviewReminder1hEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="Get ready for your upcoming interview."
      heading="Your interview starts in 1 hour"
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            Your TALENTnext interview starts in one hour, at{" "}
            {field("interview_time")}.
          </p>
          <p className="tn-lead" style={paragraph}>
            Open your dashboard to prepare. The option to join will become
            available one minute before the scheduled start time. Please note
            that the interview will be recorded automatically.
          </p>
        </>
      }
      cta={{ label: "Open Dashboard", href: dashboardUrl }}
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
