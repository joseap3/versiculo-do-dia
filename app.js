// ============================================================
//  VERSÍCULO DO DIA — App Principal
//  PWA instalável · Offline · Português Brasil
// ============================================================

// ===== BASE DE VERSÍCULOS =====
const VERSICULOS_BASE = [
  // Salvação & Graça
  {livro_id:43,livro:"João",capitulo:3,versiculo:16,texto:"Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.",versao:"ARC"},
  {livro_id:49,livro:"Efésios",capitulo:2,versiculo:8,texto:"Porque pela graça sois salvos, por meio da fé; e isso não vem de vós; é dom de Deus.",versao:"ARC"},
  {livro_id:45,livro:"Romanos",capitulo:8,versiculo:28,texto:"E sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu propósito.",versao:"ARC"},
  {livro_id:45,livro:"Romanos",capitulo:8,versiculo:38,texto:"Porque estou persuadido de que nem a morte, nem a vida, nem os anjos, nem os principados, nem as potestades, nem o presente, nem o porvir, nem a altura, nem a profundidade, nem alguma outra criatura nos poderá separar do amor de Deus que está em Cristo Jesus nosso Senhor.",versao:"ARC"},
  {livro_id:45,livro:"Romanos",capitulo:10,versiculo:9,texto:"Se confessares com a tua boca o Senhor Jesus, e em teu coração creres que Deus o ressuscitou dentre os mortos, serás salvo.",versao:"ARC"},

  // Fé & Esperança
  {livro_id:58,livro:"Hebreus",capitulo:11,versiculo:1,texto:"Ora, a fé é o firme fundamento das coisas que se esperam e a prova das coisas que se não veem.",versao:"ARC"},
  {livro_id:50,livro:"Filipenses",capitulo:4,versiculo:13,texto:"Posso tudo em Cristo que me fortalece.",versao:"ARC"},
  {livro_id:50,livro:"Filipenses",capitulo:4,versiculo:6,texto:"Em nada estejais ansiosos; antes, em tudo as vossas petições sejam conhecidas diante de Deus pela oração e súplica, com ação de graças.",versao:"ARC"},
  {livro_id:50,livro:"Filipenses",capitulo:4,versiculo:7,texto:"E a paz de Deus, que excede todo o entendimento, guardará os vossos corações e os vossos sentidos em Cristo Jesus.",versao:"ARC"},
  {livro_id:23,livro:"Isaías",capitulo:40,versiculo:31,texto:"Mas os que esperam no Senhor renovarão as forças, subirão com asas como águias; correrão e não se cansarão; caminharão e não se fatigarão.",versao:"ARC"},
  {livro_id:24,livro:"Jeremias",capitulo:29,versiculo:11,texto:"Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz, e não de mal, para vos dar o fim que esperais.",versao:"ARC"},

  // Força & Proteção
  {livro_id:19,livro:"Salmos",capitulo:23,versiculo:1,texto:"O Senhor é o meu pastor; nada me faltará.",versao:"ARC"},
  {livro_id:19,livro:"Salmos",capitulo:91,versiculo:1,texto:"Aquele que habita no esconderijo do Altíssimo, e descansa à sombra do Onipotente, diz ao Senhor: Ele é o meu Deus, o meu refúgio, a minha fortaleza, e nele confiarei.",versao:"ARC"},
  {livro_id:19,livro:"Salmos",capitulo:46,versiculo:1,texto:"Deus é o nosso refúgio e a nossa força, socorro bem-presente na angústia.",versao:"ARC"},
  {livro_id:19,livro:"Salmos",capitulo:27,versiculo:1,texto:"O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a força da minha vida; a quem me recearei?",versao:"ARC"},
  {livro_id:20,livro:"Provérbios",capitulo:3,versiculo:5,texto:"Confia no Senhor de todo o teu coração, e não te estribes no teu próprio entendimento.",versao:"ARC"},
  {livro_id:20,livro:"Provérbios",capitulo:3,versiculo:6,texto:"Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas.",versao:"ARC"},
  {livro_id:5,livro:"Deuteronômio",capitulo:31,versiculo:6,texto:"Fortalecei-vos e tende bom ânimo; não temais, nem vos atemorizeis diante deles; porque o Senhor teu Deus é o que vai convosco; não te deixará, nem te desamparará.",versao:"ARC"},
  {livro_id:6,livro:"Josué",capitulo:1,versiculo:9,texto:"Não to mandei eu? Fortalece-te e tem bom ânimo; não te atemorizes, nem te espantes; porque o Senhor teu Deus é contigo, por onde quer que andares.",versao:"ARC"},

  // Amor & Misericórdia
  {livro_id:46,livro:"1 Coríntios",capitulo:13,versiculo:4,texto:"O amor é sofredor, é benigno; o amor não é invejoso; o amor não trata com leviandade, não se ensoberbece.",versao:"ARC"},
  {livro_id:46,livro:"1 Coríntios",capitulo:13,versiculo:13,texto:"Agora, pois, permanecem a fé, a esperança e o amor, estes três; mas o maior destes é o amor.",versao:"ARC"},
  {livro_id:62,livro:"1 João",capitulo:4,versiculo:8,texto:"Aquele que não ama não conhece a Deus, porque Deus é amor.",versao:"ARC"},
  {livro_id:62,livro:"1 João",capitulo:4,versiculo:19,texto:"Nós o amamos a ele porque ele nos amou primeiro.",versao:"ARC"},
  {livro_id:19,livro:"Salmos",capitulo:136,versiculo:1,texto:"Louvai ao Senhor, porque ele é bom, porque a sua misericórdia dura para sempre.",versao:"ARC"},
  {livro_id:25,livro:"Lamentações",capitulo:3,versiculo:22,texto:"As misericórdias do Senhor são a causa de não sermos consumidos, porque as suas misericórdias não têm fim.",versao:"ARC"},

  // Paz & Conforto
  {livro_id:43,livro:"João",capitulo:14,versiculo:27,texto:"Deixo-vos a paz, a minha paz vos dou; não vo-la dou como o mundo a dá. Não se turbe o vosso coração, nem se atemorize.",versao:"ARC"},
  {livro_id:43,livro:"João",capitulo:14,versiculo:1,texto:"Não se turbe o vosso coração; credes em Deus, crede também em mim.",versao:"ARC"},
  {livro_id:40,livro:"Mateus",capitulo:11,versiculo:28,texto:"Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.",versao:"ARC"},
  {livro_id:40,livro:"Mateus",capitulo:11,versiculo:29,texto:"Tomai sobre vós o meu jugo e aprendei de mim, que sou manso e humilde de coração; e encontrareis descanso para as vossas almas.",versao:"ARC"},
  {livro_id:19,livro:"Salmos",capitulo:34,versiculo:18,texto:"Perto está o Senhor dos que têm o coração quebrantado, e salva os de espírito abatido.",versao:"ARC"},
  {livro_id:19,livro:"Salmos",capitulo:55,versiculo:22,texto:"Lança o teu cuidado sobre o Senhor, e ele te sustentará; jamais permitirá que o justo seja abalado.",versao:"ARC"},

  // Palavra de Deus
  {livro_id:19,livro:"Salmos",capitulo:119,versiculo:105,texto:"Lâmpada para os meus pés é a tua palavra, e luz para o meu caminho.",versao:"ARC"},
  {livro_id:55,livro:"2 Timóteo",capitulo:3,versiculo:16,texto:"Toda a Escritura divinamente inspirada é proveitosa para ensinar, para repreender, para corrigir, para instruir em justiça.",versao:"ARC"},
  {livro_id:58,livro:"Hebreus",capitulo:4,versiculo:12,texto:"Porque a palavra de Deus é viva e eficaz, e mais cortante do que qualquer espada de dois gumes, e penetra até ao ponto de dividir a alma e o espírito, as juntas e os tuétanos, e é apta para discernir os pensamentos e intenções do coração.",versao:"ARC"},

  // Oração & Busca a Deus
  {livro_id:40,livro:"Mateus",capitulo:7,versiculo:7,texto:"Pedi, e dar-se-vos-á; buscai e achareis; batei e abrir-se-vos-á.",versao:"ARC"},
  {livro_id:40,livro:"Mateus",capitulo:6,versiculo:33,texto:"Mas buscai primeiro o reino de Deus e a sua justiça, e todas essas coisas vos serão acrescentadas.",versao:"ARC"},
  {livro_id:62,livro:"1 João",capitulo:5,versiculo:14,texto:"E esta é a confiança que temos nele, que, se pedirmos alguma coisa segundo a sua vontade, ele nos ouve.",versao:"ARC"},
  {livro_id:59,livro:"Tiago",capitulo:5,versiculo:16,texto:"A oração feita por um justo pode muito em seus efeitos.",versao:"ARC"},
  {livro_id:50,livro:"Filipenses",capitulo:4,versiculo:19,texto:"O meu Deus, segundo as suas riquezas em glória, suprirá todas as vossas necessidades em Cristo Jesus.",versao:"ARC"},

  // Louvor & Gratidão
  {livro_id:19,livro:"Salmos",capitulo:100,versiculo:4,texto:"Entrai pelas suas portas com ação de graças, e pelos seus átrios com louvor; louvai-o e bendizei o seu nome.",versao:"ARC"},
  {livro_id:19,livro:"Salmos",capitulo:103,versiculo:1,texto:"Bendize, ó minha alma, ao Senhor, e tudo o que há em mim bendiga o seu santo nome.",versao:"ARC"},
  {livro_id:19,livro:"Salmos",capitulo:150,versiculo:6,texto:"Todo ser que tem fôlego de vida louve ao Senhor. Aleluia!",versao:"ARC"},
  {livro_id:52,livro:"1 Tessalonicenses",capitulo:5,versiculo:18,texto:"Em tudo dai graças, porque esta é a vontade de Deus em Cristo Jesus para convosco.",versao:"ARC"},

  // Obediência & Caminho
  {livro_id:43,livro:"João",capitulo:14,versiculo:6,texto:"Disse-lhe Jesus: Eu sou o caminho, e a verdade, e a vida; ninguém vem ao Pai senão por mim.",versao:"ARC"},
  {livro_id:40,livro:"Mateus",capitulo:5,versiculo:16,texto:"Assim resplandeça a vossa luz diante dos homens, para que vejam as vossas boas obras e glorifiquem a vosso Pai, que está nos céus.",versao:"ARC"},
  {livro_id:43,livro:"João",capitulo:8,versiculo:32,texto:"E conhecereis a verdade, e a verdade vos libertará.",versao:"ARC"},
  {livro_id:45,livro:"Romanos",capitulo:12,versiculo:2,texto:"E não vos conformeis com este século, mas transformai-vos pela renovação do vosso entendimento, para que experimenteis qual seja a boa, agradável e perfeita vontade de Deus.",versao:"ARC"},

  // Promessas de Deus
  {livro_id:23,livro:"Isaías",capitulo:41,versiculo:10,texto:"Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus; eu te fortaleço, e te ajudo, e te sustento com a minha destra fiel.",versao:"ARC"},
  {livro_id:23,livro:"Isaías",capitulo:43,versiculo:2,texto:"Quando passares pelas águas, eu serei contigo; e pelos rios, eles não te submergirão; quando passares pelo fogo, não te queimarás, nem a chama arderá em ti.",versao:"ARC"},
  {livro_id:45,livro:"Romanos",capitulo:8,versiculo:37,texto:"Mas em todas estas coisas somos mais do que vencedores, por meio daquele que nos amou.",versao:"ARC"},
  {livro_id:45,livro:"Romanos",capitulo:8,versiculo:1,texto:"Portanto, agora nenhuma condenação há para os que estão em Cristo Jesus, que não andam segundo a carne, mas segundo o Espírito.",versao:"ARC"},
  {livro_id:47,livro:"2 Coríntios",capitulo:5,versiculo:17,texto:"Assim que, se alguém está em Cristo, nova criatura é; as coisas velhas já passaram; eis que tudo se fez novo.",versao:"ARC"},

  // Beatitudes
  {livro_id:40,livro:"Mateus",capitulo:5,versiculo:3,texto:"Bem-aventurados os pobres de espírito, porque deles é o reino dos céus.",versao:"ARC"},
  {livro_id:40,livro:"Mateus",capitulo:5,versiculo:8,texto:"Bem-aventurados os limpos de coração, porque eles verão a Deus.",versao:"ARC"},
  {livro_id:40,livro:"Mateus",capitulo:5,versiculo:9,texto:"Bem-aventurados os pacificadores, porque eles serão chamados filhos de Deus.",versao:"ARC"},

  // Vida em Cristo
  {livro_id:48,livro:"Gálatas",capitulo:2,versiculo:20,texto:"Já estou crucificado com Cristo; e vivo, não mais eu, mas Cristo vive em mim; e a vida que agora vivo na carne, vivo pela fé do Filho de Deus, o qual me amou e se entregou a si mesmo por mim.",versao:"ARC"},
  {livro_id:51,livro:"Colossenses",capitulo:3,versiculo:17,texto:"E tudo quanto fizerdes, seja em palavra, seja em ação, fazei tudo em nome do Senhor Jesus, dando graças a Deus Pai por ele.",versao:"ARC"},
  {livro_id:62,livro:"1 João",capitulo:1,versiculo:7,texto:"mas se andarmos na luz, como ele está na luz, temos comunhão uns com os outros, e o sangue de Jesus Cristo, seu Filho, nos purifica de todo o pecado.",versao:"ARC"},
  {livro_id:43,livro:"João",capitulo:10,versiculo:10,texto:"O ladrão não vem senão a roubar, a matar e a destruir; eu vim para que tenham vida, e a tenham com abundância.",versao:"ARC"},
  {livro_id:43,livro:"João",capitulo:15,versiculo:5,texto:"Eu sou a videira, vós as varas; quem está em mim, e eu nele, esse dá muito fruto; porque sem mim nada podeis fazer.",versao:"ARC"},
  {livro_id:43,livro:"João",capitulo:3,versiculo:17,texto:"Porque Deus enviou o seu Filho ao mundo, não para que condenasse o mundo, mas para que o mundo fosse salvo por ele.",versao:"ARC"},
  {livro_id:43,livro:"João",capitulo:1,versiculo:1,texto:"No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.",versao:"ARC"},
  {livro_id:19,livro:"Salmos",capitulo:37,versiculo:4,texto:"Deleita-te também no Senhor, e ele te concederá os desejos do teu coração.",versao:"ARC"},
  {livro_id:20,livro:"Provérbios",capitulo:16,versiculo:3,texto:"Entrega ao Senhor as tuas obras, e os teus pensamentos serão estabelecidos.",versao:"ARC"},
  {livro_id:20,livro:"Provérbios",capitulo:18,versiculo:10,texto:"O nome do Senhor é uma torre forte; o justo corre para ela e fica alto e salvo.",versao:"ARC"},
];

