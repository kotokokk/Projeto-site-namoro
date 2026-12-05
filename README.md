# Nosso cantinho ❤️ — versão 3

Site romântico com quatro abas: Início, Reels, Carta e Nós. A interface do feed usa uma navegação inferior translúcida inspirada no Instagram para iPhone. Esta versão é um site comum e não inclui instalação PWA.

## Abrir no VS Code

Extraia o ZIP e abra a pasta `nosso_instagram` no VS Code. Abra `index.html` no navegador ou use a extensão Live Server.

## Adicionar fotos e vídeos

Coloque os arquivos na pasta `assets` e atualize as listas `STORIES` e `POSTS` no `script.js`. Os vídeos adicionados em `POSTS` também aparecem na aba Reels.

Exemplo de foto:

```js
{ type: "image", media: "assets/nossa-foto.jpg", date: "Nosso passeio", caption: "Eu amo esse dia com você. ❤️" }
```

Exemplo de vídeo:

```js
{ type: "video", media: "assets/video-1.mp4", date: "Nossa viagem", caption: "Quero repetir esse momento!" }
```

## Personalizar

- Carta: altere `LETTER` no começo de `script.js`.
- Data de início: ajuste `START_DATE` no formato `AAAA-MM-DD`.
- Foto do casal: defina `COUPLE_PHOTO`, por exemplo `"assets/foto-do-casal.jpg"`.

O projeto não usa conta, banco de dados ou hospedagem. Para compartilhar com outro aparelho, será necessário publicar o site e os arquivos de mídia em algum serviço de hospedagem.
