// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means
//   parts: the pieces it is built from: [Spanish, pronunciation, meaning of the piece on its own]
//   note:  optional; the story behind it, or other words built the same way
window.ETYMOLOGY = {
  'adiós': { en: 'tchau, adeus', parts: [['a', 'a', 'a'], ['Dios', 'diôs', 'Deus']], note: 'Adiós é o nosso adeus: (entrego você) a Deus. Mas no México se diz todo dia, como tchau.' },
  'bienvenido': { en: 'bem-vindo (para um homem)', parts: [['bien', 'biên', 'bem'], ['venido', 'bê-NI-dô', 'vindo']], note: 'Igual ao português bem-vindo. Para uma mulher: bienvenida.' },
  'bienvenida': { en: 'bem-vinda (para uma mulher)', parts: [['bien', 'biên', 'bem'], ['venida', 'bê-NI-da', 'vindo']] },
  'ojalá': { en: 'tomara, oxalá', parts: [['ojalá', 'ô-ha-LA', 'do árabe: se Deus quiser']], note: 'Falou-se árabe na Espanha e em Portugal por séculos, e ficaram milhares de palavras. Cuidado: almohada é travesseiro, azúcar é açúcar, mas aceite é óleo, qualquer óleo.' },
  'azúcar': { en: 'açúcar', parts: [['azúcar', 'a-SSU-kar', 'do árabe as-sukkar']], note: 'As palavras que começam com a- ou al- muitas vezes vêm do árabe, em que al é o artigo. Em português também: açúcar, almofada, arroz.' },
  'cacahuate': { en: 'amendoim', parts: [['cacahuate', 'ka-ka-UA-tê', 'do náuatle tlālcacahuatl, cacau da terra']], note: 'O náuatle, a língua dos astecas, também deu ao português chocolate, tomate, abacate e cacau.' },
  'jitomate': { en: 'tomate', parts: [['jitomate', 'hi-tô-MA-tê', 'do náuatle xictomatl, tomate de umbigo']], note: 'Tomate sozinho, no México, é o tomatillo verde.' },
  'tianguis': { en: 'feira ao ar livre', parts: [['tianguis', 'TIAN-guis', 'do náuatle tianquiztli, mercado']], note: 'As feiras dos astecas deixaram os espanhóis de boca aberta; a palavra ficou.' },
  'zócalo': { en: 'praça principal', parts: [['zócalo', 'SÔ-ka-lô', 'pedestal, a base de uma estátua']], note: 'Na praça principal da Cidade do México só havia antigamente a base de um monumento planejado. O povo a chamava de el zócalo, a base, e o nome passou para todas as praças.' },
  'cumpleaños': { en: 'aniversário', parts: [['cumple', 'KUM-plê', 'completa'], ['años', 'A-nhôs', 'anos']], note: 'O dia em que você completa anos.' },
  'desayuno': { en: 'café da manhã', parts: [['des-', 'dês', 'des-, desfazer'], ['ayuno', 'a-IU-nô', 'jejum']], note: 'Quebrar o jejum, como o português desjejum.' },
  'contraseña': { en: 'senha', parts: [['contra', 'KÔN-tra', 'contra'], ['seña', 'SÊ-nha', 'sinal, senha']], note: 'A contrassenha: a palavra que o guarda pedia.' },
  'aeropuerto': { en: 'aeroporto', parts: [['aero', 'a-Ê-rô', 'ar'], ['puerto', 'PUÊR-tô', 'porto']] },
  'pasaporte': { en: 'passaporte', parts: [['pasa', 'PA-ssa', 'passa'], ['porte', 'PÔR-tê', 'porto, porta']] },
  'despacio': { en: 'devagar', parts: [['de', 'dê', 'com'], ['espacio', 'ês-PA-ssiô', 'espaço']], note: 'Com espaço, sem pressa.' },
  'domingo': { en: 'domingo', parts: [['domingo', 'dô-MIN-gô', 'do latim dominicus, (dia) do Senhor']], note: 'Sábado vem de Sabbath. De segunda a sexta, os dias têm nome de astro: a Lua (lunes), Marte (martes), Mercúrio (miércoles), Júpiter (jueves) e Vênus (viernes).' },
  'miércoles': { en: 'quarta-feira', parts: [['miércoles', 'MIÊR-kô-lês', '(dia) de Mercúrio']] },
  'mañana': { en: 'amanhã; manhã', parts: [['mañana', 'ma-NHA-na', 'do latim (hora) maneana, uma hora cedo']], note: 'A mesma palavra é manhã (la mañana) e amanhã (mañana), como em português uma dentro da outra.' },
  'ahorita': { en: 'agorinha; daqui a pouco', parts: [['ahora', 'a-Ô-ra', 'agora'], ['-ita', 'I-ta', '-inha, pequeno']], note: 'O nosso agorinha. Os mexicanos põem -ito e -ita em tudo, como o nosso -inho: cafecito, cafezinho; poquito, pouquinho.' },
  'vámonos': { en: 'vamos embora!', parts: [['vamos', 'BA-môs', 'nós vamos, vamos'], ['nos', 'nôs', 'nos']], note: 'Vamo-nos embora: o s de vamos cai antes de nos.' },
};

