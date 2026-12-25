// export default function Input({ label, id, error, className = "", ...props }) {
//   return (
//     <div className="flex flex-col gap-1.5">
//       <label htmlFor={id} className="text-sm font-medium text-gray-300">
//         {label}
//       </label>
//       <input
//         id={id}
//         aria-invalid={error ? "true" : "false"}
//         className={`min-h-11 w-full rounded-lg border bg-[#161a23] px-3 text-base
// text-white outline-none placeholder:text-gray-500
// focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40 ${error ? "border-red-500" : "border-white/10"
//           } ${className}`}
//         {...props}
//       />

//       {error && <p className="text-sm text-red-400">{error}</p>}
//     </div>
//   );
// }

export default function Input({ label, id, error, className = "", ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-content">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? "true" : "false"}
        className={`min-h-11 w-full rounded-lg border bg-subtle px-3 text-base text-content outline-none placeholder:text-content-muted focus:border-primary focus:ring-2 focus:ring-primary/40 dark:bg-page ${
          error ? "border-danger" : "border-line"
        } ${className}`}
        {...props}
      />
      {error && <p className="text-sm text-danger-fg">{error}</p>}
    </div>
  );
}