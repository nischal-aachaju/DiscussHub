import React from 'react'
const NotesCard = ({ title, desc, onEdit, onDelete }) => {
  return (
    <div className="group relative flex min-h-40 w-full min-w-70 flex-col gap-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1017] p-5 text-white shadow-lg transition duration-200 hover:-translate-y-1 hover:border-white/25 hover:shadow-xl">
      <span className="absolute left-0 top-0 h-full w-1 bg-linear-to-b from-indigo-400 to-purple-500" />

      {(onEdit || onDelete) && (
        <div className="absolute right-3 top-3 flex gap-1">
          {onEdit && (
            <button
              type="button"
              onClick={onEdit}
              aria-label="Edit note"
              className="rounded-lg p-1.5 text-gray-400 transition hover:bg-white/10 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              aria-label="Delete note"
              className="rounded-lg p-1.5 text-gray-400 transition hover:bg-red-500/15 hover:text-red-400"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M3 6h18" />
                <path d="M8 6V4h8v2" />
                <path d="M19 6l-1 14H6L5 6" />
                <path d="M10 11v6M14 11v6" />
              </svg>
            </button>
          )}
        </div>
      )}

      <h3 className="line-clamp-1 pl-2 pr-16 text-lg font-bold sm:text-xl">{title}</h3>
      <p className="line-clamp-4 pl-2 text-sm leading-relaxed text-gray-400">{desc}</p>
    </div>
  )
}

export default NotesCard