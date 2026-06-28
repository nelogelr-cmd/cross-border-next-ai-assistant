type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-sm font-bold uppercase text-brand">{eyebrow}</p>
      <h2 className="max-w-3xl text-3xl font-bold leading-tight text-ink">{title}</h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{description}</p>
    </div>
  );
}
