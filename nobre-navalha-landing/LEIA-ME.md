# Nobre Navalha Barbearia (fictícia): landing page

Projeto de portfólio. Nome, endereço, telefone, avaliações e números são inventados. A estrutura é a mesma da landing da Rocha Barbearia, com textos, cores e fotos novos.

Site estático: `index.html`, CSS e JS já compilados. Para publicar, suba esta pasta inteira (menos `docs/`).
A galeria curva e o pedido de horário são componentes React, compilados a partir de `../galeria-src/`.

## Estrutura

```text
index.html                  página completa (SEO, JSON-LD, 12 seções)
politica-de-privacidade.html, 404.html
robots.txt, sitemap.xml, site.webmanifest
.htaccess                   HTTPS, cabeçalhos de segurança, cache e compressão (Apache)
assets/styles.css           estilos da página (cores em :root)
assets/tracking.js          evento whatsapp_click (GA4/GTM)
assets/app/app.js, app.css  galeria curva + pedido de horário (gerados, não edite)
assets/img/                 fotos, logo e PROVENANCE.md (origem de cada foto)
docs/                       copy e plano de SEO da Nobre Navalha (não publicar)
```

## Paleta (variáveis em `assets/styles.css`)

| Papel | Variável | Cor |
| --- | --- | --- |
| Fundo | `--navy` | `#0B1F33` |
| Cards | `--navy-3` | `#16324F` |
| Destaque | `--brass` | `#C9A66B` |
| Texto | `--text` | `#F4F1EA` |

As mesmas cores do componente React ficam em `../galeria-src/src/index.css`.

## Alterar os componentes React

```bash
cd ../galeria-src
npm install
npm run build     # regrava assets/app/app.js e app.css
```

## Publicar (Vercel)

```bash
cd ..                                  # pasta nobre-navalha-landing (acima do site)
node scripts/montar-publicar.js        # copia só os arquivos públicos para ./publicar
cd publicar && npx vercel deploy --prod --yes
```

O `vercel.json` gerado já inclui `X-Robots-Tag: noindex`, para a página fictícia não entrar no Google.
Se for usar um domínio, troque `DOMINIO-DA-NOBRE-NAVALHA.com.br` em todo o projeto.
