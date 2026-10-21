# Nobre Navalha Barbearia (fictícia): seções da página e SEO local

18 de outubro de 2026 · Ana Vitória de Souza Barbosa

## Resumo

A Nobre Navalha (fictícia) usa a mesma página da Rocha: 11 seções, H1 "Barbearia por assinatura no Água Verde, em Curitiba" e botão de WhatsApp em destaque. A ordem e as regras de SEO local são as mesmas, só com os dados inventados.

Como é um projeto de portfólio, a página não vai ranquear de verdade. Os itens de SEO servem para mostrar o trabalho feito.

## Seções da página, na ordem

| # | Seção | O que entra |
| --- | --- | --- |
| 1 | Topo | Logo "NN", menu de âncoras (Planos, Como funciona, Avaliações, Localização) e botão fixo de WhatsApp. |
| 2 | Hero | H1 "Barbearia por assinatura no Água Verde, em Curitiba". Subtítulo "Nota 4,9 no Google. Corte ilimitado por mês.", botão de WhatsApp e foto da cadeira. |
| 3 | Barra de confiança | Nota 4,9 no Google, desde 2019, segunda a sábado das 9h às 20h e Água Verde, em uma faixa curta. |
| 4 | Planos | Os 5 planos em cards de texto, de R$ 59,90 a R$ 159,90, com o VIP em destaque. A dor do cliente vira 2 linhas de abertura aqui. |
| 5 | Como funciona | Os 4 passos: escolher, assinar, agendar, cortar. |
| 6 | Por que a Nobre Navalha | Benefícios, galeria de cortes e ambiente, com a equipe: Diego, Mateus e Bruno. |
| 7 | Avaliações | Os 5 depoimentos fictícios e um link para "ver todas no Google". |
| 8 | O compromisso | Horário em 3 dias, corte refeito em 7 dias e cancelamento sem multa. |
| 9 | Dúvidas | Objeções e FAQ juntos, incluindo a conta de R$ 45 avulso contra R$ 79,90 no plano. |
| 10 | Agendamento e localização | Pré-agendamento (nome, serviço, dia, horário) que abre o WhatsApp com a mensagem pronta, mapa do Água Verde, endereço, horário e telefone. |
| 11 | CTA final e rodapé | Botão, P.S., endereço e telefone, política de privacidade e o aviso "Projeto fictício de portfólio". |

Os planos vêm antes do "como funciona" porque são o produto da barbearia.

## Pré-requisitos de SEO local

| Item | O que fazer |
| --- | --- |
| Domínio e HTTPS | Domínio próprio com HTTPS. No portfólio, use um subdomínio seu, como `nobrenavalha.seudominio.com.br`. |
| Palavra-chave e cidade | Principal: "barbearia por assinatura Curitiba". Secundárias: "barbearia Água Verde" e "plano de corte e barba Curitiba". |
| Title (cerca de 60 caracteres) | `Barbearia por Assinatura em Curitiba \| Nobre Navalha` |
| Meta description (cerca de 150) | `Corte e barba ilimitados por assinatura no Água Verde, em Curitiba. Nota 4,9 no Google. Planos desde R$ 59,90. Chame no WhatsApp.` |
| H1 e hierarquia | Um único H1 ("Barbearia por assinatura no Água Verde, em Curitiba") e um H2 por seção. |
| Texto real | Preços, planos e FAQ em texto, nunca só em imagem. |
| Nome, endereço e telefone (NAP) | Idênticos na página, no rodapé e no JSON-LD: Nobre Navalha Barbearia, Rua das Palmeiras, 245, Água Verde, Curitiba-PR, (41) 90000-0000. |
| Dados estruturados | JSON-LD `HairSalon` (exemplo abaixo). Não marcar a nota da própria barbearia como estrelas. |
| Velocidade no celular | Imagens em WebP ou AVIF, com largura e altura definidas e carregamento sob demanda. Poucas fontes (Anton e Poppins). |
| Imagens | Texto alternativo claro, como "corte masculino na Nobre Navalha, Curitiba". |
| Indexação | `sitemap.xml`, `robots.txt` e Search Console. Num projeto fictício, avalie usar `noindex` para não poluir seu domínio com uma empresa que não existe. |
| Evento de conversão | Clique no botão de WhatsApp registrado no GA4. |

Exemplo de JSON-LD, com os dados fictícios:

```json
{
  "@context": "https://schema.org",
  "@type": "HairSalon",
  "name": "Nobre Navalha Barbearia",
  "telephone": "+55-41-90000-0000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rua das Palmeiras, 245",
    "addressLocality": "Curitiba",
    "addressRegion": "PR",
    "postalCode": "80000-000",
    "addressCountry": "BR"
  },
  "openingHours": "Mo-Sa 09:00-20:00"
}
```

## Fica para depois

Loja de produtos, blog e páginas separadas por plano.

- [ ] Atualizar o site com os dados da copy (checklist no outro arquivo)
- [ ] Criar o logo "NN" e buscar todas as fotos em bancos gratuitos (Unsplash, Magnific) na hora da atualização do site, sem usar as da Rocha nem as do Google
- [ ] Decidir o link do botão: número fictício ou seu próprio WhatsApp
- [ ] Trocar as cores para a paleta azul-marinho `#0B1F33` com acento latão `#C9A66B` nas variáveis CSS, seguindo os cuidados com o azul do arquivo da copy
