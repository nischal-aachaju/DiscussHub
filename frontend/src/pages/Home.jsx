import Hero from "../components/landing/Hero";

import { Check, Mic, ShieldCheck, Users } from "lucide-react";
import createImage from "../assets/images/createImage.png";
import createImageDark from "../assets/images/createImageDark.png";
import talkImage from "../assets/images/talkImage.png";
import talkImageDark from "../assets/images/talkImageDark.png";
import controlImage from "../assets/images/controlImage.png";
import controlImageDark from "../assets/images/controlImageDark.png";
import HowItWorks from "./HowItWorks";

const features = [
  {
    Icon: Users,
    title: "Create or join a group in seconds",
    text: "Start a private space for your team or community, or join one with the group ID or invite link an admin shared with you.",
    points: [
      "Private spaces, joined by group ID or invite link",
      "Invite members right after creating a group",
      "One place for all your groups",
    ],
    image: createImage,
    imageDark: createImageDark,
  },
  {
    Icon: Mic,
    title: "Talk it out, draw it out",
    text: "Join a voice room, sketch ideas on a shared whiteboard and keep the conversation going in chat, all in the same view.",
    points: [
      "Live voice with mute and leave controls",
      "Shared whiteboard with drawing tools",
      "Group chat beside the board",
    ],
    image: talkImage,
    imageDark: talkImageDark,
  },
  {
    Icon: ShieldCheck,
    title: "Stay in control of every group",
    text: "Admins see every group, its members and its latest activity at a glance, and can disband a group after a clear confirmation.",
    points: [
      "Search, filter and sort all groups",
      "Track members and last activity",
      "Confirm before disbanding a group",
    ],
    image: controlImage,
    imageDark: controlImageDark,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-page">
      
        <Hero />

        <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <header className="mx-auto max-w-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-fg">
              Features
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-content sm:text-4xl">
              Everything a group needs, in one place
            </h2>
            <p className="mt-4 leading-7 text-content-muted">
              Create or join groups, talk in voice rooms, sketch on a shared
              whiteboard and keep admins in control.
            </p>
          </header>

          <div className="mt-16 space-y-16 lg:space-y-24">
            {features.map(({ Icon, title, text, points, image, imageDark }, index) => (
              <article key={title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                {/* every second row puts the image on the right */}
                <div className={index % 2 === 1 ? "lg:order-last" : ""}>
                  <img src={image} alt={title} className="h-auto w-full dark:hidden" />
                  <img src={imageDark} alt={title} className="hidden h-auto w-full dark:block" />
                </div>

                <div>
                  <span className="inline-flex rounded-lg bg-primary-bg p-2.5 text-primary-fg">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold text-content">{title}</h3>
                  <p className="mt-3 leading-7 text-content-secondary">{text}</p>
                  <ul className="mt-4 space-y-2">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-content-secondary">
                        <Check size={16} className="mt-0.5 shrink-0 text-success-fg" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
            <HowItWorks />
    </main>
  );
}
