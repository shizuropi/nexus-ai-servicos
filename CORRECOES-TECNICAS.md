# Correções técnicas do site — pacote em revisão (não publicado)

Branch de preparação, sem alteração na `main` e sem deploy. Preços conferidos na página pública em 21/12/2026 (https://nexus-ai-servicos.pages.dev/): Sprint de R$ 899,00 por R$ 449,50 na primeira compra; demais serviços com 50% OFF na primeira compra e suporte de 1 mês incluso.

## Itens preparados neste pacote

- [x] Título e meta description curtos no `index.html`.
- [x] Open Graph/Twitter atualizados com o preço atual (R$ 449,50 na primeira compra) e `og-image.png` raster gerada de `og-image.svg` em 1200×630.
- [x] Schema `Service` corrigido (preço estava R$ 417,90; agora R$ 449,50) e schema `FAQPage` com as 5 perguntas visíveis.
- [x] Evento `generate_lead` no `dataLayer` (envio do formulário e clique em e-mail, sem dados pessoais no evento).
- [x] `llms.txt` com serviços, preços, como funciona e FAQ.
- [x] `_headers` com segurança (CSP compatível com GTM/GA4/Clarity já instalados), cache e tipos de conteúdo.
- [x] `404.html` em pt-BR, `noindex`, com retorno e contato.
- [x] `favicon.svg` e `site.webmanifest` ligados no `index.html`.
- [x] `.well-known/security.txt` com contato público e validade de 1 ano.

## Decisões do dono — [A DEFINIR — decisão do dono]

As opções A e B abaixo são rascunhos prontos para aplicação, mas **nenhuma das duas foi aplicada**. O texto atual do rodapé ("Esta página não usa analytics nem cookies de rastreamento.") é inconsistente com o GTM/GA4 e o Microsoft Clarity carregados atualmente e continuará inconsistente até o dono decidir e aplicar uma das opções.

### Opção A — Consent Mode e banner LGPD

**[A DEFINIR — decisão do dono]** Aplicar somente após decisão do dono. O padrão de consentimento deve ser negado antes do carregamento do GTM; GA4 e Clarity só podem disparar após consentimento afirmativo. O banner oferece **Aceitar** e **Recusar** com destaque e facilidade equivalentes, persiste a escolha e permite reabri-lo para mudar a decisão.

Texto exato proposto para o rodapé:

> Privacidade: usamos os dados que você enviar por e-mail ou formulário apenas para responder, avaliar o escopo e, se houver contrato, executar o trabalho. Medimos o uso com Google Analytics via Google Tag Manager e usamos Microsoft Clarity somente com seu consentimento. Você pode recusar ou mudar sua escolha a qualquer momento em “Preferências de cookies”.

Passos e código para aplicar:

1. No `<head>`, imediatamente antes do snippet atual do Google Tag Manager, incluir:

   ```html
   <script>
   window.dataLayer = window.dataLayer || [];
   function gtag(){window.dataLayer.push(arguments);}
   gtag('consent', 'default', {
     ad_storage: 'denied',
     ad_user_data: 'denied',
     ad_personalization: 'denied',
     analytics_storage: 'denied',
     functionality_storage: 'denied',
     personalization_storage: 'denied',
     security_storage: 'granted',
     wait_for_update: 500
   });
   </script>
   ```

2. No GTM, exigir `analytics_storage` para disparar as tags de GA4 e Microsoft Clarity (nas configurações de consentimento da tag Clarity, exigir consentimento adicional). Não basta instalar o banner: a tag Clarity também precisa respeitar esse bloqueio.
3. Adicionar um banner acessível, inicialmente oculto quando já houver escolha, com controles de mesmo estilo, tamanho e proeminência:

   ```html
   <section id="cookie-consent" aria-label="Preferências de cookies" hidden>
     <p>Usamos Google Analytics e Microsoft Clarity para medir o uso somente com seu consentimento. Você pode mudar sua escolha a qualquer momento.</p>
     <button class="btn" type="button" data-consent="accepted">Aceitar</button>
     <button class="btn" type="button" data-consent="rejected">Recusar</button>
   </section>
   ```

4. Incluir no rodapé, junto ao texto proposto, este controle para reabrir as preferências:

   ```html
   <button id="cookie-preferences" class="btn ghost small" type="button">Preferências de cookies</button>
   ```

   Incluir antes de `</body>` o controlador abaixo. Ele guarda a decisão em `localStorage`, atualiza o Consent Mode e deixa a opção de recusa acessível:

   ```html
   <script>
   (function(){
     var key='nexus-cookie-consent';
     var banner=document.getElementById('cookie-consent');
     function apply(choice){
       var analytics=choice==='accepted'?'granted':'denied';
       gtag('consent','update',{
         analytics_storage:analytics,
         ad_storage:'denied',
         ad_user_data:'denied',
         ad_personalization:'denied',
         functionality_storage:'denied',
         personalization_storage:'denied',
         security_storage:'granted'
       });
       localStorage.setItem(key,choice);
       banner.hidden=true;
     }
     var saved=localStorage.getItem(key);
     if(saved==='accepted'||saved==='rejected'){apply(saved);}
     else{banner.hidden=false;}
     banner.addEventListener('click',function(event){
       var choice=event.target.getAttribute('data-consent');
       if(choice==='accepted'||choice==='rejected'){apply(choice);}
     });
     document.getElementById('cookie-preferences').addEventListener('click',function(){
       banner.hidden=false;
     });
   })();
   </script>
   ```

   Ao aplicar, dar ao controle do rodapé o id `cookie-preferences`. Confirmar que a recusa mantém `analytics_storage` negado e que reabrir o banner permite atualizar e guardar uma nova escolha.

### Opção B — remover GTM e Clarity

**[A DEFINIR — decisão do dono]** Aplicar somente após decisão do dono. Remover do `<head>` o snippet completo marcado `Google Tag Manager`/`End Google Tag Manager` e do início do `<body>` o bloco `<noscript>` com o iframe `https://www.googletagmanager.com/ns.html?id=GTM-KZJ2Z5H7`. Como o Clarity é carregado via GTM, ele deixa de carregar com a remoção do GTM.

Também decidir explicitamente o evento `generate_lead`: pode-se remover o script que inicializa/usa `dataLayer` se não houver consumidor local; ou mantê-lo se o evento for útil a uma integração futura. Sem GTM, o `dataLayer` isoladamente não envia o evento a Google Analytics ou Clarity.

Texto exato proposto para o rodapé:

> Privacidade: usamos os dados que você enviar por e-mail ou formulário apenas para responder, avaliar o escopo e, se houver contrato, executar o trabalho. Esta página não usa analytics nem cookies de rastreamento.

As opções A e B são mutuamente alternativas e permanecem pendentes: **nenhuma foi aplicada nesta branch**. Até a decisão do dono, o rodapé atual permanece inconsistente com as ferramentas de analytics carregadas.

- [ ] **[A DEFINIR] Domínio próprio:** canonical/OG/`security.txt` usam `nexus-ai-servicos.pages.dev`; atualizar se houver domínio definitivo.

## Antes de publicar (checklist do dono)

- [ ] Conferir preços/promoção vigentes no dia e atualizar `index.html`, `llms.txt` e schemas juntos.
- [ ] Testar CSP no preview (GTM/GA4/Clarity, formulário `mailto:`, fontes/estilos inline).
- [ ] Validar schemas (Service/FAQPage) e compartilhamento OG/Twitter.
- [ ] Decidir o item LGPD acima e ajustar o texto de privacidade do rodapé.
- [ ] Só então aprovar merge/deploy — nada deste pacote está no ar.
