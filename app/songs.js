// Songs whose words are free to use: traditional Mexican and Latin American songs, and a Bible verse from the
// Reina-Valera of 1909.
//   sections: lines of th (Spanish), rom (pronunciation guide), en (meaning in Brazilian Portuguese), gloss: [meaning, Spanish]
//             pairs in the order of the meaning, so it lights up word by word
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'pollitos', title: 'los pollitos dicen', titleEn: 'Os pintinhos',
    artist: 'Tradicional · uma canção infantil',
    source: yt('Los pollitos dicen canción'), sourceLabel: 'Ouvir no YouTube', video: '',
    about: 'Os pintinhos dizem piu, piu, piu: a primeira canção de muitas crianças mexicanas. A mais fácil para começar.',
    sections: [
      { name: 'Canção', lines: [
        { th: 'los pollitos dicen pío, pío, pío', rom: 'lôs pô-I-tôs DI-ssên PI-ô, PI-ô, PI-ô', en: 'Os pintinhos dizem piu, piu, piu', gloss: [['Os', 'los'], ['pintinhos', 'pollitos'], ['dizem', 'dicen'], ['piu', 'pío']] },
        { th: 'cuando tienen hambre, cuando tienen frío', rom: 'KUAN-dô TIÊ-nên AM-brê, KUAN-dô TIÊ-nên FRI-ô', en: 'quando têm fome, quando têm frio', gloss: [['quando', 'cuando'], ['têm', 'tienen'], ['fome', 'hambre'], ['frio', 'frío']] },
        { th: 'la gallina busca el maíz y el trigo', rom: 'la ga-I-na BUS-ka êl ma-IS i êl TRI-gô', en: 'A galinha procura o milho e o trigo', gloss: [['A', 'la'], ['galinha', 'gallina'], ['procura', 'busca'], ['o milho', 'maíz'], ['e', 'y'], ['o trigo', 'trigo']] },
        { th: 'les da la comida y les presta abrigo', rom: 'lês da la kô-MI-da i lês PRÊS-ta a-BRI-gô', en: 'dá comida a eles e os mantém quentinhos', gloss: [['dá', 'da'], ['comida', 'comida'], ['a eles', 'les'], ['e', 'y'], ['os mantém quentinhos', ['presta', 'abrigo']]] },
      ] },
    ],
    words: [
      { id: 'song-pollitos', en: 'pintinhos', th: 'pollitos', rom: 'pô-I-tôs' },
      { id: 'song-dicen', en: 'eles dizem', th: 'dicen', rom: 'DI-ssên' },
      { id: 'song-gallina', en: 'galinha', th: 'gallina', rom: 'ga-I-na' },
      { id: 'song-busca', en: 'procura', th: 'busca', rom: 'BUS-ka' },
      { id: 'song-maiz', en: 'milho', th: 'maíz', rom: 'ma-IS' },
      { id: 'song-comida', en: 'comida; a refeição grande da tarde', th: 'comida', rom: 'kô-MI-da' },
      { id: 'song-abrigo', en: 'abrigo, calor; um casaco', th: 'abrigo', rom: 'a-BRI-gô' },
    ],
  },
  {
    id: 'naranja-dulce', title: 'naranja dulce', titleEn: 'Laranja doce',
    artist: 'Tradicional · uma canção de roda',
    source: yt('Naranja dulce limón partido canción'), sourceLabel: 'Ouvir no YouTube', video: '',
    about: 'Laranja doce, limão partido: as crianças cantam em roda, e quem está no meio escolhe alguém para abraçar.',
    sections: [
      { name: 'Canção', lines: [
        { th: 'naranja dulce, limón partido', rom: 'na-RAN-ha DUL-sê, li-MÔN par-TI-dô', en: 'Laranja doce, limão partido', gloss: [['Laranja', 'naranja'], ['doce', 'dulce'], ['limão', 'limón'], ['partido', 'partido']] },
        { th: 'dame un abrazo que yo te pido', rom: 'DA-mê un a-BRA-ssô kê iô tê PI-dô', en: 'me dá um abraço que eu te peço', gloss: [['me dá', 'dame'], ['um abraço', 'abrazo'], ['eu', 'yo'], ['te', 'te'], ['peço', 'pido']] },
        { th: 'si fueran falsos mis juramentos', rom: 'si FUÊ-ran FAL-sôs mis hu-ra-MÊN-tôs', en: 'se fossem falsos os meus juramentos', gloss: [['se', 'si'], ['fossem', 'fueran'], ['falsos', 'falsos'], ['os meus', 'mis'], ['juramentos', 'juramentos']] },
        { th: 'en poco tiempo se olvidarán', rom: 'ên PÔ-kô TIÊM-pô sê ôl-bi-da-RAN', en: 'em pouco tempo seriam esquecidos', gloss: [['em', 'en'], ['pouco', 'poco'], ['tempo', 'tiempo'], ['seriam esquecidos', ['se', 'olvidarán']]] },
      ] },
    ],
    words: [
      { id: 'song-naranja', en: 'laranja (a fruta)', th: 'naranja', rom: 'na-RAN-ha' },
      { id: 'song-dulce', en: 'doce; um doce', th: 'dulce', rom: 'DUL-sê' },
      { id: 'song-limon', en: 'limão', th: 'limón', rom: 'li-MÔN', note: [{ en: 'No México, limón é o limão verde pequeno.' }] },
      { id: 'song-dame', en: 'me dá', th: 'dame', rom: 'DA-mê' },
      { id: 'song-abrazo', en: 'um abraço', th: 'abrazo', rom: 'a-BRA-ssô' },
      { id: 'song-pido', en: 'eu peço', th: 'pido', rom: 'PI-dô' },
    ],
  },
  {
    id: 'arroz-con-leche', title: 'arroz con leche', titleEn: 'Arroz-doce',
    artist: 'Tradicional · uma canção de roda',
    source: yt('Arroz con leche me quiero casar canción'), sourceLabel: 'Ouvir no YouTube', video: '',
    about: 'Arroz-doce, eu quero me casar: uma canção antiga da Espanha, cantada em roda no México inteiro.',
    sections: [
      { name: 'Canção', lines: [
        { th: 'arroz con leche, me quiero casar', rom: 'a-RRÔS kôn LÊ-tchê, mê KIÊ-rô ka-SSAR', en: 'Arroz-doce, eu quero me casar', gloss: [['Arroz-doce', ['arroz', 'leche']], ['eu quero', 'quiero'], ['me casar', ['me', 'casar']]] },
        { th: 'con una mexicana de la capital', rom: 'kôn U-na mê-hi-KA-na dê la ka-pi-TAL', en: 'com uma mexicana da capital', gloss: [['com', 'con'], ['uma', 'una'], ['mexicana', 'mexicana'], ['da', 'de'], ['capital', 'capital']] },
        { th: 'que sepa coser, que sepa bordar', rom: 'kê SÊ-pa kô-SSÊR, kê SÊ-pa bôr-DAR', en: 'que saiba costurar, que saiba bordar', gloss: [['que', 'que'], ['saiba', 'sepa'], ['costurar', 'coser'], ['bordar', 'bordar']] },
        { th: 'que ponga la mesa en su santo lugar', rom: 'kê PÔN-ga la MÊ-ssa ên su SAN-tô lu-GAR', en: 'que ponha a mesa no seu devido lugar', gloss: [['que', 'que'], ['ponha', 'ponga'], ['a mesa', 'mesa'], ['no', 'en'], ['seu', 'su'], ['devido', 'santo'], ['lugar', 'lugar']] },
      ] },
    ],
    words: [
      { id: 'song-arroz', en: 'arroz', th: 'arroz', rom: 'a-RRÔS' },
      { id: 'song-leche', en: 'leite', th: 'leche', rom: 'LÊ-tchê' },
      { id: 'song-casar', en: 'casar (casarse: casar-se)', th: 'casar', rom: 'ka-SSAR' },
      { id: 'song-sepa', en: 'saiba (num desejo)', th: 'sepa', rom: 'SÊ-pa' },
      { id: 'song-coser', en: 'costurar', th: 'coser', rom: 'kô-SSÊR' },
      { id: 'song-lugar', en: 'lugar', th: 'lugar', rom: 'lu-GAR' },
    ],
  },
  {
    id: 'mananitas', title: 'las mañanitas', titleEn: 'As canções da manhã',
    artist: 'Tradicional · a canção mexicana de aniversário',
    source: yt('Las mañanitas tradicional'), sourceLabel: 'Ouvir no YouTube', video: '',
    about: 'Canta-se de manhã cedo nos aniversários e no dia do santo, muitas vezes com mariachis debaixo da janela. Todo mexicano conhece.',
    sections: [
      { name: 'Estrofe 1', lines: [
        { th: 'estas son las mañanitas', rom: 'ÊS-tas sôn las ma-nha-NI-tas', en: 'Estas são as canções da manhã', gloss: [['Estas', 'estas'], ['são', 'son'], ['as', 'las'], ['canções da manhã', 'mañanitas']] },
        { th: 'que cantaba el rey David', rom: 'kê kan-TA-ba êl rrêi da-BID', en: 'que cantava o rei Davi', gloss: [['que', 'que'], ['cantava', 'cantaba'], ['o rei', 'rey'], ['Davi', 'David']] },
        { th: 'hoy por ser día de tu santo', rom: 'ôi pôr sêr DI-a dê tu SAN-tô', en: 'hoje, por ser dia do teu santo', gloss: [['hoje', 'hoy'], ['por ser', ['por', 'ser']], ['dia', 'día'], ['do', 'de'], ['teu', 'tu'], ['santo', 'santo']] },
        { th: 'te las cantamos a ti', rom: 'tê las kan-TA-môs a ti', en: 'nós as cantamos para ti', gloss: [['nós as', 'las'], ['cantamos', 'cantamos'], ['para ti', ['a', 'ti']]] },
      ] },
      { name: 'Estrofe 2', lines: [
        { th: 'despierta, mi bien, despierta', rom: 'dês-PIÊR-ta, mi biên, dês-PIÊR-ta', en: 'Acorda, meu bem, acorda', gloss: [['Acorda', 'despierta'], ['meu', 'mi'], ['bem', 'bien']] },
        { th: 'mira que ya amaneció', rom: 'MI-ra kê ia a-ma-nê-SSIÔ', en: 'olha que já amanheceu', gloss: [['olha', 'mira'], ['que', 'que'], ['já', 'ya'], ['amanheceu', 'amaneció']] },
        { th: 'ya los pajarillos cantan', rom: 'ia lôs pa-ha-RI-iôs KAN-tan', en: 'já os passarinhos cantam', gloss: [['já', 'ya'], ['os', 'los'], ['passarinhos', 'pajarillos'], ['cantam', 'cantan']] },
        { th: 'la luna ya se metió', rom: 'la LU-na ia sê mê-TIÔ', en: 'a lua já se pôs', gloss: [['a', 'la'], ['lua', 'luna'], ['já', 'ya'], ['se pôs', ['se', 'metió']]] },
      ] },
    ],
    words: [
      { id: 'song-mananitas', en: 'canções da manhã (de aniversário)', th: 'mañanitas', rom: 'ma-nha-NI-tas' },
      { id: 'song-cantaba', en: 'cantava', th: 'cantaba', rom: 'kan-TA-ba' },
      { id: 'song-rey', en: 'rei', th: 'rey', rom: 'rrêi' },
      { id: 'song-santo', en: 'santo; dia do santo', th: 'santo', rom: 'SAN-tô' },
      { id: 'song-despierta', en: 'acorda!', th: 'despierta', rom: 'dês-PIÊR-ta' },
      { id: 'song-amanecio', en: 'amanheceu', th: 'amaneció', rom: 'a-ma-nê-SSIÔ' },
      { id: 'song-pajarillos', en: 'passarinhos', th: 'pajarillos', rom: 'pa-ha-RI-iôs' },
      { id: 'song-luna', en: 'lua', th: 'luna', rom: 'LU-na' },
    ],
  },
  {
    id: 'de-colores', title: 'de colores', titleEn: 'De cores',
    artist: 'Tradicional',
    source: yt('De colores canción tradicional'), sourceLabel: 'Ouvir no YouTube', video: '',
    about: 'De cores: os campos, os pássaros e o arco-íris, e os grandes amores de muitas cores. Canta-se em retiros, escolas e festas de família.',
    sections: [
      { name: 'Canção', lines: [
        { th: 'de colores, de colores se visten los campos en la primavera', rom: 'dê kô-LÔ-rês, dê kô-LÔ-rês sê BIS-tên lôs KAM-pôs ên la pri-ma-BÊ-ra', en: 'De cores, de cores se vestem os campos na primavera', gloss: [['De', 'de'], ['cores', 'colores'], ['se vestem', ['se', 'visten']], ['os campos', 'campos'], ['na', 'en'], ['primavera', 'primavera']] },
        { th: 'de colores, de colores son los pajaritos que vienen de afuera', rom: 'dê kô-LÔ-rês, dê kô-LÔ-rês sôn lôs pa-ha-RI-tôs kê BIÊ-nên dê a-FUÊ-ra', en: 'de cores, de cores são os passarinhos que vêm de longe', gloss: [['de', 'de'], ['cores', 'colores'], ['são', 'son'], ['os passarinhos', 'pajaritos'], ['que', 'que'], ['vêm', 'vienen'], ['de longe', 'afuera']] },
        { th: 'de colores, de colores es el arco iris que vemos lucir', rom: 'dê kô-LÔ-rês, dê kô-LÔ-rês ês êl AR-kô I-ris kê BÊ-môs lu-SSIR', en: 'de cores, de cores é o arco-íris que vemos brilhar', gloss: [['de', 'de'], ['cores', 'colores'], ['é', 'es'], ['o arco-íris', ['arco', 'iris']], ['que', 'que'], ['vemos', 'vemos'], ['brilhar', 'lucir']] },
        { th: 'y por eso los grandes amores de muchos colores me gustan a mí', rom: 'i pôr Ê-ssô lôs GRAN-dês a-MÔ-rês dê MU-tchôs kô-LÔ-rês mê GUS-tan a mi', en: 'e por isso os grandes amores de muitas cores me agradam', gloss: [['e', 'y'], ['por isso', ['por', 'eso']], ['os grandes', 'grandes'], ['amores', 'amores'], ['de muitas', 'muchos'], ['cores', 'colores'], ['me agradam', ['me', 'gustan']]] },
      ] },
    ],
    words: [
      { id: 'song-colores', en: 'cores', th: 'colores', rom: 'kô-LÔ-rês' },
      { id: 'song-visten', en: 'eles vestem', th: 'visten', rom: 'BIS-tên' },
      { id: 'song-campos', en: 'campos, o interior', th: 'campos', rom: 'KAM-pôs' },
      { id: 'song-primavera', en: 'primavera', th: 'primavera', rom: 'pri-ma-BÊ-ra' },
      { id: 'song-pajaritos', en: 'passarinhos', th: 'pajaritos', rom: 'pa-ha-RI-tôs' },
      { id: 'song-arco-iris', en: 'arco-íris', th: 'arco iris', rom: 'AR-kô I-ris' },
      { id: 'song-amores', en: 'amores', th: 'amores', rom: 'a-MÔ-rês' },
    ],
  },
  {
    id: 'mi-pastor', title: 'Jehová es mi pastor', titleEn: 'O Senhor é o meu pastor',
    artist: 'Salmo 23:1 · muitas melodias',
    source: yt('Jehová es mi pastor nada me faltará alabanza'), sourceLabel: 'Ouvir no YouTube', video: '',
    about: 'Salmo 23:1: o Senhor é o meu pastor, nada me faltará, nas palavras da Bíblia Reina-Valera. Canta-se em igrejas do México inteiro.',
    sections: [
      { name: 'Canção', lines: [
        { th: 'Jehová es mi pastor', rom: 'hê-ô-BA ês mi pas-TÔR', en: 'O Senhor é o meu pastor', gloss: [['O Senhor', 'Jehová'], ['é', 'es'], ['o meu', 'mi'], ['pastor', 'pastor']] },
        { th: 'nada me faltará', rom: 'NA-da mê fal-ta-RA', en: 'nada me faltará', gloss: [['nada', 'nada'], ['me', 'me'], ['faltará', 'faltará']] },
      ] },
    ],
    words: [
      { id: 'song-jehova', en: 'o Senhor (Jeová, o nome de Deus na Bíblia Reina-Valera)', th: 'Jehová', rom: 'hê-ô-BA' },
      { id: 'song-pastor', en: 'pastor', th: 'pastor', rom: 'pas-TÔR' },
      { id: 'song-faltara', en: 'faltará', th: 'faltará', rom: 'fal-ta-RA' },
    ],
  },
];

// Each song's words become a unit in Words (the key ones first), with spaced review like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Música · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
