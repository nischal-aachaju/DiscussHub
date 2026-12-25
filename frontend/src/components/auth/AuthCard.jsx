
// // white mode

// // export default function AuthCard({ title, subtitle, children, footer }) {
// //   return (
// //     <div
// //       className="flex min-h-[calc(100vh-4rem)] items-start justify-center
// //       bg-linear-to-br from-brand-50 via-slate-50 to-brand-100 px-4 py-8 sm:items-center sm:py-12"
// //     >
// //       <div
// //         className="w-full max-w-md p-6 bg-white shadow-sm rounded-2xl ring-1 ring-slate-200 sm:p-8"
// //       >
// //         <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
// //         <p className="mt-1 text-slate-600">{subtitle}</p>
// //         <div className="mt-6">{children}</div>
// //         {footer && (
// //           <p className="mt-6 text-sm text-center text-slate-600">{footer}</p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // dark mode

// export default function AuthCard({ title, subtitle, children, footer }) {
//   return (
//     <div
//       className="flex min-h-[calc(100dvh-4rem)] items-start justify-center
//       bg-linear-to-br from-primary-background to-[#141a24] px-4 py-8 sm:items-center sm:py-12"
//     >
//       <div
//         className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0d1017] p-6 shadow-xl sm:p-8"
//       >
//         <h1 className="text-2xl font-bold text-white">{title}</h1>
//         <p className="mt-1 text-gray-400">{subtitle}</p>
//         <div className="mt-6">{children}</div>
//         {footer && (
//           <p className="mt-6 text-sm text-center text-gray-400">{footer}</p>
//         )}
//       </div>
//     </div>
//   );
// }

import createImage from "../../assets/images/createImage.png";
import createImageDark from "../../assets/images/createImageDark.png";

export default function AuthCard({ title, subtitle, children, footer }) {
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
          <img src={createImage} alt="" className="h-auto w-full dark:hidden" />
          <img src={createImageDark} alt="" className="hidden h-auto w-full dark:block" />
          <h2 className="mt-6 text-xl font-semibold text-content">
            Pick up where your group left off.
          </h2>
          <p className="mt-2 text-sm text-content-secondary">
            Voice rooms, a shared whiteboard and group chat are one click away.
          </p>
        </div>
      </aside>
    </div>
  );
}
