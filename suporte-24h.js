/* Suporte 24h - bot local, custo R$0: sem API paga, sem rede, sem cookies e sem armazenamento.
   Responde apenas com fatos aprovados. Nao inventa prazo, estoque nem pagamento.
   Quando nao sabe, escala para humano por e-mail. LGPD: nao coletar dado sensivel. */
(function () {
  'use strict';
  if (window.__suporte24h) return;
  window.__suporte24h = true;
  var EMAIL = 'nexus.ai.servicos@gmail.com';
  var MAILTO = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Suporte 24h - preciso de ajuda');
  var HUMANO = '<a href="' + MAILTO + '">falar com um humano por e-mail (' + EMAIL + ')</a>';
  var PRECOS = 'Preços vigentes da primeira compra:<br>' +
    '• Sprint: <strong>R$ 319</strong><br>' +
    '• Vitrine: <strong>R$ 89</strong><br>' +
    '• Conteúdo: <strong>R$ 109</strong><br>' +
    '• Atendimento: <strong>R$ 129</strong><br>' +
    '• Página: <strong>R$ 319</strong><br>' +
    '• Checklist: <strong>R$ 19</strong><br>' +
    '• Manutenção: <strong>R$ 129</strong><br>' +
    'Na primeira compra há <strong>50% de desconto</strong> e <strong>1 mês de suporte</strong>. ' +
    'Não aplico desconto adicional por aqui; para fechar ou confirmar condições, ' + HUMANO + '.';
  function norm(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function tem(t, lista) {
    for (var i = 0; i < lista.length; i++) if (t.indexOf(lista[i]) !== -1) return true;
    return false;
  }
  function responder(pergunta) {
    var t = norm(pergunta);
    if (tem(t, ['cpf', 'senha', 'cartao de credito', 'numero do cartao', 'codigo de seguranca', 'cvv', 'dado sensivel', 'dados bancarios']))
      return '⚠️ Por segurança e LGPD, <strong>não envie</strong> CPF, senha, dados de cartão ou qualquer dado sensível por aqui. Este bot é local: nada do que você digita é enviado ou salvo. Se precisar, ' + HUMANO + ' sem incluir dados sensíveis.';
    if (tem(t, ['sprint'])) return 'O <strong>Sprint</strong> custa <strong>R$ 319</strong> na primeira compra (50% de desconto na primeira compra, com 1 mês de suporte). Para fechar, ' + HUMANO + '.';
    if (tem(t, ['vitrine'])) return 'A <strong>Vitrine</strong> custa <strong>R$ 89</strong> na primeira compra (50% de desconto na primeira compra, com 1 mês de suporte). Para fechar, ' + HUMANO + '.';
    if (tem(t, ['conteudo'])) return 'O <strong>Conteúdo</strong> custa <strong>R$ 109</strong> na primeira compra (50% de desconto na primeira compra, com 1 mês de suporte). Para fechar, ' + HUMANO + '.';
    if (tem(t, ['atendimento'])) return 'O <strong>Atendimento</strong> custa <strong>R$ 129</strong> na primeira compra (50% de desconto na primeira compra, com 1 mês de suporte). Para fechar, ' + HUMANO + '.';
    if (tem(t, ['pagina']) && !tem(t, ['problema', 'erro', 'bug', 'nao abre', 'quebr'])) return 'A <strong>Página</strong> custa <strong>R$ 319</strong> na primeira compra (50% de desconto na primeira compra, com 1 mês de suporte). Para fechar, ' + HUMANO + '.';
    if (tem(t, ['checklist'])) return 'O <strong>Checklist</strong> custa <strong>R$ 19</strong> na primeira compra (50% de desconto na primeira compra, com 1 mês de suporte). Para fechar, ' + HUMANO + '.';
    if (tem(t, ['manutencao'])) return 'A <strong>Manutenção</strong> custa <strong>R$ 129</strong> na primeira compra (50% de desconto na primeira compra, com 1 mês de suporte). Para fechar, ' + HUMANO + '.';
    if (tem(t, ['preco', 'valor', 'quanto custa', 'servico', 'planos', 'plano', 'orcamento', 'catalogo'])) return PRECOS;
    if (tem(t, ['desconto', 'primeira compra', '50%', '50 %', 'promocao', 'oferta', 'cupom']))
      return 'A condição aprovada é <strong>50% de desconto na primeira compra</strong>, com <strong>1 mês de suporte</strong>. ' + PRECOS;
    if (tem(t, ['noir', 'loppi']))
      return 'A <strong>NOIR</strong> fica em <a href="https://loppi.com.br/noir" target="_blank" rel="noopener">loppi.com.br/noir</a>. Não confirmo estoque, prazo nem pagamento por aqui; se precisar de ajuda, ' + HUMANO + '.';
    if (tem(t, ['prazo', 'entrega', 'quando chega', 'demora', 'frete', 'envio', 'rastreio', 'rastrear']))
      return 'Não confirmo prazo, frete ou rastreio por aqui para não te passar informação errada. Para uma resposta certa, ' + HUMANO + ' descrevendo o caso sem dados sensíveis.';
    if (tem(t, ['estoque', 'disponivel', 'disponibilidade', 'tem esse', 'tem esta', 'ainda tem', 'esgotado']))
      return 'Não confirmo estoque ou disponibilidade por aqui para não te passar informação errada. Confira a página do produto ou ' + HUMANO + '.';
    if (tem(t, ['pagamento', 'pagar', 'pix', 'boleto', 'parcela', 'parcelar', 'cartao']))
      return 'Não confirmo forma de pagamento por aqui e nunca peça nem envie dados de cartão ou senha. Para confirmar como pagar com segurança, ' + HUMANO + '.';
    if (tem(t, ['problema', 'erro', 'bug', 'quebr', 'nao funciona', 'nao abre', 'reembolso', 'devolucao', 'troca', 'cancelar', 'cancelamento', 'pedido', 'reclamacao', 'ajuda']))
      return 'Sinto muito pelo problema. Eu sou um bot local e não consigo resolver isso sozinho nem acessar pedidos ou contas. ' +
        'Para resolver com uma pessoa, ' + HUMANO + ' contando o que aconteceu (sem CPF, senha ou dados de cartão). Não prometo prazo de resposta por aqui.';
    if (tem(t, ['humano', 'atendente', 'pessoa', 'contato', 'email', 'e-mail', 'falar com', 'telefone', 'whatsapp']))
      return 'Você pode ' + HUMANO + '. Eu, o bot, fico disponível 24h aqui na página para preços, serviços e orientações aprovadas.';
    if (tem(t, ['suporte', '24h', '24 h', 'horario', 'funciona']))
      return 'Este suporte é um <strong>bot local disponível 24h</strong> nesta página, sem custo e sem API paga. A primeira compra inclui <strong>1 mês de suporte</strong>. Quando eu não souber responder, escalo para humano: ' + HUMANO + '.';
    if (tem(t, ['privacidade', 'lgpd', 'meus dados', 'coleta', 'cookie']))
      return 'Privacidade (LGPD): este bot roda <strong>só no seu navegador</strong>. Ele não envia, não salva e não usa cookies com a conversa. Não digite dados sensíveis (CPF, senha, cartão). Para falar com humano, o e-mail é aberto no seu próprio aplicativo.';
    if (tem(t, ['oi', 'ola', 'bom dia', 'boa tarde', 'boa noite', 'hey']))
      return 'Olá! 👋 Sou o bot de suporte 24h. Posso falar de preços e serviços, do desconto de 50% na primeira compra, da NOIR ou te encaminhar para um humano por e-mail. Como posso ajudar?';
    if (tem(t, ['obrigad', 'valeu', 'tchau', 'ate mais']))
      return 'Por nada! Se precisar de novo, estou aqui 24h. Para falar com uma pessoa, ' + HUMANO + '.';
    return 'Não sei responder isso com segurança e não vou inventar. Posso ajudar com preços e serviços, 50% na primeira compra, NOIR e contato. Para o seu caso, ' + HUMANO + '.';
  }
  var host = document.createElement('div');
  host.id = 'suporte-24h';
  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  root.innerHTML =
    '<style>' +
    ':host{all:initial}' +
    '*{box-sizing:border-box;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif}' +
    '.btn{position:fixed;right:18px;bottom:24px;z-index:2147483646;border:0;border-radius:999px;padding:14px 20px;background:#111;color:#fff;font-size:16px;font-weight:700;cursor:pointer;box-shadow:0 8px 28px rgba(0,0,0,.35)}' +
    '.btn:focus-visible,.chip:focus-visible,.send:focus-visible,.close:focus-visible{outline:3px solid #f5c518;outline-offset:2px}' +
    '.panel{position:fixed;right:18px;bottom:92px;z-index:2147483647;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100dvh - 120px));display:none;flex-direction:column;background:#fff;color:#111;border-radius:18px;box-shadow:0 18px 50px rgba(0,0,0,.35);overflow:hidden;border:1px solid #ddd}' +
    '.panel.open{display:flex}' +
    '.head{background:#111;color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;gap:8px}' +
    '.head b{font-size:16px}.head small{display:block;font-weight:400;opacity:.85;margin-top:2px}' +
    '.close{background:transparent;border:0;color:#fff;font-size:22px;cursor:pointer;line-height:1;padding:4px 8px}' +
    '.msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f6f6f6}' +
    '.msg{max-width:88%;padding:10px 12px;border-radius:14px;font-size:14px;line-height:1.45;word-wrap:break-word}' +
    '.bot{align-self:flex-start;background:#fff;border:1px solid #e3e3e3;border-bottom-left-radius:4px}' +
    '.user{align-self:flex-end;background:#111;color:#fff;border-bottom-right-radius:4px}' +
    '.msg a{color:#0b57d0;font-weight:600}' +
    '.chips{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px 2px;background:#f6f6f6}' +
    '.chip{border:1px solid #111;background:#fff;color:#111;border-radius:999px;padding:7px 11px;font-size:13px;cursor:pointer}' +
    'form{display:flex;gap:8px;padding:12px;background:#fff;border-top:1px solid #eee}' +
    'input{flex:1;min-width:0;border:1px solid #bbb;border-radius:999px;padding:11px 14px;font-size:14px;color:#111;background:#fff}' +
    '.send{border:0;border-radius:999px;padding:11px 16px;background:#111;color:#fff;font-weight:700;cursor:pointer;font-size:14px}' +
    '.foot{padding:0 14px 12px;background:#fff;font-size:11px;color:#555;line-height:1.4}' +
    '.foot a{color:#0b57d0}' +
    '@media (max-width:640px){.btn{bottom:84px}.panel{bottom:152px;height:min(520px,calc(100dvh - 180px))}}' +
    '</style>' +
    '<button class="btn" type="button" aria-label="Abrir suporte 24h" aria-expanded="false">💬 Suporte 24h</button>' +
    '<section class="panel" role="dialog" aria-label="Suporte 24h" aria-modal="false">' +
    '<div class="head"><div><b>Suporte 24h</b><small>Bot local • responde na hora • humano por e-mail</small></div>' +
    '<button class="close" type="button" aria-label="Fechar suporte">×</button></div>' +
    '<div class="msgs" aria-live="polite"></div>' +
    '<div class="chips"></div>' +
    '<form><input type="text" maxlength="500" autocomplete="off" placeholder="Digite sua dúvida…" aria-label="Digite sua dúvida">' +
    '<button class="send" type="submit">Enviar</button></form>' +
    '<div class="foot">🔒 LGPD: conversa só no seu navegador, sem coleta nem envio. Não digite CPF, senha ou dados de cartão. ' +
    '<a href="' + MAILTO + '">Falar com humano: ' + EMAIL + '</a></div>' +
    '</section>';
  document.body.appendChild(host);
  var btn = root.querySelector('.btn');
  var panel = root.querySelector('.panel');
  var msgs = root.querySelector('.msgs');
  var chips = root.querySelector('.chips');
  var form = root.querySelector('form');
  var input = root.querySelector('input');
  var closeBtn = root.querySelector('.close');
  function addMsg(html, who) {
    var d = document.createElement('div');
    d.className = 'msg ' + who;
    if (who === 'user') d.textContent = html; else d.innerHTML = html;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function ask(q) {
    if (!q) return;
    addMsg(q, 'user');
    addMsg(responder(q), 'bot');
  }
  ['Preços e serviços', '50% na primeira compra', 'NOIR', 'Tenho um problema', 'Falar com humano'].forEach(function (label) {
    var c = document.createElement('button');
    c.type = 'button'; c.className = 'chip'; c.textContent = label;
    c.addEventListener('click', function () { ask(label); });
    chips.appendChild(c);
  });
  addMsg('Olá! 👋 Sou o bot de <strong>suporte 24h</strong> (local, sem custo). Respondo sobre preços e serviços, 50% na primeira compra e NOIR. Se eu não souber, te encaminho para um humano por e-mail. Não digite dados sensíveis.', 'bot');
  function toggle(open) {
    var willOpen = typeof open === 'boolean' ? open : !panel.classList.contains('open');
    panel.classList.toggle('open', willOpen);
    btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    btn.setAttribute('aria-label', willOpen ? 'Fechar suporte 24h' : 'Abrir suporte 24h');
    if (willOpen) input.focus();
  }
  btn.addEventListener('click', function () { toggle(); });
  closeBtn.addEventListener('click', function () { toggle(false); btn.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.classList.contains('open')) toggle(false);
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    input.value = '';
    ask(q);
  });
  if (location.hash === '#suporte' || /[?&]suporte=1/.test(location.search)) toggle(true);
})();
