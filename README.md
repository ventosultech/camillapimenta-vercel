# Camilla Pimenta — Site (pacote estático)

Site institucional + vitrine. HTML estático, sem build. Funciona em qualquer host de arquivos estáticos.

## Páginas
- `index.html` — Home (faixa de 5%, hero, história, destaque de revenda, coleções, ateliê, depoimento)
- `nossa-historia.html` — Nossa História
- `revendedores.html` — Programa de Revenda (chamada premium para revendedoras)
- `produto.html` — Página de produto (Colar Amazonita)
- `conta.html` — Login / Cadastro (`conta.html#cadastro` abre direto no cadastro)

## Como subir no Vercel
**Opção A — arrastar (mais rápido)**
1. Acesse https://vercel.com → **Add New… → Project**
2. Escolha **Deploy** sem Git (ou use o Vercel CLI) e **arraste a pasta `deploy/`** inteira.
3. Pronto — o `index.html` é servido na raiz automaticamente.

**Opção B — Vercel CLI**
```
npm i -g vercel
cd deploy
vercel
```

## Observações
- O **vídeo do hero** está em `media/hero-video.mp4`. O padrão do banner é Vídeo (pode trocar no código para Foto).
- O painel de **Tweaks** (fontes/cores) só aparece no ambiente de design — no site publicado fica oculto. Pode ser removido depois para deixar a Home mais leve (bloco React/Babel no fim do `index.html`).
- Formulários de **login/cadastro** são de demonstração (feedback visual). Para gravar contatos de verdade, é preciso conectar a um serviço (planilha, e-mail marketing ou banco).
- As fontes vêm do Google Fonts (precisa de internet no primeiro carregamento).

© 2026 Camilla Pimenta Semijoias
