import { useState } from "react";

const sizes = { sm: "h-8 w-8 text-sm", lg: "h-28 w-28 text-4xl" };
const base = (import.meta.env.VITE_API_URL || "").replace(/\/api\/?$/, "");

export default function Avatar({ user, size = "sm" }) {
  const [failedPath, setFailedPath] = useState(null);
  const path = user.avatar_path;

  if (path && path !== failedPath) {
    return (
      <img
        src={`${base}/uploads/${path}`}
        alt=""
        onError={() => setFailedPath(path)}
        className={`shrink-0 rounded-full object-cover ${sizes[size]}`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-on-solid ${sizes[size]}`}
    >
      {user.name?.trim().charAt(0).toUpperCase() || "U"}
    </span>
  );
}
