# Suporte 24h — bot local (custo R$ 0)

Widget flutuante de chat 24h, 100% local no navegador: sem API paga, sem servidor,
sem cookies e sem armazenamento da conversa (LGPD — não coletar dado sensível).
Responde só com fatos aprovados e escala para humano por e-mail quando não sabe.
Não inventa prazo, estoque nem pagamento.

## Fatos aprovados no bot

- Preços vigentes da primeira compra: Sprint R$ 319 · Vitrine R$ 89 · Conteúdo R$ 109 ·
  Atendimento R$ 129 · Página R$ 319 · Checklist R$ 19 · Manutenção R$ 129
- 50% de desconto na primeira compra, com 1 mês de suporte
- NOIR: https://loppi.com.br/noir
- Humano: nexus.ai.servicos@gmail.com

## Onde está ao vivo (conferido em 21/12/2026)

| Site | URL | Como entrou |
| --- | --- | --- |
| NEXUS AI Serviços | https://nexus-ai-servicos.pages.dev/ | `suporte-24h.js` neste repo + tag no `index.html` |
| Página de ajuda | https://nexus-ai-servicos.pages.dev/ajuda#suporte | `ajuda.html` (abre o chat automaticamente) |
| Fauna & Lar | https://shizuropi.github.io/fauna-e-lar/ | tag apontando para o script central |
| LUMIA Casa | https://shizuropi.github.io/lumia-casa/ | tag apontando para o script central |
| VELMARA Beauty | https://shizuropi.github.io/velmara-beauty/ | tag apontando para o script central |

Script central (fonte única, manutenção em um lugar só):
https://nexus-ai-servicos.pages.dev/suporte-24h.js

Para abrir o chat automaticamente, adicione `#suporte` ou `?suporte=1` à URL.

## Bloqueios exatos — lojas sem injeção de código

### Loppi / NOIR (https://loppi.com.br/noir)
- Bloqueio: é uma vitrine dentro do marketplace Loppi. Não há área de código
  personalizado/HTML na página pública da loja, e nesta sessão não havia login
  de vendedor aberto. Sem injeção de código, o widget flutuante não pode ser
  embutido dentro da Loppi.
- Alternativa sem custo (pronta): divulgar o link de ajuda
  https://nexus-ai-servicos.pages.dev/ajuda#suporte onde a plataforma permitir
  texto/link (descrição da loja, redes sociais, mensagens ao cliente).
  O link abre a página de ajuda já com o chat 24h aberto.

### Nuvemshop
- Bloqueio: nenhuma loja Nuvemshop, URL ou acesso de painel consta nos
  repositórios acessíveis (nexus-ai-servicos, fauna-e-lar, lumia-casa,
  velmara-beauty), e não há injeção de código disponível nesta ordem.
  Sem acesso ao painel/tema, não é possível embutir o widget nem criar a
  página dentro da loja.
- Alternativa sem custo (pronta): quando houver acesso ao painel, criar uma
  página de ajuda/menu na loja apontando para
  https://nexus-ai-servicos.pages.dev/ajuda#suporte — ou, se o plano/tema
  liberar código personalizado, colar esta tag antes de `</body>`:

```html
<script src="https://nexus-ai-servicos.pages.dev/suporte-24h.js" defer></script>
```

Nenhum gasto foi feito: hospedagem nos planos gratuitos já em uso
(Cloudflare Pages e GitHub Pages) e bot executado no navegador do visitante.
