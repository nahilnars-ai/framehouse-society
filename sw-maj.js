// Chargé par sw.js (25 décembre 2026) : les pages d'avant src/maj.ts ne savent pas se mettre à jour seules et montraient encore l'ancienne inscription
// avec code. Quand la nouvelle version prend la main, on recharge les pages qui ne répondent pas ; les autres (src/maj.ts) choisissent leur moment.
let recent = false;   // la version précédente était 91ca45b, 7db0a06 ou 55ab4be : elle se met à jour seule, mais ne sait pas encore répondre
self.addEventListener("install", (e) => e.waitUntil((async () => {
  for (const n of await caches.keys()) for (const r of await (await caches.open(n)).keys()) if (/index-(DZL_-HRA|BbsMYGI_|BregvjzH)\.js/.test(r.url)) recent = true;
})()));
const answers = (c) => new Promise((ok) => { const m = new MessageChannel(); m.port1.onmessage = () => ok(true); setTimeout(() => ok(false), 1500); c.postMessage("fh-maj?", [m.port2]); });
self.addEventListener("activate", (e) => { e.waitUntil(self.clients.claim()); if (!recent) refresh(); });   // hors de waitUntil : la page attend la fin de l'activation pour répondre
async function refresh() {
  await self.clients.claim();
  for (const c of await self.clients.matchAll({ type: "window" })) if (!(await answers(c))) await c.navigate(c.url).catch(() => { /* page déjà fermée */ });
}
