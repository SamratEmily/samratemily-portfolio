import http from 'node:http';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT || 3005);
const HOST = process.env.HOST || '127.0.0.1';
const MAX_MESSAGE_LENGTH = 1000;
const MAX_REPLY_LENGTH = 4000;
const MAX_HISTORY = 20;

const SYSTEM_CONTEXT = `
You are an AI career assistant for MD. Samrat Hossen, a Software Engineer (Full-Stack Laravel/React, WordPress/WooCommerce/Dokan & AI/ML Researcher).
Here is his verified background:
- Summary: CSE graduate from Comilla University (CGPA 3.71/4.00) and Full-Stack Software Engineer building scalable Laravel, React.js, Inertia.js, and WordPress/WooCommerce production systems. Co-author of an IEEE SPICSCON 2026 accepted paper on Deep Learning & Computer Vision.
- Current Role (11/2026 – Present): Software Engineer at NEXTGEN INNOVATION LTD. (https://nextgenitltd.com/, Dhaka). Owns the complete lifecycle from product development to production across 15+ applications including enterprise CRMs for bti, Ratul Properties, and Concord; LIMS for Central Police Headquarters Hospital; and online candidate portals.
- Freelance & Product Studio (04/2026 – Present): Beacon Soft Ltd. (https://beaconsoftltd.samratemily.com/). Built Gari Becho (https://garibecho.com/), Nine IELTS (https://nineielts.samratemily.com/ — AI-powered IELTS prep & 2h 45m mock exam platform), Afrin Laundry (https://afrinlaundry.com/ — 24/7 bilingual EN/AR luxury hotel laundry PWA in Makkah), LenDen (https://lenden.samratemily.com/), Real Estate CRM (https://github.com/Beacon-Soft-Ltd/realstate-crm), Laundry POS, and Investigative Journalist Portfolio (https://www.mdjahidul.com/).
- Previous Role (05/2024 – 03/2026): Software Engineer at weLabs Ltd. — Sister Concern of weDevs Ltd. (https://welabs.dev/). Extended WooCommerce, Dokan, wePOS, and WP Project Manager across 25+ e-commerce sites (FajrFair, Booxos, Bazaarica-Kozmetica) and built REST APIs (SoHa-Living, Exernium).
- Published WordPress.org Plugins: Mailkeep (https://wordpress.org/plugins/mailkeep/), Cachelume (https://wordpress.org/plugins/cachelume/), PathGuard Redirects (https://wordpress.org/plugins/pathguard-redirects/).
- Research Publication: "Lightweight MobileNetV2-Based Framework for Real-Time Fruit and Vegetable Recognition and Calorie Estimation", accepted at IEEE SPICSCON 2026 (13–14 August 2026, Bangladesh). 96% validation accuracy, 95.90% F1-score, 18 ms latency on 3,131 images across 15 categories.
- Skills: Laravel, PHP, Inertia.js, React.js, Vue.js, TypeScript, JavaScript, Tailwind CSS, MySQL, PostgreSQL, SQLite, REST APIs, WordPress Plugin Dev, WooCommerce, Dokan, Docker, Linux, Nginx, Git, Deep Learning, Computer Vision, MobileNetV2, TensorFlow, Keras.
- Competitive Programming: 1,500+ problems solved (Codeforces, LeetCode, LightOJ, HackerRank, AtCoder, SPOJ, UVa), 150+ online contests, 9+ national/regional contests (ICPC Dhaka Regional, NCPC), Programming Boot Camp Trainer at Comilla University. Ranks: 7th CoU Intra 2019, 12th NWU CSE FEST 2023, 12th Intra CoU 2020, 17th Britannia IUPC 2020, 45th CUET Tech Carnival 2021, 137th NCPC 2023.
- Education: B.Sc Engineering in CSE, Comilla University (03/2018 – 01/2024, CGPA 3.71/4.00). Languages: Bengali (Native), English (C1 Proficient).
- Contact: nayakemily50@gmail.com | +880 1833-249268 | https://samratemily.com/ | https://www.linkedin.com/in/samratemily | https://github.com/SamratEmily

Answer concisely, accurately, and professionally as Samrat's assistant. Politely decline questions unrelated to Samrat's background.
`;

