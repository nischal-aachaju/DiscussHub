const styles = {
  error: "bg-danger-bg text-danger-fg text-yellow-500",
  success: "bg-success-bg text-success-fg",
};

export default function Alert({ type = "error", children }) {
  if (!children) return null;
  return (
    <div role="alert" className={`rounded-lg px-4 py-3 text-sm ${styles[type]}`}>
      {children}
    </div>
  );
}
