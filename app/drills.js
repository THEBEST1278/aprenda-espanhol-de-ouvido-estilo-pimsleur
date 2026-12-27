// New sentences for the listening drill: things the learner has never heard, built only from words they
// already know. One set per unit, unlocked when that unit's words have been learned. The sentences in a
// set are close to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Spanish, pronunciation, meaning in Brazilian Portuguese]   gender marks as in course.js
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['buenos días, ¿cómo estás?', 'BUÊ-nôs DI-as, ¿KÔ-mô ês-TAS?', 'Bom dia, como você está?'],
    ['buenas noches, ¿cómo estás?', 'BUÊ-nas NÔ-tchês, ¿KÔ-mô ês-TAS?', 'Boa noite, como você está?'],
    ['bien, ¿y tú?', 'biên, ¿i tu?', 'Bem, e você?'],
    ['no, gracias', 'nô, GRA-ssias', 'Não, {obrigado|obrigada}.'],
    ['sí, por favor', 'si, pôr fa-BÔR', 'Sim, por favor.'],
  ] },
  { unit: 'getting-by', items: [
    ['no hablo inglés', 'nô A-blô in-GLÊS', 'Não falo inglês.'],
    ['¿hablas español?', '¿A-blas ês-pa-NHÔL?', 'Você fala espanhol?'],
    ['entiendo un poco', 'ên-TIÊN-dô un PÔ-kô', 'Entendo um pouco.'],
    ['no sé español', 'nô sê ês-pa-NHÔL', 'Não sei espanhol.'],
  ] },
  { unit: 'numbers', items: [
    ['uno, dos, tres', 'U-nô, dôs, três', 'um, dois, três'],
    ['cuatro, cinco, seis', 'KUA-trô, SIN-kô, sêis', 'quatro, cinco, seis'],
    ['siete, ocho, nueve', 'SIÊ-tê, Ô-tchô, NUÊ-bê', 'sete, oito, nove'],
    ['diez, nueve, ocho', 'diês, NUÊ-bê, Ô-tchô', 'dez, nove, oito'],
  ] },
  { unit: 'money', items: [
    ['cuesta veinte pesos', 'KUÊS-ta BÊIN-tê PÊ-ssôs', 'Custa vinte pesos.'],
    ['cuesta cincuenta pesos', 'KUÊS-ta sin-KUÊN-ta PÊ-ssôs', 'Custa cinquenta pesos.'],
    ['no está caro', 'nô ês-TA KA-rô', 'Não está caro.'],
    ['está muy barato', 'ês-TA mui ba-RA-tô', 'Está muito barato.'],
  ] },
  { unit: 'want-have-can', items: [
    ['quiero café', 'KIÊ-rô ka-FÊ', 'Quero café.'],
    ['no quiero agua', 'nô KIÊ-rô A-gua', 'Não quero água.'],
    ['¿tienes wifi?', '¿TIÊ-nês UAI-fai?', 'Você tem wifi?'],
    ['no tengo café', 'nô TÊN-gô ka-FÊ', 'Não tenho café.'],
  ] },
  { unit: 'question-words', items: [
    ['¿dónde está?', '¿DÔN-dê ês-TA?', 'Onde está?'],
    ['¿quién es?', '¿kiên ês?', 'Quem é?'],
    ['¿cuándo abre?', '¿KUAN-dô A-brê?', 'Quando abre?'],
    ['¿qué es?', '¿kê ês?', 'O que é?'],
  ] },
  { unit: 'cafe', items: [
    ['dos cafés, por favor', 'dôs ka-FÊS, pôr fa-BÔR', 'Dois cafés, por favor.'],
    ['un café sin leche', 'un ka-FÊ sin LÊ-tchê', 'Um café sem leite.'],
    ['un jugo para llevar', 'un HU-gô PA-ra iê-BAR', 'Um suco para levar.'],
    ['café con azúcar', 'ka-FÊ kôn a-SSU-kar', 'Café com açúcar.'],
  ] },
  { unit: 'food', items: [
    ['tengo mucha hambre', 'TÊN-gô MU-tcha AM-brê', 'Estou com muita fome.'],
    ['dos tacos sin carne', 'dôs TA-kôs sin KAR-nê', 'Dois tacos sem carne.'],
    ['¿qué me recomiendas?', '¿kê mê rrê-kô-MIÊN-das?', 'O que você me recomenda? (a um amigo)'],
    ['no pica mucho', 'nô PI-ka MU-tchô', 'Não é muito apimentado.'],
  ] },
  { unit: 'shopping', items: [
    ['¿me lo llevo?', '¿mê lô IÊ-bô?', 'Eu levo?'],
    ['está abierto', 'ês-TA a-BIÊR-tô', 'Está aberto.'],
    ['no está cerrado', 'nô ês-TA sê-RRA-dô', 'Não está fechado.'],
    ['¿tiene una bolsa?', '¿TIÊ-nê U-na BÔL-sa?', 'Tem uma sacola?'],
  ] },
  { unit: 'directions', items: [
    ['está a la izquierda', 'ês-TA a la is-KIÊR-da', 'Fica à esquerda.'],
    ['está a la derecha', 'ês-TA a la dê-RÊ-tcha', 'Fica à direita.'],
    ['no está lejos', 'nô ês-TA LÊ-hôs', 'Não fica longe.'],
    ['¿está cerca?', '¿ês-TA SÊR-ka?', 'Fica perto?'],
  ] },
  { unit: 'transport', items: [
    ['dos boletos, por favor', 'dôs bô-LÊ-tôs, pôr fa-BÔR', 'Duas passagens, por favor.'],
    ['al centro, por favor', 'al SÊN-trô, pôr fa-BÔR', 'Para o centro, por favor.'],
    ['¿qué camión va al aeropuerto?', '¿kê ka-MIÔN ba al a-ê-rô-PUÊR-tô?', 'Qual ônibus vai para o aeroporto?'],
    ['me bajo en el centro', 'mê BA-hô ên êl SÊN-trô', 'Eu desço no centro.'],
  ] },
  { unit: 'about-you', items: [
    ['vivo en México', 'BI-bô ên MÊ-hi-kô', 'Moro no México.'],
    ['¿dónde trabajas?', '¿DÔN-dê tra-BA-has?', 'Onde você trabalha?'],
    ['tengo veinte años', 'TÊN-gô BÊIN-tê A-nhôs', 'Tenho vinte anos.'],
    ['no estoy {casado|casada}', 'nô ês-TÔI {ka-SSA-dô|ka-SSA-da}', 'Não sou {casado|casada}.'],
  ] },
  { unit: 'family', items: [
    ['tengo un hijo', 'TÊN-gô un I-hô', 'Tenho um filho.'],
    ['tengo una hija', 'TÊN-gô U-na I-ha', 'Tenho uma filha.'],
    ['no tengo hijos', 'nô TÊN-gô I-hôs', 'Não tenho filhos.'],
    ['ella es mi mamá', 'Ê-ia ês mi ma-MA', 'Ela é minha mãe.'],
  ] },
  { unit: 'free-time', items: [
    ['me gusta la música', 'mê GUS-ta la MU-ssi-ka', 'Gosto de música.'],
    ['no me gusta el futbol', 'nô mê GUS-ta êl FUT-bôl', 'Não gosto de futebol.'],
    ['¿te gusta leer?', '¿tê GUS-ta lê-ÊR?', 'Você gosta de ler?'],
    ['me encanta la playa', 'mê ên-KAN-ta la PLA-ia', 'Adoro a praia.'],
  ] },
  { unit: 'days', items: [
    ['hoy es lunes', 'ôi ês LU-nês', 'Hoje é segunda-feira.'],
    ['mañana es sábado', 'ma-NHA-na ês SA-ba-dô', 'Amanhã é sábado.'],
    ['ayer fue domingo', 'a-IÊR fuê dô-MIN-gô', 'Ontem foi domingo.'],
    ['nos vemos el viernes', 'nôs BÊ-môs êl BIÊR-nês', 'A gente se vê na sexta.'],
  ] },
  { unit: 'telling-time', items: [
    ['son las dos', 'sôn las dôs', 'São duas horas.'],
    ['son las dos y media', 'sôn las dôs i MÊ-dia', 'São duas e meia.'],
    ['a las nueve de la noche', 'a las NUÊ-bê dê la NÔ-tchê', 'Às nove da noite.'],
    ['en diez minutos', 'ên diês mi-NU-tôs', 'Em dez minutos.'],
  ] },
  { unit: 'weather', items: [
    ['hoy hace frío', 'ôi A-ssê FRI-ô', 'Hoje está frio.'],
    ['mañana hace calor', 'ma-NHA-na A-ssê ka-LÔR', 'Amanhã vai estar quente.'],
    ['no está lloviendo', 'nô ês-TA iô-BIÊN-dô', 'Não está chovendo.'],
    ['hoy hace sol', 'ôi A-ssê sôl', 'Hoje está fazendo sol.'],
  ] },
  { unit: 'feelings', items: [
    ['estoy muy {cansado|cansada}', 'ês-TÔI mui {kan-SA-dô|kan-SA-da}', 'Estou muito {cansado|cansada}.'],
    ['no estoy triste', 'nô ês-TÔI TRIS-tê', 'Não estou triste.'],
    ['¿estás {>contento|contenta}?', '¿ês-TAS {>kôn-TÊN-tô|kôn-TÊN-ta}?', 'Você está contente?'],
    ['estoy muy bien', 'ês-TÔI mui biên', 'Estou muito bem.'],
  ] },
  { unit: 'health', items: [
    ['me duele mucho la cabeza', 'mê DUÊ-lê MU-tchô la ka-BÊ-ssa', 'Estou com muita dor de cabeça.'],
    ['no me siento bien', 'nô mê SIÊN-tô biên', 'Não me sinto bem.'],
    ['¿dónde está el doctor?', '¿DÔN-dê ês-TA êl dôk-TÔR?', 'Onde está o médico?'],
    ['necesito una farmacia', 'nê-ssê-SSI-tô U-na far-MA-ssia', 'Preciso de uma farmácia.'],
  ] },
  { unit: 'past-1', items: [
    ['ayer comí tacos', 'a-IÊR kô-MI TA-kôs', 'Ontem comi tacos.'],
    ['fui al centro', 'fui al SÊN-trô', 'Fui ao centro.'],
    ['compré un café', 'kôm-PRÊ un ka-FÊ', 'Comprei um café.'],
    ['no dormí bien', 'nô dôr-MI biên', 'Não dormi bem.'],
  ] },
  { unit: 'future-1', items: [
    ['voy a comer tacos', 'bôi a kô-MÊR TA-kôs', 'Vou comer tacos.'],
    ['mañana voy al centro', 'ma-NHA-na bôi al SÊN-trô', 'Amanhã vou ao centro.'],
    ['vamos a ir a la playa', 'BA-môs a ir a la PLA-ia', 'Nós vamos à praia.'],
    ['el lunes voy a trabajar', 'êl LU-nês bôi a tra-ba-HAR', 'Na segunda vou trabalhar.'],
  ] },
];
