// Plano do curso. Para acrescentar uma aula: crie aulas/aula-04.js (mesmo formato da 01) e inclua o <script> no index.html.
// Nos textos, {palavra} vira inglês clicável com áudio e **texto** vira destaque.
var AULAS = {};
// Tipos de exercício
var M = (q, certa, erradas, porque, ouvir) => ({ k: 'm', q, certa, op: [certa, ...erradas], porque, ouvir });   // múltipla escolha
var G = (q, pt, aceitas, porque) => ({ k: 'g', q, pt, aceitas, porque });                                      // completar
var D = (en, pt, aceitas) => ({ k: 'd', en, pt, aceitas: [en, ...(aceitas || [])] });                          // ditado
var L = (pares) => ({ k: 'l', pares });                                                                       // ligar
var O = (en, pt, porque) => ({ k: 'o', en, pt, porque });                                                      // montar frase

var MODULOS = [
  { t: 'Aquecimento e conversa', s: 'Nível A1. Rever a base, falar de você e fazer perguntas.' },
  { t: 'Pé na estrada', s: 'Nível A1. Aeroporto, hotel, dinheiro e direções.' },
  { t: 'Dia a dia', s: 'Do A1 ao A2. Rotina, comida, vídeos, casa e clima.' },
  { t: 'Contar e planejar', s: 'Nível A2. Pedir ajuda, contar o passado e fazer planos.' }
];