// ===== REFLEXÕES POR TEMA =====
const REFLEXOES = {
  "João": ["Este versículo revela a profundidade do amor de Deus por toda a humanidade.", "Cristo é a ponte entre o homem e Deus — caminho seguro e eterno."],
  "Salmos": ["Os Salmos nos ensinam a levar cada sentimento ao Senhor em oração.", "Davi encontrou em Deus seu refúgio nos momentos mais difíceis."],
  "Filipenses": ["Paulo escreveu com alegria mesmo estando preso — a paz de Deus transcende circunstâncias.", "Aprendamos a contentamento em todo estado, como Paulo nos instruiu."],
  "Provérbios": ["A sabedoria começa pelo reconhecimento de nossa limitação diante de Deus.", "Confiar em Deus é o ato mais sábio que um ser humano pode praticar."],
  "Isaías": ["As promessas de Deus em Isaías são firmes para todas as gerações.", "Deus conhece o fim desde o princípio e cuida pessoalmente de cada um."],
  "default": ["Medite nesta palavra ao longo do dia — ela tem poder para transformar.", "A Palavra de Deus é viva e eficaz; deixe que ela penetre em seu coração hoje.", "Cada versículo é um presente de Deus para fortalecer sua fé e sua caminhada.", "Hoje, leve esta promessa no coração e veja Deus agir em sua vida."]
};

