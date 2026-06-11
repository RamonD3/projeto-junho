# 💝 Blueprint — Homenagem de Dia dos Namorados (estilo LovePanda)

> **Prazo: o Dia dos Namorados é AMANHÃ (12/06/2026).** Esta blueprint foi desenhada
> para ser executável em poucas horas: página estática, sem backend, hospedagem grátis,
> entrega via QR code impresso.

---

## 1. Pesquisa: o que é o LovePanda

**Site:** https://lovepanda.com.br — plataforma brasileira de "presentes digitais"
personalizados (Dia dos Namorados, mães, amigas, etc).

**Modelo de negócio:**
- Cliente preenche um formulário (~5 min): história do casal, datas, fotos, música, estilo.
- Pagamento único via PIX (sem mensalidade), com planos em tiers (básico/premium).
- Entrega instantânea: um **link exclusivo + QR code** para compartilhar/imprimir.

**A experiência que a pessoa homenageada vê (o que vamos replicar):**

| # | Elemento | Descrição |
|---|----------|-----------|
| 1 | Tela de abertura | "Carregando presente..." → botão para iniciar (destrava a música) |
| 2 | Contador ao vivo | "Estamos juntos há X anos, Y meses, Z dias, H:M:S" atualizando em tempo real |
| 3 | Retrospectiva de fotos | Carrossel estilo **player de música** (foto como capa de álbum, barra de progresso) |
| 4 | Trilha sonora | Música do casal tocando ao fundo |
| 5 | Linha do tempo animada | Marcos do relacionamento (primeiro encontro, primeiro beijo, pedido...) |
| 6 | Animações ambiente | Corações caindo pela tela |
| 7 | Mapa de estrelas | (opcional) céu da noite em que se conheceram |
| 8 | Carta final | Mensagem/declaração de amor fechando a experiência |

**Por que dá para fazer igual de graça:** o produto final é 100% front-end. Não há
backend — só HTML/CSS/JS com dados personalizados embutidos. A "mágica" deles é o
formulário de criação + cobrança. Como o presente é para uma pessoa só, escrevemos
os dados direto no código.

---

## 2. Decisões de arquitetura

| Decisão | Escolha | Justificativa |
|---------|---------|---------------|
| Stack | **HTML + CSS + JS puro (1 página)** | Zero build, zero dependência, deploy = copiar arquivos. Sem risco de ferramenta quebrar na véspera. |
| Hospedagem | **GitHub Pages** (alternativas: Cloudflare Pages, Netlify) | Grátis, HTTPS automático (necessário p/ QR + áudio), no ar em minutos. |
| Música | **MP3 local** (`assets/musica.mp3`) tocado via `<audio>` | Spotify embed só toca 30s de preview; YouTube escondido viola ToS e quebra no mobile. MP3 próprio = controle total. Uso pessoal/privado. |
| Autoplay | **Overlay "Toque para abrir 💌"** | Navegadores móveis bloqueiam áudio sem interação do usuário. O primeiro toque inicia música + experiência (mesma técnica do LovePanda). |
| Privacidade | URL não-adivinhável + `noindex` | Página fica pública mas invisível: caminho tipo `/p/a7x9k2/` + `<meta name="robots" content="noindex">` + sem links externos apontando para ela. |
| QR Code | Gerado localmente (script Python ou Node) | Sem depender de site de terceiros; sai em PNG de alta resolução para impressão. |
| Design | **Mobile-first, dark mode** | Ela vai escanear o QR com o celular — a página DEVE ser perfeita em tela de ~390px. Fundo escuro valoriza fotos e animações. |

---

## 3. Estrutura do projeto

```
dia-dos-namolados/
├── BLUEPRINT.md            ← este arquivo (não publicar)
├── index.html              ← página única da homenagem
├── css/
│   └── style.css           ← estilos + animações (corações, fade-ins)
├── js/
│   ├── config.js           ← TODOS os dados personalizados ficam aqui
│   └── main.js             ← contador, carrossel, player, timeline
├── assets/
│   ├── fotos/              ← 6–10 fotos do casal (otimizadas, ver §6)
│   │   ├── 01.jpg ... 10.jpg
│   └── musica.mp3          ← música do casal (~128kbps é suficiente)
└── tools/
    └── gerar_qr.py         ← gera o QR code para impressão
```

