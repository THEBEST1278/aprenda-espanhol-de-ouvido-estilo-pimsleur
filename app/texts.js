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
  // ----- B1 -----
  { key: "grandma-story", level: "B1", after: "used-to", voice: "female", title: "Quando eu era menina", kind: "Uma lembrança", lines: [
    ["cuando era niña, vivía en un pueblo muy chico.", "KUAN-dô Ê-ra NI-nha, bi-BI-a ên un PUÊ-blô mui TCHI-kô.", "Quando eu era menina, morava numa cidade muito pequena."],
    ["no había luz, y en la noche mi papá nos contaba historias.", "nô a-BI-a lus, i ên la NÔ-tchê mi pa-PA nôs kôn-TA-ba is-TÔ-rias.", "Não tinha luz, e à noite meu pai contava histórias para nós."],
    ["mis hermanos y yo caminábamos una hora para llegar a la escuela.", "mis êr-MA-nôs i iô ka-mi-NA-ba-môs U-na Ô-ra PA-ra iê-GAR a la ês-KUÊ-la.", "Meus irmãos e eu caminhávamos uma hora para chegar à escola."],
    ["un día empezó a llover y el río creció mucho.", "un DI-a êm-pê-SSÔ a iô-BÊR i êl RRI-ô krê-SSIÔ MU-tchô.", "Um dia começou a chover e o rio subiu muito."],
    ["no podíamos regresar, y un señor nos llevó en su caballo.", "nô pô-DI-a-môs rrê-grê-SSAR, i un sê-NHÔR nôs iê-BÔ ên su ka-BA-iô.", "Não podíamos voltar, e um homem nos levou no seu cavalo."],
    ["hoy hay un puente, pero todavía me acuerdo de ese caballo.", "ôi ai un PUÊN-tê, PÊ-rô tô-da-BI-a mê a-KUÊR-dô dê Ê-ssê ka-BA-iô.", "Hoje tem uma ponte, mas ainda me lembro daquele cavalo."],
  ], questions: [
    ["Como as crianças iam à escola?", "A pé", "De ônibus", "A cavalo"],
    ["Por que não podiam voltar para casa?", "O rio tinha subido", "Estava escuro", "A ponte tinha quebrado"],
    ["O que tem hoje que não tinha antes?", "Uma ponte", "Uma escola", "Um rio"],
  ] },
  { key: "apartment-ad", level: "B1", after: "renting", voice: "male", title: "Aluga-se apartamento", kind: "Um anúncio", lines: [
    ["se renta departamento en el centro, cerca del metro.", "sê RRÊN-ta dê-par-ta-MÊN-tô ên êl SÊN-trô, SÊR-ka dêl MÊ-trô.", "Aluga-se apartamento no centro, perto do metrô."],
    ["dos recámaras, un baño y cocina con estufa y refri.", "dôs rrê-KA-ma-ras, un BA-nhô i kô-SSI-na kôn ês-TU-fa i RRÊ-fri.", "Dois quartos, um banheiro e cozinha com fogão e geladeira."],
    ["renta: ocho mil pesos al mes, más un mes de depósito.", "RRÊN-ta: Ô-tchô mil PÊ-ssôs al mês, mas un mês dê dê-PÔ-ssi-tô.", "Aluguel: oito mil pesos por mês, mais um mês de caução."],
    ["el agua está incluida; la luz y el internet, no.", "êl A-gua ês-TA in-KLUI-da; la lus i êl in-têr-NÊT, nô.", "A água está incluída; a luz e a internet, não."],
    ["no se aceptan mascotas.", "nô sê a-SSÊP-tan mas-KÔ-tas.", "Não aceitamos animais."],
    ["para verlo, llame después de las seis de la tarde.", "PA-ra BÊR-lô, IA-mê dês-PUÊS dê las sêis dê la TAR-dê.", "Para visitar, ligue depois das seis da tarde."],
  ], questions: [
    ["Você tem um cachorro. Pode alugar?", "Não, não aceitam animais", "Sim", "Só com mais caução"],
    ["O que você paga à parte?", "A luz e a internet", "A água", "Nada"],
    ["Quando você deve ligar?", "Depois das seis da tarde", "Antes das seis", "De manhã"],
  ] },
  { key: "complaint-mail", level: "B1", after: "complaints", voice: "female", title: "Um e-mail para uma loja", kind: "Um e-mail", lines: [
    ["buenos días. hace dos semanas compré una lámpara en su tienda.", "BUÊ-nôs DI-as. A-ssê dôs sê-MA-nas kôm-PRÊ U-na LAM-pa-ra ên su TIÊN-da.", "Bom dia. Há duas semanas comprei uma luminária na sua loja."],
    ["me dijeron que llegaba en tres días, pero llegó ayer.", "mê di-HÊ-rôn kê iê-GA-ba ên três DI-as, PÊ-rô iê-GÔ a-IÊR.", "Me disseram que chegava em três dias, mas chegou ontem."],
    ["además, llegó rota y no es del color que pedí.", "a-dê-MAS, iê-GÔ RRÔ-ta i nô ês dêl kô-LÔR kê pê-DI.", "Além disso, chegou quebrada e não é da cor que eu pedi."],
    ["llamé dos veces, pero nadie me ayudó.", "ia-MÊ dôs BÊ-ssês, PÊ-rô NA-diê mê a-iu-DÔ.", "Liguei duas vezes, mas ninguém me ajudou."],
    ["quisiera que me la cambiaran o que me devolvieran mi dinero.", "ki-SSIÊ-ra kê mê la kam-BIA-ran ô kê mê dê-bôl-BIÊ-ran mi di-NÊ-rô.", "Gostaria que vocês trocassem ou devolvessem meu dinheiro."],
    ["gracias por su ayuda. Ana Torres", "GRA-ssias pôr su a-IU-da. A-na TÔ-rrês", "Obrigada pela ajuda. Ana Torres"],
  ], questions: [
    ["O que a Ana comprou?", "Uma luminária", "Uma mesa", "Um telefone"],
    ["Quantos problemas tem a própria luminária?", "Dois: está quebrada e a cor é errada", "Um: está quebrada", "Nenhum: só chegou tarde"],
    ["O que ela quer?", "Uma nova ou o dinheiro de volta", "Um desconto", "Uma ligação"],
  ] },
  { key: "lost-wallet", level: "B1", after: "he-said", voice: "male", title: "A carteira", kind: "Uma história", lines: [
    ["Mateo iba en el camión cuando vio una cartera en el piso.", "ma-TÊ-ô I-ba ên êl ka-MIÔN KUAN-dô biô U-na kar-TÊ-ra ên êl PI-ssô.", "Mateo estava no ônibus quando viu uma carteira no chão."],
    ["adentro había mucho dinero y la foto de una familia.", "a-DÊN-trô a-BI-a MU-tchô di-NÊ-rô i la FÔ-tô dê U-na fa-MI-lia.", "Dentro tinha muito dinheiro e a foto de uma família."],
    ["un amigo le dijo: si yo fuera tú, no diría nada.", "un a-MI-gô lê DI-hô: si iô FUÊ-ra tu, nô di-RI-a NA-da.", "Um amigo lhe disse: se eu fosse você, não diria nada."],
    ["pero Mateo buscó la dirección y fue a la casa esa misma noche.", "PÊ-rô ma-TÊ-ô bus-KÔ la di-rêk-SIÔN i fuê a la KA-ssa Ê-ssa MIS-ma NÔ-tchê.", "Mas Mateo procurou o endereço e foi à casa naquela mesma noite."],
    ["abrió una señora. cuando vio la cartera, empezó a llorar.", "a-BRIÔ U-na sê-NHÔ-ra. KUAN-dô biô la kar-TÊ-ra, êm-pê-SSÔ a iô-RAR.", "Uma senhora abriu a porta. Quando viu a carteira, começou a chorar."],
    ["le contó que era el dinero para la operación de su hijo.", "lê kôn-TÔ kê Ê-ra êl di-NÊ-rô PA-ra la ô-pê-ra-SSIÔN dê su I-hô.", "Ela contou que era o dinheiro para a operação do filho."],
    ["le preguntó cómo le podía pagar. él dijo: con un café.", "lê prê-gun-TÔ KÔ-mô lê pô-DI-a pa-GAR. êl DI-hô: kôn un ka-FÊ.", "Ela perguntou como podia agradecer. Ele disse: com um café."],
  ], questions: [
    ["Onde Mateo encontrou a carteira?", "Num ônibus", "Num café", "Na casa da senhora"],
    ["O que ele devia fazer, segundo o amigo?", "Não dizer nada", "Ir à polícia", "Procurar o endereço"],
    ["Para que era o dinheiro?", "Para a operação de um filho", "Para uma viagem", "Para o aluguel"],
    ["O que Mateo pediu?", "Um café", "Dinheiro", "Nada"],
  ] },
  { key: "prayer-letter", level: "B1", after: "sharing-faith", voice: "female", title: "Notícias de uma amiga", kind: "Uma carta", lines: [
    ["querida Sara: espero que tú y tu familia estén bien.", "kê-RI-da SA-ra: ês-PÊ-rô kê tu i tu fa-MI-lia ês-TÊN biên.", "Querida Sara: espero que você e sua família estejam bem."],
    ["te cuento que mi mamá ya salió del hospital, gracias a Dios.", "tê KUÊN-tô kê mi ma-MA ia sa-LIÔ dêl ôs-pi-TAL, GRA-ssias a diôs.", "Queria te contar que minha mãe já saiu do hospital, graças a Deus."],
    ["cuando estaba enferma, yo tenía mucho miedo y no podía dormir.", "KUAN-dô ês-TA-ba ên-FÊR-ma, iô tê-NI-a MU-tchô MIÊ-dô i nô pô-DI-a dôr-MIR.", "Quando ela estava doente, eu tinha muito medo e não conseguia dormir."],
    ["una noche leí un versículo: no tengas miedo, porque yo estoy contigo.", "U-na NÔ-tchê lê-I un bêr-SI-ku-lô: nô TÊN-gas MIÊ-dô, PÔR-kê iô ês-TÔI kôn-TI-gô.", "Uma noite li um versículo: não tenha medo, porque eu estou com você."],
    ["desde ese día sentí paz. sé que estabas orando por nosotros.", "DÊS-dê Ê-ssê DI-a sên-TI pas. sê kê ês-TA-bas ô-RAN-dô pôr nô-SSÔ-trôs.", "Desde aquele dia senti paz. Sei que você orou por nós."],
    ["ojalá pudieras venir en Navidad. ¡te extrañamos!", "ô-ha-LA pu-DIÊ-ras bê-NIR ên na-bi-DAD. ¡tê êks-tra-NHA-môs!", "Quem dera você pudesse vir no Natal. Estamos com saudade de você!"],
  ], questions: [
    ["Como está a mãe agora?", "Já saiu do hospital", "Ainda está no hospital", "Está visitando a Sara"],
    ["O que ajudou a amiga a ter paz?", "Um versículo que ela leu", "Um remédio", "Uma ligação"],
    ["O que ela espera?", "Que a Sara venha no Natal", "Que a Sara escreva mais", "Poder viajar"],
  ] },
];
