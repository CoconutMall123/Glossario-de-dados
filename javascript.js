async function iniciarGlossario() {
  const cards = document.getElementById('cards');
  const search = document.getElementById('search');
  const filter = document.getElementById('filter');
  const count = document.getElementById('count');
  const empty = document.getElementById('empty');

  try {
    const resposta = await fetch('dados.json');
    if (!resposta.ok) throw new Error('Não foi possível carregar dados.json');
    const dados = await resposta.json();
    const termos = dados.termos;

    function desenhar() {
      const pesquisa = search.value.toLocaleLowerCase('pt-PT').trim();
      const categoria = filter.value;
      const filtrados = termos.filter(t =>
        (categoria === 'all' || t.category === categoria) &&
        (t.title + ' ' + t.search + ' ' + t.category).toLocaleLowerCase('pt-PT').includes(pesquisa)
      );
      cards.innerHTML = filtrados.map(t => `
        <article class="card">
          <div class="top"><span class="num">${t.number}</span><span class="tag">${t.category}</span></div>
          <h3>${t.title}</h3>
          <div class="art">${t.illustration}</div>
          <button class="more-btn" type="button" aria-expanded="false">Mais informação <span aria-hidden="true">＋</span></button>
          <div class="details" hidden>
            <p>${t.definition}</p>
            ${t.comparison ? `<div class="compare">${t.comparison}</div>` : ''}
          </div>
        </article>`).join('');
      count.textContent = `${filtrados.length} ${filtrados.length === 1 ? 'termo' : 'termos'}`;
      empty.style.display = filtrados.length ? 'none' : 'block';
    }

    cards.addEventListener('click', event => {
      const button = event.target.closest('.more-btn');
      if (!button) return;
      const details = button.nextElementSibling;
      const abrir = details.hidden;
      details.hidden = !abrir;
      button.setAttribute('aria-expanded', String(abrir));
      button.innerHTML = abrir
        ? 'Menos informação <span aria-hidden="true">−</span>'
        : 'Mais informação <span aria-hidden="true">＋</span>';
    });
    search.addEventListener('input', desenhar);
    filter.addEventListener('change', desenhar);
    desenhar();
  } catch (erro) {
    cards.innerHTML = '<p class="empty">Não foi possível carregar o glossário. Confirma se os quatro ficheiros estão na mesma pasta e abre o site através de um servidor Web.</p>';
    console.error(erro);
  }
}

document.addEventListener('DOMContentLoaded', iniciarGlossario);
