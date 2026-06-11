# Retrospectiva de Nós

Homenagem de Dia dos Namorados no estilo **Spotify Wrapped**: stories em tela
cheia com barras de progresso, contador ao vivo do tempo juntos, top 5
momentos, retrospectiva de fotos, a música do casal e uma carta exibida como
letra de música no player.

Página 100% estática (HTML/CSS/JS puro) — sem build, sem backend.

## Como personalizar (15 min)

Tudo fica em **[js/config.js](js/config.js)** — é o único arquivo que você edita:

1. **Nomes e assinatura** — `nomeDela`, `nomeCasal`, `assinatura`.
2. **Data de início** — `inicio` no formato `AAAA-MM-DDTHH:MM:SS`
   (o contador ao vivo é calculado a partir dela).
3. **Fotos** — coloque 6 a 10 fotos em `assets/fotos/` e atualize `fotos`
   (caminho + legenda). Quadradas 1080x1080 ficam perfeitas; os `.svg`
   atuais são apenas placeholders.
4. **Música** — salve a música de vocês como `assets/musica.mp3` e preencha
   `titulo`/`artista`. Sem o arquivo, o player roda em modo visual (sem som).
5. **Conteúdo** — `topMomentos`, `fila` (marcos da história) e `carta`
   (uma linha por item).

### Otimizar as fotos (recomendado)

```powershell
winget install ImageMagick.ImageMagick
magick mogrify -resize 1080x1080^ -gravity center -extent 1080x1080 -quality 80 -strip assets\fotos\*.jpg
```

Alvo: até 200 KB por foto e MP3 em 128 kbps (~1 MB por minuto).

## Testar localmente

```powershell
# Qualquer servidor estático serve. Com Python:
python -m http.server 8000
# Abra http://localhost:8000 — teste no celular usando o IP da máquina.
```

## Publicar de graça

**Opção A — Netlify Drop (mais rápida, sem git):**
arraste a pasta inteira em https://app.netlify.com/drop e pronto.

**Opção B — GitHub Pages:**

```powershell
git init
git add .
git commit -m "homenagem"
gh repo create projeto-junho --public --source . --push
gh api repos/{owner}/projeto-junho/pages -X POST -f "source[branch]=main" -f "source[path]=/"
# URL: https://<seu-usuario>.github.io/projeto-junho/
```

A página tem `noindex` e Open Graph genérico: mesmo pública, não aparece em
buscadores e não estraga a surpresa em previews de WhatsApp.

## Gerar o QR code

```powershell
pip install "qrcode[pil]"
python tools/gerar_qr.py https://SUA-URL-AQUI/
```

Imprima o `qrcode.png` com pelo menos 3 cm de lado, **escaneie com o celular
para testar** e capriche na entrega: dentro de um cartão, colado num buquê
ou numa caixinha.

## Checklist final (no celular, de preferência no 4G)

- [ ] Tela "Feita para..." abre e o botão Começar inicia a música
- [ ] Contador mostra o tempo certo (confira a data em `config.js`)
- [ ] Stories avançam sozinhas; tocar à direita/esquerda navega; segurar pausa
- [ ] Player: play/pause funciona e a barra de progresso anda
- [ ] Carta acende linha por linha ao rolar
- [ ] QR code impresso escaneia e abre a URL
