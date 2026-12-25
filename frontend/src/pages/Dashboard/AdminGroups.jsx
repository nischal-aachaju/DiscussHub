
// import { Link } from "react-router-dom";
// import Button from "../../components/ui/Button";

// const stats = [
//   { label: "Total groups", value: 12, note: "Across Discuss Hub", dot: "bg-blue-500" },
//   { label: "Total members", value: 186, note: "All groups combined", dot: "bg-green-500" },
//   { label: "Active today", value: 9, note: "Groups with activity", dot: "bg-blue-500" },
// ];

// const groups = [
//   { id: "GROUP-1234", name: "Developers Nepal", initials: "DN", members: 28, created: "Sep 12, 2026", last: "2 min ago", active: true },
//   { id: "GROUP-4821", name: "Design Circle", initials: "DC", members: 12, created: "Sep 08, 2026", last: "18 min ago", active: true },
//   { id: "GROUP-9017", name: "Study Room", initials: "SR", members: 8, created: "Aug 30, 2026", last: "1 hr ago", active: true },
//   { id: "GROUP-7742", name: "Gaming Squad", initials: "GS", members: 64, created: "Aug 21, 2026", last: "3 hr ago", active: true },
//   { id: "GROUP-3058", name: "Project Alpha", initials: "PA", members: 16, created: "Jul 14, 2026", last: "2 days ago", active: false },
// ];

// const selectClass =
//   "min-h-11 w-full rounded-lg border border-white/10 bg-[#0d1017] px-3 text-sm text-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40 sm:w-auto";

// export default function AdminGroups() {
//   return (
//     <div className="min-h-[calc(100dvh-4rem)] bg-primary-background px-4 py-8 text-white sm:px-8 sm:py-12 lg:px-16">
//       <div className="mx-auto w-full max-w-6xl">

//         {/* Header */}
//         <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
//           <div>
//             <h1 className="text-2xl font-bold sm:text-4xl">Group management</h1>
//             <p className="mt-1 text-xs text-gray-400 sm:text-sm">
//               View every group, monitor membership, and manage group lifecycle.
//             </p>
//           </div>
//           <div className=" flex flex-row gap-2 items-center">
//             <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0d1017] px-4 py-3">
//               <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-500 text-sm">
//                 ✓
//               </span>
//               <div>
//                 <p className="text-xs font-semibold">Admin access only</p>
//                 <p className="text-[11px] text-gray-500">You can manage all groups</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Stats */}
//         <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           {stats.map((s) => (
//             <div key={s.label} className="rounded-2xl border border-white/10 bg-[#0d1017] p-5">
//               <div className="flex items-start justify-between">
//                 <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
//                   {s.label}
//                 </p>
//                 <span className={`h-3 w-3 rounded-full ${s.dot}`} />
//               </div>
//               <p className="mt-3 text-3xl font-bold">{s.value}</p>
//               <p className="mt-1 text-xs text-gray-500">{s.note}</p>
//             </div>
//           ))}
//         </div>

//         {/* Toolbar */}
//         <h2 className="mt-10 text-lg font-semibold">All groups</h2>
//         <div className="mt-4 flex flex-col gap-3 lg:flex-row">
//           <input
//             type="search"
//             placeholder="Search groups by name or ID"
//             className="min-h-11 w-full flex-1 rounded-lg border border-white/10 bg-[#0d1017] px-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40"
//           />
//           <div className="flex flex-col gap-3 sm:flex-row">
//             <select className={selectClass} defaultValue="all">
//               <option value="all">All status</option>
//               <option value="active">Active</option>
//               <option value="inactive">Inactive</option>
//             </select>
//             <select className={selectClass} defaultValue="members">
//               <option value="members">Sort: Members</option>
//               <option value="created">Sort: Created</option>
//               <option value="active">Sort: Last active</option>
//             </select>
//             <Button variant="light" className="sm:px-8">Export list</Button>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1017]">
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-190 text-left text-sm">
//               <thead>
//                 <tr className="bg-[#161a23] text-[10px] uppercase tracking-wider text-gray-400">
//                   <th className="px-5 py-3 font-semibold">Group</th>
//                   <th className="px-5 py-3 font-semibold">Members</th>
//                   <th className="px-5 py-3 font-semibold">Created</th>
//                   <th className="px-5 py-3 font-semibold">Last active</th>
//                   <th className="px-5 py-3 font-semibold">Status</th>
//                   <th className="px-5 py-3 text-right font-semibold">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-white/5">
//                 {groups.map((g) => (
//                   <tr key={g.id} className="transition hover:bg-white/3">
//                     <td className="px-5 py-3">
//                       <div className="flex items-center gap-3">
//                         <span
//                           className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${g.active ? "bg-blue-500 text-white" : "bg-[#161a23] text-gray-300"
//                             }`}
//                         >
//                           {g.initials}
//                         </span>
//                         <div>
//                           <p className="font-semibold">{g.name}</p>
//                           <p className="text-[11px] text-gray-500">{g.id}</p>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-5 py-3 font-semibold">{g.members}</td>
//                     <td className="px-5 py-3 text-gray-400">{g.created}</td>
//                     <td className="px-5 py-3 text-gray-400">{g.last}</td>
//                     <td className="px-5 py-3">
//                       <span
//                         className={`inline-block rounded-full px-4 py-1 text-[11px] font-semibold ${g.active
//                           ? "bg-green-500/15 text-green-400"
//                           : "bg-yellow-500/15 text-yellow-400"
//                           }`}
//                       >
//                         {g.active ? "Active" : "Inactive"}
//                       </span>
//                     </td>
//                     <td className="px-5 py-3">
//                       <div className="flex items-center justify-end gap-5 text-xs font-medium">
//                         <button type="button" className="text-blue-400 hover:text-blue-300">View</button>
//                         <button type="button" className="text-red-400 hover:text-red-300">Disband</button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Pagination */}
//         <div className="mt-4 flex flex-col items-center justify-between gap-3 text-xs text-gray-500 sm:flex-row">
//           <p>Showing 1–5 of 12 groups</p>
//           <div className="flex items-center gap-4">
//             <button type="button" className="hover:text-white">‹ Prev</button>
//             <button type="button" className="font-semibold text-white">1</button>
//             <button type="button" className="hover:text-white">2</button>
//             <button type="button" className="hover:text-white">3 ›</button>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }
import { Search, ShieldCheck } from "lucide-react";
import Button from "../../components/ui/Button";

