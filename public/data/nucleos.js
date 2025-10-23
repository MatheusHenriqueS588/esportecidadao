/*
 * nucleos.js
 * Lista oficial com as Coordenadas (lat/lon) dos Polos Esportivos de Indaiatuba.
 * Usado na página nucleos.html para plotar o mapa e calcular distâncias.
 */
const NUCLEOS = [
    { name:"Arena Aldrovandi", address:"Av. Ângelo Berteli Neto, 1000 – Jardim Carlos Aldrovandi, Indaiatuba - SP", phone:"3816-6819", modalities:"Natação, Caratê e Futsal", lat:-23.068736018792375, lon:-47.177417278289795 },
    { name:"Complexo Esportivo Morada do Sol", address:"Rua Ricardo Bergamini, 230 - Jardim Morada do Sol, Indaiatuba - SP", phone:"19-99698-8459", modalities:"Futsal, Basquetebol e Natação", lat:-23.12042003401736, lon:-47.22743511199952 },
    { name:"Campo do Oliveira Camargo", address:"Rua Manoel F. Ribeiro Garcia, s/nº - Jardim Oliveira Camargo, Indaiatuba - SP", phone:"", modalities:"Futebol", lat:-23.112915884618257, lon:-47.20374584197998 },
    { name:"Campo do São Conrado", address:"Rua José de Campos, 1091 - Jardim São Conrado, Indaiatuba - SP", phone:"", modalities:"Futebol e Beisebol", lat:-23.122077698802055, lon:-47.24446177482606 },
    { name:"Centro de Ginástica", address:"Rua Nicarágua, 240 – Parque Boa Esperança, Indaiatuba - SP", phone:"3816-6892", modalities:"Ginástica Artística, Ginástica de Trampolim, Judô e Taekwondo", lat:-23.09234445606135, lon:-47.20372742782764 },
    { name:"Centro Esportivo Califórnia", address:"Rua Ema Mantoanelli Tachinardi, 501 - Jardim Califórnia, Indaiatuba - SP", phone:"3835-3765", modalities:"Natação", lat:-23.108480295967247, lon:-47.21418499946595 },
    { name:"Centro Esportivo do Trabalhador", address:"Av. Conceição, 1885 – Cidade Nova, Indaiatuba - SP", phone:"3894-3604 / 3894-3015", modalities:"Futebol, Atletismo, Natação, Futsal, Handebol, Voleibol e Basquetebol", lat:-23.077369, lon:-47.200676 },
    { name:"Praça de Esportes Rodrigo Colli Badin", address:"Rua Helena Tomasi, 53 - Jardim Rêmulo Zoppi, Indaiatuba - SP", phone:"3816-5921", modalities:"Natação e Futebol", lat:-23.09779323027309, lon:-47.22366623586336 },
    { name:"Centro de Lutas João Pioli", address:"Rua Antônio Magnusson, 640 – Jardim Morada do Sol, Indaiatuba - SP", phone:"", modalities:"Capoeira, Judô, Taekwondo e Jiu Jitsu", lat:-23.109649647799728, lon:-47.23821759223939 },
    { name:"Parque Corolla", address:"Rua Serafim Gilberto Candello, s/nº - Jardim Morada do Sol, Indaiatuba - SP", phone:"3936-3301", modalities:"Futsal, Voleibol, Natação, Jiu-Jitsu e Caratê", lat:-23.130094389760806, lon:-47.241527438163764 },
    { name:"Polo Esportivo Claudio Urbini de Freitas – Antiga Quadra 23", address:"Rua Antônio Brunetti, 151 Praça Darcy Barnabé – Jardim Morada do Sol, Indaiatuba - SP", phone:"3894-5763", modalities:"Ginástica Rítmica, Ginástica Artística e Ginástica de Trampolim", lat:-23.115422248108, lon:-47.23470926284791 },
    { name:"Quadra de Tênis do Parque Temático", address:"Av. Engenheiro Fábio Roberto Barnabé, s/nº - Indaiatuba - SP", phone:"", modalities:"Tênis de Campo", lat:-23.103570906636936, lon:-47.22948050874855},
    { name:"SESI", address:"Av. Francisco de Paula Leite, 2701 – Jardim Califórnia, Indaiatuba - SP", phone:"3825-4650", modalities:"Futebol, Atletismo, Tênis e Beisebol", lat:-23.115812013028677, lon:-47.22207069396973 },
    { name:"CRAS V", address:"Rua Lourenço Martins do Amaral, 241 – Jardim Brasil, Indaiatuba - SP", phone:"3825-2065", modalities:"Futebol", lat:-23.062457666044523, lon:-47.137675969149406 },
    { name:"Pista de BMX (Bicicross)", address:"Av. Eng. Fábio Roberto Barnabé, s/nº - Jardim Esplanada, Indaiatuba - SP", phone:"", modalities:"Bicicross", lat:-23.09140565, lon:-47.22532146783908 },
    { name:"Educando para Vida", address:"Rua Compositor João Canova, 273 – Jardim Lauro Bueno, Indaiatuba - SP", phone:"3834-1697", modalities:"Voleibol e Futsal", lat:-23.102894896948015, lon:-47.237294912338264 },
    { name:"CEU – Centro de Esportes e Artes Unificados", address:"Rua Jordalino Pietrobom, 1300 Jardim São Conrado, Indaiatuba - SP", phone:"3936-5521 / 3935-9267", modalities:"Futsal", lat:-23.11962079546544, lon:-47.24640369415284 },
    { name:"Espaço de Lazer Antônio Bicudo de Almeida - Campo do Jardim Paulistano", address:"Rua Martinho Lutero, s/nº - Jardim Paulistano, Indaiatuba - SP", phone:"", modalities:"Futebol", lat:-23.129132412139892, lon:-47.24715471267701 },
    { name:"Centro Esportivo do Parque Campo Bonito \"Antonio Trinca\"", address:"Av. Ottillia Ferraz de Camargo, 733 - Parque Campo Bonito, Indaiatuba - SP", phone:"3936-1466", modalities:"Capoeira, Futsal, Jiu-Jitsu, Natação e Voleibol", lat:-23.09551312990536, lon:-47.27563977241516 },
    { name:"Complexo Esportivo da CECAP", address:"Rua Soldado João Carlos de Oliveira Junior, 1587 - Conj. Hab. Brigadeiro Faria Lima, Indaiatuba - SP", phone:"", modalities:"Handebol, Jiu-Jitsu, Natação e Voleibol", lat:-23.107192516976546, lon:-47.22370147705079},
    { name:"Ginásio do Primavera", address:"Rua 24 de Maio, 2001 - Vila Furlan, Indaiatuba - SP", phone:"", modalities:"Ginástica Rítmica", lat:-23.089256073949702, lon:-47.20574140548707 },
    { name:"Skate Parque Ecológico", address:"Av. Engenheiro Fábio Roberto Barnabé, s/nº - Jardim Esplanada, Indaiatuba - SP", phone:"(19) 9.8966-8878", modalities:"Skate", lat:-23.08867430486418, lon:-47.22556506392287}
];