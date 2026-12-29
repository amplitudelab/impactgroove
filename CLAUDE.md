# Impact Groove · memória do projeto

Site do DJ Impact Groove (Marcello Souza), cliente da Amplitude Lab. Leia o `LEIAME.md` (como o site
funciona e como ligar o domínio) e o `INVENTARIO.md` (material do artista). Português do Brasil em tudo.

- **Não edite os `index.html` à mão**: mude `dados.json`, `locales/`, `css/` ou `js/` e rode `node gerar.js`.
- **Nada prende a rolagem** (pedido do artista): sem `position: sticky` nem cena presa. As animações
  tocam sozinhas quando a seção aparece, nunca movidas pela rolagem.
- Vídeos novos vão para `amplitudelab/media-impactgroove` (`midia:` em `dados.json`), H.264 crf 22 a 23.
  Não recomprima com perda sem o OK do dono. Festa e cidade em cada vídeo.
- CSP `style-src 'self'`: nada de `style=""` no HTML.
- Teste em 1440 px e 390 px, PT e EN: sem erro de script e sem rolagem lateral.
- Sem link para o CRM ou o WhatsApp da Amplitude; o único laço é a assinatura do rodapé.
- No ar em `impactgroove.com.br` (registrado pelo artista no registro.br). Não apague o `CNAME`.
- Publicar (merge no `main`) só com o OK do dono.
