import { AutoBoard } from '../shared/AutoBoard';
import { SaveForm } from '../shared/SaveForm';

export function StraightIn() {
  return (
    <div className="straight-in">
      <div>
        <h1 className="landing-title">Remember your chess openings</h1>
        <section className="landing-card">
          <SaveForm
            heading="Sign up"
            lead="Build your repertoire, then train it a few minutes a day."
            action="Sign up"
          />
        </section>
      </div>
      <AutoBoard />
    </div>
  );
}