// ===== ESTADO GLOBAL =====
let APP = {
  versiculos: [...VERSICULOS_BASE],
  historico: [],
  favoritos: [],
  anotacoes: {},
  streak: 0,
  ultimoAcesso: null,
  versiculoHoje: null,
  config: {
    dark: true,
    fonte: 24,
    versao: 'ARC',
    notif: false,
    reflexao: true
  }
};

let voz = null;
let deferredPrompt = null;
let toastTimer = null;

// ===== INIT =====
function init() {
  carregarDados();
  aplicarConfig();
  iniciarRelogio();
  calcularVersiculoHoje();
  atualizarUI();
  renderCategorias();
  verificarStreak();
  atualizarProgresso();
  setTimeout(() => registrarServiceWorker(), 1000);

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const banner = document.getElementById('banner-install');
    if (!localStorage.getItem('pwa-dismissed')) banner.classList.add('show');
  });

  window.addEventListener('appinstalled', () => {
    document.getElementById('banner-install').classList.remove('show');
    toast('App instalado com sucesso! 🎉', '✅');
  });
}

// ===== SERVICE WORKER =====
function registrarServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(() => console.log('SW registrado'))
      .catch(e => console.log('SW erro:', e));
  }
}

// ===== DADOS =====
function carregarDados() {
  const s = localStorage.getItem('vdd-app');
  if (s) {
    try {
      const d = JSON.parse(s);
      if (d.historico) APP.historico = d.historico;
      if (d.favoritos) APP.favoritos = d.favoritos;
      if (d.anotacoes) APP.anotacoes = d.anotacoes;
      if (d.streak !== undefined) APP.streak = d.streak;
      if (d.ultimoAcesso) APP.ultimoAcesso = d.ultimoAcesso;
      if (d.versiculoHoje) APP.versiculoHoje = d.versiculoHoje;
      if (d.config) APP.config = Object.assign(APP.config, d.config);
      if (d.versiculosExtras && d.versiculosExtras.length) {
        APP.versiculos = [...VERSICULOS_BASE, ...d.versiculosExtras];
      }
    } catch(e) {}
  }
}

