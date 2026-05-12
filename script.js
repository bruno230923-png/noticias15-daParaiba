/* =============================================
   script.js – 15ª GRE Paraíba
   ============================================= */

// ===== DADOS DOS MUNICÍPIOS =====
const dadosCidades = {
  queimadas: {
    nome: 'Queimadas',
    isSede: true,
    escolas: [
      'ECIT Francisco Ernesto do Rêgo',
      'EEEM José Tavares',
      'EEEEFM Tereza Alves de Moura',
    ],
  },
  fagundes: {
    nome: 'Fagundes',
    isSede: false,
    escolas: ['ECI Joana Emilia da Silva', 'EEEF Frei Alberto'],
  },
  caturite: {
    nome: 'Caturité',
    isSede: false,
    escolas: ['ECI Felix Araujo'],
  },
  boqueirao: {
    nome: 'Boqueirão',
    isSede: false,
    escolas: [
      'ECIT Conselheiro José Braz do Rêgo',
      'ECIT Severino Barbosa Camelo',
    ],
  },
  cabaceiras: {
    nome: 'Cabaceiras',
    isSede: false,
    escolas: ['ECIT Alcides Bezerra', 'EEEFM Clovis Pedrosa'],
  },
  'barra-santana': {
    nome: 'Barra de Santana',
    isSede: false,
    escolas: ['ECIT Almirante Antônio Heráclito do Rêgo'],
  },
  'barra-sao-miguel': {
    nome: 'Barra de São Miguel',
    isSede: false,
    escolas: ['ECI Melquíades Tejo'],
  },
  umbuzeiro: {
    nome: 'Umbuzeiro',
    isSede: false,
    escolas: ['ECIT Presidente João Pessoa'],
  },
  'gado-bravo': {
    nome: 'Gado Bravo',
    isSede: false,
    escolas: ['ECI João da Silva Monteiro'],
  },
  aroeiras: {
    nome: 'Aroeiras',
    isSede: false,
    escolas: [
      'ECIT Deputado Carlos Pessoa Filho',
      'EEEFM Deputado Major José Barbosa',
    ],
  },
  natuba: {
    nome: 'Natuba',
    isSede: false,
    escolas: [
      'ECIT Doutor Francisco de Albuquerque Montenegro',
      'EEEF Doutor Carlos Pessoa',
    ],
  },
  'santa-cecilia': {
    nome: 'Santa Cecília',
    isSede: false,
    escolas: ['ECI Antônio Francisco Gomes'],
  },
  alcantil: {
    nome: 'Alcantil',
    isSede: false,
    escolas: ['ECIT Professora Maria Cecília de Castro'],
  },
  'riacho-santo-antonio': {
    nome: 'Riacho de Santo Antônio',
    isSede: false,
    escolas: ['ECI Ana Ferreira da Costa'],
  },
  'sao-domingos-cariri': {
    nome: 'São Domingos do Cariri',
    isSede: false,
    escolas: ['ECI Francisco Deodato do Nascimento'],
  },
};

