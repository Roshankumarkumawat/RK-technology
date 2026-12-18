'use client';

import { useState } from 'react';
import { ShowcaseControls } from './showcase';

export default function ServiceExplorer({ services }) {
  const [selected, setSelected] = useState(0);
  const { slug, title, summary, features, photo } = services[selected];

  return (
    <div className="service-explorer">
      <div className="service-options" role="group" aria-label="Featured services">
        {services.map((service, index) => (
          <button key={service.slug} type="button" aria-pressed={index === selected} aria-controls="featured-service-detail" onClick={() => setSelected(index)}>
            <span className="service-option-icon" aria-hidden="true">{service.symbol}</span>
            {service.title}
          </button>
        ))}
      </div>
      <div className="service-feature">
        <div className="service-feature-toolbar">
          <progress aria-label="Selected service" value={selected + 1} max={services.length} />
          <ShowcaseControls label="service" selected={selected} count={services.length} onSelect={setSelected} />
        </div>
        <div className="service-feature-body" id="featured-service-detail" aria-live="polite">
          <img className="service-feature-photo" src={'/assets/home/' + photo + '.webp'} alt="" width="508" height="508" />
          <div className="service-feature-summary">
            <h3>{title}</h3>
            <p>{summary}</p>
            <ul className="home-checklist">
              {features.map(([name]) => <li key={name}>{name}</li>)}
            </ul>
            <div className="actions">
              <a className="button button-primary" href={'/services/' + slug}>View service details <i className="arrow" aria-hidden="true" /></a>
              <a className="button button-outline" href={'/contact?service=' + slug}>Discuss this service</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
