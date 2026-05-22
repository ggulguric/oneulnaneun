import { type ReactNode } from "react";

type AppShellProps = {
  children: ReactNode;
  className?: string;
  footer?: ReactNode;
};

export function AppShell({ children, className = "", footer }: AppShellProps) {
  return (
    <div
      className={`mx-auto flex min-h-dvh w-full max-w-md flex-col ${className}`}
    >
      <div className="flex flex-1 flex-col px-5 pb-4 pt-6">{children}</div>
      {footer && (
        <footer className="sticky bottom-0 bg-gradient-to-t from-cream-100 via-cream-100 to-transparent px-5 pb-6 pt-4 safe-bottom">
          {footer}
        </footer>
      )}
    </div>
  );
}
