# 📖 Guia: Como Trabalhar com sua Equipe de Agentes

## Estrutura de Pastas   
canal-historias/
├── brain/
│ ├── me.md → Quem é você, seu canal, sua voz
│ ├── voice_pt.md → Tom de voz do canal BR
│ ├── voice_en.md → Tom de voz do canal EN
│ ├── facts.md → Fatos do canal (nome, nicho, público)
│ └── decisions.md → Decisões já tomadas
├── agents/
│ ├── pauta.md
│ ├── roteiro.md
│ ├── storyboard.md
│ ├── animacao.md
│ ├── voz.md
│ ├── edicao.md
│ ├── thumb.md
│ ├── seo.md
│ └── produtor.md
├── briefs/ → Briefings semanais
└── output/ → Entregas finais


## Fluxo Semanal

| Dia | Tarefa | Agente |
|-----|--------|--------|
| Seg | Pauta da semana | Pauta |
| Seg-Ter | Roteiros (PT+EN) | Roteiro |
| Ter-Qua | Storyboards | Storyboard |
| Qua-Qui | Animação | Anima |
| Qui | Narração PT+EN | Voz |
| Sex | Edição+Thumb+SEO | Edição/Thumb/SEO |
| Sáb | Publicação+análise | SEO |
| Dom | Descanso/planej. | Produtor |

## Como Pedir Tarefas

**Formato de briefing (use sempre):**

TAREFA: [o que precisa ser feito]
CONTEXTO: [vídeo #X, história "Y", canal BR/EN]
PRAZO: [quando precisa estar pronto]
FORMATO: [tabela, texto, prompt, etc.]
REFERÊNCIA: [exemplo de como quer]

## Regras de Ouro

1. **Um agente, uma tarefa.** Não peça ao Roteiro
   para também fazer a thumbnail.

2. **Aprove antes de passar adiante.** Se o roteiro
   não está bom, corrija antes de mandar pro
   storyboard.

3. **Salve o que funciona.** Após 5 usos de um
   processo, peça ao agente para salvar como "skill".

4. **Teste com evals.** Pegue 3 vídeos já publicados,
   rode o agente e compare com o resultado real.

5. **Ajuste o briefing, não o output.** Se o
   resultado não é o que quer, mude o briefing e
   rode de novo.

## Duas Linguagens (BR + EN)

- O Roteiro escreve em PT-BR primeiro, depois
  adapta para EN (não é tradução).
- A Voz gera em PT-BR e EN separadamente.
- O SEO cria descrição/tags separadas para
  cada canal.
- O Thumb cria títulos em PT e EN.
- Mantenha voice_pt.md e voice_en.md com
  o tom de cada canal.

## Como Usar o Produtor

1. Abra uma conversa com o prompt do Produtor.
2. Cole a pauta da semana.
3. O Produtor te diz qual agente acionar
   em qual ordem.
4. A cada entrega, cole o resultado e peça
   aprovação/correção antes de seguir.

## Dica: Comece com 1 Vídeo

Não tente fazer 4 vídeos na semana 1.
Faça 1 vídeo completo do início ao fim.
Só depois que o pipeline estiver fluindo,
aumente para 2, depois 4.   
