# Teste de voz — Eu Deixei Entrar

Ferramenta: Google AI Studio, modelo de fala Gemini Flash TTS, português brasileiro.
Gerar o mesmo trecho em 3 direções, sem mudar uma palavra do texto.

## Direção A — o homem que lembra (recomendada)
Voz masculina brasileira, 35 a 45 anos, grave sem ser locutor de rádio.
Tom de quem conta algo que viveu e ainda não entendeu direito.
Calmo, próximo, frases com respiro. Medo contido, nunca gritado.
Sem sotaque marcado, sem teatralidade, sem voz de trailer.

## Direção B — o confidente
Voz masculina brasileira mais jovem, 28 a 35 anos, íntima, quase sussurrada
nos momentos de tensão, como quem conta um segredo de madrugada.

## Direção C — o narrador sombrio
Voz masculina brasileira grave e lenta, peso de audiolivro de terror,
pausas longas. Cuidado para não virar caricatura.

## Trecho de teste (igual nas três)
"Eu tinha nove anos quando ele apareceu no meu quarto.
Não fez barulho. Não chamou meu nome.
Ele só ficou parado na frente da minha cama, esperando.
Na época, eu achei que ele tinha entrado sozinho.
Hoje eu sei a verdade.
Eu deixei entrar."

## Critério de escolha
1. Soa como pessoa real lembrando, não como robô lendo?
2. Dá vontade de ouvir 10 minutos dessa voz?
3. A frase "Eu deixei entrar" fica na cabeça?
4. Pronúncia do português brasileiro natural, sem tropeço?
5. A mesma voz serve para vampiro, anjo, demônio e gnomo sem mudar o canal?

## Como a ferramenta realmente funciona (descoberto por Ceo em 2026-12-28)
- Speaker settings (language, gender, pitch, style, use case) são filtros para
  encontrar speakers, não configurações que mudam a voz escolhida.
- A alteração real fica no campo de texto: estilo de entrega
  (narration, whisper, friendly, promote, podcast) e expressões entre
  sinais de menor/maior, como respiração.
- Teste 1: Finn, português, trecho dos 9 anos, 22,8s, pausas longas.
- Teste 2: mesmo Finn e mesmo texto em narration, para comparar ritmo.
- Whisper só para momentos pontuais de tensão, nunca o episódio inteiro.