function salvarDados() {
  const extra = APP.versiculos.filter(v => !VERSICULOS_BASE.some(b => b.livro===v.livro && b.capitulo===v.capitulo && b.versiculo===v.versiculo));
  localStorage.setItem('vdd-app', JSON.stringify({
    historico: APP.historico.slice(0, 90),
    favoritos: APP.favoritos,
    anotacoes: APP.anotacoes,
    streak: APP.streak,
    ultimoAcesso: APP.ultimoAcesso,
    versiculoHoje: APP.versiculoHoje,
    config: APP.config,
    versiculosExtras: extra
  }));
}

// ===== RELÓGIO =====
function iniciarRelogio() {
  function atualizar() {
    const now = new Date();
    const h = now.getHours().toString().padStart(2, '0');
    const m = now.getMinutes().toString().padStart(2, '0');
    document.getElementById('hora').textContent = h + ':' + m;
    const dias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    document.getElementById('data-top').textContent =
      dias[now.getDay()] + ', ' + now.getDate() + ' ' + meses[now.getMonth()] + ' ' + now.getFullYear();
  }
  atualizar();
  setInterval(atualizar, 30000);
}

// ===== PROGRESSO DO DIA =====
function atualizarProgresso() {
  const now = new Date();
  const pct = ((now.getHours() * 60 + now.getMinutes()) / 1440) * 100;
  const el = document.getElementById('day-progress');
  if (el) el.style.width = pct.toFixed(1) + '%';
}

// ===== VERSÍCULO DO DIA =====
function calcularVersiculoHoje() {
  const hoje = new Date();
  const chave = hoje.getFullYear() + '-' + (hoje.getMonth()+1) + '-' + hoje.getDate();
  const ultimaChave = APP.versiculoHoje?.chave;

  if (APP.versiculoHoje && ultimaChave === chave) return;

  // Seed baseado na data para determinismo
  const seed = hoje.getFullYear() * 10000 + (hoje.getMonth()+1) * 100 + hoje.getDate();
  const idx = seed % APP.versiculos.length;

  APP.versiculoHoje = {
    chave,
    idx,
    versiculo: APP.versiculos[idx],
    custom: null
  };

  // Registrar no histórico
  const jaHa = APP.historico.some(h => h.chave === chave);
  if (!jaHa) {
    APP.historico.unshift({ chave, versiculo: APP.versiculos[idx], data: hoje.toISOString() });
    APP.historico = APP.historico.slice(0, 90);
  }

  salvarDados();
}

