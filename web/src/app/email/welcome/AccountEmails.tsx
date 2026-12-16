import { CodeBlock } from "./EmailShell";
import { Conditional, DocTemplate, field, paragraph } from "./TemplateParts";

/**
 * Account lifecycle emails — A1 to A4B in the email templates doc.
 *
 * Copy is the doc's, word for word, apart from the brand, which is set as
 * TALENTnext to match the wordmark above it. Subjects are recorded on each
 * template for the sending provider; the headline on the sheet is the
 * subject, so the opened mail confirms what the inbox row promised.
 */

const recipientEmail = "{email}";
const APP = "https://app.talentnext.com";
/* The diagnostic quiz on the marketing site; swap for the production domain. */
const QUIZ_URL = "https://web-puce-six-27.vercel.app/new/get-started";

/* ------------------------------------------------------------------ A1 */

/**
 * A1 — Invitation to Join (Auth0 invitation flow), for CANDIDATES only.
 *
 * The invitation comes from TALENTnext itself, never from a named person,
 * and carries none of the doc's staff branches (Talent Agent, internal
 * staff, Cohort Leader): those roles get their own invitations.
 *
 * A candidate joins by taking the diagnostic quiz, so the one action is the
 * quiz on the marketing site, not account setup.
 */
export const A1_SUBJECT = `You're invited to TALENTnext as ${field("role_name")}`;

export function InvitationEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="Take a short quiz to begin joining TALENTnext."
      heading={<>You&rsquo;re invited to TALENTnext as {field("role_name")}</>}
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            TALENTnext has invited you to join the platform as a{" "}
            {field("role_name")}.
          </p>
          <p className="tn-lead" style={paragraph}>
            Your first step is a short diagnostic quiz that helps us
            understand your strengths and where you are today. Completing it
            starts your journey to joining TALENTnext.
          </p>
          <p className="tn-lead" style={paragraph}>
            There are no right or wrong answers, and you&rsquo;ll see your
            results as soon as you finish.
          </p>
        </>
      }
      cta={{ label: "Start the Quiz", href: QUIZ_URL }}
      footnote={
        <>
          If you weren&rsquo;t expecting this invitation, you can safely
          ignore this email.
        </>
      }
    />
  );
}

/* ------------------------------------------------------------------ A2 */

/** A2 — Reset Password Code. No CTA button. */
export const A2_SUBJECT = "Your TALENTnext password reset code";

export function ResetPasswordCodeEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="Use this code to continue resetting your password."
      heading="Your password reset code"
      body={
        <p className="tn-lead" style={paragraph}>
          Use the verification code below to reset your TALENTnext password.
        </p>
      }
      /* Sample digits; the provider substitutes {reset_code}. */
      panel={<CodeBlock code="482913" />}
      after={
        <>
          <p style={paragraph}>
            This code expires in {field("code_minutes")} minutes. Enter it on
            the password reset screen to continue, and don&rsquo;t share it
            with anyone.
          </p>
          <p style={paragraph}>
            If you didn&rsquo;t request a password reset, you can ignore this
            email. Your password will remain unchanged unless you complete the
            reset.
          </p>
        </>
      }
    />
  );
}

/* ----------------------------------------------------------------- A3A */

/** A3A — Account Deactivated, by an administrator. No CTA button. */
export const A3A_SUBJECT = "Your TALENTnext account has been deactivated";

export function AccountDeactivatedEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="Your account access has been turned off."
      heading="Your account has been deactivated"
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            An administrator has deactivated your TALENTnext account.
            You&rsquo;ve been signed out and can no longer access your account.
          </p>
          <p className="tn-lead" style={paragraph}>
            If you believe this was a mistake or need more information, please
            contact our support team.
          </p>
        </>
      }
    />
  );
}

/* ----------------------------------------------------------------- A3B */

/** A3B — Account Closed, by the Talent Agent themselves. */
export const A3B_SUBJECT = "Your TALENTnext account is closed";

export function AccountClosedEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="Your marketplace listing is no longer visible."
      heading="Your account is closed"
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            Your TALENTnext account has been closed as requested. Your
            marketplace listing is no longer visible to candidates, so they
            can&rsquo;t book new interviews with you.
          </p>
          <p className="tn-lead" style={paragraph}>
            Any payments already held for completed interviews will continue
            through the normal payout schedule. Your account hasn&rsquo;t been
            permanently deleted, and you can reopen it by signing in again.
          </p>
        </>
      }
      cta={{ label: "Reopen My Account", href: `${APP}/sign-in` }}
    />
  );
}

/* ----------------------------------------------------------------- A4A */

const agentListingNote = (
  <Conditional when="the recipient is a Talent Agent">
    Your marketplace listing will become available to candidates once your
    profile, payout details, and required training are complete.
  </Conditional>
);

/** A4A — Account Reactivated, by an administrator. */
export const A4A_SUBJECT = "Your TALENTnext account is active again";

export function AccountReactivatedEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="You can sign in to TALENTnext again."
      heading="Your account is active again"
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            An administrator has reactivated your TALENTnext account. You can
            sign in and continue using TALENTnext.
          </p>
          {agentListingNote}
        </>
      }
      cta={{ label: "Sign In", href: `${APP}/sign-in` }}
    />
  );
}

/* ----------------------------------------------------------------- A4B */

/** A4B — Account Reopened, by the user. */
export const A4B_SUBJECT = "Welcome back to TALENTnext";

export function AccountReopenedEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="Your account has been reopened."
      heading="Welcome back to TALENTnext"
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            Your TALENTnext account has been reopened. You can sign in and
            continue where you left off.
          </p>
          {agentListingNote}
        </>
      }
      cta={{ label: "Sign In", href: `${APP}/sign-in` }}
    />
  );
}

/* ------------------------------------------------ Candidate quiz invite */

/**
 * Candidate invitation — sent when a super admin invites a candidate from
 * the platform.
 *
 * Not a welcome email: the candidate has no account yet, and the one thing
 * this asks of them is to take the diagnostic quiz. So the headline names
 * the quiz, and the button goes to the quiz on the marketing website, not
 * into the app.
 *
 * QUIZ_URL is the live marketing site's quiz page; swap it for the
 * production domain once the site moves to it.
 */
export const CANDIDATE_INVITE_SUBJECT =
  "You're invited to take the TALENTnext diagnostic quiz";


export function CandidateQuizInviteEmail() {
  return (
    <DocTemplate
      recipientEmail={recipientEmail}
      preheader="A short quiz to uncover your talent profile and what comes next."
      heading="You’re invited to take the TALENTnext quiz"
      body={
        <>
          <p className="tn-lead" style={paragraph}>
            You&rsquo;ve been invited to take the TALENTnext diagnostic quiz,
            a short quiz that helps uncover your talent profile and the
            strengths you can build on.
          </p>
          <p className="tn-lead" style={paragraph}>
            There are no right or wrong answers. When you finish, you&rsquo;ll
            see your results and the next steps available to you.
          </p>
        </>
      }
      cta={{ label: "Take the Quiz", href: QUIZ_URL }}
      footnote={
        <>
          If you weren&rsquo;t expecting this invitation, you can safely
          ignore this email.
        </>
      }
    />
  );
}
