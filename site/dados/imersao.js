// Blocos da rotina: [chave, nome, já faz parte?, ouvir ou ler, falar ou escrever, microtarefa]; cada tipo tem variações que se revezam
var ROTINA = [
  ['manha', 'Manhã', 1, ['Troque o primeiro vídeo do dia por uma aula curta da VOA (o link está em Fontes).', 'Ouça um áudio curto do British Council enquanto toma café.', 'Ponha uma música em inglês e pesque 3 palavras que você conhece.'],
    ['Diga em voz alta: {Today is…}, {It’s sunny}, {I’m going to…}', 'Dê bom dia em inglês para você mesmo e diga como está.', 'Conte 3 coisas que vai fazer hoje: {I’m going to…}'], ['Diga o nome de 5 coisas da cozinha em inglês.', 'Diga as cores da sua roupa em inglês.', 'Conte de 1 a 20 enquanto a água ferve.']],
  ['celular', 'Tempo no celular', 1, ['Veja 1 vídeo de um assunto de que você já gosta, com legenda em inglês.', 'No Instagram, busque {easy English} e veja 2 vídeos curtos.', 'Reveja um vídeo de ontem. Na segunda vez, você entende mais.'],
    ['Mande uma mensagem de WhatsApp em inglês para alguém da família ou para você mesmo.', 'Escreva em inglês um comentário curto sobre um vídeo, nem que seja só no caderno.', 'Grave um áudio de 20 segundos no WhatsApp para você mesmo, em inglês.'], ['Anote 3 palavras que apareceram nos vídeos.', 'Repita em voz alta uma frase do vídeo, 5 vezes.', 'Procure no app 1 palavra que você ouviu hoje.']],
  ['noite', 'Noite', 1, ['Veja 10 minutos de um filme ou série com áudio em inglês e legenda em português.', 'Reveja os mesmos 10 minutos, agora com legenda em inglês.', 'Ouça de novo o diálogo da última aula.'],
    ['Conte seu dia em 3 frases: {Today I went…}, {I saw…}, {I ate…}', 'Diga uma coisa boa do dia: {Today was good because…}', 'Descreva o quarto antes de dormir: {There is…}'], ['Faça as cartas de revisão do dia.', 'Lembre 5 palavras de hoje sem olhar.', 'Diga em inglês o que vai fazer amanhã.']],
  ['fds', 'Fim de semana', 1, ['Veja um filme que você já conhece, em inglês com legenda.', 'Leia um cardápio em inglês na internet e escolha o almoço.', 'Assista a um vídeo sobre um lugar que quer visitar.'],
    ['Faça um diálogo guiado em voz alta, com os dois papéis.', 'Conte uma viagem que você fez, por 2 minutos.', 'Explique em inglês uma receita simples.'], ['Cole etiquetas em inglês em 5 objetos da casa.', 'Escreva a lista de compras em inglês.', 'Descreva uma foto da família: {This is…}, {She’s…}']],
  ['exercicio', 'Exercício', 0, ['Ouça uma aula em áudio enquanto caminha ou se alonga.'], ['Conte as repetições em inglês.'], ['Diga o nome de 5 coisas que vê no caminho.']],
  ['desloc', 'Deslocamento', 0, ['Ouça frases do treino de ouvido no caminho.'], ['Descreva mentalmente a rua: {There is a bank on the left}.'], ['Leia placas e pense na palavra em inglês.']]
];
var DIAIDEAL = [['Manhã', ['Vídeo de 10 min com legenda em inglês', 'Narração interna: 5 min', 'Cartas de revisão']], ['Tarde', ['WhatsApp ou caderno: 5 frases em inglês', 'Instagram ou YouTube em inglês: 20 min', 'Fala sem bloqueio: meia rodada']], ['Noite', ['Filme ou série em inglês: 30 min', 'Uma conversa: diálogo guiado ou com alguém', 'Contar o dia em 3 frases']]];
// [chave, nome, meta, passo, unidade]
var METASDIA = [['exp', 'Ouvir e ler em inglês', 60, 10, 'min'], ['fala', 'Falar em voz alta', 15, 5, 'min'], ['pal', 'Palavras lembradas sem ajuda', 20, 5, ''], ['conv', 'Conversas concluídas', 1, 1, '']];
// Links abertos e conferidos em 26/12/2026
var FONTES = [
  ['VOA Learning English: Let’s Learn English', 'https://learningenglish.voanews.com/p/5644.html', 'Inglês dos Estados Unidos. 52 aulas em vídeo para iniciantes.'],
  ['USA Learns', 'https://www.usalearns.org/', 'Inglês dos Estados Unidos. Curso grátis, com cadastro. A página tem anúncios.'],
  ['British Council: A1 listening', 'https://learnenglish.britishcouncil.org/free-resources/listening/a1', 'Áudios curtos com exercícios. O sotaque costuma ser britânico.']
];
var BUSCAS = [['YouTube', 'easy English conversation for beginners'], ['YouTube', 'slow English travel phrases'], ['Instagram', 'easy English'], ['Instagram', 'American English pronunciation']];
var PAISES = 'Estados Unidos, Canadá, Reino Unido, Irlanda, Austrália, Nova Zelândia, Jamaica e África do Sul. Também é língua oficial, ao lado de outras, na Índia, na Nigéria e nas Filipinas.';
