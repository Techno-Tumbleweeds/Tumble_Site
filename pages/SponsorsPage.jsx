export default function SponsorsPage() {
  return (
    <div className="page">
      <h1>Our Sponsors</h1>

      <p>Thank you to the organizations who support our program.</p>

      <div className="sponsor-grid">
        <div className="sponsor-card">
          <h3>Company A</h3>
          <p>Hardware support and machining assistance.</p>
        </div>

        <div className="sponsor-card">
          <h3>Company B</h3>
          <p>Funding for registration and parts.</p>
        </div>

        <div className="sponsor-card">
          <h3>Company C</h3>
          <p>Software mentorship and cloud resources.</p>
        </div>
      </div>
    </div>
  );
}