function verificarStreak() {
  const hoje = new Date();
  const hojeStr = hoje.getFullYear() + '-' + (hoje.getMonth()+1) + '-' + hoje.getDate();

  if (APP.ultimoAcesso === hojeStr) return;

  const ontem = new Date(hoje);
  ontem.setDate(ontem.getDate() - 1);
  const ontemStr = ontem.getFullYear() + '-' + (ontem.getMonth()+1) + '-' + ontem.getDate();

  if (APP.ultimoAcesso === ontemStr) {
    APP.streak++;
  } else if (APP.ultimoAcesso !== null) {
    APP.streak = 1;
  } else {
    APP.streak = 1;
  }

  APP.ultimoAcesso = hojeStr;
  salvarDados();
}

// ===== UI =====
function atualizarUI() {
  const vd = APP.versiculoHoje?.custom || APP.versiculoHoje?.versiculo;
  if (!vd) return;

  const texto = document.getElementById('v-texto');
  const ref = document.getElementById('v-ref');
  const livro = document.getElementById('v-livro');
  const versao = document.getElementById('v-versao');
  const diaNum = document.getElementById('dia-num');

  texto.classList.add('fading');
  setTimeout(() => {
    texto.textContent = vd.texto;
    ref.textContent = vd.livro + ' ' + vd.capitulo + ':' + vd.versiculo;
    livro.textContent = vd.livro + ' ' + vd.capitulo;
    versao.textContent = '— ' + (vd.versao || 'ARC') + ' —';
    diaNum.textContent = '#' + (APP.historico.length || 1);
    texto.classList.remove('fading');
  }, 300);

  // Reflexão
  if (APP.config.reflexao) {
    const refls = REFLEXOES[vd.livro] || REFLEXOES['default'];
    const seed = (APP.versiculoHoje?.idx || 0) % refls.length;
    document.getElementById('refl-text').textContent = refls[seed];
    document.getElementById('refl-card').style.display = '';
  } else {
    document.getElementById('refl-card').style.display = 'none';
  }

  // Stats
  document.getElementById('st-streak').textContent = APP.streak;
  document.getElementById('st-total').textContent = APP.historico.length;
  document.getElementById('st-favs').textContent = APP.favoritos.length;

  // Favorito
  const ref2 = vd.livro + ' ' + vd.capitulo + ':' + vd.versiculo;
  const isFav = APP.favoritos.some(f => f.ref === ref2);
  document.getElementById('ico-fav').textContent = isFav ? '⭐' : '☆';
  document.getElementById('txt-fav').textContent = isFav ? 'Favoritado' : 'Favoritar';

  // Config total
  const cfgTotal = document.getElementById('cfg-total');
  if (cfgTotal) cfgTotal.textContent = APP.versiculos.length + ' versículos na base';

  document.getElementById('v-texto').style.fontSize = APP.config.fonte + 'px';
}

function aplicarConfig() {
  const c = APP.config;
  document.documentElement.setAttribute('data-t', c.dark ? '' : 'light');
  document.getElementById('meta-theme').setAttribute('content', c.dark ? '#0d0d1a' : '#f5f0e8');
  const tglDark = document.getElementById('tgl-dark');
  if (tglDark) tglDark.classList.toggle('on', c.dark);
  const tglNotif = document.getElementById('tgl-notif');
  if (tglNotif) tglNotif.classList.toggle('on', c.notif);
  const tglRefl = document.getElementById('tgl-refl');
  if (tglRefl) tglRefl.classList.toggle('on', c.reflexao);
  const selFonte = document.getElementById('sel-fonte');
  if (selFonte) selFonte.value = c.fonte;
  const selVersao = document.getElementById('sel-versao');
  if (selVersao) selVersao.value = c.versao;
}

// ===== NAVEGAÇÃO =====
function irPanel(id) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('on'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('on'));
  document.getElementById('panel-' + id)?.classList.add('on');
  document.getElementById('nav-' + id)?.classList.add('on');
  document.getElementById('main').scrollTop = 0;

  if (id === 'hist') renderHistorico();
  if (id === 'favs') renderFavoritos();
  if (id === 'config') atualizarUI();
}

// ===== AÇÕES DO VERSÍCULO =====
function copiar() {
  const vd = APP.versiculoHoje?.custom || APP.versiculoHoje?.versiculo;
  if (!vd) return;
  const txt = '"' + vd.texto + '" — ' + vd.livro + ' ' + vd.capitulo + ':' + vd.versiculo + ' (' + (vd.versao||'ARC') + ')';
  navigator.clipboard?.writeText(txt).then(() => toast('Versículo copiado!', '📋'))
    .catch(() => { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); toast('Copiado!', '📋'); });
}