// [título, o que vai aprender, falsos cognatos [inglês, significado, não é]]
// A ordem não muda: o progresso salvo é guardado pelo número da aula.
var PLANO = [
  ['Sons do inglês e saudações', ['Cumprimentar e se despedir em cada hora do dia', 'Responder a “How are you?”', 'Os sons de TH, H e R', 'As palavras de gentileza'], [['push', 'empurrar', 'puxar'], ['exit', 'saída', 'êxito']]],
  ['Quem sou eu: o verbo to be', ['Dizer seu nome e de onde você é', 'Usar I’m e you’re', 'Perguntar com Are you…?', 'Dizer sua profissão ou que é aposentado'], [['college', 'faculdade', 'colégio'], ['educated', 'instruído, com estudo', 'educado']]],
  ['Números, alfabeto e soletrar', ['Contar de 0 a 20', 'Soletrar seu nome', 'Dar seu telefone', 'Dizer a idade'], [['data', 'dados', 'data (dia)'], ['notice', 'aviso; perceber', 'notícia']]],
  ['Família e amigos no WhatsApp', ['He, she, we e they', 'My, your, his, her e o ’s de posse', 'Apresentar alguém e falar de uma foto', 'Escrever mensagens curtas'], [['parents', 'pais (pai e mãe)', 'parentes'], ['sensible', 'sensato', 'sensível']]],
  ['Perguntas essenciais', ['What, where, who, when, why e how', 'Do you…? e respostas curtas', 'Dizer que não entendeu e pedir para repetir', 'Manter a conversa quando falta a palavra'], [['actually', 'na verdade', 'atualmente'], ['library', 'biblioteca', 'livraria']]],
  ['Revisão do módulo 1', ['Rever as aulas 1 a 5', 'Uma apresentação completa sobre você', 'Miniteste do módulo'], [['push, exit, college', 'rever em contexto', '']]],
  ['Aeroporto e imigração', ['Responder às perguntas da imigração', 'This, that, these e those', 'Vocabulário de aeroporto', 'Placas e avisos'], [['customs', 'alfândega', 'costumes'], ['balcony', 'varanda', 'balcão']]],
  ['Horas, datas e números grandes', ['Números até 1.000', 'Dizer as horas', 'Dias, meses e datas', 'In, on e at para tempo'], [['eventually', 'por fim, uma hora ou outra', 'eventualmente'], ['journal', 'diário; revista científica', 'jornal']]],
  ['Dinheiro e compras', ['Perguntar preços: How much…?', 'Comparar: cheaper, bigger, better', 'Cores e tamanhos', 'Pagar em dinheiro ou cartão'], [['fabric', 'tecido', 'fábrica'], ['costume', 'fantasia', 'costume']]],
  ['No hotel', ['Fazer check-in e check-out', 'There is e there are', 'Pedir algo com Can I…? e Could I…?', 'Relatar um problema no quarto'], [['lunch', 'almoço', 'lanche'], ['hazard', 'perigo', 'azar']]],
  ['Transporte e direções', ['Comprar passagem', 'Perguntar como chegar', 'Turn left, go straight', 'Next to, between, across from'], [['assist', 'ajudar', 'assistir'], ['pull', 'puxar', 'pular']]],
  ['Revisão do módulo 2', ['Rever as aulas 7 a 11', 'Simular uma chegada completa: do avião ao hotel', 'Miniteste do módulo'], [['customs, fabric, assist', 'rever em contexto', '']]],
  ['Minha rotina', ['Presente simples: I watch, he watches', 'Dizer não: I don’t, he doesn’t', 'Always, usually, sometimes e never', 'Contar um dia comum'], [['attend', 'comparecer, frequentar', 'atender'], ['resume', 'retomar', 'resumir']]],
  ['Comida e restaurante', ['Pedir com I’d like…', 'Some, any, much e many', 'Ler um cardápio e avisar o que não come', 'Pedir a conta'], [['pasta', 'massa, macarrão', 'pasta'], ['beef', 'carne bovina', 'bife']]],
  ['Vídeos, filmes e música', ['Like, love e hate com -ing', 'Dar opinião: I think…, because…', 'Concordar e discordar com educação', 'Entender frases comuns do YouTube'], [['novel', 'romance (livro)', 'novela'], ['comic', 'cômico; gibi', 'comício']]],
  ['Casa e cidade', ['Cômodos, móveis e lugares da cidade', 'In, on, under e near', 'Comparar lugares: more beautiful than…', 'Descrever onde você mora'], [['mayor', 'prefeito', 'maior'], ['sort', 'tipo; organizar', 'sorte']]],
  ['Clima e roupas', ['Falar do tempo', 'O presente contínuo: It’s raining', 'A diferença entre I wear e I’m wearing', 'Celsius e Fahrenheit'], [['collar', 'gola; coleira', 'colar'], ['legend', 'lenda', 'legenda de filme']]],
  ['Revisão do módulo 3', ['Rever as aulas 13 a 17', 'Contar seu dia do começo ao fim', 'Miniteste do módulo'], [['attend, novel, pasta', 'rever em contexto', '']]],
  ['Pedir e oferecer ajuda', ['Can, can’t e Could you…, please?', 'Oferecer ajuda', 'Falar ao telefone', 'O que fazer quando você trava'], [['support', 'apoiar', 'suportar, aguentar'], ['tax', 'imposto', 'taxa, tarifa']]],
  ['Saúde e emergências', ['Partes do corpo', 'I have a headache', 'Dar conselho com should e have to', 'Na farmácia e pedir socorro'], [['injury', 'ferimento', 'injúria'], ['intoxicated', 'embriagado', 'intoxicado por comida']]],
  ['Ontem: o passado simples', ['Was e were', 'Verbos com -ed e o som do final', 'Yesterday, last week, two days ago', 'Perguntas com Did you…?'], [['assume', 'supor', 'assumir'], ['realize', 'perceber', 'realizar']]],
  ['Contar uma viagem', ['Went, saw, ate, bought', 'First, then, after that', 'Descrever lugares e pessoas', 'Reagir ao que contam'], [['large', 'grande', 'largo'], ['exquisite', 'requintado', 'esquisito']]],
  ['Planos para o futuro', ['Going to e will', 'Convites e combinados', 'I’d like to… e I’d rather…', 'Montar um roteiro em inglês'], [['pretend', 'fingir', 'pretender'], ['appointment', 'hora marcada', 'apontamento']]],
  ['Revisão final e simulado A2', ['Rever o curso inteiro', 'Simulado: ouvir, ler, escrever e conversar', 'O que fazer nos meses seguintes'], [['os 10 mais traiçoeiros', 'revisão geral', '']]]
];