### `js/config.js` — único arquivo a editar para personalizar

```js
const CONFIG = {
  nomeDela: "Nome",
  nomeCasal: "Você & Ela",
  // Data/hora de início do relacionamento (para o contador ao vivo)
  inicioRelacionamento: "2023-08-15T20:30:00",
  musica: { arquivo: "assets/musica.mp3", titulo: "Nossa Música", artista: "Artista" },
  fotos: [
    { src: "assets/fotos/01.jpg", legenda: "Nosso primeiro encontro" },
    { src: "assets/fotos/02.jpg", legenda: "Aquela viagem..." },
    // ...
  ],
  timeline: [
    { data: "15/08/2023", titulo: "Primeiro encontro", texto: "Onde tudo começou..." },
    { data: "01/09/2023", titulo: "Primeiro beijo",     texto: "..." },
    { data: "...",        titulo: "Pedido de namoro",   texto: "..." },
  ],
  cartaFinal: `Meu amor, ...declaração completa aqui...`,
};
```

---

## 4. Especificação das seções (ordem de rolagem)

### 4.1 Overlay de abertura (gate de áudio)
- Tela cheia, fundo escuro, envelope/coração pulsando: **"Toque para abrir 💌"**.
- Ao tocar: `audio.play()`, overlay some com fade, seção 1 entra com animação.
- É a única forma confiável de tocar música no mobile — não pular esta etapa.

### 4.2 Hero + contador ao vivo
- Nome do casal em fonte display (ex: *Playfair Display* via Google Fonts).
- Contador grande: `2 anos, 9 meses, 27 dias — 14:32:08`, atualizado a cada segundo
  via `setInterval` calculando a diferença de `CONFIG.inicioRelacionamento` até `Date.now()`.
- Cálculo correto de anos/meses: avançar mês a mês a partir da data inicial
  (não dividir por 30 — fica errado e ela vai notar 😄).

### 4.3 Player "retrospectiva" (assinatura do LovePanda)
- Card estilo Spotify: foto atual como "capa do álbum" (quadrada, cantos arredondados),
  título/artista da música abaixo, **barra de progresso real do áudio** (`audio.currentTime / audio.duration`),
  botões ⏮ ▶/⏸ ⏭ que trocam as fotos.
- Fotos avançam sozinhas a cada ~6s (crossfade), com a legenda de cada foto.

### 4.4 Linha do tempo
- Linha vertical central com pontos/corações; cada marco é um card alternando
  esquerda/direita (no mobile: tudo em coluna única).
- Cards entram com fade+slide quando rolam para a viewport (`IntersectionObserver`).

### 4.5 Corações caindo (ambiente, página toda)
- `position: fixed` container; JS cria ~15 corações (`❤`/SVG) com posição, tamanho,
  duração e atraso aleatórios; animação CSS `@keyframes` de queda + sway.
- Baixa densidade para não atrapalhar a leitura nem derreter o celular.

### 4.6 Carta final
- Papel de carta (card claro sobre o fundo escuro) com a declaração.
- Opcional: efeito máquina de escrever, ou revelar parágrafo a parágrafo no scroll.
- Fecho: "Feliz Dia dos Namorados ❤ — 12/06/2026".

### 4.7 Mapa de estrelas (OPCIONAL — só se sobrar tempo)
- Gerar imagem do céu da data/local do primeiro encontro (ex: https://nocturnalsky.com
  ou Stellarium Web → screenshot) e incluir como imagem estática na timeline.
- Não implementar via biblioteca JS — custo/benefício ruim para o prazo.

---

## 5. Detalhes técnicos importantes

