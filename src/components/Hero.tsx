type HeroProps = {
  ctaLabel: string;
  onCtaClick: () => Promise<void>;
};

export function Hero({ ctaLabel, onCtaClick }: HeroProps) {
  return (
    <div className="hero">
      <div className="hero-card">
        <p className="eyebrow">Customer Support</p>
        <h1 className="title">Netways Support Portal</h1>
        <p className="subtitle">Secure access for customers</p>
        <div className="actions">
          <button className="button primary" onClick={onCtaClick}>
            {ctaLabel}
          </button>
        </div>
      </div>
      <div className="hero-accent" />
    </div>
  );
}

