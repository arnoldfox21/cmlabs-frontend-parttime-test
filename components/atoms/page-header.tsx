interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="mb-10">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
        <span className="text-foreground">{title}</span>
      </h1>
      {subtitle && (
        <p className="mt-2 text-muted text-base">{subtitle}</p>
      )}
      <div className="mt-4 h-px w-16 bg-linear-to-r from-primary to-transparent rounded-full" />
    </div>
  );
}