- **`<head>` obrigatório:**
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta property="og:title" content="Uma surpresa para você 💝">
  ```
  (Open Graph genérico: se o link vazar num preview de WhatsApp, não estraga a surpresa.)
- **Áudio:** `<audio loop preload="auto">`; tratar `play()` como Promise (pode rejeitar);
  botão flutuante 🔊/🔇 para ela pausar se quiser.
- **Animações só com CSS `transform`/`opacity`** (GPU) — nada de animar `top/left`.
- **Testar em:** Chrome Android e Safari iOS (autoplay e `100vh` se comportam diferente;
  usar `100dvh` para o overlay).

---

## 6. Otimização das fotos (não pular — afeta o "uau" do carregamento)

```powershell
# Com ImageMagick (winget install ImageMagick.ImageMagick):
magick mogrify -resize 1080x1080^ -gravity center -extent 1080x1080 `
  -quality 80 -strip assets/fotos/*.jpg
```
- Alvo: ≤ 200 KB por foto, quadradas 1080×1080 (formato "capa de álbum").
- MP3 a 128 kbps (~1 MB/min). Página inteira idealmente < 10 MB.

---

## 7. Deploy — GitHub Pages (E2E)

```powershell
# 1. Repositório (nome neutro para não entregar a surpresa em notificações)
git init
git add .
git commit -m "primeira versao"
gh repo create projeto-junho --private --source . --push

# 2. GitHub Pages funciona em repo privado apenas no plano pago.
#    Em conta grátis: tornar o repo público — a URL continua não-adivinhável
#    e a página tem noindex. (Alternativa 100% privada: Cloudflare Pages,
#    que aceita repo privado de graça.)
gh repo edit --visibility public --accept-visibility-change-consequences
gh api repos/{owner}/projeto-junho/pages -X POST `
  -f "source[branch]=main" -f "source[path]=/"

# 3. URL final: https://<seu-usuario>.github.io/projeto-junho/
```

**Plano B (5 min, sem git):** arrastar a pasta em https://app.netlify.com/drop
→ URL instantânea tipo `https://nome-aleatorio.netlify.app`.

**Teste E2E pós-deploy (checklist):**
1. Abrir a URL no **celular** (4G, não Wi-Fi — simula a condição real dela).
2. Overlay aparece → toque → música começa → contador correto.
3. Carrossel troca fotos, barra de progresso anda, timeline anima no scroll.
4. Girar o celular, testar em iOS se possível.

---

## 8. QR Code

```powershell
pip install "qrcode[pil]"
```

```python
# tools/gerar_qr.py
import qrcode
qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_H, border=2)
qr.add_data("https://SEU-USUARIO.github.io/projeto-junho/")
qr.make(fit=True)
img = qr.make_image(fill_color="#7a1f2b", back_color="white")  # vinho/romântico
img.save("qrcode.png")  # alta resolução, pronto para imprimir
```

- `ERROR_CORRECT_H` = QR continua legível mesmo impresso pequeno ou com um
  coraçãozinho colado no centro.
- **Imprimir com ≥ 3 cm de lado** e testar o scan com a câmera ANTES de entregar.
- Ideias de entrega: dentro de um cartão ("escaneie para ver nossa história"),
  colado num buquê, dentro de uma caixinha.

---

## 9. Plano de execução (hoje, ~3–4 h)

| Etapa | Tempo | Entregável |
|-------|-------|------------|
| 1. Esqueleto: HTML + overlay + contador | 45 min | Página abre com música e contador |
| 2. Player de fotos + corações caindo | 60 min | Retrospectiva funcionando |
| 3. Timeline + carta final | 45 min | Experiência completa |
| 4. Conteúdo real: fotos otimizadas, música, textos | 45 min | Personalização |
| 5. Deploy + QR + teste no celular | 30 min | **QR impresso na mão** |

**Corte de escopo se o tempo apertar (nesta ordem):** mapa de estrelas → efeito
máquina de escrever → timeline (a carta final absorve os marcos no texto).
O núcleo emocional é: música + contador + fotos + carta.
