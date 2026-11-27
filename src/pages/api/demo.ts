// Demo form endpoint, port of norva_handle_demo(): validate, then send through Resend,
// and return to #book-a-demo with a status flag. Runs on demand on Vercel; every page
// stays prerendered.
export const prerender = false;

import type { APIRoute } from 'astro';

const THANKS = '/?demo=thanks#book-a-demo';
const ERROR = '/?demo=error#book-a-demo';

const redirect = (to: string) =>
  new Response(null, { status: 303, headers: { Location: to } });

// Same rule WordPress used (is_email) in a form this strict: one @, a dot in the domain.
const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return redirect(ERROR);
  }

  const field = (name: string) => String(form.get(name) ?? '').trim();
  const name = field('name');
  const email = field('email');
  const company = field('company');

  // Honeypot: people never see it, bots fill it. Silently pretend success.
  if (field('website') !== '') return redirect(THANKS);

  if (name === '' || !isEmail(email)) return redirect(ERROR);

  const key = process.env.RESEND_API_KEY ?? '';
  const from = process.env.RESEND_FROM ?? '';
  const to = process.env.DEMO_TO_EMAIL ?? '';

  if (!key || !from || !to) {
    console.error(
      'Norva: demo email is not configured (RESEND_API_KEY, RESEND_FROM, DEMO_TO_EMAIL).'
    );
    return redirect(ERROR);
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Norva demo request: ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nCompany: ${company}\n`,
      }),
    });

    if (!res.ok) {
      console.error('Norva: demo request email could not be sent.', res.status, await res.text());
      return redirect(ERROR);
    }
  } catch (error) {
    console.error('Norva: demo request email could not be sent.', error);
    return redirect(ERROR);
  }

  return redirect(THANKS);
};

export const GET: APIRoute = () =>
  new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });