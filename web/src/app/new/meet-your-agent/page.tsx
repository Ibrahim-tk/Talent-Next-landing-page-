import { GridCanvas } from "@gridline";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MeetYourAgent } from "@/components/agents/MeetYourAgent";

export const metadata = {
  title: "Meet Your Agent — TALENTnext",
  description: "Choose your TALENTnext agent and book a session on their calendar.",
  /* Not linked from anywhere yet, so keep it out of search too. */
  robots: { index: false, follow: false },
};

export default function MeetYourAgentPage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <GridCanvas>
        <SiteHeader
          ctaHref="/new/get-started"
          ctaLabel="Take TALENTnext Quiz"
          homeHref="/new"
        />

        <main id="main-content">
          <MeetYourAgent />
        </main>

        <SiteFooter />
      </GridCanvas>
    </>
  );
}