const stats = [
  { label: "Total groups", value: 12, note: "Across Discuss Hub", dot: "bg-primary" },
  { label: "Total members", value: 186, note: "All groups combined", dot: "bg-success-fg" },
  { label: "Active today", value: 9, note: "Groups with activity", dot: "bg-primary" },
];

const groups = [
  { id: "GROUP-1234", name: "Developers Nepal", initials: "DN", members: 28, created: "Sep 12, 2026", last: "2 min ago", active: true },
  { id: "GROUP-4821", name: "Design Circle", initials: "DC", members: 12, created: "Sep 08, 2026", last: "18 min ago", active: true },
  { id: "GROUP-9017", name: "Study Room", initials: "SR", members: 8, created: "Aug 30, 2026", last: "1 hr ago", active: true },
  { id: "GROUP-7742", name: "Gaming Squad", initials: "GS", members: 64, created: "Aug 21, 2026", last: "3 hr ago", active: true },
  { id: "GROUP-3058", name: "Project Alpha", initials: "PA", members: 16, created: "Jul 14, 2026", last: "2 days ago", active: false },
];

const selectClass =
  "h-10 w-full cursor-pointer rounded-lg border border-line-strong bg-surface px-3 text-sm font-medium text-content outline-none focus:border-primary focus:ring-2 focus:ring-primary/40 sm:w-auto";

export default function AdminGroups() {
  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-page px-4 py-8 text-content sm:px-8 sm:py-12 lg:px-16">
      <div className="mx-auto w-full max-w-6xl">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">Group management</h1>
            <p className="mt-1 text-xs text-content-secondary sm:text-sm">
              View every group, monitor membership, and manage group lifecycle.
            </p>
          </div>
          
        </div>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-start justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-content-muted">
                  {s.label}
                </p>
                <span className={`h-2 w-2 rounded-full ${s.dot}`} />
              </div>
              <p className="mt-2 text-3xl font-bold">{s.value}</p>
              <p className="mt-1 text-xs text-content-muted">{s.note}</p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center">
          <h2 className="text-lg font-semibold lg:mr-auto">All groups</h2>
          <div className="relative w-full lg:w-72">
            <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-content-muted" />
            <input
              type="search"
              aria-label="Search groups by name or ID"
              placeholder="Search groups by name or ID"
              className="h-10 w-full rounded-lg border border-line bg-subtle pl-9 pr-3 text-sm text-content outline-none placeholder:text-content-muted focus:border-primary focus:ring-2 focus:ring-primary/40 dark:bg-page"
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <select aria-label="Filter by status" className={selectClass} defaultValue="all">
              <option value="all">All status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <select aria-label="Sort groups" className={selectClass} defaultValue="members">
              <option value="members">Sort: Members</option>
              <option value="created">Sort: Created</option>
              <option value="active">Sort: Last active</option>
            </select>
            <Button variant="outline">Export list</Button>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
          <div className="overflow-x-auto">
            <table className="w-full min-w-190 text-left text-sm">
              <thead>
                <tr className="bg-subtle text-[10px] uppercase tracking-wider text-content-muted">
                  <th className="px-5 py-3 font-semibold">Group</th>
                  <th className="px-5 py-3 font-semibold">Members</th>
                  <th className="px-5 py-3 font-semibold">Created</th>
                  <th className="px-5 py-3 font-semibold">Last active</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {groups.map((g) => (
                  <tr key={g.id} className="transition hover:bg-subtle">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${g.active ? "bg-primary text-on-solid" : "bg-subtle text-content-secondary"
                            }`}
                        >
                          {g.initials}
                        </span>
                        <div>
                          <p className="font-semibold">{g.name}</p>
                          <p className="text-[11px] text-content-muted">{g.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 font-semibold">{g.members}</td>
                    <td className="px-5 py-3 text-content-secondary">{g.created}</td>
                    <td className="px-5 py-3 text-content-secondary">{g.last}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${g.active
                          ? "bg-success-bg text-success-fg"
                          : "bg-warning-bg text-warning-fg"
                          }`}
                      >
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
                        {g.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="link" size="sm">View</Button>
                        <Button variant="dangerLink" size="sm">Disband</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-line px-5 py-3 text-xs text-content-muted sm:flex-row">
            <p>Showing 1–5 of 12 groups</p>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="sm">Prev</Button>
              <Button variant="ghost" size="sm" aria-current="page">1</Button>
              <Button variant="link" size="sm">2</Button>
              <Button variant="link" size="sm">3</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}