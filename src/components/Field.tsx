export default function Field({ label, error, ...props }: { label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="grid gap-1">
      <span className="font-medium">{label}</span>
      <input {...props} aria-invalid={!!error} className={`input w-full ${error ? "input-error" : ""}`} />
      {error && <span className="text-sm text-error">{error}</span>}
    </label>
  );
}
