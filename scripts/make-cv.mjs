/**
 * Generates a simple one-page CV PDF from Ayesha's real data.
 * Run: node scripts/make-cv.mjs  →  public/cv.pdf
 */
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { writeFileSync } from 'node:fs';

const doc = await PDFDocument.create();
const page = doc.addPage([595, 842]); // A4
const helv = await doc.embedFont(StandardFonts.Helvetica);
const helvBold = await doc.embedFont(StandardFonts.HelveticaBold);
const helvOblique = await doc.embedFont(StandardFonts.HelveticaOblique);

const navy = rgb(0.02, 0.1, 0.42);
const gold = rgb(0.95, 0.71, 0.2);
const dark = rgb(0.12, 0.12, 0.16);
const grey = rgb(0.38, 0.4, 0.45);

let y = 800;
const left = 48;
const width = 595 - left * 2;

function text(str, { font = helv, size = 10.5, color = dark, x = left, dy = 15 } = {}) {
  page.drawText(str, { x, y, size, font, color });
  y -= dy;
}

function rule(color = gold, h = 1.6, dy = 14) {
  page.drawRectangle({ x: left, y: y + 4, width, height: h, color });
  y -= dy;
}

function heading(str) {
  y -= 6;
  text(str.toUpperCase(), { font: helvBold, size: 11.5, color: navy, dy: 17 });
}

function bullet(str) {
  page.drawText('•', { x: left, y, size: 10.5, font: helvBold, color: gold });
  page.drawText(str, { x: left + 13, y, size: 10.5, font: helv, color: dark });
  y -= 14.5;
}

// Header band
page.drawRectangle({ x: 0, y: 842 - 92, width: 595, height: 92, color: navy });
page.drawText('AYESHA MADNI', { x: left, y: 842 - 48, size: 26, font: helvBold, color: rgb(1, 1, 1) });
page.drawText('Creative Technologist — Graphic Design · Mobile Apps · AI Video · Prompt Engineering', {
  x: left, y: 842 - 68, size: 10, font: helvOblique, color: gold,
});
y = 842 - 118;

text('Pakistan  ·  hashmimadni0@gmail.com  ·  linkedin.com/in/ayesha-madni-5953a8302  ·  github.com/Ayesh-24', { size: 9.5, color: grey, dy: 12 });
text('Portfolio: ayesha-portfolio-three-pi.vercel.app  ·  Fiverr: fiverr.com/ashu1239', { size: 9.5, color: grey, dy: 10 });
rule();

heading('Profile');
text('IT professional with a base in Graphic Design and Mobile App Development, creating AI content', { dy: 13.5 });
text('and videos with generative AI tools. One creator from first prompt to final publish — no handoffs.', { dy: 13.5 });

heading('Core skills');
bullet('Graphic Design — logos, branding, social media creatives, posters, apparel & magazine layouts (Canva, Photoshop, Figma)');
bullet('Mobile & Web Apps — Kotlin/Android, React, Next.js, TypeScript, Node.js, MongoDB, Firebase');
bullet('AI Video Generation — cinematic AI reels and series (Fireworks Magic: 1.4K followers, top reel 170K views)');
bullet('Prompt Engineering — consistent, high-quality AI output for design, video and content');
bullet('Social Media Strategy — content systems and LinkedIn lead generation');

heading('Selected projects');
bullet('BuildSync AI — AI-powered construction project management (Next.js, MongoDB, Gemini) · buildsync-ai.vercel.app');
bullet('Makaanly — real estate marketplace + Android app (React, Node/Express, MongoDB) · makaanly.vercel.app');
bullet('Moxi — clothing e-commerce store (Next.js, Turso) · moxi-iota.vercel.app');
bullet('Nexora AI — 6-tool AI platform for students & freelancers · nexora-ai-sigma-drab.vercel.app');
bullet('Fyntrica — perfume e-commerce store (Next.js) · fyntrica.vercel.app');
bullet('MediGuide — Android health guidance app (Kotlin, Firebase, Gemini) · github.com/Ayesh-24/MediGuide');
bullet('HealthTrack — personal health dashboard · healthtrack-rouge-nu.vercel.app');

heading('Certificates (2026)');
bullet('Data Analytics Internship — KPMG / Fluxxion');
bullet('Introduction to Generative AI — Simplilearn');
bullet('Technology Job Simulation — Deloitte via Forage');
bullet('Career Counseling & AI Engineer Roadmap — AIXORA Academy');
bullet('One Million Prompters — Dubai Future Foundation');
bullet('AI Essentials — Free Academy');
bullet('Canva Weekend Program — CanvaFluxx / Fluxxion');
bullet('AI-Powered Performance Ads — Google Skillshop');

heading('Freelance services (Fiverr)');
bullet('Claude Code & AI Agent setup — from $90');
bullet('Custom AI prompt writing — from $5');
bullet('Canva social media design — from $5');
bullet('Excel data cleaning & organisation — from $15');

y -= 10;
rule(grey, 0.7, 16);
text('Also on Guru, PeoplePerHour and Upwork. Available for international remote work.', { size: 9.5, color: grey, dy: 12 });

const bytes = await doc.save();
writeFileSync(new URL('../public/cv.pdf', import.meta.url), bytes);
console.log('cv.pdf written:', bytes.length, 'bytes');
