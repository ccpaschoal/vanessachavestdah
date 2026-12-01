// Só na página inicial: quem abre fora do Brasil vai para o francês. Roda no Cloudflare (o país vem dele, sem guardar IP).
// Não desvia: quem escolheu BR na chave, quem navega dentro do site e robôs de busca e de prévia de link.
const ROBO = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|preview|lighthouse/i;

export const onRequest = ({ request, next }) => {
  const pais = request.cf?.country;
  const url = new URL(request.url);
  const h = (n) => request.headers.get(n) || '';
  const escolha = h('Cookie').match(/(?:^|;\s*)idioma=(br|fr)/)?.[1];
  const interno = h('Referer').startsWith(`${url.origin}/`);
  // No Brasil o endereço principal sempre abre em português; fora, vale a escolha e, sem escolha, o francês
  const fr = pais && pais !== 'BR' && (escolha ? escolha === 'fr' : !ROBO.test(h('User-Agent')));
  if (!fr || interno) return next();
  return new Response(null, { status: 302, headers: { Location: `/fr/${url.search}`, 'Cache-Control': 'private, no-store' } });
};
