AULAS[16] = {
  resumo: 'Hoje você mostra a sua casa e a sua cidade: diz o que tem em cada cômodo, onde fica cada coisa e por que o seu bairro é melhor que o dos outros.',
  objetivos: ['Falar dos cômodos, móveis e lugares da cidade', 'Usar in, on, under e near', 'Comparar lugares: more beautiful than', 'Descrever onde você mora'],
  blocos: [
    { t: 'Os cômodos', p: 'Em português, “quarto” vale para tudo. Em inglês, o quarto de dormir é {bedroom}. {Room} é qualquer cômodo.', cmp: [['quarto', 'bedroom'], ['sala', 'living room'], ['banheiro', 'bathroom']],
      ex: [['the living room', 'a sala', 'dâ líving rúm'], ['the kitchen', 'a cozinha', 'dâ kítchen'], ['two bedrooms', 'dois quartos', 'tú bédrumz'], ['a small backyard', 'um quintal pequeno', 'a smól békiard']] },
    { t: 'Os móveis', p: 'Os que mais aparecem na conversa. {Furniture}, mobília, **não tem plural**: nunca “furnitures”.',
      ex: [['a sofa', 'um sofá', 'a sôufa'], ['a table and four chairs', 'uma mesa e quatro cadeiras', 'a têibol énd fór tchérz'], ['a fridge', 'uma geladeira', 'a frídj'], ['a stove', 'um fogão', 'a stôuv'], ['a closet', 'um armário de roupas', 'a clózet']] },
    { t: 'In, on, under, near', p: '{In} é dentro, {on} é em cima, encostado, {under} é embaixo e {near} é perto. O nosso “em” cobre dois deles, por isso a confusão.', cmp: [['na gaveta (dentro)', 'in the drawer'], ['na mesa (em cima)', 'on the table'], ['embaixo da cama', 'under the bed'], ['perto da janela', 'near the window']],
      ex: [['The keys are on the table.', 'As chaves estão na mesa.', 'dâ kíz ar on dâ têibol'], ['The milk is in the fridge.', 'O leite está na geladeira.', 'dâ mílk iz in dâ frídj'], ['My shoes are under the bed.', 'Meus sapatos estão embaixo da cama.', 'mai chúz ar ânder dâ béd']] },
    { t: 'A cidade', p: 'Para descrever o bairro, {there is} e {there are} voltam com tudo.',
      ex: [['There’s a bakery on my street.', 'Tem uma padaria na minha rua.', 'dérz a bêikeri on mai strít'], ['There are two supermarkets nearby.', 'Há dois supermercados por perto.', 'dér ar tú súpermarkets níerbai'], ['the church', 'a igreja', 'dâ tchârtch'], ['the square', 'a praça', 'dâ skuér']] },
    { t: 'Comparar palavras longas', p: 'Palavra curta ganha -er. Palavra **longa** usa {more} na frente: {more beautiful than}. Nunca os dois juntos.', cmp: [['mais tranquilo', 'quieter'], ['mais bonito', 'more beautiful'], ['mais caro', 'more expensive']],
      ex: [['My street is quieter than yours.', 'Minha rua é mais tranquila que a sua.', 'mai strít iz kuáieter dén iórz'], ['The beach is more beautiful in the morning.', 'A praia é mais bonita de manhã.', 'dâ bítch iz mór biútiful in dâ mórning']] },
    { t: 'O melhor de todos', p: 'Para “o mais”, use {the} + -est ou {the most}. O irregular campeão é {the best}, o melhor.', cmp: [['a rua mais antiga', 'the oldest street'], ['a cidade mais bonita', 'the most beautiful city'], ['a melhor padaria', 'the best bakery']],
      ex: [['It’s the best bakery in the city.', 'É a melhor padaria da cidade.', 'its dâ bést bêikeri in dâ síri'], ['This is the oldest church here.', 'Esta é a igreja mais antiga daqui.', 'dis iz dâ ôuldest tchârtch ríer']] }
  ],
  pegadinhas: [
    ['mayor', 'Não é maior, é **prefeito**. Maior é {bigger}.'],
    ['sort', 'Não é sorte, é **tipo** ou **organizar**. Sorte é {luck}.'],
    ['more bigger', 'Um ou outro! Palavra curta: {bigger}. Longa: {more expensive}.'],
    ['in the table', 'Assim as chaves estariam dentro da madeira. Em cima é {on the table}.']
  ],
  dialogos: [
    { t: 'Cadê meus óculos?', falas: [['Paulo', 'I can’t find my glasses.', 'Não acho meus óculos.'], ['Ana', 'Are they on the table?', 'Estão na mesa?'], ['Paulo', 'No. They’re not under the sofa either.', 'Não. Também não estão embaixo do sofá.'], ['Ana', 'Paulo… they’re on your head!', 'Paulo… estão na sua cabeça!'], ['Paulo', 'Oh! The best place in the house.', 'Ah! O melhor lugar da casa.']] },
    { t: 'Como é a sua casa?', falas: [['Kate', 'What’s your home like?', 'Como é a sua casa?'], ['Paulo', 'It’s a small apartment. There are two bedrooms and a big living room.', 'É um apartamento pequeno. Tem dois quartos e uma sala grande.'], ['Kate', 'Is it near the beach?', 'Fica perto da praia?'], ['Paulo', 'Yes! There’s a bakery on my street too.', 'Sim! Tem uma padaria na minha rua também.'], ['Kate', 'That sounds better than my neighborhood!', 'Parece melhor que o meu bairro!']] },
    { t: 'Escolhendo onde ficar (para um dia de treino)', falas: [['Ben', 'The first apartment is cheaper.', 'O primeiro apartamento é mais barato.'], ['Paulo', 'But the second is closer to the subway.', 'Mas o segundo fica mais perto do metrô.'], ['Ben', 'And it’s more modern.', 'E é mais moderno.'], ['Paulo', 'It’s also more expensive. Which is quieter?', 'Também é mais caro. Qual é mais tranquilo?'], ['Ben', 'The first one.', 'O primeiro.']] }
  ],
  ex: [
    G('The keys are ___ the table.', 'As chaves estão na mesa. (em cima)', ['on'], 'Em cima, encostado: {on}.'),
    G('The milk is ___ the fridge.', 'O leite está na geladeira. (dentro)', ['in'], 'Dentro: {in}.'),
    L([['kitchen', 'cozinha'], ['bedroom', 'quarto'], ['backyard', 'quintal'], ['fridge', 'geladeira'], ['closet', 'armário']]),
    M('Onde estão os sapatos?', 'Embaixo da cama', ['Em cima da cama', 'Perto da cama'], '{Under} é embaixo.', 'My shoes are under the bed.'),
    G('This hotel is ___ expensive than that one.', 'Este hotel é mais caro do que aquele.', ['more'], 'Palavra longa: {more expensive}.'),
    M('“Mais bonito” em inglês é…', 'more beautiful', ['beautifuler', 'more beautifuler'], 'Longa usa {more}, sem -er.'),
    O('There are two bedrooms', 'Tem dois quartos.', 'Plural: {there are}.'),
    D('It’s the best bakery in the city', 'É a melhor padaria da cidade'),
    G('It’s the ___ church here. (old)', 'É a igreja mais antiga daqui.', ['oldest'], 'O mais: {the} + {est}.'),
    M('O que tem na rua dele?', 'Uma padaria', ['Uma praça', 'Uma igreja'], '{Bakery} é padaria.', 'There’s a bakery on my street.'),
    O('My street is quieter than yours', 'Minha rua é mais tranquila que a sua.', '{Yours} é a sua, sem repetir a palavra.'),
    M('A pergunta “What’s your home like?” quer saber…', 'como é a sua casa', ['do que você gosta em casa', 'onde fica a sua casa'], '{What is it like?} pede uma descrição.', 'What’s your home like?'),
    D('The keys are on the table', 'As chaves estão na mesa'),
    M('“The mayor lives here.” Quem mora aqui?', 'O prefeito', ['O mais velho', 'O dono'], '{Mayor} é prefeito.', 'The mayor lives here.'),
    G('Is it ___ the beach?', 'Fica perto da praia?', ['near', 'close to'], '{Near} é perto de.'),
    M('Qual está correta?', 'We have new furniture.', ['We have new furnitures.', 'We have a new furnitures.'], '{Furniture} não tem plural.'),
    O('The beach is more beautiful in the morning', 'A praia é mais bonita de manhã.', '{Beautiful} é longa: {more}.'),
    D('There’s a bakery on my street', 'Tem uma padaria na minha rua')
  ],
  conversa: { cena: 'A Maria quer conhecer sua casa e seu bairro por telefone. Descreva, compare com outro lugar e pergunte sobre a casa dela. Não precisa dizer o endereço.', papel: 'You are curious about his home and neighborhood. Ask how many rooms, what is in the living room, what is near his home, and which place he prefers and why (comparatives and superlatives). Never ask for an address or exact location. Share invented details of your own home.', sug: ['It’s a small apartment.', 'There are two bedrooms.', 'There’s a bakery on my street.', 'It’s quieter than downtown.'] },
  final: ['{In} dentro, {on} em cima, {under} embaixo, {near} perto.', 'Curta: {quieter than}. Longa: {more expensive than}.', 'O mais: {the oldest}, {the most beautiful}, {the best}.', '{Mayor} é prefeito e {sort} é tipo ou organizar.'],
  tarefa: ['Dê uma volta pela casa e diga onde estão 8 objetos: {The phone is on the sofa}.', 'Escreva no caderno 5 frases sobre o seu bairro, com {there is} e {there are}.', 'Compare a sua cidade com outra que você conhece, em 3 frases.']
};
