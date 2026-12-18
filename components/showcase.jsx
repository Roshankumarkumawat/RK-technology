'use client';

import { useState } from 'react';
import { Cards } from './site';

export function ShowcaseControls({ label, selected, count, onSelect }) {
  return (
    <div className="showcase-controls">
      <button type="button" aria-label={'Previous ' + label} onClick={() => onSelect((selected + count - 1) % count)}>‹</button>
      <button type="button" aria-label={'Next ' + label} onClick={() => onSelect((selected + 1) % count)}>›</button>
    </div>
  );
}

export function ProjectShowcase({ projects }) {
  const [selected, setSelected] = useState(0);
  const { slug, title, category, field, summary, photo } = projects[selected];

  return (
    <div className="home-project-showcase">
      <div className="home-project-preview">
        <img src={'/assets/home/' + photo + '.webp'} alt="" width="508" height="508" />
        <span aria-hidden="true">{selected + 1} / {projects.length}</span>
      </div>
      <div className="home-project-info">
        <div className="filters" role="group" aria-label="Select a project concept">
          {projects.map((project, index) => (
            <button className="filter" type="button" key={project.slug} aria-pressed={selected === index} aria-controls="featured-project" onClick={() => setSelected(index)}>{project.title}</button>
          ))}
        </div>
        <div id="featured-project" aria-live="polite">
          <p className="eyebrow">{category} · {field}</p>
          <h3>{title}</h3>
          <p>{summary}</p>
          <a className="text-link" href={'/portfolio/' + slug}>View project concept <i className="arrow" aria-hidden="true" /></a>
        </div>
        <ShowcaseControls label="project" selected={selected} count={projects.length} onSelect={setSelected} />
      </div>
    </div>
  );
}

export function PortfolioGrid({ items }) {
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(items.map((item) => item.category))];
  return (
    <>
      <div className="filters" role="group" aria-label="Filter portfolio">
        {categories.map((value) => <button className="filter" aria-pressed={value === category} key={value} type="button" onClick={() => setCategory(value)}>{value}</button>)}
      </div>
      <Cards className="project-grid" heading="h3" path="/portfolio" items={items.filter(item => category === 'All' || item.category === category)} />
    </>
  );
}
