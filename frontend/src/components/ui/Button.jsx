const variants = {
  primary: "bg-btn-700 text-white hover:bg-btn-900",
  outline: "border border-brand-600 text-brand-700 hover:bg-brand-50",
  ghost: "text-slate-700 hover:bg-slate-100",
  light: "bg-white text-brand-700 hover:bg-brand-50",
};
export default function Button({
  as: Component = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`cursor-pointer inline-flex min-h-10 items-center justify-center rounded-lg px-5
text-base font-semibold transition-colors disabled:cursor-not-allowed
disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}