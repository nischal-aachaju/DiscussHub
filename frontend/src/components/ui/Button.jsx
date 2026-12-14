const variants = {
  primary: "bg-blue-500 text-white hover:bg-blue-400",
  outline: "border border-blue-500/60 text-blue-400 hover:bg-blue-500/10",
  ghost: "text-gray-300 hover:bg-white/10",
  light:"bg-[#161a23] text-white border border-white/10 hover:bg-[#1c212c]",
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