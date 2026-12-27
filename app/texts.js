// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [espanhol, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Placas na cidade", kind: "Placas", lines: [
    ["abierto", "a-BIÊR-tô", "Aberto"],
    ["cerrado hoy", "sê-RRA-dô ôi", "Fechado hoje"],
    ["salida", "sa-LI-da", "Saída"],
    ["baño", "BA-nhô", "Banheiro"],
    ["farmacia", "far-MA-ssia", "Farmácia"],
  ], questions: [
    ["Qual placa mostra por onde sair?", 2, 0, 4],
    ["Você está com dor de cabeça. Qual placa procura?", 4, 3, 2],
    ["Qual delas diz para voltar amanhã?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Ana se apresenta", kind: "Uma apresentação", lines: [
    ["¡hola! me llamo Ana.", "¡Ô-la! mê IA-mô A-na.", "Olá! Meu nome é Ana."],
    ["vivo en Guadalajara.", "BI-bô ên gua-da-la-HA-ra.", "Moro em Guadalajara."],
    ["tengo treinta años y soy maestra.", "TÊN-gô TRÊIN-ta A-nhôs i sôi ma-ÊS-tra.", "Tenho trinta anos e sou professora."],
    ["estoy casada y tengo dos hijos.", "ês-TÔI ka-SSA-da i TÊN-gô dôs I-hôs.", "Sou casada e tenho dois filhos."],
    ["me gusta la música.", "mê GUS-ta la MU-ssi-ka.", "Gosto de música."],
  ], questions: [
    ["Quantos anos Ana tem?", "Trinta", "Vinte", "Cinquenta"],
    ["Qual é o trabalho dela?", "É professora", "É médica", "É estudante"],
    ["Quantos filhos ela tem?", "Dois", "Um", "Três"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Um amigo atrasado", kind: "Uma mensagem", lines: [
    ["¡hola! perdón, llego tarde.", "¡Ô-la! pêr-DÔN, IÊ-gô TAR-dê.", "Oi! Desculpa, estou atrasado."],
    ["está lloviendo mucho.", "ês-TA iô-BIÊN-dô MU-tchô.", "Está chovendo muito."],
    ["estoy en el camión.", "ês-TÔI ên êl ka-MIÔN.", "Estou no ônibus."],
    ["llego al café en diez minutos.", "IÊ-gô al ka-FÊ ên diês mi-NU-tôs.", "Chego ao café em dez minutos."],
    ["¡tengo mucha hambre! ¡hasta luego!", "¡TÊN-gô MU-tcha AM-brê! ¡AS-ta LUÊ-gô!", "Estou com muita fome! Até já!"],
  ], questions: [
    ["Como está o tempo?", "Está chovendo", "Está fazendo sol", "Está nevando"],
    ["Como seu amigo está vindo?", "De ônibus", "De trem", "A pé"],
    ["Onde vocês vão se encontrar?", "No café", "Na estação", "No hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A lista de compras", kind: "Um bilhete", lines: [
    ["por favor, ve al mercado.", "pôr fa-BÔR, bê al mêr-KA-dô.", "Por favor, vá ao mercado."],
    ["necesitamos pan, leche y huevos.", "nê-ssê-ssi-TA-môs pan, LÊ-tchê i UÊ-bôs.", "Precisamos de pão, leite e ovos."],
    ["y un kilo de jitomates.", "i un KI-lô dê hi-tô-MA-tês.", "E um quilo de tomates."],
    ["no compres pescado: está muy caro.", "nô KÔM-prês pês-KA-dô: ês-TA mui KA-rô.", "Não compre peixe: é caro demais."],
    ["¡gracias! nos vemos en la noche.", "¡GRA-ssias! nôs BÊ-môs ên la NÔ-tchê.", "Obrigada! Até hoje à noite."],
  ], questions: [
    ["Quantos tomates você deve comprar?", "Um quilo", "Meio quilo", "Dois quilos"],
    ["O que você não deve comprar?", "Peixe", "Ovos", "Pão"],
    ["Quando vocês vão se ver?", "Hoje à noite", "Amanhã", "No domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "Uma mensagem de Oaxaca", kind: "Uma mensagem", lines: [
    ["¡hola! ahora estoy en Oaxaca.", "¡Ô-la! a-Ô-ra ês-TÔI ên ua-HA-ka.", "Oi! Agora estou em Oaxaca."],
    ["es mi primera vez aquí, y está muy bonito.", "ês mi pri-MÊ-ra bês a-KI, i ês-TA mui bô-NI-tô.", "É a minha primeira vez aqui, e é muito bonito."],
    ["ayer fui al museo.", "a-IÊR fui al mu-SSÊ-ô.", "Ontem fui ao museu."],
    ["la comida está muy buena y es barata.", "la kô-MI-da ês-TA mui BUÊ-na i ês ba-RA-ta.", "A comida é muito boa e é barata."],
    ["mañana va a llover, entonces me quedo en el hotel.", "ma-NHA-na ba a iô-BÊR, ên-TÔN-sês mê KÊ-dô ên êl ô-TÊL.", "Amanhã vai chover, então vou ficar no hotel."],
    ["¡te extraño!", "¡tê êks-TRA-nhô!", "Estou com saudade de você!"],
  ], questions: [
    ["O que sua amiga fez ontem?", "Foi ao museu", "Foi ao mercado", "Foi à praia"],
    ["Como é a comida?", "Boa e barata", "Boa, mas cara", "Não muito boa"],
    ["Por que ficar no hotel amanhã?", "Vai chover", "Vai fazer muito calor", "O museu está fechado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Uma mensagem da vovó", kind: "Uma mensagem", lines: [
    ["¡hola, mi amor! ¿cómo estás hoy?", "¡Ô-la, mi a-MÔR! ¿KÔ-mô ês-TAS ôi?", "Olá, meu amor! Como você está hoje?"],
    ["tu mamá dice que tienes fiebre.", "tu ma-MA DI-ssê kê TIÊ-nês FIÊ-brê.", "Sua mãe diz que você está com febre."],
    ["toma té y duerme mucho.", "TÔ-ma tê i DUÊR-mê MU-tchô.", "Tome chá e durma bastante."],
    ["no vayas al trabajo mañana.", "nô BA-ias al tra-BA-hô ma-NHA-na.", "Não vá ao trabalho amanhã."],
    ["oro por ti todos los días.", "Ô-rô pôr ti TÔ-dôs lôs DI-as.", "Oro por você todos os dias."],
    ["¡que te mejores! ¡Dios te bendiga!", "¡kê tê mê-HÔ-rês! ¡diôs tê bên-DI-ga!", "Melhoras. Deus te abençoe!"],
  ], questions: [
    ["O que a mamãe diz?", "Que você está com febre", "Que você está com dor de cabeça", "Que você está atrasado"],
    ["O que você deve beber?", "Chá", "Café", "Leite"],
    ["O que você não deve fazer amanhã?", "Ir ao trabalho", "Dormir bastante", "Beber chá"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "A carteira perdida", kind: "Uma história", lines: [
    ["un día, Lupita fue al mercado.", "un DI-a, lu-PI-ta fuê al mêr-KA-dô.", "Um dia, Lupita foi ao mercado."],
    ["de repente dijo: \"¿dónde está mi cartera?\"", "dê rrê-PÊN-tê DI-hô: \"¿DÔN-dê ês-TA mi kar-TÊ-ra?\"", "De repente ela disse: “Onde está minha carteira?”"],
    ["estaba muy preocupada.", "ês-TA-ba mui prê-ô-ku-PA-da.", "Ela estava muito preocupada."],
    ["un señor dijo: \"¿es su cartera?\"", "un sê-NHÔR DI-hô: \"¿ês su kar-TÊ-ra?\"", "Um homem disse: “Esta é a sua carteira?”"],
    ["\"¡sí! ¡gracias!\", dijo Lupita.", "\"¡si! ¡GRA-ssias!\", DI-hô lu-PI-ta.", "“Sim! Obrigada!”, disse Lupita."],
    ["al final estaba contenta. \"¡gracias a Dios!\"", "al fi-NAL ês-TA-ba kôn-TÊN-ta. \"¡GRA-ssias a diôs!\"", "No final ela estava feliz. “Graças a Deus!”"],
  ], questions: [
    ["Aonde Lupita foi?", "Ao mercado", "Ao banco", "Ao hotel"],
    ["O que estava faltando?", "A carteira", "O telefone", "A chave"],
    ["Quem estava com ela?", "Um homem", "Uma amiga", "O marido dela"],
  ] },
];
