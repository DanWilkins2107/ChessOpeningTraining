import { useSearchParams } from 'react-router-dom';
import { LOGOS, Logo } from '../../shared/Logo/Logo';
import './page.css';

/* Prototype only: compares the logo concepts. ?logo=<id> shows one, and puts
   it in the real header above. */
export function LogoConcepts() {
  const picked = useSearchParams()[0].get('logo');
  const entries = Object.entries(LOGOS);
  const shown = picked ? entries.filter(([id]) => id === picked) : entries;
  return (
    <div className={picked ? 'logo-one' : 'logo-grid'}>
      {shown.map(([id, { name, idea }]) => (
        <section key={id} className="logo-card">
          <h2>
            {entries.findIndex(([key]) => key === id) + 1}. {name}
          </h2>
          <p>{idea}</p>
          <div className="logo-big">
            <Logo id={id} size={picked ? 200 : 112} />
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