// ===== DADOS DAS NOTÍCIAS =====
const noticias = [
  {
    id: 1,
    titulo: 'Formação continuada para professores da rede estadual',
    categoria: 'educacao',
    data: '05/05/2025',
    resumo: 'A 15ª GRE realizou encontro de formação pedagógica com mais de 200 professores dos 15 municípios da região.',
    conteudo: 'A 15ª Gerência Regional de Educação promoveu, nos dias 3 e 4 de maio de 2025, um grande encontro de formação continuada para professores da rede estadual. O evento reuniu mais de 200 profissionais de todos os 15 municípios atendidos pela GRE, com palestras, oficinas e grupos de trabalho focados em inovação pedagógica, uso de tecnologia em sala de aula e educação inclusiva. A formação foi conduzida por especialistas da Secretaria de Estado da Educação em parceria com universidades paraibanas.',
    emoji: '📚',
    cor: 'linear-gradient(135deg, #003366, #004d99)',
  },
  {
    id: 2,
    titulo: 'Olimpíada Escolar Regional 2025 – Inscrições abertas',
    categoria: 'evento',
    data: '28/04/2025',
    resumo: 'As inscrições para a Olimpíada Escolar Regional 2025 estão abertas. Estudantes de todas as escolas vinculadas podem participar.',
    conteudo: 'A 15ª GRE anuncia a abertura das inscrições para a Olimpíada Escolar Regional 2025. O evento é destinado a estudantes do Ensino Fundamental e Médio das escolas vinculadas à GRE. As provas abrangem as disciplinas de Matemática, Português, Ciências e História. As inscrições devem ser realizadas pelos gestores escolares até o dia 31 de maio de 2025. A Olimpíada acontecerá em junho e os melhores colocados representarão a região na etapa estadual.',
    emoji: '🏆',
    cor: 'linear-gradient(135deg, #009739, #00b844)',
  },
  {
    id: 3,
    titulo: 'Aviso: Prazo para entrega de documentos – Censo Escolar',
    categoria: 'aviso',
    data: '20/04/2025',
    resumo: 'Gestores escolares devem atentar ao prazo para envio das informações do Censo Escolar 2025.',
    conteudo: 'A 15ª Gerência Regional de Educação informa que o prazo final para entrega de documentos referentes ao Censo Escolar 2025 é dia 15 de junho de 2025. Todos os gestores das escolas vinculadas devem garantir que as informações sejam enviadas pelo sistema Educacenso dentro do prazo estabelecido pelo INEP. Gestores que tiverem dificuldades no preenchimento podem procurar a equipe técnica da GRE de segunda a sexta-feira, das 7h às 17h.',
    emoji: '📋',
    cor: 'linear-gradient(135deg, #b8860b, #d4a017)',
  },
  {
    id: 4,
    titulo: 'Projeto de leitura incentiva alunos em Queimadas',
    categoria: 'educacao',
    data: '15/04/2025',
    resumo: 'Projeto Leitura em Movimento distribui livros e promove saraus literários em escolas do município sede.',
    conteudo: 'O projeto "Leitura em Movimento", desenvolvido pela 15ª GRE em parceria com a Biblioteca Pública Estadual, chegou às escolas de Queimadas trazendo doações de livros e realizando saraus literários com estudantes do Ensino Fundamental. A iniciativa visa fortalecer o hábito da leitura entre jovens e tem como meta atender todas as escolas da região até o final de 2025. A ação contou com a participação de escritores locais que compartilharam suas experiências com os alunos.',
    emoji: '📖',
    cor: 'linear-gradient(135deg, #003366, #005299)',
  },
  {
    id: 5,
    titulo: 'Semana do Meio Ambiente nas escolas da GRE',
    categoria: 'evento',
    data: '05/04/2025',
    resumo: 'Escolas de toda a região celebram a Semana do Meio Ambiente com atividades pedagógicas e ações sustentáveis.',
    conteudo: 'Em alusão ao Dia Mundial do Meio Ambiente, as escolas vinculadas à 15ª GRE realizaram, na primeira semana de abril, diversas atividades temáticas como plantio de mudas, gincanas ecológicas, exposições fotográficas e oficinas de reciclagem. O evento mobilizou mais de 5.000 estudantes e contou com apoio das prefeituras municipais. A GRE pretende tornar a Semana do Meio Ambiente uma tradição anual na região.',
    emoji: '🌿',
    cor: 'linear-gradient(135deg, #009739, #007a2e)',
  },
  {
    id: 6,
    titulo: 'Aviso: Alteração no calendário escolar 2025',
    categoria: 'aviso',
    data: '01/04/2025',
    resumo: 'A Secretaria de Educação publicou alterações no calendário escolar. Confira as novas datas.',
    conteudo: 'A Secretaria de Estado da Educação da Paraíba publicou, em portaria oficial, alterações no calendário escolar 2025. As mudanças impactam os feriados municipais de alguns municípios atendidos pela 15ª GRE, bem como os períodos de recesso e provas finais do 1º semestre. Gestores e professores devem consultar o documento completo disponível no Portal da Educação PB e adaptar o planejamento pedagógico conforme as novas datas.',
    emoji: '📅',
    cor: 'linear-gradient(135deg, #CC0000, #990000)',
  },
];

// ===== ESTADO =====
let categoriaAtiva = 'all';
let noticiasVisiveis = 3;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderMunicipios();
  renderNoticias();
  initContadores();
  initScrollBehavior();
  initAcessibilidade();
  initContato();
  initBuscaNav();
  document.getElementById('anoAtual').textContent = new Date().getFullYear();
  document.getElementById('btnLoadMore').addEventListener('click', loadMore);
});