function compartilhar() {
  const vd = APP.versiculoHoje?.custom || APP.versiculoHoje?.versiculo;
  if (!vd) return;
  const txt = '"' + vd.texto + '"\n— ' + vd.livro + ' ' + vd.capitulo + ':' + vd.versiculo + ' (' + (vd.versao||'ARC') + ')\n\n📖 Versículo do Dia';
  if (navigator.share) {
    navigator.share({ title: 'Versículo do Dia', text: txt })
      .catch(() => {});
  } else {
    navigator.clipboard?.writeText(txt);
    toast('Texto copiado para compartilhar!', '↗️');
  }
}

function falar() {
  if (!window.speechSynthesis) { toast('Voz não suportada neste dispositivo', '⚠️'); return; }
  const vd = APP.versiculoHoje?.custom || APP.versiculoHoje?.versiculo;
  if (!vd) return;
  pararVoz();
  voz = new SpeechSynthesisUtterance(vd.texto + '. ' + vd.livro + ', capítulo ' + vd.capitulo + ', versículo ' + vd.versiculo);
  voz.lang = 'pt-BR';
  voz.rate = 0.9;
  voz.pitch = 1.0;
  window.speechSynthesis.speak(voz);
  toast('Lendo o versículo...', '🔊');
}

function pararVoz() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function favoritarAtual() {
  const vd = APP.versiculoHoje?.custom || APP.versiculoHoje?.versiculo;
  if (!vd) return;
  const ref = vd.livro + ' ' + vd.capitulo + ':' + vd.versiculo;
  const idx = APP.favoritos.findIndex(f => f.ref === ref);
  if (idx >= 0) {
    APP.favoritos.splice(idx, 1);
    toast('Removido dos favoritos', '☆');
  } else {
    APP.favoritos.unshift({ ref, versiculo: vd, data: new Date().toISOString() });
    toast('Adicionado aos favoritos! ⭐', '⭐');
  }
  salvarDados();
  atualizarUI();
}

function anotacaoAtual() {
  const vd = APP.versiculoHoje?.custom || APP.versiculoHoje?.versiculo;
  if (!vd) return;
  const ref = vd.livro + ' ' + vd.capitulo + ':' + vd.versiculo;
  document.getElementById('anot-txt').value = APP.anotacoes[ref] || '';
  document.getElementById('modal-anot').classList.add('on');
}

function salvarAnotacao() {
  const vd = APP.versiculoHoje?.custom || APP.versiculoHoje?.versiculo;
  if (!vd) return;
  const ref = vd.livro + ' ' + vd.capitulo + ':' + vd.versiculo;
  const txt = document.getElementById('anot-txt').value.trim();
  if (txt) APP.anotacoes[ref] = txt;
  else delete APP.anotacoes[ref];
  salvarDados();
  fecharModal('modal-anot');
  toast('Anotação salva!', '📝');
}

// ===== ALTERAR VERSÍCULO =====
function abrirAlterar() {
  const vd = APP.versiculoHoje?.custom || APP.versiculoHoje?.versiculo;
  if (vd) {
    document.getElementById('alt-texto').value = vd.texto;
    document.getElementById('alt-ref').value = vd.livro + ' ' + vd.capitulo + ':' + vd.versiculo;
    document.getElementById('alt-livro').value = vd.livro;
    document.getElementById('alt-versao').value = vd.versao || 'ARC';
  }
  document.getElementById('modal-alt').classList.add('on');
}

function confirmarAlterar() {
  const texto = document.getElementById('alt-texto').value.trim();
  const ref = document.getElementById('alt-ref').value.trim();
  const livro = document.getElementById('alt-livro').value.trim();
  const versao = document.getElementById('alt-versao').value;
  if (!texto || !ref) { toast('Preencha texto e referência!', '⚠️'); return; }

  const m = ref.match(/(.+?)\s+(\d+):(\d+)/);
  APP.versiculoHoje.custom = {
    livro: livro || (m ? m[1] : ref),
    capitulo: m ? parseInt(m[2]) : 1,
    versiculo: m ? parseInt(m[3]) : 1,
    texto,
    versao
  };
  salvarDados();
  fecharModal('modal-alt');
  atualizarUI();
  toast('Versículo alterado!', '✅');
}

// ===== BUSCA EM TEMPO REAL =====
let buscarTimer = null;
function buscarRT(q) {
  clearTimeout(buscarTimer);
  buscarTimer = setTimeout(() => executarBusca(q), 250);
}

