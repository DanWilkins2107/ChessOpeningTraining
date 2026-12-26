import { useSearchParams } from 'react-router-dom';
import { Logo } from '../../shared/Logo/Logo';
import { CONCEPTS } from '../../shared/Logo/concepts';
import './page.css';

const PER_PAGE = 10;

/* Prototype only: compares the round two concepts. ?page=1 and ?page=2 show ten
   each. ?logo=<id> puts one in the real header above. */
export function LogoConcepts() {
  const page = Number(useSearchParams()[0].get('page') ?? 1);
  const shown = CONCEPTS.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  return (
    <div className="logo-grid">
      {shown.map(({ id, name, idea }) => (
        <section key={id} className="logo-card">
          <h2>
            {Number(id.slice(0, 2))}. {name}
          </h2>
          <p>{idea}</p>
          <div className="logo-big">
            <Logo id={id} size={128} />
          </div>
          <div className="logo-lockup">
            <Logo id={id} size={28} /> Chess Opening Training
          </div>
          <div className="logo-sizes">
            {[48, 32, 16].map((size) => (
              <figure key={size}>
                <Logo id={id} size={size} />
                <figcaption>{size}px</figcaption>
              </figure>
            ))}
            <span className="logo-tab">
              <Logo id={id} size={16} /> Tab
            </span>
            <span className="logo-tab logo-tab-dark">
              <Logo id={id} size={16} /> Tab
            </span>
          </div>
        </section>
      ))}
    </div>
  );
}
