import { appendFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { put } from '@vercel/blob';
import { isSupportedCountry, parsePhoneNumberFromString } from 'libphonenumber-js/max';
import nodemailer from 'nodemailer';
import { budgetAmountPattern, budgetCurrencies, budgetOptions, contactEmail, customBudgetOption, defaultPhoneCountry } from '../../../lib/enquiry-options';
import { enquiryServices, services } from '../../../lib/services';
import { solutions } from '../../../lib/solutions';

const enquiryFile = resolve(process.env.RK_ENQUIRY_FILE || '../work/rk-enquiries.ndjson');
const serviceNames = new Set(enquiryServices.map(({ name }) => name));
for (const { aliases } of services) {
  for (const alias of aliases) {
    if (alias.includes(' ')) serviceNames.add(alias);
  }
}
const solutionTitles = new Map(solutions.map(({slug, title}) => [slug, title]));
const maxBytes = 48000;
const budgetAmountFormat = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });
const validBudgetAmount = new RegExp(`^${budgetAmountPattern}$`);

function result(message, status) {
  return Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

function readBudget(fields) {
  const selection = fields.get('budget') || '';
  if (selection !== customBudgetOption) {
    return !selection || budgetOptions.includes(selection) ? selection : undefined;
  }

  const amount = fields.get('budgetAmount')?.trim();
  const amountValue = Number(amount?.replace(',', '.'));
  const currency = fields.get('budgetCurrency');
  if (!amount || !validBudgetAmount.test(amount) || amountValue <= 0 || !budgetCurrencies.includes(currency)) {
    return undefined;
  }

  return `${currency} ${budgetAmountFormat.format(amountValue)}`;
}

async function sendEnquiryEmail(record) {
  const password = process.env.RK_ENQUIRY_GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  if (!password) return;

  const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: contactEmail, pass: password },
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 10000
  });
  const details = [
    `Name: ${record.name}`,
    `Email: ${record.email}`,
    `Service: ${record.service}`,
    record.phone && `Phone: ${record.phone}`,
    record.budget && `Budget: ${record.budget}`,
    record.solution && `Solution: ${record.solution}`,
    `Received: ${record.receivedAt}`
  ].filter(Boolean);

  try {
    await transport.sendMail({
      from: { name: 'RK Technology Website', address: contactEmail },
      to: contactEmail,
      replyTo: { address: record.email },
      subject: `New project enquiry — ${record.service}`,
      text: `${details.join('\n')}\n\nProject details:\n${record.message}`
    });
  } catch (error) {
    console.error('Enquiry was saved, but the email notification failed:', error.code || error.name);
  }
}

export async function POST(request) {
  if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) {
    return result('Please use the enquiry form to send your message.', 415);
  }

  const reader = request.body?.getReader();
  const chunks = [];
  let length = 0;
  if (reader) {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.length;
      if (length > maxBytes) {
        await reader.cancel();
        return result('Please shorten the project description and try again.', 413);
      }
      chunks.push(value);
    }
  }

  const fields = new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
  const name = fields.get('name')?.trim();
  const email = fields.get('email')?.trim();
  const service = fields.get('service');
  const message = fields.get('message')?.trim();
  const phoneInput = fields.get('phone')?.trim();
  const solutionSlug = fields.get('solution') || '';
  const solution = solutionTitles.get(solutionSlug);
  if (!name || name.length > 100 || !email || email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || !serviceNames.has(service) || !message || message.length > 3000 || (solutionSlug && !solution)) {
    return result('Please check the enquiry details and try again.', 422);
  }

  let phone = '';
  if (phoneInput) {
    const country = fields.get('phoneCountry') || defaultPhoneCountry;
    if (phoneInput.length > 40 || !isSupportedCountry(country)) {
      return result('Please enter a valid phone number and country code.', 422);
    }
    const parsedPhone = parsePhoneNumberFromString(phoneInput, { defaultCountry: country, extract: false });
    if (!parsedPhone?.isValid()) {
      return result('Please enter a valid phone number for the selected country, or include its country code with +.', 422);
    }
    phone = parsedPhone.ext ? `${parsedPhone.number} ext. ${parsedPhone.ext}` : parsedPhone.number;
  }

  const budget = readBudget(fields);
  if (budget === undefined) {
    return result('Please choose a budget range or enter a valid amount and currency.', 422);
  }

  const record = { receivedAt: new Date().toISOString(), name, email, phone, service, budget, message };
  if (solution) record.solution = solution;

  try {
    const storeId = process.env.RK_ENQUIRY_BLOB_STORE_ID || process.env.BLOB_STORE_ID;
    if (process.env.BLOB_READ_WRITE_TOKEN || storeId) {
      await put('enquiries/enquiry.json', JSON.stringify(record), {
        access: 'private',
        addRandomSuffix: true,
        contentType: 'application/json',
        storeId
      });
    } else if (process.env.VERCEL === '1') {
      console.error('Enquiry storage is not configured.');
      return result('The enquiry form is temporarily unavailable. Please contact us by email or WhatsApp.', 503);
    } else {
      await mkdir(dirname(enquiryFile), { recursive: true });
      await appendFile(enquiryFile, JSON.stringify(record) + '\n', { mode: 0o600 });
    }
  } catch (error) {
    console.error('Could not save enquiry:', error.message);
    return result('Could not save your enquiry. Please try again.', 500);
  }

  await sendEnquiryEmail(record);
  return result('Thanks. Your enquiry has been received.', 201);
}