function executarBusca(q) {
  const res = document.getElementById('search-results');
  if (!q || q.length < 2) {
    res.innerHTML = '<div class="search-empty"><div style="font-size:40px;margin-bottom:12px">🔍</div><div>Digite para buscar entre os versículos</div></div>';
    return;
  }
  const ql = q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const encontrados = APP.versiculos.filter(v => {
    const txt = (v.texto + ' ' + v.livro).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return txt.includes(ql);
  });
  if (!encontrados.length) {
    res.innerHTML = '<div class="search-empty"><div style="font-size:36px;margin-bottom:10px">😔</div><div>Nenhum versículo encontrado para "' + q + '"</div></div>';
    return;
  }
  res.innerHTML = encontrados.slice(0, 40).map(v => {
    const textoHL = marcar(v.texto, q);
    return `<div class="search-item" onclick="selecionarBusca(${v.livro_id}, ${v.capitulo}, ${v.versiculo})">
      <div class="search-ref">${v.livro} ${v.capitulo}:${v.versiculo} · ${v.versao || 'ARC'}</div>
      <div class="search-txt">${textoHL}</div>
    </div>`;
  }).join('') + (encontrados.length > 40 ? `<div style="text-align:center;padding:10px;color:var(--txt2);font-size:12px">... e mais ${encontrados.length - 40} resultados. Refine a busca.</div>` : '');
}

function marcar(txt, q) {
  const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
  return txt.replace(re, '<mark>$1</mark>');
}

function selecionarBusca(livroId, cap, ver) {
  const v = APP.versiculos.find(x => x.livro_id === livroId && x.capitulo === cap && x.versiculo === ver);
  if (!v) return;
  APP.versiculoHoje.custom = v;
  salvarDados();
  irPanel('inicio');
  atualizarUI();
  toast('Versículo selecionado!', '📖');
}

// ===== CATEGORIAS =====
const CATS = [
  { nome: 'Fé', termos: ['fé', 'crer', 'crê', 'crede'] },
  { nome: 'Amor', termos: ['amor', 'amar', 'amou', 'amais'] },
  { nome: 'Paz', termos: ['paz', 'descanso', 'tranquilo'] },
  { nome: 'Força', termos: ['forte', 'força', 'coragem', 'ânimo', 'fortaleço'] },
  { nome: 'Oração', termos: ['oração', 'pedis', 'pedi', 'rogai'] },
  { nome: 'Salvação', termos: ['salvo', 'salvos', 'salvação', 'eterno', 'eterna'] },
  { nome: 'Esperança', termos: ['esperança', 'esperam', 'espera'] },
  { nome: 'Gratidão', termos: ['graças', 'louvor', 'louvai', 'bendize'] },
];

function renderCategorias() {
  const el = document.getElementById('search-cats');
  el.innerHTML = CATS.map(c =>
    `<span class="search-cat" onclick="buscarCategoria('${c.termos[0]}', this)">${c.nome}</span>`
  ).join('');
}

function buscarCategoria(termo, btn) {
  document.querySelectorAll('.search-cat').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  document.getElementById('busca-inp').value = termo;
  executarBusca(termo);
}

// ===== FAVORITOS =====
function renderFavoritos() {
  const el = document.getElementById('favs-lista');
  if (!APP.favoritos.length) {
    el.innerHTML = '<div class="search-empty" style="padding:40px 0"><div style="font-size:40px;margin-bottom:12px">⭐</div><div>Nenhum versículo favorito ainda.<br>Toque em ☆ Favoritar no versículo do dia.</div></div>';
    return;
  }
  el.innerHTML = APP.favoritos.map(f => {
    const v = f.versiculo;
    const data = new Date(f.data).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
    return `<div class="hist-item" onclick="abrirFavorito('${f.ref}')">
      <div class="hist-data">
        <div class="dia">⭐</div>
        <div>${data}</div>
      </div>
      <div>
        <div class="hist-ref">${v.livro} ${v.capitulo}:${v.versiculo}</div>
        <div class="hist-texto">${v.texto}</div>
      </div>
    </div>`;
  }).join('');
}

function abrirFavorito(ref) {
  const fav = APP.favoritos.find(f => f.ref === ref);
  if (!fav) return;
  APP.versiculoHoje.custom = fav.versiculo;
  salvarDados();
  irPanel('inicio');
  atualizarUI();
}

// ===== HISTÓRICO =====
function renderHistorico() {
  const el = document.getElementById('hist-lista');
  if (!APP.historico.length) {
    el.innerHTML = '<div class="search-empty" style="padding:40px 0"><div style="font-size:40px;margin-bottom:12px">🕐</div><div>Nenhum histórico ainda.</div></div>';
    return;
  }
  el.innerHTML = APP.historico.map(h => {
    const v = h.versiculo;
    const data = new Date(h.data);
    const dia = data.getDate();
    const mes = data.toLocaleDateString('pt-BR', { month: 'short' });
    return `<div class="hist-item" onclick="reabrirHist('${h.chave}')">
      <div class="hist-data">
        <div class="dia">${dia}</div>
        <div>${mes}</div>
      </div>
      <div style="flex:1">
        <div class="hist-ref">${v.livro} ${v.capitulo}:${v.versiculo}</div>
        <div class="hist-texto">${v.texto}</div>
      </div>
    </div>`;
  }).join('');
}

function reabrirHist(chave) {
  const h = APP.historico.find(x => x.chave === chave);
  if (!h) return;
  APP.versiculoHoje.custom = h.versiculo;
  salvarDados();
  irPanel('inicio');
  atualizarUI();
  toast('Versículo carregado do histórico', '🕐');
}

