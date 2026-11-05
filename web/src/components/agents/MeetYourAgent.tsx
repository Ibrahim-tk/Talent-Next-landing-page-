import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { GridModule, Text } from "@gridline";
import { agents, meetYourAgentCopy } from "@/content/meetYourAgent";

import styles from "./MeetYourAgent.module.css";

/**
 * Three agents side by side, one booking button each. Nothing else on the
 * page: no form, no extra step between the candidate and a calendar.
 */
export function MeetYourAgent() {
  return (
    <GridModule
      as="section"
      rule="bottom"
      className={styles.root}
      aria-labelledby="agents-heading"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <Text variant="display" as="h1" id="agents-heading" className={styles.title}>
            {meetYourAgentCopy.title}
          </Text>
          <p className={styles.intro}>{meetYourAgentCopy.intro}</p>
        </header>

        <ul className={styles.agentList}>
          {agents.map((agent) => (
            <li key={agent.id} className={styles.card}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.photo} src={agent.photo} alt={`Portrait of ${agent.name}`} />

              <h2 className={styles.name}>{agent.name}</h2>
              {agent.bio && <p className={styles.bio}>{agent.bio}</p>}

              <a href={agent.bookingUrl} className={styles.book}>
                {meetYourAgentCopy.bookLabel(agent.name)}
                <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={1.5} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </GridModule>
  );
}
