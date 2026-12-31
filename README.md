# ValDev — Soluções em Tecnologia

Site institucional da **ValDev**: desenvolvimento de sites, sistemas, programas e consultoria em tecnologia sob medida para o seu negócio.

🌐 **Site:** https://valdev.com.br/

## Estrutura

| Arquivo | Descrição |
|---|---|
| `index.html` | Página única: Início, Serviços, Soluções, Como trabalhamos, Diferenciais, Dúvidas e Contato |
| `style.css` | Estilos, tema claro/escuro e responsividade |
| `script.js` | Menu mobile, tema, botão flutuante do WhatsApp, FAQ e envio do formulário (Formspree) |
| `favicon.svg` / `apple-touch-icon.png` | Ícone da marca (símbolo V/) |
| `og-image.png` | Imagem de prévia ao compartilhar o link (1200×630) |
| `privacidade.html` | Política de Privacidade (LGPD) |
| `404.html` | Página de "não encontrado" personalizada |
| `CNAME` | Domínio próprio do site (valdev.com.br) |
| `sitemap.xml` / `robots.txt` | Mapa do site para o Google (Search Console) |

Site estático, sem etapa de build. Para testar localmente, basta abrir o `index.html` no navegador
ou rodar um servidor simples:

```bash
python3 -m http.server 8000
```

## Publicação

Publicado pelo **GitHub Pages** a partir da branch `main` (pasta raiz), no domínio próprio **valdev.com.br**.
Em **Settings → Pages**, selecione *Deploy from a branch* → `main` → `/ (root)`.

O arquivo `CNAME` guarda o domínio do site — não apague.

### DNS (Registro.br, modo avançado)

| Tipo | Nome | Dados |
|---|---|---|
| A | valdev.com.br | 185.199.108.153 |
| A | valdev.com.br | 185.199.109.153 |
| A | valdev.com.br | 185.199.110.153 |
| A | valdev.com.br | 185.199.111.153 |
| CNAME | www.valdev.com.br | valdev-tech.github.io |
| TXT | _github-pages-challenge-valdev-tech.valdev.com.br | código de verificação do GitHub |

## Visual

- **Fonte:** Plus Jakarta Sans (a mesma da logo), do Google Fonts. É a única família do site.
- **Cores da marca:** tinta `#0a0f1b`, ciano `#22d3ee` (botões de ação e a barra "/" sobre fundo escuro)
  e azul-petróleo `#0e7490` (links e a barra "/" sobre fundo claro). Os valores ficam no topo do `style.css`.
- **Blocos escuros:** cabeçalho, topo, contato e rodapé usam a classe `dark` e ficam escuros nos dois temas.
- **A barra "/" da logo** é o único recurso gráfico: separa itens (`slash-row`) e marca listas (`slash-list`).
- Sem ícones decorativos, rótulos em fonte de código ou animações ao rolar a página. A única animação
  é a entrada do topo, desligada para quem pede movimento reduzido no aparelho.

## Ícones

Os poucos ícones do site (WhatsApp, e-mail, menu, tema e confirmação) são SVG embutidos no próprio HTML
(sprite no início do `<body>`), sem bibliotecas externas.
Para usar um ícone: `<svg class="icon" aria-hidden="true"><use href="#i-NOME"></use></svg>`.
Para adicionar um novo, copie o `<path>` do ícone em [Font Awesome Free](https://fontawesome.com/search?o=r&m=free)
para um novo `<symbol id="i-NOME" viewBox="...">` no sprite.
Ícones: Font Awesome Free 6.5.2 — licença CC BY 4.0.
