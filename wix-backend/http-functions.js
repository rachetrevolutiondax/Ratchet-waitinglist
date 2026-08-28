import wixData from 'wix-data';
import {response} from 'wix-http-functions';

const COLLECTION = 'Waitlist';
const ALLOWED_ORIGIN = '*';

const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store'
};

function json(status, payload) {
  return response({status, headers, body: JSON.stringify(payload)});
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value);
}

// Handles CORS preflight requests from an externally hosted landing page.
export function use_waitlist(request) {
  if (request.method === 'options') return json(204, {});
  return json(405, {ok: false, message: 'Method not allowed.'});
}

export async function post_waitlist(request) {
  try {
    const body = await request.body.json();
    const email = String(body.email || '').trim().toLowerCase();

    // Honeypot: bots commonly fill fields hidden from real visitors.
    if (body.company) return json(200, {ok: true});
    if (!isValidEmail(email)) return json(400, {ok: false, message: 'Enter a valid email address.'});

    const existing = await wixData.query(COLLECTION)
      .eq('email', email)
      .limit(1)
      .find({suppressAuth: true});

    if (existing.items.length) {
      return json(200, {ok: true, alreadyJoined: true});
    }

    const saved = await wixData.insert(COLLECTION, {
      email,
      source: String(body.source || 'landing-page').slice(0, 80),
      status: 'waiting',
      consentedAt: new Date()
    }, {suppressAuth: true});

    return json(201, {ok: true, id: saved._id});
  } catch (error) {
    console.error('Waitlist signup failed', error);
    return json(500, {ok: false, message: 'Unable to save your signup right now.'});
  }
}
