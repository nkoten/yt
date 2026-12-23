# Fluxo de produção — fases, portões e paralelismo

## Fases e portões de aprovação
| Fase | Quem faz | Entrega | Portão |
|---|---|---|---|
| 0. Ideia | Ceo | História contada: origem, meio, fim, detalhes | — |
| 1. Desenvolvimento | Agente 01 + Ceo | Bíblia do episódio | Ceo reconhece a história como dele |
| 2. Aprovação | Guilinho | Checklist item a item + veredito | **G1: história aprovada** (Ceo decide ajustes de gosto) |
| 3. Roteiro + clique | Agentes 02 e 07 em paralelo | Roteiro + 3 títulos/thumbnails | Guilinho confere; título fraco devolve a história |
| 4. Visual e voz | Agentes 03 e 05 em paralelo | Storyboard + narração/mapa de som | Guilinho confere consistência e licenças |
| 5. Movimento | Agente 04 | Animatic + cenas animadas | Guilinho reprova deformação |
| 6. Montagem | Agente 06 | Corte final + 2 Shorts | **G2: Ceo assiste e aprova** |
| 7. Publicação | Agente 08 + Guilinho | Pacote + upload conferido | **G3: Ceo autoriza publicar** |
| 8. Análise | Agente 08 + Guilinho | Relatórios 48h/7d/28d | Decisão alimenta o próximo episódio |

## Por que agentes separados dão velocidade
- Título/Thumbnail começa junto com o Roteiro e testa o apelo da história cedo.
- Arte e Voz avançam ao mesmo tempo depois do roteiro aprovado.
- Enquanto um episódio está em animação/edição, o próximo já pode estar em desenvolvimento com o Ceo — sem misturar as fases.
- Cada agente recebe só o que precisa, entrega em formato fechado e é conferido pelo gerente. Ninguém carrega o projeto inteiro na cabeça, nem o Ceo.

## Organização dos arquivos por episódio (proposta)
```
videos/
  001-slug-do-episodio/
    01-historia-do-ceo.md
    02-biblia-do-episodio.md
    03-checklist-aprovacao.md
    04-roteiro.md
    05-storyboard.md
    06-voz-e-som.md
    07-titulo-thumbnail.md
    08-licencas.md
    09-publicacao-e-analise.md
```
Assets pesados (áudio/vídeo) ficam fora do Git; o repo guarda texto, decisões e registros.

## Regras da esteira
1. Um agente, uma tarefa, um critério de aceite.
2. Nada avança de fase com portão reprovado.
3. Correção volta para quem fez, com o erro apontado — não se remenda em silêncio na fase seguinte.
4. Toda decisão do Ceo é registrada no arquivo do episódio no mesmo dia.
5. Se o tempo do Ceo estourar, reduz-se escopo do episódio, nunca a qualidade do checklist.
