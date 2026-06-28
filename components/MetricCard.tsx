type MetricCardProps = {
  label: string;
  value: string;
  detail: string;
  tone?: "green" | "red";
};

export function MetricCard({ label, value, detail, tone }: MetricCardProps) {
  const valueColor =
    tone === "green" ? "text-accent" : tone === "red" ? "text-red-600" : "text-ink";

  return (
    <section className="panel p-5">
      <p className="label">{label}</p>
      <strong className={`mt-3 block text-3xl ${valueColor}`}>{value}</strong>
      <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
    </section>
  );
}
