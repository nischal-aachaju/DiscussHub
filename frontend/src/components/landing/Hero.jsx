import { Check } from "lucide-react";
import Button from "../ui/Button"
import voiceCenterImage from "../../assets/images/voiceCenterImage.png";
import voiceCenterImageDark from "../../assets/images/voiceCenterImageDark.png";

const points = [
  "Private groups, joined with a group ID or invite link",
  "Voice rooms with a shared whiteboard and live chat",
  "Admin tools to manage every group",
];

const imageClasses = "h-auto w-full rounded-xl border border-line shadow-lg";

export default function Hero() {
  return (
    <section className="bg-page">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[2fr_3fr] lg:py-24">
        {/* Text */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-primary-bg px-3 py-1 text-xs font-medium text-primary-fg">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-fg" />
            Voice rooms · Whiteboard · Group chat
          </p>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-content sm:text-5xl sm:leading-tight">
            Where every group talks, draws and decides.
          </h1>

          <p className="mt-6 text-base leading-7 text-content-secondary">
            Discuss Hub gives every community a private space with voice rooms,
            a shared whiteboard and group chat. Create a group, invite your
            people and start talking.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/register">Get started</Button>
            <Button to="/how-it-works" variant="outline">
              See how it works
            </Button>
          </div>

          <ul className="mt-6 space-y-2">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2 text-sm text-content-secondary">
                <Check size={16} className="mt-0.5 shrink-0 text-success-fg" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Voice center screenshot */}
        <div>
          <img
            src={voiceCenterImage}
            alt="Discuss Hub voice center with a shared whiteboard and group chat"
            className={`${imageClasses} dark:hidden`}
          />
          <img
            src={voiceCenterImageDark}
            alt="Discuss Hub voice center with a shared whiteboard and group chat"
            className={`${imageClasses} hidden dark:block`}
          />
        </div>
      </div>
    </section>
  );
}