// Spelling and sounds, for the Sounds tab: how Mexicans say what is written, in the order it is learned.
//   th – the spelling, shown big; name – a key word with that sound, said by the voice; rom – its guide;
//   kind – 'vowel', 'consonant' (a spelling) or 'stress' (a written accent); sound – the sound, short;
//   say – what the Brazilian Portuguese narrator says about it; example – another word; same – a spelling that sounds
//   the same; note – optional
window.LETTERS = {
  groups: [
    {
      key: 'vowels', title: 'Sons 1 · As cinco vogais',
      items: [
        { id: 'L:a', th: 'a', name: 'casa', rom: 'KA-ssa', kind: 'vowel', sound: 'a', say: 'a como em pá. Sempre igual, curto e claro, também no final da palavra', example: { th: 'agua', rom: 'A-gua', en: 'água' } },
        { id: 'L:e', th: 'e', name: 'mesa', rom: 'MÊ-ssa', kind: 'vowel', sound: 'ê', say: 'e como em você. No final não vira i: leche é LÊ-tchê, nunca letchi', example: { th: 'leche', rom: 'LÊ-tchê', en: 'leite' } },
        { id: 'L:i', th: 'i', name: 'sí', rom: 'si', kind: 'vowel', sound: 'i', say: 'i como em aqui', example: { th: 'vino', rom: 'BI-nô', en: 'vinho' } },
        { id: 'L:o', th: 'o', name: 'todo', rom: 'TÔ-dô', kind: 'vowel', sound: 'ô', say: 'o como em avô. No final não vira u: todo é TÔ-dô, nunca todu', example: { th: 'ojo', rom: 'Ô-hô', en: 'olho' } },
        { id: 'L:u', th: 'u', name: 'uno', rom: 'U-nô', kind: 'vowel', sound: 'u', say: 'u como em uva', example: { th: 'luna', rom: 'LU-na', en: 'lua' } },
      ],
    },
    {
      key: 'consonants-1', title: 'Sons 2 · h, j, ge, ll, y, ñ',
      items: [
        { id: 'L:h', th: 'h', name: 'hola', rom: 'Ô-la', kind: 'consonant', sound: 'mudo', say: 'o h é sempre mudo, como em português', example: { th: 'hora', rom: 'Ô-ra', en: 'hora' } },
        { id: 'L:j', th: 'j', name: 'jugo', rom: 'HU-gô', kind: 'consonant', sound: 'h', say: 'j soa como o rr de carro, no fundo da garganta: nunca como o nosso j', example: { th: 'gente', rom: 'HÊN-tê', en: 'gente, pessoas' }, same: 'ge' },
        { id: 'L:ge', th: 'ge', name: 'general', rom: 'hê-nê-RAL', kind: 'consonant', sound: 'hê', say: 'g antes de e ou i soa como o j espanhol: o rr de carro', example: { th: 'página', rom: 'PA-hi-na', en: 'página' }, same: 'j' },
        { id: 'L:ll', th: 'll', name: 'calle', rom: 'KA-iê', kind: 'consonant', sound: 'y', say: 'll soa como o i de iaiá: calle é KA-iê', example: { th: 'pollo', rom: 'PÔ-iô', en: 'frango' }, same: 'y' },
        { id: 'L:y', th: 'y', name: 'yo', rom: 'iô', kind: 'consonant', sound: 'y', say: 'y soa como o i de iaiá. Sozinho, y quer dizer e, e soa i', example: { th: 'mayo', rom: 'MA-iô', en: 'maio' }, same: 'll' },
        { id: 'L:ñ', th: 'ñ', name: 'niño', rom: 'NI-nhô', kind: 'consonant', sound: 'nh', say: 'ñ é o nosso nh de ninho', example: { th: 'mañana', rom: 'ma-NHA-na', en: 'amanhã' } },
      ],
    },
    {
      key: 'consonants-2', title: 'Sons 3 · ci, z, qu, gu, v',
      items: [
        { id: 'L:ci', th: 'ci', name: 'cine', rom: 'SI-nê', kind: 'consonant', sound: 's', say: 'c antes de e ou i soa como s no México, igual ao português', example: { th: 'gracias', rom: 'GRA-ssias', en: 'obrigado, obrigada' }, same: 'z' },
        { id: 'L:z', th: 'z', name: 'zapato', rom: 'sa-PA-tô', kind: 'consonant', sound: 's', say: 'z soa como s no México: nunca como o z de zero. Zapato é sa-PA-to', example: { th: 'azul', rom: 'a-SSUL', en: 'azul' }, same: 'ci' },
        { id: 'L:qu', th: 'qu', name: 'queso', rom: 'KÊ-ssô', kind: 'consonant', sound: 'k', say: 'qu soa como k: o u é mudo', example: { th: 'aquí', rom: 'a-KI', en: 'aqui' } },
        { id: 'L:gu', th: 'gu', name: 'guitarra', rom: 'gui-TA-rra', kind: 'consonant', sound: 'g', say: 'gu antes de e ou i é como em guitarra: o u é mudo', example: { th: 'guerra', rom: 'GUÊ-rra', en: 'guerra' }, note: 'com o trema, ü, o u se pronuncia: pingüino' },
        { id: 'L:v', th: 'v', name: 'vaca', rom: 'BA-ka', kind: 'consonant', sound: 'b', say: 'v soa igual a b: em espanhol não existe o nosso v', example: { th: 'vamos', rom: 'BA-môs', en: 'vamos' }, same: 'b' },
      ],
    },
    {
      key: 'consonants-3', title: 'Sons 4 · r, rr, ch, x',
      items: [
        { id: 'L:r', th: 'r', name: 'pero', rom: 'PÊ-rô', kind: 'consonant', sound: 'r', say: 'o r simples é o r de caro: um só toque da língua', example: { th: 'caro', rom: 'KA-rô', en: 'caro' } },
        { id: 'L:rr', th: 'rr', name: 'perro', rom: 'PÊ-rrô', kind: 'consonant', sound: 'rr', say: 'rr é vibrado com a ponta da língua, como no sul do Brasil: nunca na garganta', example: { th: 'rosa', rom: 'RRÔ-ssa', en: 'rosa' }, note: 'o r no começo da palavra também é vibrado: rosa, com a língua' },
        { id: 'L:ch', th: 'ch', name: 'chile', rom: 'TCHI-lê', kind: 'consonant', sound: 'tch', say: 'ch soa como tch em tchau: nunca como x', example: { th: 'mucho', rom: 'MU-tchô', en: 'muito' } },
        { id: 'L:x', th: 'x', name: 'México', rom: 'MÊ-hi-kô', kind: 'consonant', sound: 'h', say: 'o x de México e de Oaxaca soa como o j espanhol: o rr de carro', example: { th: 'Oaxaca', rom: 'ua-HA-ka', en: 'Oaxaca' }, note: 'na maioria das outras palavras é ks, como em táxi; em palavras do náuatle pode ser x de xícara' },
      ],
    },
    {
      key: 'accents', title: 'Sons 5 · O acento escrito',
      items: [
        { id: 'L:á', th: 'á', name: 'papá', rom: 'pa-PA', kind: 'stress', sound: 'sílaba forte', say: 'o acento marca a sílaba forte. Papa é batata; papá é papai', example: { th: 'está', rom: 'ês-TA', en: 'está' } },
        { id: 'L:é', th: 'é', name: 'café', rom: 'ka-FÊ', kind: 'stress', sound: 'sílaba forte', say: 'em espanhol é não abre a vogal: o acento só diz para dar força a esta sílaba', example: { th: 'inglés', rom: 'in-GLÊS', en: 'inglês' } },
        { id: 'L:í', th: 'í', name: 'día', rom: 'DI-a', kind: 'stress', sound: 'sílaba forte', say: 'em i ou u, o acento separa duas vogais: dí-a, e não dia', example: { th: 'aquí', rom: 'a-KI', en: 'aqui' } },
        { id: 'L:ó', th: 'ó', name: 'canción', rom: 'kan-SIÔN', kind: 'stress', sound: 'sílaba forte', say: 'as palavras em -ción sempre levam acento', example: { th: 'corazón', rom: 'kô-ra-SSÔN', en: 'coração' } },
        { id: 'L:ú', th: 'ú', name: 'música', rom: 'MU-ssi-ka', kind: 'stress', sound: 'sílaba forte', say: 'o acento pode cair longe do final da palavra', example: { th: 'número', rom: 'NU-mê-rô', en: 'número' } },
      ],
    },
  ],
};
