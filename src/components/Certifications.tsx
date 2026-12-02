import { useEffect, useRef, useState } from 'react'
import SectionHeading from './SectionHeading'
import { certificates } from '../data/certifications'
import { asset } from '../lib/asset'
import type { Certificate } from '../types'

export default function Certifications() {
  const [selected, setSelected] = useState<Certificate | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (selected && !d.open) d.showModal()
    if (!selected && d.open) d.close()
  }, [selected])

  return (
    <section id="certifications" className="section" aria-labelledby="cert-title">
      <div className="container">
        <SectionHeading
          id="cert-title"
          title="Certifications"
          intro="Scans of the original certificates. Only the Nexvia certificate lists a verification page."
        />
        <ul className="certs">
          {certificates.map((c) => (
            <li key={c.id} className="cert">
              <img
                src={asset(c.thumb)}
                alt={c.alt}
                width={c.thumbWidth}
                height={c.thumbHeight}
                loading="lazy"
                decoding="async"
              />
              <div className="cert__body">
                <h3>{c.title}</h3>
                <p className="meta">{c.issuer}</p>
                <dl className="cert__facts">
                  <div>
                    <dt>{c.id === 'tutedude' || c.id === 'kodacy' || c.id === 'forage' ? 'Completed' : 'Dated'}</dt>
                    <dd>{c.dateLabel}</dd>
                  </div>
                  {c.duration && (
                    <div>
                      <dt>Duration</dt>
                      <dd>{c.duration}</dd>
                    </div>
                  )}
                  {c.credentialId && (
                    <div>
                      <dt>Certificate ID</dt>
                      <dd>{c.credentialId}</dd>
                    </div>
                  )}
                </dl>
                {c.activities && (
                  <>
                    <p className="cert__list-title">Activities listed on the certificate</p>
                    <ul className="project__list">
                      {c.activities.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </>
                )}
                <div className="actions actions--tight">
                  <a className="btn btn--small btn--primary" href={asset(c.pdf)} target="_blank" rel="noopener noreferrer">
                    View Certificate
                    <span className="sr-only">: {c.title} (PDF, opens in a new tab)</span>
                  </a>
                  <button type="button" className="btn btn--small" onClick={() => setSelected(c)}>
                    Preview
                    <span className="sr-only"> {c.title}</span>
                  </button>
                  {c.verifyUrl && (
                    <a className="btn btn--small" href={c.verifyUrl} target="_blank" rel="noopener noreferrer">
                      Verification page
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="preview"
        aria-labelledby="preview-title"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelected(null)
        }}
      >
        {selected && (
          <div className="preview__inner">
            <div className="preview__bar">
              <h3 id="preview-title">{selected.title}</h3>
              <button type="button" className="btn btn--small" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
            <img src={asset(selected.thumb)} alt={selected.alt} width={selected.thumbWidth} height={selected.thumbHeight} />
            <p>
              <a href={asset(selected.pdf)} target="_blank" rel="noopener noreferrer">
                Open the original PDF
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        )}
      </dialog>
    </section>
  )
}
