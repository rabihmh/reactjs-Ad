import type { PropsWithChildren } from "react";

type AuthLayoutProps = PropsWithChildren<{
  title: string;
  subtitle: string;
  logoutLabel: string;
  onLogout: () => Promise<void>;
}>;

export function AuthLayout({
  title,
  subtitle,
  logoutLabel,
  onLogout,
  children
}: AuthLayoutProps) {
  return (
    <div className="page">
      <header className="app-header">
        <div>
          <p className="eyebrow">Customer Support</p>
          <h1 className="title">{title}</h1>
          <p className="subtitle">{subtitle}</p>
        </div>
        <button className="button ghost" onClick={onLogout}>
          {logoutLabel}
        </button>
      </header>
      <main className="content">{children}</main>
    </div>
  );
}

