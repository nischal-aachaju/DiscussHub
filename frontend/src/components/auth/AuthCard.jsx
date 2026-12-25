import { useLocation } from "react-router-dom";
import createImage from "../../assets/images/createImage.png";
import createImageDark from "../../assets/images/createImageDark.png";
import talkImage from "../../assets/images/talkImage.png";
import talkImageDark from "../../assets/images/talkImageDark.png";

// picture and caption for each page
const panels = {
  "/login": {
    image: talkImage,
    imageDark: talkImageDark,
    heading: "Pick up where your group left off.",
    text: "Voice rooms, a shared whiteboard and group chat are one click away.",
  },
  "/register": {
    image: createImage,
    imageDark: createImageDark,
    heading: "Start a group in under a minute.",
    text: "Create a private space, invite your people, then talk, sketch and decide together.",
  },
};

export default function AuthCard({ title, subtitle, children, footer }) {
  const { pathname } = useLocation();
  const path = pathname.toLowerCase().replace(/\/$/, "");
  const panel = panels[path] ?? panels["/login"];

  return (
    <div className="grid min-h-[calc(100dvh-4rem)] lg:grid-cols-2">
      {/* Left: form */}
      <div className="flex items-center justify-center bg-surface px-4 py-10">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold text-content">{title}</h1>
          <p className="mt-2 text-sm text-content-muted">{subtitle}</p>
          <div className="mt-6">{children}</div>
          {footer && (
            <p className="mt-6 text-center text-sm text-content-muted">{footer}</p>
          )}
        </div>
      </div>

      {/* Right: picture, large screens only */}
      <aside className="hidden items-center justify-center border-l border-line bg-subtle p-12 lg:flex">
        <div className="w-full max-w-md">
          <img src={panel.image} alt="" className="h-auto w-full dark:hidden" />
          <img src={panel.imageDark} alt="" className="hidden h-auto w-full dark:block" />
          <h2 className="mt-6 text-xl font-semibold text-content">{panel.heading}</h2>
          <p className="mt-2 text-sm text-content-secondary">{panel.text}</p>
        </div>
      </aside>
    </div>
  );
}