// ===== CONFIG =====
function toggleDark() {
  APP.config.dark = !APP.config.dark;
  aplicarConfig();
  salvarDados();
  toast(APP.config.dark ? 'Modo escuro ativado' : 'Modo claro ativado', APP.config.dark ? '🌙' : '☀️');
}

function toggleNotif() {
  if (!APP.config.notif && 'Notification' in window) {
    Notification.requestPermission().then(p => {
      APP.config.notif = p === 'granted';
      document.getElementById('tgl-notif').classList.toggle('on', APP.config.notif);
      salvarDados();
      if (APP.config.notif) toast('Notificações ativadas!', '🔔');
      else toast('Permissão negada', '⚠️');
    });
  } else {
    APP.config.notif = false;
    document.getElementById('tgl-notif').classList.remove('on');
    salvarDados();
  }
}

function toggleRefl() {
  APP.config.reflexao = !APP.config.reflexao;
  document.getElementById('tgl-refl').classList.toggle('on', APP.config.reflexao);
  salvarDados();
  atualizarUI();
}

function alterarFonte(v) {
  APP.config.fonte = parseInt(v);
  document.getElementById('v-texto').style.fontSize = APP.config.fonte + 'px';
  salvarDados();
}

function alterarVersao(v) {
  APP.config.versao = v;
  salvarDados();
  toast('Versão ' + v + ' selecionada', '📖');
}

// ===== EXPORT / IMPORT =====
function exportarDados() {
  const dados = {
    tipo: 'backup-versiculo-do-dia',
    versao: '1.0',
    data: new Date().toISOString(),
    historico: APP.historico,
    favoritos: APP.favoritos,
    anotacoes: APP.anotacoes,
    streak: APP.streak,
    config: APP.config,
    versiculosExtras: APP.versiculos.filter(v => !VERSICULOS_BASE.some(b => b.livro===v.livro && b.capitulo===v.capitulo && b.versiculo===v.versiculo))
  };
  const json = JSON.stringify(dados, null, 2);
  const nome = 'backup-versiculo-do-dia-' + new Date().toISOString().slice(0, 10) + '.json';
  baixarArquivo(json, nome);
  toast('Backup exportado!', '📤');
}

function importarDados() {
  document.getElementById('file-import').click();
}

function importarVersiculos() {
  document.getElementById('file-vv').click();
}

function processarImport(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const d = JSON.parse(e.target.result);
      if (d.tipo === 'backup-versiculo-do-dia') {
        if (d.historico) APP.historico = d.historico;
        if (d.favoritos) APP.favoritos = d.favoritos;
        if (d.anotacoes) APP.anotacoes = d.anotacoes;
        if (d.streak !== undefined) APP.streak = d.streak;
        if (d.config) APP.config = Object.assign(APP.config, d.config);
        if (d.versiculosExtras && d.versiculosExtras.length) {
          APP.versiculos = [...VERSICULOS_BASE, ...d.versiculosExtras];
        }
        salvarDados();
        aplicarConfig();
        atualizarUI();
        toast('Backup restaurado com sucesso!', '✅');
      } else {
        toast('Arquivo inválido. Use um backup exportado pelo app.', '❌');
      }
    } catch(ex) {
      toast('Erro ao ler o arquivo', '❌');
    }
    input.value = '';
  };
  reader.readAsText(file);
}

function processarImportVV(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const arr = JSON.parse(e.target.result);
      if (!Array.isArray(arr)) { toast('Formato inválido', '❌'); return; }
      let adicionados = 0;
      const exist = new Set(APP.versiculos.map(v => v.livro + '-' + v.capitulo + '-' + v.versiculo));
      arr.forEach(v => {
        if (v.livro && v.capitulo && v.versiculo && v.texto) {
          const k = v.livro + '-' + v.capitulo + '-' + v.versiculo;
          if (!exist.has(k)) {
            APP.versiculos.push(v);
            exist.add(k);
            adicionados++;
          }
        }
      });
      salvarDados();
      atualizarUI();
      toast(adicionados + ' versículos importados!', '📖');
    } catch(ex) {
      toast('Erro ao processar o arquivo', '❌');
    }
    input.value = '';
  };
  reader.readAsText(file);
}

function baixarArquivo(conteudo, nome) {
  const blob = new Blob([conteudo], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = nome;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function resetarApp() {
  if (!confirm('Isso apagará TODO o histórico, favoritos e dados. Continuar?')) return;
  localStorage.removeItem('vdd-app');
  location.reload();
}

// ===== PWA =====
function instalarPWA() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(c => {
      if (c.outcome === 'accepted') toast('Instalando...', '📲');
      deferredPrompt = null;
    });
  }
}

function fecharBanner() {
  document.getElementById('banner-install').classList.remove('show');
  localStorage.setItem('pwa-dismissed', '1');
}

// ===== MODAIS =====
function fecharModal(id) {
  document.getElementById(id).classList.remove('on');
}

// ===== TOAST =====
function toast(msg, ico = '✅') {
  const el = document.getElementById('toast');
  document.getElementById('toast-ico').textContent = ico;
  document.getElementById('toast-txt').textContent = msg;
  clearTimeout(toastTimer);
  el.classList.add('show');
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

// ===== START =====
document.addEventListener('DOMContentLoaded', init);
