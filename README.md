# Aprenda espanhol de ouvido

*Español de oído*

Um curso grátis de **espanhol do México**, que se aprende **ouvindo e falando, sem precisar ler no começo**. É como o
Pimsleur e o Anki juntos. O narrador fala português; as vozes falam espanhol, e **719 frases são ditas por um falante
nativo de verdade, do México**.

Foi feito a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: o mesmo método e o
mesmo motor, com o app em português e o espanhol como língua a aprender.

## Como usar

1. **Todo dia: Palavras.** Toque em Começar. Uns 15 minutos.
2. **Depois de cada unidade: Conversar.** A lição põe as palavras numa conversa. Sem usar as mãos, de 20 a 30 minutos.
3. **A partir da segunda semana: Sons.** Como o espanhol se escreve e se fala, alguns minutos por dia.
4. **Alguns minutos, quando puder: Ouvir › Sons difíceis e Frases novas.**

O cartão **Hoje** em Palavras sempre diz o que vem depois. Veja [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## A pronúncia

- **Um guia de pronúncia com as letras do português,** com a sílaba forte em MAIÚSCULAS: *gracias* é *GRA-ssias*, *mucho
  gusto* é *MU-tchô GUS-tô*. *h* é a jota, o rr de *carro*; *rr* é o r vibrado; *ê* e *ô* não mudam no fim da palavra.
- **Espanhol do México:** *z*, *ce* e *ci* soam s, *ll* soa i. *Tú* e *ustedes*, sem *vosotros*.
- **A ele ou a ela:** o curso ensina a sua própria forma (*cansado*, *cansada*) e a da pessoa com quem você fala.
- **Ouvir › Sons difíceis:** pares como *pero / perro*, *alto / auto*, *papa / papá*.
- **Toque em qualquer palavra** no texto que se ilumina: o cartão dela mostra como se diz e o que significa.

### As vozes

Gravações de verdade de um falante nativo, onde existem (719 frases). O resto é dito pelas vozes neurais da Microsoft
em espanhol do México, Jorge (aqui Diego) e Dalia (Sofía), feitas com [edge-tts](https://github.com/rany2/edge-tts). O
narrador em português é a voz do navegador. As novas gravações são feitas em [record.html](record.html), veja
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **50 unidades, A1, A2 e B1:** 551 frases, 50 conversas, 145 frases novas para ouvir, 12 textos curtos, 6 músicas.
- Cada frase deve ser revisada por um falante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## O baralho do Anki

O curso inteiro (menos as músicas) também é um baralho do Anki, com as mesmas gravações. `.github/workflows/anki.yml` o
refaz quando o curso ou suas gravações mudam, e o anexa à [versão anki](../../releases/tag/anki).

## Acrescentar frases

Acrescente uma entrada a uma unidade em `app/course.js`. Depois:

```sh
node tools/check_course.js          # erros: significados que faltam, guia palavra por palavra
python3 tools/generate_audio.py     # as vozes de cada frase nova (pip install edge-tts)
node tools/recording_list.js        # as listas para gravar
sh tools/bump.sh                    # versão nova, para os apps instalados se atualizarem
```

## Licença

CC BY-SA 4.0, como o curso de tailandês de onde veio. Veja [LICENSE](LICENSE).
