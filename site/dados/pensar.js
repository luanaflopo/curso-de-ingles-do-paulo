// Desenhos em 48x48: a azul, b verde, c terracota, d creme, n só contorno
var DES = (() => { const a = 'fill="#a9c0c9"', b = 'fill="#a3ae86"', c = 'fill="#c07a50"', d = 'fill="#fbf1df"', n = 'fill="none"';
  return {
    cup: `<path ${a} d="M9 16H33V28Q33 39 23 39H19Q9 39 9 28Z"/><path ${n} d="M33 20H37Q42 20 42 25T33 31M16 11Q14 8 16 5M25 11Q23 8 25 5"/>`,
    key: `<circle ${c} cx="14" cy="24" r="9"/><circle ${d} cx="12" cy="24" r="3"/><path ${n} d="M23 24H43M37 24V31M42 24V30"/>`,
    phone: `<rect ${a} x="14" y="4" width="20" height="40" rx="4"/><rect ${d} x="17" y="9" width="14" height="26"/><circle cx="24" cy="39.500" r="1.800" fill="#4a3a28"/>`,
    chair: `<path ${c} d="M13 5H18V26H13Z"/><path ${c} d="M13 24H36V30H13Z"/><path ${n} d="M15 30V44M34 30V44"/>`,
    table: `<path ${c} d="M4 16H44V22H4Z"/><path ${n} d="M10 22V42M38 22V42"/>`,
    bed: `<path ${c} d="M4 12H8V40H4ZM40 24H44V40H40Z"/><rect ${a} x="8" y="25" width="32" height="10" rx="2"/><rect ${d} x="9" y="19" width="12" height="7" rx="3"/>`,
    door: `<rect ${c} x="12" y="4" width="24" height="40"/><rect ${n} x="16" y="9" width="16" height="12"/><circle cx="32" cy="27" r="2" fill="#4a3a28"/>`,
    window: `<rect ${a} x="8" y="7" width="32" height="32"/><path ${n} d="M24 7V39M8 23H40"/><path ${c} d="M5 39H43V43H5Z"/>`,
    book: `<path ${a} d="M24 12Q15 7 5 10V38Q15 35 24 40Z"/><path ${b} d="M24 12Q33 7 43 10V38Q33 35 24 40Z"/><path ${n} d="M10 17Q15 16 19 18M10 23Q15 22 19 24M29 18Q33 16 38 17M29 24Q33 22 38 23"/>`,
    glasses: `<circle ${d} cx="13" cy="26" r="8.500"/><circle ${d} cx="35" cy="26" r="8.500"/><path ${n} d="M21.500 25Q24 22 26.500 25M4.500 25L8 14M43.500 25L40 14"/>`,
    clock: `<circle ${d} cx="24" cy="24" r="19"/><path ${n} d="M24 12V24L32 29M24 6V8M42 24H40M24 42V40M6 24H8"/>`,
    umbrella: `<path ${c} d="M4 25Q6 7 24 7T44 25Q38 20 34 25 29 20 24 25 19 20 14 25 9 20 4 25Z"/><path ${n} d="M24 25V38Q24 43 29 42T32 37"/>`,
    hat: `<path ${c} d="M14 30V16Q14 10 24 10T34 16V30Z"/><ellipse ${c} cx="24" cy="32" rx="20" ry="5"/><path fill="#4a3a28" d="M14 25H34V29H14Z"/>`,
    shoe: `<path ${c} d="M6 16H18L22 25Q34 27 41 31Q43 33 43 37H6Z"/><path fill="#4a3a28" d="M5 37H44V41H5Z"/><path ${n} d="M20 22L25 20M23 26L28 23"/>`,
    car: `<path ${a} d="M4 32V25Q4 23 7 23L12 14Q13 12 16 12H30Q33 12 34 14L39 23Q44 24 44 27V32Z"/><path ${d} d="M15 22L18 16H23V22ZM26 22V16H30L33 22Z"/><circle fill="#4a3a28" cx="13" cy="33" r="5"/><circle fill="#4a3a28" cx="35" cy="33" r="5"/>`,
    tree: `<path ${c} d="M21 28H27V44H21Z"/><path ${b} d="M24 4Q38 5 37 17 43 30 24 31 5 30 11 17 10 5 24 4Z"/>`,
    dog: `<path ${c} d="M8 20L6 12 13 14Q22 12 22 21L36 22Q42 21 42 13 46 24 39 27V42H34V32H20V42H15V30Q8 29 8 20Z"/><circle cx="13" cy="19" r="1.500" fill="#4a3a28"/>`,
    fish: `<path ${a} d="M4 24Q16 9 32 22L43 14V34L32 26Q16 39 4 24Z"/><circle cx="12" cy="22" r="1.700" fill="#4a3a28"/><path ${n} d="M20 18Q23 24 20 30"/>`,
    sun: `<circle fill="#e0b04a" cx="24" cy="24" r="10"/><path ${n} d="M24 4V10M24 38V44M4 24H10M38 24H44M10 10L14 14M34 34L38 38M38 10L34 14M14 34L10 38"/>`,
    rain: `<path ${a} d="M13 27Q4 27 5 19T14 13Q17 5 26 7T35 14Q44 14 43 21T35 27Z"/><path ${n} d="M14 32L11 39M22 32L19 41M30 32L27 39M37 32L34 41"/>`
  };
})();
// [desenho, respostas aceitas; a primeira é o modelo]
var OBJETOS = [
  ['cup', ['a cup', 'a coffee cup', 'a cup of coffee', 'coffee', 'a mug', 'a cup of tea', 'tea']], ['key', ['a key']], ['phone', ['a phone', 'a cell phone', 'a smartphone', 'a cellphone', 'a mobile phone', 'a mobile']],
  ['chair', ['a chair']], ['table', ['a table', 'a desk']], ['bed', ['a bed']], ['door', ['a door']], ['window', ['a window']],
  ['book', ['a book', 'an open book']], ['glasses', ['glasses', 'my glasses', 'eyeglasses', 'a pair of glasses']], ['clock', ['a clock']], ['umbrella', ['an umbrella', 'a umbrella']],
  ['hat', ['a hat']], ['shoe', ['a shoe', 'shoes', 'a sneaker']], ['car', ['a car']], ['tree', ['a tree']], ['dog', ['a dog']], ['fish', ['a fish']],
  ['sun', ['It’s sunny', 'the sun', 'sun', 'sunny', 'a sun', 'it’s hot', 'hot', 'it’s a sunny day']], ['rain', ['It’s raining', 'rain', 'the rain', 'raining', 'it’s rainy', 'rainy', 'a cloud', 'it rains']]
];
// Cenas em 96x64: P desenha a cabeça
var ACOES = (() => { const H = (x, y) => `<circle cx="${x}" cy="${y}" r="6.500" fill="#fbf1df"/>`, c = 'fill="#c07a50"', a = 'fill="#a9c0c9"', b = 'fill="#a3ae86"';
  return [
    ['sleeping', 'He’s sleeping.', `<path ${c} d="M8 26H12V56H8ZM84 40H88V56H84Z"/><rect ${a} x="12" y="40" width="72" height="11" rx="3"/>${H(24, 33)}<path ${b} d="M32 40Q36 29 50 31T82 40Z"/><path fill="none" d="M38 20H45L38 27H45M50 9H59L50 18H59"/>`],
    ['reading', 'He’s reading a book.', `${H(48, 13)}<path fill="none" d="M48 20V44M48 27L37 34 42 37M48 27L59 34 54 37M48 44L40 60M48 44L56 60"/><path ${a} d="M48 34L37 30V41L48 45 59 41V30Z"/><path fill="none" d="M48 34V45"/>`],
    ['drinking', 'He’s drinking coffee.', `${H(42, 14)}<path fill="none" d="M42 21V44M42 27L32 36 38 44M42 27L56 31 53 20M42 44L35 60M42 44L50 60"/><path ${c} d="M49 10H59V20H51Q49 20 49 18Z"/><path fill="none" d="M59 12Q64 14 59 18"/>`],
    ['walking|running', 'He’s walking.', `${H(46, 13)}<path fill="none" d="M46 20L45 40M45 26L35 35M45 26L57 33M45 40L34 48 30 59M45 40L55 49 60 59"/><path fill="none" d="M12 61H84"/>`],
    ['eating', 'He’s eating.', `${H(34, 17)}<path fill="none" d="M34 24V46M34 30L48 32 42 21M34 46H46V60M34 46V60"/><path ${c} d="M52 40H90V44H52Z"/><path fill="none" d="M72 44V60"/><path ${a} d="M60 34H82Q80 40 71 40T60 34Z"/><path fill="none" d="M44 22L40 17"/>`],
    ['talking|calling|speaking', 'He’s talking on the phone.', `${H(44, 15)}<path fill="none" d="M44 22V44M44 28L33 38M44 28L56 28 53 17M44 44L37 60M44 44L51 60"/><rect ${a} x="50" y="7" width="6" height="13" rx="2"/><path fill="none" d="M62 8Q66 13 62 18M68 5Q74 13 68 21"/>`],
    ['watching', 'He’s watching TV.', `${H(24, 20)}<path fill="none" d="M24 27V44H38V58M24 34L36 38"/><path ${c} d="M12 26H17V48H36V52H12Z"/><rect ${a} x="60" y="16" width="30" height="22" rx="2"/><path ${b} d="M71 23V31L79 27Z"/><path fill="none" d="M75 38V46M66 47H84M66 47V58M84 47V58"/>`],
    ['swimming', 'He’s swimming.', `${H(34, 27)}<path fill="none" d="M41 32L68 38M46 33L54 18 64 24"/><path ${a} d="M4 40Q12 34 20 40T36 40 52 40 68 40 84 40 92 40V60H4Z"/><path fill="none" d="M12 50Q18 46 24 50T36 50M54 52Q60 48 66 52T78 52"/>`]
  ];
})();
var PENSAMENTOS = [
  ['Where are you now?', 'I’m in…'], ['What can you see?', 'I can see…'], ['How do you feel today?', 'I feel…'], ['What day is it?', 'It’s…'], ['What’s the weather like?', 'It’s…'],
  ['What do you want to eat?', 'I want…'], ['What did you do this morning?', 'I…'], ['Who do you want to call?', 'I want to call…'], ['What are you going to do tonight?', 'I’m going to…'], ['What color is your shirt?', 'It’s…'],
  ['What’s on your table?', 'There is…'], ['What makes you happy?', '… makes me happy.'], ['What do you do every day?', 'I…  every day.'], ['What video did you like this week?', 'I liked a video about…'], ['Where do you want to travel?', 'I want to go to…']
];
var NARRAR = ['I’m in the kitchen.', 'I’m making coffee.', 'The water is hot.', 'I’m sitting on the sofa.', 'I’m looking at my phone.', 'I need my glasses.', 'It’s hot today.', 'I’m opening the window.', 'Now I’m washing the dishes.', 'I’m going to rest.'];
