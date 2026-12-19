'use client';

import { useState } from 'react';
import { getCountries, getCountryCallingCode } from 'libphonenumber-js/min';
import { budgetAmountPattern, budgetCurrencies, budgetOptions, customBudgetOption, defaultPhoneCountry } from '../lib/enquiry-options';

const countryNames = new Intl.DisplayNames('en', { type: 'region' });
const phoneCountries = getCountries().map((code) => ({
  code,
  name: countryNames.of(code),
  callingCode: getCountryCallingCode(code)
})).sort((a, b) => a.name.localeCompare(b.name, 'en'));

export default function EnquiryForm({ serviceOptions, selectedService = '', solution, title }) {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [customBudget, setCustomBudget] = useState(false);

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
      if (response.ok) {
        form.reset();
        setCustomBudget(false);
      }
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
      <div className="form-row enquiry-contact-row">
        <fieldset className="enquiry-phone">
          <legend>Phone <span className="optional">(optional)</span></legend>
          <div className="enquiry-phone-fields">
            <select name="phoneCountry" aria-label="Country calling code" defaultValue={defaultPhoneCountry}>
              {phoneCountries.map(({ code, name, callingCode }) => (
                <option key={code} value={code}>{name} (+{callingCode})</option>
              ))}
            </select>
            <input name="phone" type="tel" autoComplete="tel" aria-label="Phone number" placeholder="Number" maxLength={40} />
          </div>
        </fieldset>
        <div>
          <label>Budget <span className="optional">(optional)</span>
            <select name="budget" onChange={(event) => setCustomBudget(event.target.value === customBudgetOption)}>
              <option value="">Select a range</option>
              {budgetOptions.map((budget) => <option key={budget}>{budget}</option>)}
              <option value={customBudgetOption}>Enter my own budget</option>
            </select>
          </label>
          {customBudget && (
            <div className="enquiry-budget-fields">
              <label>Amount
                <input name="budgetAmount" inputMode="decimal" pattern={budgetAmountPattern} maxLength={15} placeholder="e.g. 25000" required />
              </label>
              <label>Currency
                <select name="budgetCurrency" defaultValue="INR" required>
                  {budgetCurrencies.map((currency) => <option key={currency}>{currency}</option>)}
                </select>
              </label>
            </div>
          )}
        </div>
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
