import { Link } from "react-router-dom";

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "border-transparent bg-primary text-on-solid hover:bg-primary-hover",
  outline: "border-line-strong bg-surface text-content hover:bg-subtle",
  ghost: "border-transparent bg-subtle text-content hover:brightness-95 dark:hover:brightness-125",
  danger: "border-transparent bg-danger text-on-solid hover:brightness-90",
  link: "border-transparent bg-transparent text-primary-fg hover:bg-primary-bg",
  dangerLink: "border-transparent bg-transparent text-danger-fg hover:bg-danger-bg",
};

const sizes = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  to, 
  type = "button",
  className = "",
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}