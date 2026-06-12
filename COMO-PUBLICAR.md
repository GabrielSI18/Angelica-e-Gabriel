# Como publicar o site no Netlify

O site pronto está na pasta **`site/`** (as fotos já estão otimizadas dentro dela).

## Passo 1 — Adicionar a música 🎵
1. Abra o arquivo `site/js/main.js`
2. Na primeira linha de configuração, cole o **ID** do vídeo do YouTube:
   ```js
   const MUSIC_VIDEO_ID = "COLE_O_ID_AQUI";
   ```
   > Exemplo: para `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, o ID é `dQw4w9WgXcQ`.
   > O player fica invisível — a música começa quando ela toca em "abrir" 💌 (e dá pra pausar no botãozinho do canto).

## Passo 2 — Publicar
Jeito mais fácil (sem instalar nada):
1. Acesse https://app.netlify.com/drop
2. Arraste a pasta `site` inteira para a página
3. Pronto! O Netlify gera um link na hora (dá pra personalizar o nome do site em *Site settings → Change site name*, ex.: `gabriel-e-angelica.netlify.app`)

Alternativa via CLI:
```
npm install -g netlify-cli
cd site
netlify deploy --prod
```

## Para testar localmente
```
npx -y serve site -l 8765
```
e abra http://localhost:8765
