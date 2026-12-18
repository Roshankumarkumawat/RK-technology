'use client';

import { useState } from 'react';
import { ShowcaseControls } from './showcase';

export function ServiceFeatureSelector({ options, label = 'Service features' }) {
  const [selected, setSelected] = useState(0);
  const option = options[selected];

  return (
    <div className="service-selector">
      <div className="service-option-list" role="group" aria-label={label}>
        {options.map((item, index) => (
          <button type="button" key={item.title} aria-pressed={selected === index} aria-controls="mobile-service-preview" onClick={() => setSelected(index)}>
            {item.title}<i className="arrow" aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="service-preview" id="mobile-service-preview" aria-live="polite">
        <img src={option.image} alt="" loading="lazy" />
        <div className="service-preview-copy">
          <h3>{option.title}</h3>
          <p>{option.summary}</p>
          {option.href && <a className="button button-primary" href={option.href}>{option.link} <i className="arrow" aria-hidden="true" /></a>}
        </div>
      </div>
    </div>
  );
}

export function ServiceProcess({ stages }) {
  const [selected, setSelected] = useState(0);
  const stage = stages[selected];

  return (
    <div className="service-process">
      <div className="service-stage-controls" role="group" aria-label="Development stages">
        {stages.map((item, index) => (
          <button type="button" key={item.title} aria-pressed={selected === index} aria-controls="mobile-stage" onClick={() => setSelected(index)}>
            <span aria-hidden="true">0{index + 1}</span>{item.title}
          </button>
        ))}
      </div>
      <div className="service-stage" id="mobile-stage">
        <div aria-live="polite">
          <h3>{stage.title}</h3>
          <p>{stage.summary}</p>
          <ul className="service-stage-grid">
            {stage.steps.map(([title, text]) => <li key={title}><h4>{title}</h4><p>{text}</p></li>)}
          </ul>
        </div>
        <div className="service-stage-footer">
          <progress aria-label="Development stage" value={selected + 1} max={stages.length} />
          <ShowcaseControls label="stage" selected={selected} count={stages.length} onSelect={setSelected} />
        </div>
      </div>
    </div>
  );
}

export function ServiceFaq({ groups }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="service-faq-grid">
      <div className="service-faq-controls" role="group" aria-label="FAQ topics">
        {groups.map(({ title }, index) => (
          <button type="button" key={title} aria-pressed={selected === index} aria-controls="mobile-faq-answers" onClick={() => setSelected(index)}>{title}</button>
        ))}
      </div>
      <div className="service-faq-answers" id="mobile-faq-answers" aria-live="polite">
        {groups[selected].questions.map(([question, answer], index) => (
          <details key={question} open={index === 0}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
