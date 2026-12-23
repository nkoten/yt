import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'youtube_canal_br_v2_checklist';

/* Versão de produção (equipe-v2), criada pelo Guilinho em 2026-12-23.
   A pasta equipe/ segue como documentação de origem. */

const agents = [
  ['Ceo', 'Diretor criativo e dono', 'Inventa a história (origem, meio e fim), dá direção e aprova os portões.'],
  ['Guilinho', 'Gerente / produtor', 'Cabeça pensante da equipe: planeja, distribui, confere entregas e aplica o checklist de aprovação.'],
  ['Agente 01', 'Desenvolvedor de Histórias', 'Ajuda o Ceo a completar a história dele e entrega a Bíblia do episódio.'],
  ['Agente 02', 'Roteirista', 'Roteiro de narração 8–12 min, gancho nos primeiros 15 segundos.'],
  ['Agente 03', 'Diretor de Arte / Storyboard', 'Personagens consistentes, cenas e prompts de imagem.'],
  ['Agente 04', 'Animador', 'Animatic e movimento a serviço da tensão.'],
  ['Agente 05', 'Voz e Som', 'Narração, pausas, trilha e efeitos com licença registrada.'],
  ['Agente 06', 'Editor', 'Corte final, legendas e 2 Shorts por episódio.'],
  ['Agente 07', 'Título e Thumbnail', 'Promessa do clique, sem clickbait vazio. Começa junto com o roteiro.'],
  ['Agente 08', 'Publicação e Análise', 'Pacote de upload conferido e relatórios 48h / 7d / 28d.'],
];

const flow = [
  ['0. Ideia', 'Ceo conta a história: origem, meio, fim e detalhes.'],
  ['1. Desenvolvimento', 'Agente 01 completa com o Ceo e entrega a Bíblia do episódio.'],
  ['2. Aprovação (G1)', 'Guilinho aplica o checklist abaixo. Sem passar, não produz.'],
  ['3. Roteiro + clique', 'Agentes 02 e 07 em paralelo. Título fraco devolve a história.'],
  ['4. Visual e voz', 'Agentes 03 e 05 em paralelo, com licenças registradas.'],
  ['5. Movimento', 'Agente 04 anima; deformação visível reprova a cena.'],
  ['6. Montagem (G2)', 'Agente 06 entrega corte final + Shorts. Ceo assiste e aprova.'],
  ['7. Publicação (G3)', 'Upload conferido. Só publica com autorização do Ceo.'],
  ['8. Análise', 'CTR, retenção e inscritos viram decisão para o próximo episódio.'],
];

const gate = [
  {
    category: 'A. O público vai amar?',
    items: [
      'Promessa em uma frase, com curiosidade imediata',
      'Primeiros 15 segundos com perigo ou pergunta',
      'Regra clara que o espectador teme ver quebrada',
      'Escalada real, sem trecho morto no meio',
      'Desfecho paga a promessa',
      'Combina com a promessa única do canal',
      'Convite identificável: o momento em que o narrador deixou o ser entrar',
      'Frase-assinatura “Eu deixei entrar” entra de forma natural',
    ],
  },
  {
    category: 'B. A plataforma vai amar?',
    items: [
      'Original e autêntico, autoria do Ceo registrada',
      'Não repetitivo: situação, regra e desfecho diferentes dos anteriores',
      'Não é slideshow preguiçoso',
      'Título/thumbnail prometem só o que o vídeo entrega',
      'Adequado para anunciantes e classificação de público correta',
      'Divulgação de IA planejada se parecer realista',
    ],
  },
  {
    category: 'C. Direitos e leis',
    items: [
      'História, personagens e frases são nossos',
      'Nenhum asset de terceiros sem licença registrada',
      'Nenhuma pessoa real identificável exposta ou acusada',
      'Não ensina crime, autolesão nem desafio perigoso',
      'Não expõe endereço privado nem incentiva invasão',
    ],
  },
  {
    category: 'D. Crenças e respeito',
    items: [
      'Crença tratada com respeito, sem zombaria',
      'Nenhum grupo estereotipado como vilão',
      'Luto/doença/trauma não usados como choque barato',
      'Criança nunca em sofrimento gráfico ou sexualizada',
    ],
  },
  {
    category: 'E. Originalidade',
    items: [
      'Detalhe vindo da experiência do Ceo presente',
      'Estrutura diferente do episódio anterior',
      'Não parece cópia da referência nem do tema da semana',
    ],
  },
  {
    category: 'F. Produzível no nosso tamanho',
    items: [
      'Cabe em 8–12 minutos sem enrolar',
      'Personagens/cenários em número produzível',
      'Cenas-chave animáveis com as ferramentas atuais',
      'Tempo do Ceo cabe na rotina; custo zero ou aprovado',
      'Tem momento forte para Shorts sem entregar o final',
    ],
  },
];

