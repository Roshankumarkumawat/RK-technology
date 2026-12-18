'use client';

import { useState } from 'react';
import { budgetOptions } from '../lib/enquiry-options';

export default function EnquiryForm({ serviceOptions, selectedService = '', solution, title }) {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setStatus('Sending your enquiry…');
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new URLSearchParams(new FormData(form))
      });
      const result = await response.json();
      setStatus(result.message);
      if (response.ok) form.reset();
    } catch {
      setStatus('Could not send your enquiry. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="enquiry-form" method="post" action="/api/enquiries" onSubmit={submit}>
      {title && <h2>{title}</h2>}
      {solution && <input type="hidden" name="solution" value={solution} />}
      <div className="form-row">
        <label>Name <input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Email <input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
      </div>
      <div className="form-row">
        <label>Phone <span className="optional">(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
        <label>Budget <span className="optional">(optional)</span><select name="budget"><option value="">Select a range</option>{budgetOptions.map((budget) => <option key={budget}>{budget}</option>)}</select></label>
      </div>
      <label>Service
        <select name="service" required defaultValue={selectedService}>
          <option value="">Choose a service</option>
          {serviceOptions.map(({name}) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label>Project details <textarea name="message" rows={4} required maxLength={3000} /></label>
      <button className="button button-primary" type="submit" disabled={sending}>Send enquiry <i className="arrow" aria-hidden="true" /></button>
      <p className="form-status" role="status">{status}</p>
    </form>
  );
}
