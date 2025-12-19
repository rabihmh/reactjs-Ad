type UserPanelProps = {
  name: string;
  email: string;
};

export function UserPanel({ name, email }: UserPanelProps) {
  return (
    <section className="card user-card">
      <div>
        <p className="eyebrow">Signed in as</p>
        <h2 className="panel-title">{name}</h2>
        <p className="muted">{email}</p>
      </div>
      <div className="status-pill">Authenticated</div>
    </section>
  );
}

