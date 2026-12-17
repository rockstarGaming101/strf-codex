import { GLOSSARY_ENTRIES } from '../data/glossaryData';
import { BEGINNER_TIMELINE, WIKI_ARTICLES } from '../data/wikiData';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadOfflineWikiHtml(): void {
  const articlesHtml = WIKI_ARTICLES.map(
    (a) => `
      <article class="card" data-search="${escapeHtml(
        `${a.title} ${a.subtitle} ${a.category} ${a.keywords.join(' ')}`.toLowerCase()
      )}">
        <div class="meta">${escapeHtml(a.category)} · ${escapeHtml(a.eraTiming)} · ${escapeHtml(a.difficulty)}</div>
        <h2>${escapeHtml(a.title)}</h2>
        <p class="sub">${escapeHtml(a.subtitle)}</p>
        ${a.sections
          .map(
            (s) => `
            <section>
              <h3>${escapeHtml(s.heading)}</h3>
              ${s.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
              ${
                s.bullets
                  ? `<ul>${s.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
                  : ''
              }
              ${
                s.table
                  ? `<table><thead><tr>${s.table.headers
                      .map((h) => `<th>${escapeHtml(h)}</th>`)
                      .join('')}</tr></thead><tbody>${s.table.rows
                      .map(
                        (r) =>
                          `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`
                      )
                      .join('')}</tbody></table>`
                  : ''
              }
              ${
                s.tip
                  ? `<div class="tip"><strong>${escapeHtml(s.tip.title)}:</strong> ${escapeHtml(
                      s.tip.text
                    )}</div>`
                  : ''
              }
            </section>
          `
          )
          .join('')}
      </article>
    `
  ).join('');

  const timelineHtml = BEGINNER_TIMELINE.map(
    (p) => `
      <div class="card" data-search="${escapeHtml(
        `${p.phaseLabel} ${p.title} ${p.years} ${p.goal}`.toLowerCase()
      )}">
        <div class="meta">${escapeHtml(p.phaseLabel)} · ${escapeHtml(p.years)}</div>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.goal)}</p>
        <ul>${p.whatToDo.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul>
        <p><strong>How:</strong> ${escapeHtml(p.howToDoIt)}</p>
        <p class="warn"><strong>Avoid:</strong> ${escapeHtml(p.avoid)}</p>
      </div>
    `
  ).join('');

  const glossaryHtml = GLOSSARY_ENTRIES.map(
    (g) => `
      <div class="card" data-search="${escapeHtml(
        `${g.term} ${g.shortAnswer} ${g.howToHandle}`.toLowerCase()
      )}">
        <div class="meta">${escapeHtml(g.category)}</div>
        <h3>${escapeHtml(g.term)}</h3>
        <p>${escapeHtml(g.shortAnswer)}</p>
        <p><strong>When:</strong> ${escapeHtml(g.whenToCare)}</p>
        <p><strong>What to do:</strong> ${escapeHtml(g.howToHandle)}</p>
      </div>
    `
  ).join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Star Traders Codex (Offline Edition)</title>
  <style>
    body{margin:0;background:#13110F;color:#EFE8D8;font-family:system-ui,-apple-system,sans-serif;line-height:1.6}
    header{position:sticky;top:0;background:#14110E;border-bottom:1px solid #3E3320;padding:12px 16px;z-index:10}
    h1{margin:0 0 8px;font-size:20px;color:#C8A252}
    input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:8px;border:1px solid #4A3D26;background:#110F0D;color:#EFE8D8;font-size:14px}
    main{max-width:960px;margin:0 auto;padding:16px}
    .sec-title{color:#E5C16C;border-bottom:1px solid #342B1C;padding-bottom:6px;margin:28px 0 14px;font-size:18px}
    .card{background:#161310;border:1px solid #3E3320;border-radius:10px;padding:16px;margin-bottom:14px}
    .meta{font-size:12px;color:#C8A252;margin-bottom:4px}
    .sub{color:#A69A84;margin-top:0}
    h2,h3{color:#EFE8D8;margin:8px 0}
    table{width:100%;border-collapse:collapse;margin:10px 0;font-size:13px}
    th,td{border:1px solid #342B1C;padding:8px;text-align:left}
    th{background:#1D1813;color:#E5C16C}
    .tip{background:#1D1812;border:1px solid #5B4B2E;padding:10px;border-radius:8px;margin-top:10px;font-size:14px}
    .warn{color:#E6827C}
  </style>
</head>
<body>
  <header>
    <h1>Star Traders Codex — Standalone Offline Wiki</h1>
    <input id="q" type="search" placeholder="Search guides, timeline, factions, ships, talents..." />
  </header>
  <main>
    <div class="sec-title">Beginner Timeline: What To Do, When & How</div>
    ${timelineHtml}
    <div class="sec-title">Complete Codex Guides</div>
    ${articlesHtml}
    <div class="sec-title">Quick Mechanics Glossary</div>
    ${glossaryHtml}
  </main>
  <script>
    document.getElementById('q').addEventListener('input', function(e){
      var v = e.target.value.trim().toLowerCase();
      document.querySelectorAll('.card').forEach(function(el){
        var hay = (el.getAttribute('data-search') || '') + ' ' + el.textContent.toLowerCase();
        el.style.display = !v || hay.indexOf(v) !== -1 ? '' : 'none';
      });
    });
  </script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Star-Traders-Codex-Offline.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