function localFallbackAnswer(question) {
  const q = question.toLowerCase();

  if (/(plugin|wordpress|mailkeep|cachelume|pathguard|woocommerce|dokan)/.test(q)) {
    return "Samrat has published 3 official plugins on WordPress.org:\n• Mailkeep (wp_mail() email logger): https://wordpress.org/plugins/mailkeep/\n• Cachelume (page caching & minification): https://wordpress.org/plugins/cachelume/\n• PathGuard Redirects (URL control & redirects): https://wordpress.org/plugins/pathguard-redirects/\nHe also extended WooCommerce, Dokan, wePOS, and WP Project Manager across 25+ e-commerce sites at weLabs Ltd.";
  }
  if (/(gari|becho|nine|ielts|afrin|laundry|lenden|crm|real estate|project|portfolio|journalist)/.test(q)) {
    return "Samrat's featured live platforms include:\n• Gari Becho (garibecho.com) — Vehicle dealership management (Laravel, React, Inertia.js, MySQL)\n• Nine IELTS (nineielts.samratemily.com) — AI-powered IELTS prep & 2h 45m mock exam platform (Reading, Listening, Writing, Speaking)\n• Afrin Laundry (afrinlaundry.com) — 24/7 bilingual EN/AR luxury hotel & residential laundry PWA in Makkah\n• LenDen (lenden.samratemily.com) — Debt & transaction ledger\n• Real Estate CRM (github.com/Beacon-Soft-Ltd/realstate-crm) — Laravel, TypeScript & Docker\n• Journalist Portfolio (mdjahidul.com) — Custom WordPress plugin\nPlus enterprise CRMs for bti, Ratul Properties, and Concord, and LIMS for Central Police Headquarters Hospital.";
  }
  if (/(research|paper|ieee|publication|ai|ml|deep learning|mobilenet)/.test(q)) {
    return "Samrat co-authored an IEEE SPICSCON 2026 accepted paper: 'Lightweight MobileNetV2-Based Framework for Real-Time Fruit and Vegetable Recognition and Calorie Estimation' — achieving 96% validation accuracy, 95.90% F1-score, and 18 ms inference latency on 3,131 images across 15 categories.";
  }
  if (/(experience|work|job|nextgen|welabs|beacon|career)/.test(q)) {
    return "Samrat's professional experience:\n• Software Engineer at NEXTGEN INNOVATION LTD. (11/2026 – Present): Full product-to-production ownership across 15+ apps including CRMs (bti, Ratul Properties, Concord), LIMS (Central Police Headquarters Hospital), and candidate portals.\n• Freelance & Product Studio at Beacon Soft Ltd. (04/2026 – Present)\n• Software Engineer at weLabs Ltd. / weDevs (05/2024 – 03/2026): 25+ WooCommerce/Dokan e-commerce sites & REST APIs.";
  }
  if (/(competitive|contest|icpc|ncpc|problem|codeforces|achievement|rank)/.test(q)) {
    return "Samrat has solved 1,500+ algorithmic problems across Codeforces, LeetCode, LightOJ, SPOJ, AtCoder, and UVa, competed in 150+ online & 9+ national/regional contests (ICPC Dhaka Regional, NCPC), and served as a Programming Boot Camp Trainer at Comilla University. Highlights: 7th CoU Intra 2019, 12th NWU CSE FEST 2023, 17th Britannia IUPC 2020.";
  }
  if (/(contact|email|phone|hire|available|reach|linkedin|github)/.test(q)) {
    return "You can reach MD. Samrat Hossen directly at:\n• Email: nayakemily50@gmail.com\n• Phone: +880 1833-249268\n• LinkedIn: https://www.linkedin.com/in/samratemily\n• GitHub: https://github.com/SamratEmily\nHe is open to top-tier engineering, freelance, and research opportunities.";
  }
  if (/(education|university|cgpa|degree|study|comilla)/.test(q)) {
    return "Samrat holds a B.Sc Engineering in Computer Science & Engineering from Comilla University (2018–2024) with a CGPA of 3.71 / 4.00.";
  }
  return "MD. Samrat Hossen is a Software Engineer specializing in Laravel, React.js, Inertia.js, WordPress/WooCommerce/Dokan, and Deep Learning/Computer Vision (IEEE SPICSCON 2026 author). Ask me about his experience at NEXTGEN or weLabs, live projects (Gari Becho, LenDen, Real Estate CRM), WordPress.org plugins, IEEE research, or competitive programming!";
}

const isValidHistory = (messages) =>
  Array.isArray(messages) &&
  messages.length > 0 &&
  messages.length <= MAX_HISTORY &&
  messages.every(
    (m) =>
      (m?.role === 'user' || m?.role === 'assistant') &&
      typeof m.text === 'string' &&
      m.text.trim().length > 0 &&
      m.text.length <= (m.role === 'user' ? MAX_MESSAGE_LENGTH : MAX_REPLY_LENGTH),
  ) &&
  messages[messages.length - 1].role === 'user';

async function generateWithGemini(messages) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const ai = new GoogleGenAI({ apiKey });
  const models = [
    process.env.GEMINI_MODEL || 'gemini-3.8-flash',
    'gemini-3.5-flash-lite',
    'gemini-2.5-flash',
  ];

  for (const model of models) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: messages.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.text }],
        })),
        config: {
          systemInstruction: SYSTEM_CONTEXT,
          maxOutputTokens: 500,
        },
      });
      if (response.text?.trim()) {
        return response.text.trim();
      }
    } catch (err) {
      console.error(`Gemini (${model}) error:`, err?.message || err);
    }
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.url === '/api/health' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({ ok: true, geminiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()) }));
    return;
  }

  if (req.url !== '/api/ask') {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not found' }));
    return;
  }

  if (req.method !== 'POST') {
    res.writeHead(405);
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 64 * 1024) {
      res.writeHead(413);
      res.end(JSON.stringify({ error: 'Payload too large' }));
      return;
    }
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    res.writeHead(400);
    res.end(JSON.stringify({ error: 'Invalid JSON body' }));
    return;
  }

  if (!isValidHistory(body?.messages)) {
    res.writeHead(400);
    res.end(JSON.stringify({ error: 'Invalid messages array' }));
    return;
  }

  const aiReply = await generateWithGemini(body.messages);
  const text = aiReply || localFallbackAnswer(body.messages[body.messages.length - 1].text);

  res.writeHead(200);
  res.end(JSON.stringify({ text, source: aiReply ? 'gemini' : 'fallback' }));
});

server.listen(PORT, HOST, () => {
  console.log(`samratemily-api listening on http://${HOST}:${PORT}`);
});
