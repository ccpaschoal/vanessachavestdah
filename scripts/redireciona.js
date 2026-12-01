/* O endereço antigo (GitHub Pages) manda para o novo, mantendo o #secao. Não faz nada nos outros endereços. */
if (location.hostname === 'ccpaschoal.github.io') location.replace(`https://vanessachaves.pages.dev/${/\/fr\//.test(location.pathname) ? 'fr/' : ''}${location.search}${location.hash}`);
