'use client';

import { useState } from 'react';
import { androidIndustries } from '../lib/android-development';

export default function AndroidIndustries() {
  const [selected, setSelected] = useState(androidIndustries[0]);
  return (
    <div className="android-industries">
      <div className="android-industry-options" role="group" aria-label="Choose an industry">
        {androidIndustries.map((industry) => (
          <button type="button" key={industry.id} aria-pressed={selected.id === industry.id}
            aria-controls="android-industry-examples" onClick={() => setSelected(industry)}>
            {industry.title}<i className="arrow" aria-hidden="true" />
          </button>
        ))}
      </div>
      <article className="android-industry-card" id="android-industry-examples" aria-live="polite">
        <h3>{selected.title}</h3>
        <p>{selected.description}</p>
        <ul className="android-checks">{selected.examples.map((example) => <li key={example}>{example}</li>)}</ul>
        <a href={selected.href} className="text-link">{selected.link}<i className="arrow" aria-hidden="true" /></a>
      </article>
    </div>
  );
}
