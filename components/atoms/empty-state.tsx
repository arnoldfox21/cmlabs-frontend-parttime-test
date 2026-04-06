interface EmptyStateProps {
  message?: string;
}

export default function EmptyState({
  message = "No results found",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-primary/10 blur-2xl rounded-full" />
        <div className="relative w-20 h-20 rounded-2xl bg-surface border border-border flex items-center justify-center">
          <svg className="w-9 h-9 text-muted/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>
      <p className="text-muted text-base max-w-xs">{message}</p>
    </div>
  );
}
