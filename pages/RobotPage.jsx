export default function RobotPage() {
  return (
    <div className="page">
      <h1>Our Robot</h1>
      <p>
        Overview of our robot, design decisions, subsystems, and engineering
        process.
      </p>

      <section>
        <h2>Drivetrain</h2>
        <p>Details about motors, gearing, wheels, and odometry configuration.</p>
      </section>

      <section>
        <h2>Manipulator</h2>
        <p>Intake, lift, arm, or launcher descriptions.</p>
      </section>

      <section>
        <h2>Electronics</h2>
        <p>Control Hub, Expansion Hub, wiring, sensors, and power layout.</p>
      </section>
    </div>
  );
}
