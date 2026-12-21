# Correções técnicas do site — pacote em revisão (não publicado)

Branch de preparação, sem alteração na `main` e sem deploy. Preços conferidos na página pública em 21/12/2026 (https://nexus-ai-servicos.pages.dev/): Sprint de R$ 899,00 por R$ 449,50 na primeira compra; demais serviços com 50% OFF na primeira compra e suporte de 1 mês incluso.

## Itens preparados neste pacote

- [x] Título e meta description curtos no `index.html`.
- [x] Open Graph/Twitter atualizados com o preço atual (R$ 449,50 na primeira compra).
- [x] Schema `Service` corrigido (preço estava R$ 417,90; agora R$ 449,50) e schema `FAQPage` com as 5 perguntas visíveis.
- [x] Evento `generate_lead` no `dataLayer` (envio do formulário e clique em e-mail, sem dados pessoais no evento).
- [x] `llms.txt` com serviços, preços, como funciona e FAQ.
- [x] `_headers` com segurança (CSP compatível com GTM/GA4/Clarity já instalados), cache e tipos de conteúdo.
- [x] `404.html` em pt-BR, `noindex`, com retorno e contato.
- [x] `favicon.svg` e `site.webmanifest` ligados no `index.html`.
- [x] `.well-known/security.txt` com contato público e validade de 1 ano.

## Decisões do dono — [A DEFINIR]

- [ ] **[A DEFINIR] Consent Mode / banner LGPD:** a página já carrega GTM (GA4 + Microsoft Clarity) e o rodapé afirma "Esta página não usa analytics nem cookies de rastreamento", o que é inconsistente. Decidir: (a) ativar Consent Mode com padrão negado + banner de consentimento e corrigir o texto de privacidade; ou (b) remover GTM/Clarity e manter o texto atual. Este pacote **não** altera essa decisão; o evento `generate_lead` apenas empurra para o `dataLayer` e respeita o que o GTM fizer com o consentimento configurado.
- [ ] **[A DEFINIR] Imagem OG em PNG/JPG 1200×630:** hoje o `og:image` aponta para `arte-fundador.svg`; alguns canais não exibem SVG. Gerar/aprovar imagem raster antes de trocar.
- [ ] **[A DEFINIR] Domínio próprio:** canonical/OG/`security.txt` usam `nexus-ai-servicos.pages.dev`; atualizar se houver domínio definitivo.

## Antes de publicar (checklist do dono)

- [ ] Conferir preços/promoção vigentes no dia e atualizar `index.html`, `llms.txt` e schemas juntos.
- [ ] Testar CSP no preview (GTM/GA4/Clarity, formulário `mailto:`, fontes/estilos inline).
- [ ] Validar schemas (Service/FAQPage) e compartilhamento OG/Twitter.
- [ ] Decidir o item LGPD acima e ajustar o texto de privacidade do rodapé.
- [ ] Só então aprovar merge/deploy — nada deste pacote está no ar.
