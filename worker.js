import { campaigns, inbox, inquiryText, subject } from './src/data/tourismInquiry.js';

const fail = status => Response.json({ sent: false }, { status });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/tourism-inquiry') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return fail(405);
    if (request.headers.get('Origin') !== url.origin) return fail(403);
    if (request.headers.get('Content-Type') !== 'application/json') return fail(415);
    const size = Number(request.headers.get('Content-Length'));
    if (!size || size > 24000) return fail(413);

    const key = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (!(await env.INQUIRY_LIMIT.limit({ key })).success) return fail(429);

    const input = await request.json().catch(() => null);
    if (!input || input.website) return fail(400);
    const data = {};
    const limits = { name: 120, email: 254, company: 160, campaign: 32, timeline: 160, project: 4000 };
    for (const [field, max] of Object.entries(limits)) {
      const value = input[field] ?? '';
      if (typeof value !== 'string' || value.length > max) return fail(400);
      if (field !== 'project' && /[\r\n\0]/.test(value)) return fail(400);
      data[field] = value.trim();
    }
    if (!data.name || !data.project || !/^[\w.+%-]+@[\w.-]+\.[a-z]{2,}$/i.test(data.email)) return fail(400);
    if (data.campaign && !campaigns.includes(data.campaign)) return fail(400);

    try {
      await env.INQUIRY_EMAIL.send({
        from: 'website@inquiries.ivanpkchan.com',
        to: inbox,
        replyTo: data.email,
        subject,
        text: inquiryText(data),
      });
      return Response.json({ sent: true });
    } catch {
      return fail(502);
    }
  },
};
