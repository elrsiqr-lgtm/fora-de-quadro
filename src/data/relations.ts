import type { Relation, EntityRef } from "./types";

const f = (slug: string): EntityRef => ({ type: "film", slug });
const p = (slug: string): EntityRef => ({ type: "person", slug });
const c = (slug: string): EntityRef => ({ type: "concept", slug });

// Relações tipadas e reutilizáveis. "nature" distingue fato documentado,
// leitura curatorial e sugestão de percurso (princípio "Conexões verificáveis").
export const relations: Relation[] = [
  { id: "r1", from: c("expressionismo-alemao"), to: c("film-noir"), label: "influenciou", nature: "leitura", why: "A iluminação de alto contraste, as diagonais e o fatalismo do noir são frequentemente associados ao cinema de Weimar, levado a Hollywood por profissionais emigrados.", source: "Paul Schrader, Notes on Film Noir (1972)" },
  { id: "r2", from: p("fritz-lang"), to: c("film-noir"), label: "levou para Hollywood", nature: "fato", why: "Lang deixou a Alemanha em 1933 e dirigiu nos EUA policiais como Fúria (1936) e Almas Perversas (1945), hoje associados ao noir." },
  { id: "r3", from: p("billy-wilder"), to: c("republica-de-weimar"), label: "formou-se em", nature: "fato", why: "Wilder trabalhou como roteirista em Berlim antes de emigrar, após a chegada dos nazistas ao poder." },
  { id: "r4", from: f("m-vampiro"), to: f("pacto-de-sangue"), label: "antecipa", nature: "leitura", why: "Cidade noturna, crime e culpa: M reúne elementos que o noir americano consolidaria uma década depois." },
  { id: "r5", from: f("caligari"), to: f("m-vampiro"), label: "abre e fecha um ciclo com", nature: "leitura", why: "Caligari (1920) e M (1931) são frequentemente tratados como as balizas do cinema de Weimar: o primeiro inaugura o estilo, o segundo o leva ao som." },
  { id: "r6", from: f("eraserhead"), to: c("surrealismo"), label: "dialoga com", nature: "leitura", why: "Imagens com lógica de sonho, sem explicação causal, aproximam o filme da tradição surrealista." },
  { id: "r7", from: f("eraserhead"), to: p("stanley-kubrick"), label: "admirado por", nature: "fato", why: "Segundo relato do próprio Lynch, Kubrick citava Eraserhead entre seus filmes preferidos.", source: "Lynch on Lynch (org. Chris Rodley)" },
  { id: "r8", from: f("veludo-azul"), to: f("cidade-dos-sonhos"), label: "ecoa em", nature: "leitura", why: "A inocente que descobre um mundo sombrio e a canção que muda de sentido voltam, transformadas, quinze anos depois." },
  { id: "r9", from: f("estrada-perdida"), to: c("film-noir"), label: "reinventa", nature: "fato", why: "Lynch descreveu o filme como um noir de horror do século XXI; mulher fatal, crime e estrada noturna estão todos lá." },
  { id: "r10", from: f("estrada-perdida"), to: f("cidade-dos-sonhos"), label: "prepara", nature: "leitura", why: "A troca de identidade no meio da narrativa, ensaiada aqui, vira a estrutura inteira de Cidade dos Sonhos." },
  { id: "r11", from: f("cidade-dos-sonhos"), to: f("amnesia"), label: "conversa com", nature: "sugestao", why: "Lançados com um ano de diferença, ambos pedem que o espectador remonte a história e duvide da memória do protagonista." },
  { id: "r12", from: f("solaris"), to: f("2001"), label: "responde a", nature: "leitura", why: "Tarkovsky declarou achar 2001 frio e estéril; Solaris é frequentemente lido como uma resposta humanista ao filme de Kubrick." },
  { id: "r13", from: f("viagem-a-lua"), to: f("2001"), label: "abre o caminho para", nature: "sugestao", why: "Duas pontas da mesma história: o espaço como truque de palco e o espaço como experiência quase documental." },
  { id: "r14", from: f("alien"), to: f("2001"), label: "contrasta com", nature: "leitura", why: "A Nostromo é suja e operária; a Discovery é branca e asséptica. Duas imagens do futuro com dez anos de distância." },
  { id: "r15", from: f("gravidade"), to: c("plano-sequencia"), label: "usa", nature: "fato", why: "O filme abre com um plano contínuo de cerca de 13 minutos, construído digitalmente." },
  { id: "r16", from: f("desencanto"), to: f("amor-a-flor-da-pele"), label: "dialoga com", nature: "leitura", why: "Dois amores contidos, vividos em encontros furtivos e interrompidos pela culpa e pelas convenções." },
  { id: "r17", from: f("antes-do-amanhecer"), to: f("cleo-das-5-as-7"), label: "partilha o tempo de", nature: "leitura", why: "Ambos acompanham personagens caminhando pela cidade em tempo quase real, com o relógio como parte do drama." },
  { id: "r18", from: p("francois-truffaut"), to: f("acossado"), label: "escreveu o argumento de", nature: "fato", why: "A história original de Acossado é de Truffaut; Godard a transformou em roteiro e filmou." },
  { id: "r19", from: p("agnes-varda"), to: c("nouvelle-vague"), label: "antecipou", nature: "fato", why: "La Pointe Courte (1955), de Varda, é frequentemente apontado como precursor da Nouvelle Vague." },
  { id: "r20", from: f("acossado"), to: c("film-noir"), label: "homenageia", nature: "fato", why: "Godard dedicou o filme à Monogram Pictures, estúdio de filmes B policiais americanos." },
  { id: "r21", from: f("cidadao-kane"), to: f("rashomon"), label: "abre caminho para", nature: "leitura", why: "Dois marcos do relato por múltiplos pontos de vista: em Kane, versões que se completam; em Rashomon, versões que se contradizem." },
  { id: "r22", from: f("rashomon"), to: c("narrativa-nao-linear"), label: "deu nome a", nature: "fato", why: "A expressão “efeito Rashomon”, usada em direito e psicologia, vem do filme." },
  { id: "r23", from: f("amnesia"), to: c("memoria"), label: "encena", nature: "fato", why: "A montagem invertida faz o espectador compartilhar a amnésia anterógrada do protagonista." },
  { id: "r24", from: f("vampiros-de-almas"), to: c("guerra-fria"), label: "é lido como alegoria de", nature: "leitura", why: "O filme é lido tanto como alerta anticomunista quanto como crítica ao conformismo do macarthismo." },
  { id: "r25", from: f("sob-o-dominio-do-mal"), to: f("dr-fantastico"), label: "divide a época com", nature: "fato", why: "Lançados com dois anos de diferença, no auge da tensão nuclear: um como thriller, outro como sátira." },
  { id: "r26", from: f("dr-fantastico"), to: f("2001"), label: "precede", nature: "fato", why: "Kubrick passou da bomba ao cosmos: 2001 foi seu filme seguinte." },
  { id: "r27", from: f("metropolis"), to: c("ficcao-cientifica"), label: "fundou um imaginário de", nature: "leitura", why: "A cidade vertical e o robô de Metrópolis estão entre as imagens mais citadas da ficção científica." },
  { id: "r28", from: f("solaris"), to: c("guerra-fria"), label: "foi feito durante", nature: "fato", why: "Produzido pela Mosfilm no auge da corrida espacial, com olhar bem diferente da ficção científica americana." },
  { id: "r29", from: f("nosferatu"), to: f("caligari"), label: "transforma", nature: "leitura", why: "Murnau leva a ameaça do cenário pintado para locações reais: o expressionismo vira luz e ritmo." },
  { id: "r30", from: f("amor-a-flor-da-pele"), to: c("memoria"), label: "filma como", nature: "leitura", why: "Repetições, câmera lenta e música recorrente fazem o filme parecer uma lembrança, não um presente." },
];
