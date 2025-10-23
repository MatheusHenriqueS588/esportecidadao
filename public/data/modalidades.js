/*
 * modalidades.js
 * Lista e Descrição das 21 Modalidades do Esporte Cidadão de Indaiatuba.
 * Usado na página modalidades.html e nos formulários de inscrição.
 */
const MODALIDADES = [
    { id: 1, nome: "Atletismo", descricao: "Engloba provas de corrida, saltos e lançamentos. É a base de todos os esportes, desenvolvendo velocidade, resistência e coordenação motora fundamental para crianças e adolescentes.", imagem: "imgs/modalidades/atletismo.jpg" },
    { id: 2, nome: "Basquetebol", descricao: "Esporte coletivo que visa desenvolver o trabalho em equipe, agilidade, coordenação e raciocínio rápido. Enfatiza o drible, passe e arremesso em quadra.", imagem: "imgs/modalidades/basquetebol.jpg" },
    { id: 3, nome: "Bicicross (BMX)", descricao: "Modalidade radical que consiste em corridas em pistas de terra com obstáculos e saltos. Foca no equilíbrio, na força explosiva e na superação de limites em um ambiente seguro.", imagem: "imgs/modalidades/bicicross.jpg" },
    { id: 4, nome: "Capoeira", descricao: "Expressão cultural e arte marcial brasileira que combina luta, dança e música. Trabalha flexibilidade, ritmo, força e a história cultural do Brasil.", imagem: "imgs/modalidades/capoeira.jpg" },
    { id: 5, nome: "Caratê", descricao: "Arte marcial que treina técnicas de defesa pessoal e ataque (socos, chutes, bloqueios). Promove disciplina, respeito, foco mental e condicionamento físico.", imagem: "imgs/modalidades/karate.jpg" },
    { id: 6, nome: "Futebol", descricao: "O esporte mais popular, focado em táticas de jogo, controle de bola, passe e finalização. Essencial para o espírito de equipe, liderança e resistência cardiovascular.", imagem: "imgs/modalidades/futebol.jpg" },
    { id: 7, nome: "Futsal", descricao: "Versão indoor do futebol, jogado em quadra e com menos participantes. Exige reflexos mais rápidos, passes curtos e maior agilidade em espaços reduzidos.", imagem: "imgs/modalidades/futsal.jpg" },
    { id: 8, nome: "Ginástica Artística", descricao: "Esporte que envolve sequências de movimentos sincronizados de força, flexibilidade e equilíbrio em aparelhos (solo, barra, argolas). Desenvolve graça e domínio corporal.", imagem: "imgs/modalidades/ginastica-artistica.jpg" },
    { id: 9, nome: "Ginástica Rítmica", descricao: "Combina balé e dança com a manipulação de aparelhos como arco, bola, fita, corda e maças. Foca na coordenação, musicalidade e expressão artística.", imagem: "imgs/modalidades/ginastica-ritmica.jpg" },
    { id: 10, nome: "Ginástica de Trampolim", descricao: "Realização de acrobacias e saltos em um trampolim. Desenvolve a percepção espacial, coordenação aérea e força muscular do core.", imagem: "imgs/modalidades/ginastica-trampolim.jpg" },
    { id: 11, nome: "Handebol", descricao: "Esporte coletivo jogado com as mãos, onde o objetivo é marcar gols. Promove velocidade, visão de jogo, comunicação e arremessos precisos.", imagem: "imgs/modalidades/handebol.jpg" },
    { id: 12, nome: "Jiu-Jitsu", descricao: "Arte marcial japonesa focada em técnicas de luta de chão e imobilização. Ensina autodefesa, controle e paciência, usando a força do adversário contra ele.", imagem: "imgs/modalidades/jiu-jitsu.jpg" },
    { id: 13, nome: "Judô", descricao: "Arte marcial que enfatiza o uso do equilíbrio e técnicas de queda. Focado no desenvolvimento moral, disciplina e no princípio do máximo de eficácia com mínimo esforço.", imagem: "imgs/modalidades/judo.jpg" },
    { id: 14, nome: "Natação", descricao: "Exercício completo que trabalha todos os grupos musculares. Essencial para o desenvolvimento da capacidade cardiorrespiratória e sobrevivência aquática.", imagem: "imgs/modalidades/natacao.jpg" },
    { id: 15, nome: "Skate", descricao: "Esporte de ação que exige equilíbrio, coordenação motora e criatividade para realizar manobras. Promove a persistência e a cultura urbana.", imagem: "imgs/modalidades/skate.jpg" },
    { id: 16, nome: "Taekwondo", descricao: "Arte marcial coreana conhecida pela variedade e beleza de seus chutes. Promove flexibilidade, força nas pernas e autoconfiança.", imagem: "imgs/modalidades/taekwondo.jpg" },
    { id: 17, nome: "Tênis", descricao: "Esporte individual que desenvolve agilidade, coordenação olho-mão e estratégia. Jogado com raquetes, é focado em golpes de precisão.", imagem: "imgs/modalidades/tenis.jpg" },
    { id: 18, nome: "Voleibol", descricao: "Esporte coletivo que exige saltos, reflexos rápidos e comunicação. Envolve saques, passes, levantamentos e ataques acima da rede.", imagem: "imgs/modalidades/voleibol.jpg" },
    { id: 19, nome: "Beisebol", descricao: "Esporte de campo e taco que desenvolve força, precisão e estratégia. Focado em rebatidas, arremessos e corridas entre bases.", imagem: "imgs/modalidades/beisebol.jpg" },
    { id: 20, nome: "Tênis de Mesa", descricao: "Conhecido como pingue-pongue, é um esporte de raquete rápido que exige grande concentração, reflexos e coordenação motora fina.", imagem: "imgs/modalidades/tenis-de-mesa.jpg" },
    { id: 21, nome: "Esgrima", descricao: "Arte marcial moderna de combate com armas brancas (florete, espada e sabre). Desenvolve disciplina, rapidez de raciocínio e precisão dos movimentos.", imagem: "imgs/modalidades/esgrima.jpg" }
];