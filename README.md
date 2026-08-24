# Dra. Jenifer Isidoro — pasta pronta para publicar no Netlify

Esta pasta é um site estático (HTML + CSS + JS puro, sem build, sem Node.js, sem
dependências) — a mesma estrutura usada no projeto da Clínica Faralhe. Pode ser
publicada diretamente.

## Publicar por drag-and-drop (mais rápido, sem conta obrigatória para teste)

1. Acesse [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arraste esta pasta inteira (`publicar-netlify`) para a área indicada.
3. Em segundos o Netlify gera uma URL pública (ex.: `https://algum-nome.netlify.app`).
4. Para manter o site permanentemente e poder atualizá-lo depois, crie uma conta
   gratuita no Netlify antes do passo 2.

## Publicar via GitHub (recomendado para atualizações futuras)

1. Crie um repositório no GitHub e faça upload de todos os arquivos desta pasta
   (`index.html`, `css/`, `js/`, `assets/`, `netlify.toml`).
2. No Netlify, **Add new site → Import an existing project → GitHub** e selecione o repositório.
3. O `netlify.toml` já define `publish = "."` (sem comando de build) — não precisa configurar nada.
4. Clique em **Deploy**.

## Antes de publicar de verdade

- Troque o número de WhatsApp `5519999999999` em todos os links de `index.html`
  (use Ctrl+H / Localizar e substituir no editor).
- Adicione as fotos reais em `assets/img/` — veja `assets/img/LEIA-ME.txt` para os nomes exatos.
- Os depoimentos em `index.html` (seção "Depoimentos") são fictícios/placeholders —
  substitua pelos reais quando disponíveis.
- O mapa em "Contato" já aponta para o endereço da clínica; ajuste se necessário.

## Por que esta pasta é separada do projeto React

O projeto principal (`C:\Users\Kavicom\Desktop\Dr Jenifer\src`) é a versão em
React/TypeScript/Vite, pensada para quem for evoluir o site com um processo de
build. Esta pasta `publicar-netlify` é uma versão estática equivalente do mesmo
conteúdo e design, pronta para ser publicada sem precisar instalar Node.js — ideal
para colocar o site no ar agora e ajustar o conteúdo depois.