// Word patterns: how words change from Brazilian Portuguese to Spanish, and the false friends (Words › Families).
//   { root: the Spanish side, en: the Brazilian Portuguese side, note (optional), words: [[Spanish, pronunciation, meaning], ...] }
window.ROOTS = [
  { root: '-ción', en: 'português -ção', words: [['información', 'in-fôr-ma-SSIÔN', 'informação'], ['estación', 'ês-ta-SSIÔN', 'estação'], ['nación', 'na-SSIÔN', 'nação'], ['reservación', 'rrê-ssêr-ba-SSIÔN', 'reserva'], ['educación', 'ê-du-ka-SSIÔN', 'educação']] },
  { root: '-dad', en: 'português -dade', words: [['ciudad', 'siu-DAD', 'cidade'], ['universidad', 'u-ni-bêr-si-DAD', 'universidade'], ['calidad', 'ka-li-DAD', 'qualidade'], ['posibilidad', 'pô-ssi-bi-li-DAD', 'possibilidade']] },
  { root: 'ue', en: 'português o', note: 'O o do português muitas vezes se abre em ue no espanhol, na sílaba forte.', words: [['puerta', 'PUÊR-ta', 'porta'], ['nuevo', 'NUÊ-bô', 'novo'], ['bueno', 'BUÊ-nô', 'bom'], ['fuego', 'FUÊ-gô', 'fogo'], ['escuela', 'ês-KUÊ-la', 'escola'], ['muerte', 'MUÊR-tê', 'morte']] },
  { root: 'ie', en: 'português e', note: 'E o e se abre em ie.', words: [['tiempo', 'TIÊM-pô', 'tempo'], ['tierra', 'TIÊ-rra', 'terra'], ['siete', 'SIÊ-tê', 'sete'], ['fiesta', 'FIÊS-ta', 'festa'], ['cierto', 'SIÊR-tô', 'certo']] },
  { root: 'll-', en: 'português ch-', note: 'Onde o português tem ch no começo, o espanhol muitas vezes tem ll.', words: [['llave', 'IA-bê', 'chave'], ['lluvia', 'IU-bia', 'chuva'], ['lleno', 'IÊ-nô', 'cheio'], ['llegar', 'iê-GAR', 'chegar']] },
  { root: 'h-', en: 'português f-', note: 'O f do latim virou h mudo em espanhol; o português ficou com o f.', words: [['hacer', 'a-SSÊR', 'fazer'], ['hijo', 'I-hô', 'filho'], ['hoja', 'Ô-ha', 'folha'], ['harina', 'a-RI-na', 'farinha'], ['horno', 'ÔR-nô', 'forno']] },
  { root: '-ble', en: 'português -vel', words: [['posible', 'pô-SSI-blê', 'possível'], ['increíble', 'in-krê-I-blê', 'incrível'], ['terrible', 'tê-RRI-blê', 'terrível'], ['amable', 'a-MA-blê', 'amável, gentil']] },
  { root: '-ario', en: 'português -ário', words: [['diccionario', 'dik-siô-NA-riô', 'dicionário'], ['vocabulario', 'bô-ka-bu-LA-riô', 'vocabulário'], ['salario', 'sa-LA-riô', 'salário'], ['aniversario', 'a-ni-bêr-SA-riô', 'aniversário (de casamento, de um evento)']] },
  { root: '-ema, -ama', en: 'português -ema, -ama (igual)', note: 'Terminam em -a mas são masculinas, como em português: el problema.', words: [['problema', 'prô-BLÊ-ma', 'problema'], ['sistema', 'sis-TÊ-ma', 'sistema'], ['programa', 'prô-GRA-ma', 'programa']] },
  { root: '¡Ojo!', en: 'falsos amigos', note: 'Parecem português, mas querem dizer outra coisa. ¡Ojo!, ao pé da letra olho, quer dizer: atenção!', words: [['exquisito', 'êks-ki-SSI-tô', 'delicioso (não esquisito)'], ['apellido', 'a-pê-I-dô', 'sobrenome (não apelido)'], ['oficina', 'ô-fi-SSI-na', 'escritório (não oficina)'], ['embarazada', 'êm-ba-ra-SSA-da', 'grávida (não embaraçada)'], ['largo', 'LAR-gô', 'comprido (não largo)'], ['rojo', 'RRÔ-hô', 'vermelho (não roxo)'], ['vaso', 'BA-ssô', 'copo (não vaso)'], ['polvo', 'PÔL-bô', 'pó (não polvo)'], ['borracha', 'bô-RRA-tcha', 'bêbada (não borracha)'], ['cena', 'SÊ-na', 'jantar (não cena)'], ['rato', 'RRA-tô', 'momento (não rato)']] },
];
