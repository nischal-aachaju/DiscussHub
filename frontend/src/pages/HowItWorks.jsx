const steps = [
  {
    title: "Create or join a group",
    text: "Start a private group, or enter the group ID an admin shared with you.",
  },
  {
    title: "Invite your people",
    text: "Share an invite link or group ID so members can join in one step.",
  },
  {
    title: "Talk, draw and decide",
    text: "Open the voice room, sketch on the shared whiteboard and keep notes in chat.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-fg">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-content sm:text-4xl">
            Up and running in three steps
          </h2>
        </header>

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="rounded-xl border border-line bg-page p-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-medium text-on-solid">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-content">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-content-secondary">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
