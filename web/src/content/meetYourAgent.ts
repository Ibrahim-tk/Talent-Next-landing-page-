/**
 * Meet Your Agent — the page every organic "Book" button will land on.
 *
 * Photos are stock stand-ins, bios are not in yet and booking links are
 * placeholders, until each agent sends their own (via Derek). Swap `photo` for a file in
 * /public/assets/agents once the real headshots arrive.
 */

export type Agent = {
  id: string;
  name: string;
  /** Short description from the agent; the card hides it until it is set. */
  bio?: string;
  /** Headshot URL, or a path under /public such as "/assets/agents/gabby.jpg". */
  photo: string;
  /** The agent's own calendar link. */
  bookingUrl: string;
};

export const meetYourAgentCopy = {
  title: "Meet your agent",
  intro:
    "Pick the agent you'd like to work with and book a time on their calendar.",
  bookLabel: (name: string) => `Book with ${name}`,
};

export const agents: Agent[] = [
  {
    id: "gabby",
    name: "Gabby",
    bio: "I’m a Psychology senior at UNL and a Husker cheerleader. I love one-on-one connection, and my favorite part of these conversations is helping people discover that who they really are is even more than they imagined.",
    photo: "/assets/agents/gabby.jpg",
    bookingUrl: "#",
  },
  {
    id: "jillian",
    name: "Jillian",
    bio: "Background, who they work best with, and what a first session looks like.",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
    bookingUrl: "#",
  },
  {
    id: "yamen",
    name: "Yamen",
    bio: "I have a background in business and entrepreneurship, and my biggest passion is connecting with people and hearing their stories. What I find most rewarding is helping people recognize the potential they’ve had all along.",
    photo: "/assets/agents/yamen.jpg",
    bookingUrl: "#",
  },
];