const pilot = [
  'Nome e promessa definidos: Eu Deixei Entrar — histórias de quem deixou o outro lado entrar na própria vida',
  'Definir logo, avatar, banner, paleta, tipografia, modelo de thumbnail, voz-assinatura e estilo visual',
  'Episódio 1: produzir, publicar e medir tempo real de produção',
  'Episódio 2: ajustar pelo que a análise do 1 mostrou',
  'Episódio 3: confirmar se o formato segura clique e retenção',
  'Decidir com números: dobrar no formato, corrigir a esteira ou mudar o ângulo',
];

export default function YouTubeChannelChecklist() {
  const [checked, setChecked] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {}
  }, [checked]);

  const total = gate.reduce((sum, group) => sum + group.items.length, 0);
  const done = Object.values(checked).filter(Boolean).length;
  const progress = total ? Math.round((done / total) * 100) : 0;

  const toggle = (key) =>
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="bg-slate-950 text-slate-100 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            🚪 Eu Deixei Entrar — produção v2
          </h1>
          <p className="text-slate-300">
            Histórias de quem deixou o outro lado entrar na própria vida.
            Suspense, terror e ficção sombria em primeira pessoa, com contato
            com outros seres, histórias inventadas pelo Ceo, desenvolvidas por
            agentes separados no Cue e gerenciadas pelo Guilinho. Eles não
            invadem. Eles esperam ser convidados. E o terror está em perceber,
            tarde demais, qual foi o convite.
          </p>
          <p className="text-sm text-amber-300">
            Status: nome e promessa decididos · artes, logo, voz e estilo em
            definição · piloto de 3 episódios · 1 vídeo a cada 1–2 semanas ·
            custo zero até haver sinal
          </p>
          <p className="text-sm text-slate-400">
            Documentação completa na pasta <code>equipe-v2/</code> do repo. A
            pasta <code>equipe/</code> é a documentação de origem e fica
            intacta.
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-emerald-300">
            👥 Equipe e papéis
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {agents.map(([who, role, what]) => (
              <article
                key={who}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-4"
              >
                <p className="text-xs uppercase tracking-wide text-amber-300">
                  {who}
                </p>
                <h3 className="font-semibold text-white">{role}</h3>
                <p className="text-sm text-slate-300">{what}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
          <h2 className="text-xl font-semibold text-emerald-300">
            🎬 Fluxo de produção
          </h2>
          <ol className="space-y-2">
            {flow.map(([step, what]) => (
              <li key={step} className="text-sm text-slate-200">
                <strong className="text-white">{step}:</strong> {what}
              </li>
            ))}
          </ol>
          <p className="text-sm text-slate-400">
            Paralelismo que dá velocidade: título/thumbnail junto com o
            roteiro; arte e voz ao mesmo tempo; próximo episódio em
            desenvolvimento enquanto o atual está em animação/edição.
          </p>
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-xl font-semibold text-emerald-300">
              ✅ Checklist de aprovação da história
            </h2>
            <p className="text-sm text-emerald-300">
              {done}/{total} · {progress}%
            </p>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-3">
            <div
              className="bg-emerald-500 h-3 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-slate-400">
            Portão do gerente: toda história passa por aqui antes de virar
            produção. Item reprovado em direitos, plataforma ou respeito
            impede a produção até corrigir.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {gate.map((group) => (
              <article
                key={group.category}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5"
              >
                <h3 className="font-semibold text-white mb-3">
                  {group.category}
                </h3>
                <ul className="space-y-2">
                  {group.items.map((item) => {
                    const key = `${group.category}:${item}`;
                    return (
                      <li key={key}>
                        <label className="flex items-start gap-3 text-sm cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(checked[key])}
                            onChange={() => toggle(key)}
                            className="mt-0.5 w-5 h-5 shrink-0 accent-emerald-500"
                          />
                          <span
                            className={
                              checked[key]
                                ? 'line-through text-slate-500'
                                : 'text-slate-200'
                            }
                          >
                            {item}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setChecked({})}
            className="text-sm text-slate-300 underline underline-offset-4 hover:text-white"
          >
            Limpar checklist para a próxima história
          </button>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <article className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <h2 className="text-xl font-semibold text-emerald-300">
              🚀 Piloto BR
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-200">
              {pilot.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </article>
          <article className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <h2 className="text-xl font-semibold text-emerald-300">
              💰 Monetização
            </h2>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>
                <strong className="text-white">Recursos de fãs:</strong> 500
                inscritos + 3 uploads em 90 dias + 3.000 horas ou 3M de views
                de Shorts.
              </li>
              <li>
                <strong className="text-white">Anúncios hoje:</strong> 1.000
                inscritos + 4.000 horas em 12 meses ou 10M de views de
                Shorts em 90 dias.
              </li>
              <li>
                <strong className="text-amber-300">Desde 01/02/2027:</strong>{' '}
                novos candidatos a anúncios precisarão de 8.000 horas ou 20M
                de views de Shorts. Começar o piloto no início de 2027
                aproveita a régua atual.
              </li>
              <li>
                Qualidade e originalidade acima de volume: conteúdo em massa
                ou repetitivo não monetiza.
              </li>
            </ul>
          </article>
        </section>

        <footer className="text-xs text-slate-500 text-center">
          Checklist salvo neste navegador · Versão de produção em equipe-v2/
        </footer>
      </div>
    </div>
  );
}
