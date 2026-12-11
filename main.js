// Affiche les projets de projects.js dans le journal de bord.
const STATUS_LABELS = { "fini": "Terminé", "en cours": "En cours", "a venir": "À venir" };

const list = document.getElementById("entries");

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

list.innerHTML = PROJECTS.map((p, i) => `
  <li class="entry">
    <div class="entry-meta">
      <span class="entry-num">Projet ${PROJECTS.length - i}</span>
      <span>${escape(p.date)}</span>
      <span class="status status-${p.status.replace(" ", "-")}">${STATUS_LABELS[p.status] || escape(p.status)}</span>
    </div>
    <div class="entry-body">
      <h3>${escape(p.title)}</h3>
      <dl>
        <dt>Le problème</dt><dd>${escape(p.problem)}</dd>
        <dt>Ce que j'ai construit</dt><dd>${escape(p.solution)}</dd>
        <dt>Ce que j'en retiens</dt><dd>${escape(p.learned)}</dd>
      </dl>
      <ul class="chips chips-dark">${p.tools.map((t) => `<li>${escape(t)}</li>`).join("")}</ul>
    </div>
  </li>
`).join("") + `
  <li class="entry entry-next">
    <div class="entry-meta"><span class="entry-num">Projet ${PROJECTS.length + 1}</span></div>
    <div class="entry-body">
      <h3>En construction</h3>
      <p>La prochaine entrée de ce journal est en train de s'écrire. Revenez bientôt.</p>
    </div>
  </li>
`;
