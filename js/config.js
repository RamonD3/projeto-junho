/* ============================================================
   PERSONALIZE AQUI
   Este é o ÚNICO arquivo que você precisa editar para deixar
   a retrospectiva com a cara de vocês. Troque os textos, as
   datas e aponte as fotos para os seus arquivos reais.
   ============================================================ */

const CONFIG = {
  // Nome de quem vai receber a homenagem (aparece na abertura)
  nomeDela: "Pyah 🐬",

  // Como vocês assinam como casal (aparece no topo das stories e no player)
  nomeCasal: "Nós Dois",

  // Assinatura no fim da carta
  assinatura: "Com todo o meu amor, Leãozinho 🦁",

  // Data e hora EXATAS do início do namoro (formato: AAAA-MM-DDTHH:MM:SS)
  // O contador ao vivo calcula tudo a partir daqui.
  inicio: "2024-04-03T20:30:00",

  // Ano exibido na retrospectiva
  ano: 2026,

  // A música de vocês. Coloque o arquivo em assets/musica.mp3.
  // Sem o arquivo, o player funciona em modo visual (sem som).
  musica: {
    arquivo: "assets/musica.m4a",
    titulo: "Apaixonado por Você",
    artista: "Zezé Di Camargo & Luciano",
  },

  // De 6 a 10 fotos. Quadradas (1080x1080) ficam perfeitas, estilo capa
  // de álbum. Substitua os .svg de exemplo por suas fotos .jpg.
  fotos: [
    { src: "assets/fotos/IMG_9627.jpg", legenda: "Nosso primeiro encontro" },
    { src: "assets/fotos/20241207_141112.jpg", legenda: "Aquela viagem inesquecível" },
    { src: "assets/fotos/IMG_5769.jpg", legenda: "O dia do sim" },
    { src: "assets/fotos/IMG_8920.jpg", legenda: "Nosso lugar favorito" },
    { src: "assets/fotos/IMG_2754.jpg", legenda: "Rindo do nada, como sempre" },
    { src: "assets/fotos/IMG_1064.jpg", legenda: "Só nós dois" },
  ],

  // Top 5 momentos do relacionamento (estilo "top músicas do ano").
  // "foto" é o índice da lista acima (0 = primeira foto).
  topMomentos: [
    { titulo: "O primeiro beijo", detalhe: "Em repeat na memória até hoje", foto: 0 },
    { titulo: "O pedido de namoro", detalhe: "O sim mais fácil da história", foto: 2 },
    { titulo: "Nossa primeira viagem", detalhe: "Hit absoluto da temporada", foto: 5 },
    { titulo: "O primeiro 'eu te amo'", detalhe: "Direto para o topo das paradas", foto: 3 },
    { titulo: "Todo dia comum ao seu lado", detalhe: "A faixa que nunca enjoa", foto: 4 },
  ],

  // Estatísticas extras do slide "Nós, em números".
  // (dias e minutos juntos são calculados automaticamente)
  statsExtras: [
    { valor: "∞", rotulo: "risadas juntos" },
    { valor: "1", rotulo: "grande amor" },
  ],

  // Marcos da história — vira a fila "A seguir" no player.
  fila: [
    { titulo: "Primeiro encontro", data: "3 de Abril de 2024", foto: 0 },
    { titulo: "Primeiro beijo", data: "Naquele mesmo dia", foto: 0 },
    { titulo: "Pedido de namoro", data: "Depois de muitas histórias juntos", foto: 2 },
    { titulo: "Primeira viagem", data: "Ousada de moto", foto: 5 },
    { titulo: "Hoje", data: "12 de junho de 2026", foto: 4 },
    { titulo: "O resto das nossas vidas", data: "Em breve", foto: 5 },
  ],

  // A carta. Cada item é uma linha, exibida como letra de música
  // no player (as linhas acendem conforme ela rola a tela).
  carta: [
    "Se o nosso amor fosse uma playlist,",
    "seria daquelas que a gente nunca enjoa.",
    "Você é a música que eu escolheria",
    "para ouvir pelo resto da vida.",
    "Obrigado por cada dia, cada riso,",
    "cada plano e cada abraço apertado.",
    "Que essa retrospectiva se repita",
    "por muitos e muitos anos.",
    "Eu te amo mais do que ontem",
    "e menos do que amanhã.",
    "Feliz Dia dos Namorados.",
  ],
};
