// Draws the CV as a PDF into the built site, from the same content as the page.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { education, jobs } from '../src/app/content/experience.ts';
import { profile } from '../src/app/content/profile.ts';
import { projects } from '../src/app/content/projects.ts';
import { agentic, coreSkills, otherSkills } from '../src/app/content/skills.ts';

const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const link = (url, label) => `<a href="${esc(url)}">${esc(label)}</a>`;
const short = (url) => url.replace(/^https:\/\/(www\.)?/, '');

const job = ({ period, role, company, summary, points }) => `
  <h3>${esc(role)} · ${esc(company)}<span>${esc(period)}</span></h3>
  <p>${esc(summary)}</p>
  ${
    points.length
      ? `<ul>${points
          .map((p) => `<li>${p.project ? `<b>${esc(p.project)}:</b> ` : ''}${esc(p.text)}</li>`)
          .join('')}</ul>`
      : ''
  }`;
const skill = ({ name, detail }) =>
  `<p><b>${esc(name)}${detail ? ':' : ''}</b> ${esc(detail ?? '')}</p>`;

const font = readFileSync('public/fonts/inter.woff2').toString('base64');
const html = `<!doctype html><html lang="en"><meta charset="utf-8">
<title>${esc(profile.name)}, CV</title>
<style>
  @font-face { font-family: Inter; src: url(data:font/woff2;base64,${font}); font-weight: 100 900; }
  @page { size: A4; margin: 11mm 15mm; }
  body { margin: 0; font: 9.3pt/1.4 Inter, sans-serif; color: #17161a; }
  h1 { margin: 0; font-size: 22pt; }
  h2 { margin: 10px 0 6px; padding-bottom: 2px; border-bottom: 1px solid #d9c48f; color: #7a5510;
    font-size: 9pt; letter-spacing: .12em; text-transform: uppercase; break-after: avoid; }
  h3 { display: flex; justify-content: space-between; gap: 12px; margin: 8px 0 1px;
    font-size: 10.5pt; break-after: avoid; }
  h3 span { font-weight: 400; color: #555; font-size: 9pt; white-space: nowrap; }
  h4 { margin: 6px 0 1px; color: #555; font-size: 8pt; letter-spacing: .12em;
    text-transform: uppercase; break-after: avoid; }
  p { margin: 2px 0; break-inside: avoid; }
  ul { margin: 3px 0 0; padding-left: 15px; }
  li { margin: 1px 0; break-inside: avoid; }
  a { color: inherit; text-decoration: none; }
</style>
<h1>${esc(profile.fullName)}</h1>
<p><b>${esc(profile.headline)}</b></p>
<p>${esc(profile.location)}</p>
<p>${[
  link(`mailto:${profile.email}`, profile.email),
  link(profile.siteUrl, short(profile.siteUrl).replace(/\/$/, '')),
  link(profile.linkedin, short(profile.linkedin)),
  link(profile.github, short(profile.github)),
].join(' · ')}</p>
<h2>Profile</h2>${profile.about.map((p) => `<p>${esc(p)}</p>`).join('')}
<h2>Experience</h2>${jobs.map(job).join('')}
<h2>Own projects</h2>
<ul>${projects.map((p) => `<li><b>${link(p.links[0].url, p.name)}</b> (${esc(short(p.links[0].url))}): ${esc(p.description)}</li>`).join('')}</ul>
<h2>Skills</h2>${skill(agentic)}<h4>Core</h4>${coreSkills.map(skill).join('')}
<h4>Also</h4>${otherSkills.map(skill).join('')}
<h2>Education</h2>${education.map(job).join('')}
<h2>Languages</h2><p>${esc(profile.languages.join(' · '))}</p>
</html>`;

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: `dist/site/${profile.cvFile}`, preferCSSPageSize: true, tagged: true });
} finally {
  await browser.close();
}