// ===== MUNICÍPIOS =====
function renderMunicipios() {
  const grid = document.getElementById('municipiosGrid');
  if (!grid) return;

  const municipioModal = new bootstrap.Modal(document.getElementById('municipioModal'));

  Object.entries(dadosCidades).forEach(([key, cidade]) => {
    const col = document.createElement('div');
    col.className = 'col-6 col-md-4 col-lg-3';

    const card = document.createElement('div');
    card.className = `municipio-card${cidade.isSede ? ' sede' : ''}`;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Ver escolas de ${cidade.nome}`);

    card.innerHTML = `
      <div class="mun-icon"><i class="bi bi-geo-alt-fill"></i></div>
      <span class="mun-name">${cidade.nome}</span>
      ${cidade.isSede ? '<span class="mun-badge">SEDE</span>' : ''}
    `;

    card.addEventListener('click', () => abrirMunicipio(cidade, municipioModal));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') abrirMunicipio(cidade, municipioModal);
    });

    col.appendChild(card);
    grid.appendChild(col);
  });
}

function abrirMunicipio(cidade, modal) {
  document.getElementById('municipioModalLabel').textContent =
    `${cidade.nome}${cidade.isSede ? ' · Sede da 15ª GRE' : ''}`;

  const body = document.getElementById('municipioModalBody');
  body.innerHTML = `
    <p class="text-muted mb-3" style="font-size:0.85rem;">
      <i class="bi bi-building me-1"></i>
      ${cidade.escolas.length} escola${cidade.escolas.length !== 1 ? 's' : ''} vinculada${cidade.escolas.length !== 1 ? 's' : ''}
    </p>
    ${cidade.escolas.map(e => `
      <div class="escola-item">
        <i class="bi bi-mortarboard-fill"></i>
        <span>${e}</span>
      </div>
    `).join('')}
  `;

  modal.show();
}

// ===== NOTÍCIAS =====
function renderNoticias() {
  const grid = document.getElementById('noticiasGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const filtradas = categoriaAtiva === 'all'
    ? noticias
    : noticias.filter(n => n.categoria === categoriaAtiva);

  const visiveis = filtradas.slice(0, noticiasVisiveis);

  const noticiaModal = new bootstrap.Modal(document.getElementById('noticiaModal'));

  visiveis.forEach(noticia => {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4';

    col.innerHTML = `
      <div class="noticia-card">
        <div class="noticia-img" style="background:${noticia.cor}">${noticia.emoji}</div>
        <div class="noticia-body">
          <span class="noticia-cat cat-${noticia.categoria}">${labelCat(noticia.categoria)}</span>
          <div class="noticia-date"><i class="bi bi-calendar3 me-1"></i>${noticia.data}</div>
          <div class="noticia-title">${noticia.titulo}</div>
          <p class="noticia-excerpt">${noticia.resumo}</p>
          <button class="btn-ler" data-id="${noticia.id}">
            Ler mais <i class="bi bi-arrow-right ms-1"></i>
          </button>
        </div>
      </div>
    `;

    col.querySelector('.btn-ler').addEventListener('click', () => {
      abrirNoticia(noticia, noticiaModal);
    });

    grid.appendChild(col);
  });

  // Botão carregar mais
  const btnMore = document.getElementById('btnLoadMore');
  btnMore.style.display = filtradas.length > noticiasVisiveis ? 'inline-block' : 'none';
}

function abrirNoticia(noticia, modal) {
  document.getElementById('noticiaModalTitle').textContent = noticia.titulo;

  document.getElementById('noticiaModalBody').innerHTML = `
    <div class="noticia-modal-img" style="background:${noticia.cor}">${noticia.emoji}</div>
    <div class="noticia-modal-header">
      <span class="noticia-cat cat-${noticia.categoria}">${labelCat(noticia.categoria)}</span>
      <span class="noticia-date ms-2"><i class="bi bi-calendar3 me-1"></i>${noticia.data}</span>
    </div>
    <div class="noticia-modal-content">
      <p>${noticia.conteudo}</p>
    </div>
  `;

  modal.show();
}

function labelCat(cat) {
  const labels = { educacao: 'Educação', evento: 'Evento', aviso: 'Aviso' };
  return labels[cat] || cat;
}

function loadMore() {
  noticiasVisiveis += 3;
  renderNoticias();
}

// Filtros
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.btn-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      categoriaAtiva = btn.dataset.cat;
      noticiasVisiveis = 3;
      renderNoticias();
    });
  });
});

// ===== CONTADORES ANIMADOS =====
function initContadores() {
  // Conta escolas
  const totalEscolas = Object.values(dadosCidades)
    .reduce((acc, c) => acc + c.escolas.length, 0);

  animarContador('countEsc', totalEscolas);
  animarContador('countMun', Object.keys(dadosCidades).length);
}

function animarContador(id, alvo) {
  const el = document.getElementById(id);
  if (!el) return;
  let atual = 0;
  const passo = Math.ceil(alvo / 40);
  const timer = setInterval(() => {
    atual = Math.min(atual + passo, alvo);
    el.textContent = atual;
    if (atual >= alvo) clearInterval(timer);
  }, 40);
}

// ===== SCROLL BEHAVIOR =====
function initScrollBehavior() {
  const backTop = document.getElementById('backToTop');
  const nav = document.getElementById('mainNav');

  window.addEventListener('scroll', () => {
    // Back to top
    if (window.scrollY > 300) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }

    // Nav shadow
    if (window.scrollY > 60) {
      nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
    } else {
      nav.style.boxShadow = 'none';
    }
  });

  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Smooth scroll para links internos
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Fecha menu mobile se aberto
        const navCollapse = document.getElementById('navMenu');
        if (navCollapse && navCollapse.classList.contains('show')) {
          bootstrap.Collapse.getInstance(navCollapse)?.hide();
        }
      }
    });
  });

  // Atualiza link ativo no scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 80) current = sec.id;
    });
    document.querySelectorAll('.main-nav .nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// ===== ACESSIBILIDADE =====
function initAcessibilidade() {
  let fontSize = 16;

  document.getElementById('btnFontUp')?.addEventListener('click', (e) => {
    e.preventDefault();
    fontSize = Math.min(fontSize + 1, 22);
    document.documentElement.style.fontSize = fontSize + 'px';
  });

  document.getElementById('btnFontDown')?.addEventListener('click', (e) => {
    e.preventDefault();
    fontSize = Math.max(fontSize - 1, 13);
    document.documentElement.style.fontSize = fontSize + 'px';
  });

  document.getElementById('btnContrast')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.toggle('high-contrast');
  });
}

// ===== CONTATO =====
function initContato() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputs = form.querySelectorAll('[required]');
    let valido = true;

    inputs.forEach(input => {
      input.classList.remove('is-invalid');
      if (!input.value.trim()) {
        input.classList.add('is-invalid');
        valido = false;
      }
    });

    if (valido) {
      form.reset();
      mostrarToast('✅ Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
    } else {
      mostrarToast('⚠️ Preencha todos os campos obrigatórios.', 'danger');
    }
  });
}

function mostrarToast(msg, tipo) {
  const toastEl = document.getElementById('liveToast');
  const toastMsg = document.getElementById('toastMsg');

  toastEl.className = `toast align-items-center text-white border-0 bg-${tipo === 'success' ? 'success' : 'danger'}`;
  toastMsg.textContent = msg;

  const toast = new bootstrap.Toast(toastEl, { delay: 4000 });
  toast.show();
}

// ===== BUSCA NA NAV =====
function initBuscaNav() {
  const form = document.getElementById('searchForm');
  const input = document.getElementById('searchInput');
  if (!form || !input) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const termo = input.value.trim().toLowerCase();
    if (!termo) return;

    const encontrada = noticias.find(n =>
      n.titulo.toLowerCase().includes(termo) ||
      n.resumo.toLowerCase().includes(termo) ||
      n.conteudo.toLowerCase().includes(termo)
    );

    if (encontrada) {
      document.getElementById('noticias').scrollIntoView({ behavior: 'smooth' });
      categoriaAtiva = 'all';
      noticiasVisiveis = noticias.length;
      renderNoticias();

      setTimeout(() => {
        const noticiaModal = new bootstrap.Modal(document.getElementById('noticiaModal'));
        abrirNoticia(encontrada, noticiaModal);
        input.value = '';
      }, 600);
    } else {
      mostrarToast(`Nenhum resultado para "${input.value}"`, 'danger');
      input.value = '';
    }
  });
}