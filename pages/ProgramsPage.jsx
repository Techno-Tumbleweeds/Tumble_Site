export default function ProgramsPage() {
  return (
    <div className="page">
      <h1>Programs</h1>
      <p>List of autonomous and tele-op programs we run during competition.</p>

      <ul className="list">
        <li>
          <strong>Autonomous A:</strong> Scores preload, cycles twice, parks.
        </li>
        <li>
          <strong>Autonomous B:</strong> Fast park routine for reliability.
        </li>
        <li>
          <strong>TeleOp:</strong> Full controls with driver-assist routines.
        </li>
        <li>
          <strong>Endgame:</strong> Specialized functions for final scoring.
        </li>
      </ul>
    </div>
  );
}
