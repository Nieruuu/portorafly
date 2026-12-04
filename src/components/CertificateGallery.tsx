import type { PointerEvent } from 'react';
import { certificates } from '../content/certificates';
import './certificate-gallery.css';

function ExternalArrow() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M7 17 17 7M7 7h10v10" /></svg>;
}

/** Tilts a card toward the pointer and moves its glare; CSS only applies it on fine hover pointers. */
function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  card.style.setProperty('--ry', `${((x - 0.5) * 9).toFixed(2)}deg`);
  card.style.setProperty('--rx', `${((0.5 - y) * 7).toFixed(2)}deg`);
  card.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
  card.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
}

function untilt(event: PointerEvent<HTMLElement>) {
  for (const name of ['--rx', '--ry', '--gx', '--gy']) event.currentTarget.style.removeProperty(name);
}

export function CertificateGallery() {
  return (
    <section className="certificate-section" id="certificates" aria-labelledby="certificates-heading">
      <div className="certificate-layout wrap">
        <div className="certificate-heading">
          <div>
            <p className="section-label">Sertifikasi & pembelajaran</p>
            <h2 id="certificates-heading">Sertifikat</h2>
          </div>
          <p>Rekam jejak belajar dan kompetensi di bidang pengembangan web, sistem, dan infrastruktur.</p>
          <span className="certificate-count">{certificates.length} sertifikat</span>
        </div>
        <ul className="certificate-grid">
          {certificates.map((item, index) => {
            const customUrl = item.url.trim();
            const destination = customUrl || item.file;
            const isExternal = Boolean(customUrl);
            return (
              <li key={item.id}>
                <article className="certificate-card" onPointerMove={tilt} onPointerLeave={untilt}>
                  <a className="certificate-preview" href={destination} target="_blank" rel="noreferrer" aria-label={`Buka sertifikat ${item.title}`}>
                    <img src={item.thumbnail} alt={`Pratinjau ${item.title}`} loading="lazy" />
                    <span className="certificate-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="certificate-preview-arrow" aria-hidden="true"><ExternalArrow /></span>
                  </a>
                  <div className="certificate-card-copy">
                    <p className="certificate-issuer">{item.issuer}</p>
                    <h3>{item.title}</h3>
                    <p className="certificate-date">{item.date}</p>
                    <a className="certificate-link" href={destination} target="_blank" rel="noreferrer">
                      {isExternal ? 'Verifikasi sertifikat' : 'Lihat sertifikat'} <ExternalArrow />
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
