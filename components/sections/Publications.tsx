const Publications = () => {
  return (
    <section className="section" id="publications">
      <div className="container">
        <span className="section-label">Research</span>
        <h2 className="section-title">Publications</h2>

        <div className="pub-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <h3 style={{ fontSize: 'var(--text-md)', margin: 0, color: 'var(--text-heading)', flex: 1, minWidth: '200px' }}>
              Effects of Supervised Fine-Tuning and Reinforcement Learning on Vision-Language Models for Construction Safety Inspection
            </h3>
            <span className="pub-status pub-status--under-review" style={{ textTransform: 'none' }}>
              Submitted, Dec 2026
            </span>
          </div>

          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            K. Ghorab, <strong>N. Shan</strong>, P. Zangeneh
          </p>

          <p className="text-mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: 0 }}>
            ASCE Journal of Construction Engineering and Management
          </p>
        </div>
      </div>
    </section>
  );
};

export default Publications;
