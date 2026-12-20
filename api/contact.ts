import {
  confirmContactSubmission,
  confirmedSignatures,
  createConfirmationToken,
  handleContactHttpRequest,
  processConciergeChat,
  processContactSubmission,
  resolveConfirmOrigin,
  sanitizeSecretaryText,
  verifyConfirmationToken,
  type ConfirmationPayload,
  type ContactPayload,
} from '../lib/contact-core.ts';

export type { ConfirmationPayload, ContactPayload };

export {
  confirmContactSubmission,
  confirmedSignatures,
  createConfirmationToken,
  processConciergeChat,
  processContactSubmission,
  resolveConfirmOrigin,
  sanitizeSecretaryText,
  verifyConfirmationToken,
};

export default async function handler(req: any, res?: any) {
  if (typeof Request !== 'undefined' && req instanceof Request) {
    return handleContactHttpRequest(req, process.env, false);
  }

  const parsedPath = (() => {
    try {
      return new URL(req.url || '', 'http://localhost');
    } catch {
      return null;
    }
  })();

  if (req.method === 'GET' && (parsedPath?.pathname === '/confirm' || parsedPath?.pathname === '/api/contact/confirm' || req.query?.token || parsedPath?.searchParams.has('token'))) {
    const token = (req.query?.token as string) || parsedPath?.searchParams.get('token') || '';
    const result = await confirmContactSubmission(token, process.env);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(result.status).send(result.html);
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  let payload: Record<string, any>;
  try {
    if (typeof req.body === 'string') {
      if (new TextEncoder().encode(req.body).length > 32_768) {
        return res.status(413).json({ error: 'Request body too large' });
      }
      payload = JSON.parse(req.body || '{}');
    } else {
      payload = req.body || {};
    }
  } catch {
    return res.status(400).json({ error: 'Invalid JSON request body' });
  }
  if (parsedPath?.pathname === '/chat' || parsedPath?.pathname === '/api/contact/chat' || payload.action === 'chat') {
    const result = await processConciergeChat(payload, process.env);
    return res.status(result.status).json(result.body);
  }

  const result = await processContactSubmission(payload, process.env);
  return res.status(result.status).json(result.body);
}
