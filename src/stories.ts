import { Episode } from './types';

/**
 * EPISÓDIO 1: ALEXANDRIA - ZONA SEGURA EM CHAMAS
 * Estrutura: Setup -> Escalada -> Ponto Sem Retorno -> Clímax -> Consequências
 */
export const EPISODE_ALEXANDRIA: Episode = {
  id: 'alexandria',
  titulo: 'Zona Segura em Chamas',
  descricao: 'Os muros de Alexandria caíram. Rick precisa liderar o grupo em meio a uma horda interminável e traições internas.',
  startNodeId: 'alex_setup_1',
  characters: [
    { id: 'rick', name: 'Rick Grimes', status: 'alive', description: 'O líder relutante de Alexandria.' },
    { id: 'michonne', name: 'Michonne', status: 'alive', description: 'Guerreira habilidosa e braço direito de Rick.' },
    { id: 'ron', name: 'Ron Anderson', status: 'alive', description: 'Filho mais velho de Jessie, traumatizado pelo novo mundo.' },
    { id: 'jessie', name: 'Jessie Anderson', status: 'alive', description: 'Mãe protetora tentando manter sua família unida.' },
    { id: 'sam', name: 'Sam Anderson', status: 'alive', description: 'Filho mais novo de Jessie, aterrorizado pelos mortos.' },
    { id: 'nicholas', name: 'Nicholas', status: 'alive', description: 'Um sobrevivente covarde cujas ações colocam todos em risco.' },
    { id: 'gabriel', name: 'Padre Gabriel', status: 'alive', description: 'Um homem de fé buscando redenção por seu passado.' },
    { id: 'denise', name: 'Denise Cloyd', status: 'alive', description: 'A única médica restante em Alexandria.' }
  ],
  nodes: [
    // --- SETUP (1-10) ---
    {
      id: 'alex_setup_1',
      chapterTitle: 'O Muro Caiu',
      chapterNumber: 1,
      timer: 10,
      isCritical: true,
      defaultNextNodeId: 'alex_setup_2_panic',
      texto: 'O estrondo do muro de metal colapsando ainda ecoa nos seus ouvidos. A poeira sobe, misturando-se ao cheiro de carne podre. Rick Grimes está no centro da praça, a mão trêmula segurando o cabo da Colt. À sua frente, o caos. Michonne está sendo empurrada contra uma parede por três errantes. Do outro lado, o jovem Ron, filho de Jessie, está paralisado de terror enquanto a horda avança.',
      choices: [
        { rotulo: 'Salvar Michonne', nextNodeId: 'alex_setup_2_michonne', relationshipFeedback: 'Michonne vê que você prioriza os seus, mas Ron viu sua hesitação.', addVars: { relacao_michonne: 2, moral: -1, coragem: 1 } },
        { rotulo: 'Resgatar Ron', nextNodeId: 'alex_setup_2_ron', relationshipFeedback: 'Ron está em choque, mas Jessie nunca esquecerá isso.', addVars: { moral: 2, relacao_grupo: 1, coragem: 1 } },
        { rotulo: 'Gritar ordens e atirar', nextNodeId: 'alex_setup_2_panic', addVars: { coragem: 1, risco: 1 } }
      ]
    },
    {
      id: 'alex_setup_2_michonne',
      texto: 'Você corta a distância e enterra sua machadinha no crânio do primeiro morto. Michonne decapita os outros dois com um movimento fluido da katana. "Rick! Ron!", ela grita. Você olha para trás. Ron desapareceu na fumaça, mas os gritos dele ainda podem ser ouvidos vindos da garagem dos Anderson.',
      choices: [
        { rotulo: 'Correr para a garagem', nextNodeId: 'alex_setup_3_garagem', addVars: { coragem: 1 } },
        { rotulo: 'Recuar para a casa principal', nextNodeId: 'alex_setup_3_casa', addVars: { risco: -1 } }
      ]
    },
    {
      id: 'alex_setup_2_ron',
      texto: 'Você agarra Ron pelo colarinho e o joga para dentro de uma varanda segura. Ele está pálido, os olhos arregalados. Michonne consegue se livrar dos errantes, mas sofre um corte profundo no braço ao usar sua katana como escudo. "Eu estou bem, Rick! Vá!", ela mente, a dor evidente em seu rosto.',
      choices: [
        { rotulo: 'Ajudar Michonne agora', nextNodeId: 'alex_setup_3_ajuda_michonne', addVars: { moral: 1, relacao_michonne: 1 } },
        { rotulo: 'Garantir que Ron entre na casa', nextNodeId: 'alex_setup_3_casa', addVars: { moral: 1 } }
      ]
    },
    {
      id: 'alex_setup_2_panic',
      texto: 'Seus tiros derrubam os errantes mais próximos, mas o barulho atrai centenas de outros. O pânico se espalha como fogo. Alexandria não é mais segura. Você vê Nicholas correndo em direção ao arsenal, o rosto transfigurado pelo medo egoísta.',
      choices: [
        { rotulo: 'Perseguir Nicholas', nextNodeId: 'alex_setup_3_nicholas', addVars: { risco: 1, coragem: 1 } },
        { rotulo: 'Reagrupar com Michonne', nextNodeId: 'alex_setup_2_michonne' }
      ]
    },
    {
      id: 'alex_setup_3_garagem',
      texto: 'A garagem está escura. Ron está encolhido atrás de um carro velho. "Eles vão nos matar, não vão?", ele sussurra. O som de unhas arranhando o metal da porta da garagem é ensurdecedor.',
      choices: [
        { rotulo: 'Ser honesto e duro', nextNodeId: 'alex_setup_4_duro', addVars: { moral: -1, coragem: 1 } },
        { rotulo: 'Dar esperança falsa', nextNodeId: 'alex_setup_4_esperanca', addVars: { moral: 1 } },
        { rotulo: 'Apenas mandá-lo calar a boca', nextNodeId: 'alex_setup_4_silencio', addVars: { moral: -2 } }
      ]
    },
    {
      id: 'alex_setup_3_casa',
      texto: 'Você entra na casa principal. Jessie e Sam estão lá, abraçados. O silêncio lá dentro é um contraste brutal com o inferno lá fora. "Rick, onde está o Ron?", Jessie pergunta, a voz falhando.',
      choices: [
        { rotulo: 'Dizer que ele está seguro', nextNodeId: 'alex_setup_4_mentira', addVars: { moral: -1 } },
        { rotulo: 'Dizer que vai buscá-lo', nextNodeId: 'alex_setup_3_garagem', addVars: { coragem: 1 } }
      ]
    },
    {
      id: 'alex_setup_3_ajuda_michonne',
      texto: 'Você rasga uma tira da sua camisa e amarra no braço dela. "Obrigada, Rick. Mas Nicholas... ele foi para o arsenal. Se ele pegar as armas e fugir, estamos mortos."',
      choices: [
        { rotulo: 'Ir atrás de Nicholas', nextNodeId: 'alex_setup_3_nicholas', addVars: { coragem: 1 } },
        { rotulo: 'Priorizar a defesa da casa', nextNodeId: 'alex_setup_3_casa' }
      ]
    },
    {
      id: 'alex_setup_3_nicholas',
      isCritical: true,
      texto: 'Você encontra Nicholas tentando abrir a porta do arsenal com um pé de cabra. Ele se vira, apontando uma pistola trêmula para você. "Eu não vou morrer aqui, Rick! Eu vou levar o que é meu e sair!"',
      choices: [
        { rotulo: 'Tentar acalmá-lo', nextNodeId: 'alex_setup_4_calma', addVars: { moral: 1 } },
        { rotulo: 'Desarmá-lo à força', nextNodeId: 'alex_setup_4_desarmar', addVars: { coragem: 1, risco: 1 } },
        { rotulo: 'Atirar para matar', nextNodeId: 'alex_setup_4_executar', addVars: { moral: -3, coragem: 1 } }
      ]
    },
    {
      id: 'alex_setup_4_duro',
      texto: '"Se você não segurar essa arma e lutar, sim, eles vão", você diz friamente. Ron limpa as lágrimas e aperta o cabo da faca. Ele parece ter envelhecido dez anos em um segundo.',
      choices: [
        { rotulo: 'Sair da garagem', nextNodeId: 'alex_esc_1_ruas' }
      ]
    },
    {
      id: 'alex_setup_4_esperanca',
      texto: '"Ninguém vai morrer hoje, Ron. Eu prometo", você diz, embora saiba que é uma mentira. Ele acena, mas o medo ainda está lá, profundo.',
      choices: [
        { rotulo: 'Sair da garagem', nextNodeId: 'alex_esc_1_ruas' }
      ]
    },
    {
      id: 'alex_setup_4_silencio',
      texto: '"Cale a boca, Ron! Agora não é hora de chorar!", você rosna. O garoto se encolhe, mas o silêncio ajuda a não atrair mais mortos. Você o puxa pelo braço.',
      choices: [
        { rotulo: 'Sair da garagem', nextNodeId: 'alex_esc_1_ruas' }
      ]
    },
    {
      id: 'alex_setup_4_mentira',
      texto: '"Ele está seguro, Jessie. Eu o vi entrar em uma das casas", você mente para acalmá-la. Ela suspira de alívio, mas você sabe que precisa encontrá-lo logo.',
      choices: [
        { rotulo: 'Sair para as ruas', nextNodeId: 'alex_esc_1_ruas' }
      ]
    },
    {
      id: 'alex_setup_4_calma',
      texto: '"Nicholas, abaixe isso. Todos estamos com medo, mas fugir sozinho é suicídio", você diz com calma. Ele hesita, a arma tremendo, mas finalmente a abaixa.',
      choices: [
        { rotulo: 'Seguir para as ruas', nextNodeId: 'alex_esc_1_ruas' }
      ]
    },
    {
      id: 'alex_setup_4_desarmar',
      texto: 'Você avança rápido, torcendo o pulso de Nicholas. A arma cai no chão com um baque surdo. "Fique aqui se quiser morrer, mas as armas ficam com a gente", você diz.',
      choices: [
        { rotulo: 'Seguir para as ruas', nextNodeId: 'alex_esc_1_ruas' }
      ]
    },
    {
      id: 'alex_setup_4_executar',
      texto: 'Você não hesita. Um único tiro atinge Nicholas no peito. Ele cai sem dizer uma palavra. Você pega a mochila de suprimentos e as armas. O mundo é dos vivos agora.',
      choices: [
        { rotulo: 'Seguir para as ruas', nextNodeId: 'alex_esc_1_ruas', killCharacter: ['nicholas'] }
      ]
    },

    // --- ESCALADA (11-30) ---
    {
      id: 'alex_esc_1_ruas',
      chapterTitle: 'Escalada do Terror',
      chapterNumber: 2,
      texto: 'As ruas de Alexandria tornaram-se um labirinto de tripas e sangue. Você vê Gabriel tentando levar um grupo de idosos para a igreja, mas eles estão cercados. Ao mesmo tempo, fumaça começa a sair da enfermaria. Denise está lá dentro.',
      choices: [
        { rotulo: 'Ajudar Gabriel', nextNodeId: 'alex_esc_2_gabriel', relationshipFeedback: 'Gabriel vê sua fé em ação.', addVars: { moral: 2, relacao_grupo: 1 } },
        { rotulo: 'Correr para a enfermaria', nextNodeId: 'alex_esc_2_enfermaria', addVars: { moral: 1, risco: 1 } },
        { rotulo: 'Ignorar ambos e buscar armas', nextNodeId: 'alex_esc_2_armas', addVars: { coragem: 1, moral: -2 } }
      ]
    },
    {
      id: 'alex_esc_2_gabriel',
      texto: 'Você e Ron abrem caminho a golpes de machado. Gabriel olha para você com gratidão. "Deus te enviou, Rick!". Mas um dos idosos entra em pânico e corre para a horda.',
      choices: [
        { rotulo: 'Tentar salvá-lo', nextNodeId: 'alex_esc_3_falha', addVars: { risco: 2, moral: 1 } },
        { rotulo: 'Deixá-lo ir e salvar o resto', nextNodeId: 'alex_esc_3_sobrevivencia', addVars: { moral: -1, risco: -1 } }
      ]
    },
    {
      id: 'alex_esc_2_enfermaria',
      texto: 'A enfermaria está em chamas. Denise está tentando mover um paciente inconsciente. "Rick! O oxigênio! Vai explodir!", ela grita. O fogo está lambendo as prateleiras de remédios raros.',
      choices: [
        { rotulo: 'Salvar o paciente', nextNodeId: 'alex_esc_3_paciente', addVars: { moral: 2 } },
        { rotulo: 'Salvar os remédios', nextNodeId: 'alex_esc_3_remedios', addVars: { moral: -1, informacao: 2 } },
        { rotulo: 'Tirar Denise de lá', nextNodeId: 'alex_esc_3_denise', addVars: { moral: 1, relacao_grupo: 1 } }
      ]
    },
    {
      id: 'alex_esc_2_armas',
      texto: 'Você entra no arsenal. Nicholas está morto no chão, o crânio esmagado. Não por errantes. Alguém o matou para levar as armas pesadas. Você encontra uma marca de tinta vermelha na parede: um "W".',
      choices: [
        { rotulo: 'Investigar a marca', nextNodeId: 'alex_esc_3_lobos', feedback: 'Pista encontrada: A Marca dos Lobos.', setFlags: { pista_lobos: true }, addVars: { informacao: 2 } },
        { rotulo: 'Pegar o que sobrou e sair', nextNodeId: 'alex_esc_1_ruas', setFlags: { tem_granadas: true }, feedback: 'Você encontrou algumas granadas de Eugene!' }
      ]
    },
    {
      id: 'alex_esc_3_falha',
      texto: 'Você corre, mas é tarde demais. O homem é devorado diante de seus olhos. O sangue espirra no seu rosto. Ron vê tudo e vomita. A horda agora está focada em você.',
      choices: [
        { rotulo: 'Lutar desesperadamente', nextNodeId: 'alex_esc_4_luta', addVars: { coragem: 2, risco: 1 } },
        { rotulo: 'Usar o corpo como distração', nextNodeId: 'alex_esc_4_fuga', addVars: { moral: -3 } }
      ]
    },
    {
      id: 'alex_esc_3_sobrevivencia',
      texto: 'Você segura Gabriel pelo braço. "Não há nada que possamos fazer!". Vocês entram na igreja e trancam as portas pesadas. O som dos corpos batendo contra a madeira é rítmico, como um tambor de guerra.',
      choices: [
        { rotulo: 'Subir na torre do sino', nextNodeId: 'alex_esc_4_sino', addVars: { coragem: 1 } },
        { rotulo: 'Orar com Gabriel', nextNodeId: 'alex_esc_4_oracao', addVars: { moral: 1 } }
      ]
    },
    {
      id: 'alex_esc_3_paciente',
      texto: 'Você carrega o homem nas costas enquanto Denise abre caminho. Segundos depois de saírem, uma explosão sacode o prédio. Os remédios foram perdidos. "Rick... sem esses antibióticos, qualquer infecção será mortal", Denise diz, olhando para as ruínas.',
      choices: [
        { rotulo: 'Seguir para a casa principal', nextNodeId: 'alex_esc_4_reagrupar' }
      ]
    },
    {
      id: 'alex_esc_3_remedios',
      texto: 'Você agarra a maleta de antibióticos e corre. O paciente é consumido pelas chamas. Denise te olha com um horror que você nunca viu antes. "Você escolheu pílulas em vez de uma vida, Rick?".',
      choices: [
        { rotulo: 'Justificar a escolha', nextNodeId: 'alex_esc_4_justificativa', addVars: { moral: -2, relacao_grupo: -2 } },
        { rotulo: 'Ficar em silêncio', nextNodeId: 'alex_esc_4_reagrupar', addVars: { moral: -1 } }
      ]
    },
    {
      id: 'alex_esc_3_lobos',
      texto: 'Os Lobos estão dentro dos muros. Eles não querem Alexandria. Eles querem a destruição. Você ouve um assobio vindo do telhado. Um homem com um "W" na testa salta sobre você com uma faca enferrujada.',
      timer: 5,
      defaultNextNodeId: 'alex_esc_4_ferido',
      choices: [
        { rotulo: 'Duelo visceral', nextNodeId: 'alex_esc_4_duelo', addVars: { coragem: 2 } }
      ]
    },
    {
      id: 'alex_esc_4_luta',
      texto: 'Você é uma tempestade de fúria. O sangue dos mortos te cega, mas você continua golpeando. Ron começa a te imitar, uma expression de selvageria crescendo no rosto do menino.',
      choices: [
        { rotulo: 'Acalmar Ron', nextNodeId: 'alex_esc_5_conversa', addVars: { moral: 1 } },
        { rotulo: 'Incentivar a fúria', nextNodeId: 'alex_esc_5_furia', addVars: { moral: -2, coragem: 2 } }
      ]
    },
    {
      id: 'alex_esc_3_denise',
      texto: 'Você agarra Denise pela cintura e a puxa para longe das chamas. "O paciente! Rick, ele ainda estava lá!", ela grita, chorando. Você a segura firme enquanto a enfermaria explode atrás de vocês.',
      choices: [
        { rotulo: 'Seguir para a casa principal', nextNodeId: 'alex_esc_4_reagrupar' }
      ]
    },
    {
      id: 'alex_esc_4_fuga',
      texto: 'Você empurra o corpo do homem caído na direção dos errantes. Eles se amontoam sobre ele, dando a você e Ron os segundos necessários para correr. "Você o usou...", Ron sussurra, horrorizado.',
      choices: [
        { rotulo: 'Seguir para a casa principal', nextNodeId: 'alex_esc_4_reagrupar' }
      ]
    },
    {
      id: 'alex_esc_4_oracao',
      texto: 'Você se ajoelha ao lado de Gabriel. As palavras dele são um sussurro contra o rugido lá fora. Por um momento, a paz parece possível, mesmo aqui. "Deus nos dará força", diz Gabriel.',
      choices: [
        { rotulo: 'Subir na torre do sino', nextNodeId: 'alex_esc_4_sino' }
      ]
    },
    {
      id: 'alex_esc_4_reagrupar',
      texto: 'Você finalmente chega à casa principal. Michonne e Jessie estão barricando as janelas. O grupo está exausto, mas vivo. Por enquanto.',
      choices: [
        { rotulo: 'Planejar o próximo passo', nextNodeId: 'alex_climax_1' }
      ]
    },
    {
      id: 'alex_esc_4_justificativa',
      texto: '"Aqueles remédios vão salvar dezenas de pessoas, Denise! Um homem não pode valer mais que todo o grupo!", você grita. Ela se afasta, o silêncio dela sendo o julgamento mais duro.',
      choices: [
        { rotulo: 'Seguir para a casa principal', nextNodeId: 'alex_esc_4_reagrupar' }
      ]
    },
    {
      id: 'alex_esc_4_ferido',
      texto: 'O Lobo te atinge no ombro antes que você possa reagir. A dor é aguda. Você consegue chutá-lo para longe, mas o ferimento está sangrando muito.',
      choices: [
        { rotulo: 'Duelo visceral', nextNodeId: 'alex_esc_4_duelo' }
      ]
    },
    {
      id: 'alex_esc_5_furia',
      texto: '"Isso mesmo, Ron! Mate todos eles! Não deixe nenhum de pé!", você grita. O garoto solta um grito primal e enterra a faca em um errante. Algo se quebrou dentro dele.',
      choices: [
        { rotulo: 'Seguir para a casa principal', nextNodeId: 'alex_esc_4_reagrupar' }
      ]
    },
    {
      id: 'alex_esc_4_sino',
      texto: 'Lá de cima, você vê o horror completo. Alexandria está coberta por um mar de mortos. Mas você vê algo mais: um caminhão se aproximando dos portões. Não é um aliado.',
      choices: [
        { rotulo: 'Tocar o sino para alertar', nextNodeId: 'alex_esc_5_alerta', addVars: { risco: 2 } },
        { rotulo: 'Tentar atirar no motorista', nextNodeId: 'alex_esc_5_tiro', addVars: { coragem: 1 } }
      ]
    },
    {
      id: 'alex_esc_5_alerta',
      texto: 'O som do sino corta o ar. Todos param por um segundo. O caminhão desvia bruscamente, batendo no muro. Você deu tempo para os outros se prepararem.',
      choices: [
        { rotulo: 'Descer e lutar', nextNodeId: 'alex_esc_4_reagrupar' }
      ]
    },
    {
      id: 'alex_esc_5_tiro',
      texto: 'Sua bala atravessa o para-brisa. O motorista morre instantaneamente, mas o caminhão continua em alta velocidade, explodindo contra o portão principal. O barulho é ensurdecedor.',
      choices: [
        { rotulo: 'Descer e lutar', nextNodeId: 'alex_esc_4_reagrupar' }
      ]
    },
    {
      id: 'alex_esc_4_duelo',
      texto: 'Você apara o golpe com o braço e enterra sua faca na garganta dele. O Lobo morre rindo, o sangue borbulhando em seus lábios. "Nós... somos... todos... carne...", ele sussurra antes de apagar.',
      choices: [
        { rotulo: 'Revistar o corpo', nextNodeId: 'alex_esc_5_pista', addVars: { informacao: 1 } },
        { rotulo: 'Correr para avisar os outros', nextNodeId: 'alex_esc_4_reagrupar' }
      ]
    },
    {
      id: 'alex_esc_5_conversa',
      texto: '"Ron, olhe para mim! Não se perca nisso!", você grita. Ele treme e solta a faca. "Eu... eu só queria que parasse, Rick".',
      choices: [
        { rotulo: 'Abraçá-lo', nextNodeId: 'alex_esc_4_reagrupar', addVars: { moral: 2 } },
        { rotulo: 'Ser pragmático', nextNodeId: 'alex_esc_4_reagrupar', addVars: { moral: -1 } }
      ]
    },
    {
      id: 'alex_esc_5_pista',
      texto: 'No bolso dele, você encontra fotos de Alexandria. Eles estavam nos vigiando há semanas. Eles sabem onde guardamos a comida. Eles sabem sobre o Sam.',
      choices: [
        { rotulo: 'Correr para salvar Sam', nextNodeId: 'alex_ponr_start', addVars: { coragem: 1, risco: 1 } }
      ]
    },

    // --- PONTO SEM RETORNO (31-40) ---
    {
      id: 'alex_ponr_start',
      chapterTitle: 'O Ponto Sem Retorno',
      chapterNumber: 3,
      isCritical: true,
      criticalNode: true,
      texto: 'Você chega à casa principal. Sam está gritando no andar de cima. Dois Lobos o seguram pela janela, enquanto a horda quebra a porta da frente. Jessie está caída, ferida. Michonne está cercada no jardim. Você tem apenas uma bala na Colt e sua machadinha.',
      choices: [
        { rotulo: 'Atirar no Lobo que segura Sam', nextNodeId: 'alex_ponr_sam', relationshipFeedback: 'Você salvou o filho de Jessie, mas Michonne foi gravemente ferida.', addVars: { moral: 2, relacao_michonne: -3, risco: 2 }, critical: true, criticalLevel: 3 },
        { rotulo: 'Lançar a machadinha para Michonne', nextNodeId: 'alex_ponr_michonne', relationshipFeedback: 'Michonne sobrevive, mas Sam é levado pelos Lobos.', addVars: { relacao_michonne: 3, moral: -2, risco: 1 }, critical: true, criticalLevel: 2 },
        { rotulo: 'Sacrificar Jessie para salvar ambos', nextNodeId: 'alex_ponr_sacrificio', addVars: { moral: -5, coragem: 2, risco: -2 }, critical: true, criticalLevel: 3 }
      ]
    },
    {
      id: 'alex_ponr_sam',
      texto: 'O tiro é certeiro. O Lobo cai da janela e Sam corre para dentro. Mas sem sua arma, você vê Michonne ser derrubada por três errantes. Ela grita seu nome enquanto é arrastada para a escuridão do jardim. O mundo parece desacelerar.',
      choices: [
        { rotulo: 'Tentar um resgate suicida', nextNodeId: 'alex_climax_1', addVars: { coragem: 3, risco: 5 } },
        { rotulo: 'Trancar a casa e chorar', nextNodeId: 'alex_climax_1', addVars: { moral: -3, risco: -2 }, killCharacter: ['michonne'] }
      ]
    },
    {
      id: 'alex_ponr_michonne',
      texto: 'Michonne pega a machadinha no ar e abre caminho, mas o Lobo corta a garganta de Sam e o joga para a horda lá embaixo antes de fugir pelo telhado. Jessie solta um grito desumano que atrai todos os mortos da vizinhança.',
      choices: [
        { rotulo: 'Segurar Jessie', nextNodeId: 'alex_climax_1', addVars: { moral: 1 }, killCharacter: ['sam'] },
        { rotulo: 'Perseguir o assassino de Sam', nextNodeId: 'alex_climax_1', addVars: { coragem: 2, moral: -1 }, killCharacter: ['sam'] }
      ]
    },
    {
      id: 'alex_ponr_sacrificio',
      texto: 'Você usa o corpo de Jessie, já desfalecida, para atrair a atenção dos errantes na porta, ganhando tempo para Michonne se libertar e você subir para resgatar Sam. É a coisa mais cruel que você já fez. Sam vê o que você fez com a mãe dele. O olhar dele nunca mais será o mesmo.',
      choices: [
        { rotulo: 'Viver com a culpa', nextNodeId: 'alex_climax_1', addVars: { moral: -5, coragem: 1 }, killCharacter: ['jessie'] }
      ]
    },

    // --- CLÍMAX (41-55) ---
    {
      id: 'alex_climax_1',
      chapterTitle: 'O Confronto Final',
      chapterNumber: 4,
      isCritical: true,
      texto: 'A noite caiu, mas Alexandria está iluminada pelas chamas. O líder dos Lobos, um homem com o rosto coberto de cicatrizes, está no portão principal com um lança-chamas. "Rick! Saia e encare o fim!", ele ruge. A horda está sendo empurrada para dentro por ele.',
      choices: [
        { rotulo: 'Confronto direto', nextNodeId: 'alex_climax_2_duelo', addVars: { coragem: 2, risco: 3 } },
        { rotulo: 'Usar as granadas de Eugene', nextNodeId: 'alex_climax_2_explosao', condition: 'tem_granadas', addVars: { coragem: 1, risco: 1 } },
        { rotulo: 'Tentar negociar a rendição', nextNodeId: 'alex_climax_2_rendicao', addVars: { moral: -2, risco: 2 } }
      ]
    },
    {
      id: 'alex_climax_2_rendicao',
      texto: 'Você sai com as mãos para cima. "Nós não queremos mais sangue!", você grita. O Lobo sorri, um sorriso que gela sua alma. "Rendição é bom, Rick. Mas ainda assim, alguém tem que pagar o preço."',
      choices: [
        { rotulo: 'Aceitar o destino', nextNodeId: 'alex_climax_3_consequencia' }
      ]
    },
    {
      id: 'alex_climax_3_consequencia',
      texto: 'Ele te golpeia com o cabo do lança-chamas. Você cai, a visão turva. "Você é fraco, Rick. E a fraqueza é contagiosa". Quando ele se prepara para te queimar vivo, Michonne surge das sombras e o decapita com um único golpe.',
      choices: [
        { rotulo: 'Reagrupar com Michonne', nextNodeId: 'alex_consequencias_start' }
      ]
    },
    {
      id: 'alex_climax_2_duelo',
      texto: 'Você corre através do fogo. O calor é insuportável. Ele dispara o lança-chamas, mas você rola por baixo da labareda. Vocês colidem no chão, lutando pela faca. Ele é mais forte, mas você está mais desesperado.',
      choices: [
        { rotulo: 'Morder a garganta dele', nextNodeId: 'alex_climax_3_vitoria', addVars: { coragem: 3, moral: -2 } },
        { rotulo: 'Usar uma pedra no crânio dele', nextNodeId: 'alex_climax_3_vitoria', addVars: { coragem: 2 } }
      ]
    },
    {
      id: 'alex_climax_2_explosao',
      texto: 'Você lança a granada caseira. A explosão é maior do que o esperado, destruindo o portão e incinerando o líder dos Lobos instantaneamente. Mas o muro também cedeu mais um pouco. Agora, nada impede a horda total de entrar.',
      choices: [
        { rotulo: 'Liderar a carga final', nextNodeId: 'alex_climax_3_carga' }
      ]
    },
    {
      id: 'alex_climax_3_carga',
      texto: 'Rick Grimes levanta sua machadinha, coberto de cinzas e sangue. "Alexandria não cai hoje!", ele ruge. Daryl surge com sua besta, Maggie com seu rifle. O grupo se une em uma linha de morte.',
      choices: [
        { rotulo: 'Lutar até o amanhecer', nextNodeId: 'alex_consequencias_start' }
      ]
    },
    {
      id: 'alex_climax_3_vitoria',
      texto: 'O líder dos Lobos está morto. Seus seguidores fogem para a floresta. Mas a horda ainda está aqui. Você olha para seus amigos. Eles estão exaustos, feridos, mas vivos.',
      choices: [
        { rotulo: 'Dar o comando final', nextNodeId: 'alex_consequencias_start' }
      ]
    },

    // --- CONSEQUÊNCIAS (56-65) ---
    {
      id: 'alex_consequencias_start',
      chapterTitle: 'Cinzas e Amanhecer',
      chapterNumber: 5,
      texto: 'O sol nasce sobre uma Alexandria em ruínas. Milhares de corpos de errantes cobrem as ruas. O cheiro de carne queimada é onipresente. Rick está sentado nos degraus da igreja, as mãos limpas de sangue, mas a alma pesada.',
      choices: [
        { rotulo: 'Ver o Resultado das suas Escolhas', nextNodeId: 'alex_final_check' }
      ]
    },
    {
      id: 'alex_final_check',
      texto: 'O futuro de Alexandria foi decidido por cada vida que você salvou... ou sacrificou.',
      choices: [
        { rotulo: 'O Novo Mundo', nextNodeId: 'alex_end_hero', condition: 'moral > 5 && relacao_michonne > 0' },
        { rotulo: 'O Tirano de Alexandria', nextNodeId: 'alex_end_tragic', condition: 'moral < -5' },
        { rotulo: 'Cicatrizes Eternas', nextNodeId: 'alex_end_dark', condition: 'moral >= -5 && moral <= 5' },
        { rotulo: 'O Segredo dos Lobos', nextNodeId: 'alex_end_secret', condition: 'pista_lobos && informacao > 5' }
      ]
    },
    {
      id: 'alex_end_hero',
      texto: 'Alexandria sobreviveu. Michonne está ao seu lado, Sam e Ron estão crescendo como sobreviventes fortes. Você provou que a humanidade pode vencer a barbárie. O futuro parece, pela primeira vez, possível.',
      characterAlive: ['michonne', 'sam', 'ron'],
      isEnding: true,
      endingId: 'alex_hero',
      endingTitle: 'Final Heróico: O Farol da Esperança',
      endingType: 'heroico'
    },
    {
      id: 'alex_end_tragic',
      texto: 'Você salvou os muros, mas perdeu tudo o que importava. Michonne te deixou, Sam é um órfão traumatizado que te odeia, e o grupo te obedece apenas por medo. Você é o novo monstro deste mundo.',
      isEnding: true,
      endingId: 'alex_tragic',
      endingTitle: 'Final Trágico: O Preço da Sobrevivência',
      endingType: 'tragico'
    },
    {
      id: 'alex_end_dark',
      texto: 'A vitória foi amarga. Alexandria é um cemitério com muros. Muitos morreram por suas hesitações. Você sobreviveu, mas o peso das suas decisões vai te assombrar em cada noite de silêncio.',
      isEnding: true,
      endingId: 'alex_dark',
      endingTitle: 'Final Sombrio: Cinzas do Passado',
      endingType: 'sombrio'
    },
    {
      id: 'alex_end_secret',
      texto: 'Você descobriu que os Lobos eram apenas batedores. Eles mencionaram um nome antes de morrer: "Negan". Alexandria está segura por agora, mas uma tempestade muito maior está no horizonte.',
      isEnding: true,
      endingId: 'alex_secret',
      endingTitle: 'Final Secreto: O Sussurro do Salvador',
      endingType: 'secreto'
    }
  ]
};

/**
 * EPISÓDIO 2: HILLTOP - O SUSSURRO DA MORTE
 */
export const EPISODE_HILLTOP: Episode = {
  id: 'hilltop',
  titulo: 'O Sussurro da Morte',
  descricao: 'Daryl e Maggie enfrentam uma nova ameaça que se esconde entre os mortos. O perigo nunca foi tão silencioso.',
  startNodeId: 'hill_setup_1',
  characters: [
    { id: 'daryl', name: 'Daryl Dixon', status: 'alive', description: 'Rastreador e arqueiro mestre.' },
    { id: 'maggie', name: 'Maggie Greene', status: 'alive', description: 'Líder de Hilltop em busca de justiça.' },
    { id: 'jesus', name: 'Jesus (Paul Rovia)', status: 'alive', description: 'Guerreiro ágil e pacificador.' },
    { id: 'gregory', name: 'Gregory', status: 'alive', description: 'O antigo líder covarde de Hilltop.' },
    { id: 'lydia', name: 'Lydia', status: 'alive', description: 'Filha de Alfa, buscando um novo caminho.' },
    { id: 'alden', name: 'Alden', status: 'alive', description: 'Ex-Salvador que se tornou um aliado leal.' },
    { id: 'luke', name: 'Luke', status: 'alive', description: 'Um amante da música e da cultura no apocalipse.' }
  ],
  nodes: [
    // --- SETUP (1-15) ---
    {
      id: 'hill_setup_1',
      chapterTitle: 'Sussurros na Floresta',
      chapterNumber: 1,
      timer: 8,
      isCritical: true,
      defaultNextNodeId: 'hill_setup_2_shot',
      texto: 'Daryl Dixon agacha-se, examinando uma pegada na lama. Maggie Greene segura seu rifle com força. A floresta está silenciosa demais. "Eles estão aqui, Maggie", Daryl sussurra. De repente, um errante se move de forma estranha, sacando uma faca de osso. Não é um morto. É alguém usando a pele deles.',
      choices: [
        { rotulo: 'Atirar na cabeça', nextNodeId: 'hill_setup_2_shot', addVars: { coragem: 1, risco: 1 } },
        { rotulo: 'Tentar capturar vivo', nextNodeId: 'hill_setup_2_capture', addVars: { moral: 1, risco: 2 } },
        { rotulo: 'Recuar para as sombras', nextNodeId: 'hill_setup_2_shadows', addVars: { informacao: 1, risco: -1 } }
      ]
    },
    {
      id: 'hill_setup_2_shot',
      texto: 'A flecha de Daryl atravessa a máscara de pele, mas o grito que se segue é humano. "Eles mataram o batedor!", uma voz sussurra vinda de todos os lados. A floresta parece ganhar vida. Vários vultos se movem entre as árvores.',
      choices: [
        { rotulo: 'Formar círculo defensivo', nextNodeId: 'hill_setup_3_luta', addVars: { coragem: 1 } },
        { rotulo: 'Correr para Hilltop', nextNodeId: 'hill_setup_3_fuga', addVars: { risco: 1 } },
        { rotulo: 'Usar granada de fumaça', nextNodeId: 'hill_setup_3_fumaça', addVars: { informacao: 1 } }
      ]
    },
    {
      id: 'hill_setup_2_capture',
      texto: 'Daryl avança e derruba o "errante". Maggie aponta a arma para a cabeça dele. Ao remover a máscara, vocês encontram uma garota jovem, tremendo de medo. "Por favor... a Alfa vai me matar...", ela implora. O choro dela atrai outros Sussurradores.',
      choices: [
        { rotulo: 'Interrogá-la rápido', nextNodeId: 'hill_setup_3_interrogatorio', addVars: { informacao: 2 } },
        { rotulo: 'Levá-la agora', nextNodeId: 'hill_setup_3_fuga_prisioneira', addVars: { moral: 1 } }
      ]
    },
    {
      id: 'hill_setup_2_shadows',
      texto: 'Vocês se escondem atrás de um tronco caído. Três Sussurradores passam a centímetros de vocês, guiando uma pequena horda. Eles estão falando sobre Hilltop. "O celeiro está pronto para queimar", diz um deles. "Gregory já abriu o caminho".',
      choices: [
        { rotulo: 'Segui-los em silêncio', nextNodeId: 'hill_setup_3_rastreio', addVars: { informacao: 2 } },
        { rotulo: 'Emboscá-los agora', nextNodeId: 'hill_setup_3_luta', addVars: { coragem: 1, risco: 1 } },
        { rotulo: 'Voltar para Hilltop e avisar', nextNodeId: 'hill_setup_3_aviso', addVars: { moral: 1 } }
      ]
    },
    {
      id: 'hill_setup_3_luta',
      texto: 'O combate é caótico. Daryl usa suas facas, Maggie atira com precisão. Mas eles são muitos e se misturam aos mortos reais. Um Sussurrador maior, usando uma máscara de javali, avança com um machado pesado.',
      choices: [
        { rotulo: 'Enfrentar o brutamontes', nextNodeId: 'hill_setup_4_brutamontes', addVars: { coragem: 2, risco: 2 } },
        { rotulo: 'Proteger Maggie', nextNodeId: 'hill_setup_4_protecao', addVars: { moral: 2, relacao_maggie: 2 } }
      ]
    },
    {
      id: 'hill_setup_3_fuga',
      texto: 'Vocês correm pela floresta. Os Sussurradores são rápidos e conhecem o terreno. Daryl sente uma dor aguda na perna; uma armadilha de urso escondida sob as folhas.',
      timer: 6,
      defaultNextNodeId: 'hill_setup_4_captura',
      choices: [
        { rotulo: 'Tentar abrir a armadilha', nextNodeId: 'hill_setup_4_armadilha' },
        { rotulo: 'Maggie ajuda Daryl', nextNodeId: 'hill_setup_4_ajuda', addVars: { relacao_maggie: 1 } }
      ]
    },
    {
      id: 'hill_setup_3_aviso',
      texto: 'Vocês chegam aos portões de Hilltop ofegantes. Gregory está no topo do muro, parecendo nervoso. "Abram os portões! Agora!", Maggie ordena. Gregory hesita, olhando para a floresta.',
      choices: [
        { rotulo: 'Ameaçar Gregory', nextNodeId: 'hill_setup_4_gregory', addVars: { coragem: 1, moral: -1 } },
        { rotulo: 'Explicar a urgência', nextNodeId: 'hill_setup_4_gregory', addVars: { moral: 1 } }
      ]
    },
    {
      id: 'hill_setup_3_fumaça',
      texto: 'A granada explode, cobrindo a clareira com uma névoa espessa. Os Sussurradores tossem e perdem o rastro. Vocês aproveitam o caos para se mover.',
      choices: [
        { rotulo: 'Enfrentar o brutamontes', nextNodeId: 'hill_setup_4_brutamontes' }
      ]
    },
    {
      id: 'hill_setup_3_interrogatorio',
      texto: '"Quem é Alfa? Onde está o seu grupo?", Maggie pergunta, a voz fria. A garota treme. "Nós somos todos... e somos ninguém. Ela está vindo... e ela traz o fim".',
      choices: [
        { rotulo: 'Levá-la para Hilltop', nextNodeId: 'hill_esc_1_riacho' }
      ]
    },
    {
      id: 'hill_setup_3_fuga_prisioneira',
      texto: 'Você carrega a garota enquanto Maggie cobre a retaguarda. Os gritos dos Sussurradores ecoam atrás de vocês, mas vocês conseguem chegar ao riacho.',
      choices: [
        { rotulo: 'Seguir pelo riacho', nextNodeId: 'hill_esc_1_riacho' }
      ]
    },
    {
      id: 'hill_setup_3_rastreio',
      texto: 'Vocês seguem os Sussurradores por quilômetros. Eles param em um acampamento improvisado. Você vê centenas de máscaras de pele secando ao sol. O horror é indescritível.',
      choices: [
        { rotulo: 'Voltar e avisar Hilltop', nextNodeId: 'hill_esc_1_riacho' }
      ]
    },
    {
      id: 'hill_setup_4_protecao',
      texto: 'Você se joga na frente de Maggie, recebendo o impacto do ombro do gigante. Ela aproveita a brecha e atira no pescoço dele. "Obrigada, Daryl. Agora vamos!", ela diz, te ajudando a levantar.',
      choices: [
        { rotulo: 'Recuar para o riacho', nextNodeId: 'hill_esc_1_riacho' }
      ]
    },
    {
      id: 'hill_setup_4_armadilha',
      texto: 'Você luta contra o metal frio. Maggie usa um galho grosso como alavanca. Com um estalo metálico, a armadilha abre. Sua perna está sangrando muito, mas você pode andar.',
      choices: [
        { rotulo: 'Recuar para o riacho', nextNodeId: 'hill_esc_1_riacho' }
      ]
    },
    {
      id: 'hill_setup_4_ajuda',
      texto: 'Maggie se ajoelha e, com uma força surpreendente, abre a armadilha enquanto você morde o lábio para não gritar. "Eu te peguei, Daryl. Eu te peguei".',
      choices: [
        { rotulo: 'Recuar para o riacho', nextNodeId: 'hill_esc_1_riacho' }
      ]
    },
    {
      id: 'hill_setup_4_captura',
      texto: 'A dor é demais. Você apaga. Quando acorda, está amarrado a uma árvore. Uma mulher com uma máscara de pele de zumbi está na sua frente. "Eu sou Alfa", ela diz. "E você é um intruso".',
      choices: [
        { rotulo: 'Tentar se soltar', nextNodeId: 'hill_esc_1_riacho' }
      ]
    },
    {
      id: 'hill_setup_4_brutamontes',
      texto: 'Daryl desvia do machado e enterra sua faca no ombro do gigante. Ele ruge, mas não para. Maggie finaliza com um tiro na nuca. "Daryl, eles não param!", ela grita.',
      choices: [
        { rotulo: 'Recuar para o riacho', nextNodeId: 'hill_esc_1_riacho' },
        { rotulo: 'Continuar lutando', nextNodeId: 'hill_esc_1_cerco' }
      ]
    },
    {
      id: 'hill_esc_1_cerco',
      texto: 'Eles surgem de todos os lados. Não há para onde correr. Você e Maggie ficam de costas um para o outro, as armas prontas. "Se for hoje, Daryl... foi uma honra", ela sussurra.',
      choices: [
        { rotulo: 'Lutar até o fim', nextNodeId: 'hill_esc_1_riacho' }
      ]
    },
    {
      id: 'hill_setup_4_gregory',
      texto: 'Os portões se abrem. Gregory desce, as mãos trêmulas. "O que está acontecendo? Quem são essas pessoas?". Maggie o ignora e começa a dar ordens para fortificar o celeiro.',
      choices: [
        { rotulo: 'Investigar o quarto de Gregory', nextNodeId: 'hill_esc_1_traicao', addVars: { informacao: 2 } },
        { rotulo: 'Ajudar na fortificação', nextNodeId: 'hill_esc_1_defesa', addVars: { moral: 1 } }
      ]
    },
    {
      id: 'hill_esc_1_defesa',
      texto: 'Você ajuda a carregar tábuas e pregar as janelas. O povo de Hilltop está assustado, mas vê em você uma liderança que Gregory nunca deu. O celeiro agora é uma fortaleza.',
      choices: [
        { rotulo: 'Investigar Gregory', nextNodeId: 'hill_esc_1_traicao' }
      ]
    },

    // --- ESCALADA (16-40) ---
    {
      id: 'hill_esc_1_riacho',
      chapterTitle: 'Guerra Silenciosa',
      chapterNumber: 2,
      texto: 'No riacho, a água está vermelha. Vocês encontram Jesus, que estava em patrulha. Ele está ferido, mas vivo. "Eles estão em todo lugar, Daryl. Eles não são errantes... eles são o diabo".',
      choices: [
        { rotulo: 'Cuidar de Jesus', nextNodeId: 'hill_esc_2_jesus', addVars: { moral: 2 } },
        { rotulo: 'Interrogar o prisioneiro', nextNodeId: 'hill_esc_2_interrogatorio', condition: 'hill_setup_2_capture' },
        { rotulo: 'Voltar para Hilltop', nextNodeId: 'hill_setup_3_aviso' }
      ]
    },
    {
      id: 'hill_esc_1_traicao',
      texto: 'No quarto de Gregory, você encontra uma máscara de pele escondida sob a cama. E uma nota: "O celeiro será o sinal. Hilltop será nossa". Gregory entra no quarto e vê você com a máscara.',
      choices: [
        { rotulo: 'Confrontar Gregory', nextNodeId: 'hill_esc_2_confronto', addVars: { coragem: 1 } },
        { rotulo: 'Prendê-lo em silêncio', nextNodeId: 'hill_esc_2_prisao', addVars: { moral: 1 } },
        { rotulo: 'Matá-lo agora', nextNodeId: 'hill_esc_2_execucao', addVars: { moral: -3, coragem: 1 } }
      ]
    },
    {
      id: 'hill_esc_2_prisao',
      texto: 'Você o joga no chão e o amarra com os próprios lençóis de seda. "Você vai pagar pelo que fez, Gregory". Ele chora, mas você não sente pena.',
      choices: [
        { rotulo: 'Levar para o julgamento', nextNodeId: 'hill_esc_3_julgamento' }
      ]
    },
    {
      id: 'hill_esc_2_execucao',
      texto: 'Um único golpe de faca silencia Gregory para sempre. O sangue mancha o tapete caro. Você limpa a lâmina e sai do quarto. Hilltop precisa de um líder, não de um traidor.',
      choices: [
        { rotulo: 'Voltar para Maggie', nextNodeId: 'hill_esc_3_julgamento', killCharacter: ['gregory'] }
      ]
    },
    {
      id: 'hill_esc_2_jesus',
      texto: 'Jesus revela que viu um acampamento enorme ao norte. "Milhares deles, Daryl. Se eles marcharem, Hilltop vira pó". Maggie olha para o horizonte, onde fumaça começa a subir.',
      choices: [
        { rotulo: 'Sugerir evacuação', nextNodeId: 'hill_esc_3_evacuacao', addVars: { moral: 1 } },
        { rotulo: 'Sugerir ataque preventivo', nextNodeId: 'hill_esc_3_ataque', addVars: { coragem: 2, risco: 2 } }
      ]
    },
    {
      id: 'hill_esc_3_evacuacao',
      texto: 'Você começa a organizar as carroças. O povo está em pânico, mas Jesus ajuda a manter a ordem. "Nós vamos para Alexandria", você decide.',
      choices: [
        { rotulo: 'Seguir viagem', nextNodeId: 'hill_climax_1' }
      ]
    },
    {
      id: 'hill_esc_3_ataque',
      texto: 'Você e Maggie pegam os melhores atiradores. "Se eles querem guerra, eles vão ter", Maggie diz. Vocês partem para a floresta sob o manto da noite.',
      choices: [
        { rotulo: 'Atacar o acampamento', nextNodeId: 'hill_climax_1' }
      ]
    },
    {
      id: 'hill_esc_2_interrogatorio',
      texto: 'A garota, Lydia, chora. "Minha mãe... ela não vai parar. Ela quer o mundo de volta para os mortos. Nós somos o fim". Maggie aperta o ferimento de Lydia para fazê-la falar mais.',
      choices: [
        { rotulo: 'Parar Maggie', nextNodeId: 'hill_esc_3_parar_maggie', addVars: { moral: 2, relacao_maggie: -1 } },
        { rotulo: 'Deixar Maggie continuar', nextNodeId: 'hill_esc_3_tortura', addVars: { moral: -2, informacao: 3 } }
      ]
    },
    {
      id: 'hill_esc_3_tortura',
      texto: 'Os gritos de Lydia ecoam pela prisão. Maggie consegue a localização exata de Alfa. "Eu fiz o que era necessário, Daryl", ela diz, limpando o sangue das mãos.',
      choices: [
        { rotulo: 'Seguir para o confronto', nextNodeId: 'hill_climax_1' }
      ]
    },
    {
      id: 'hill_esc_2_confronto',
      texto: '"Eu não tive escolha, Daryl! Eles iam me matar!", Gregory implora, caindo de joelhos. "Eu só queria salvar meu povo!".',
      choices: [
        { rotulo: 'Levar Gregory para o povo', nextNodeId: 'hill_esc_3_julgamento', addVars: { moral: 2 } },
        { rotulo: 'Usar Gregory como isca', nextNodeId: 'hill_esc_3_isca', addVars: { moral: -2, risco: -1 } }
      ]
    },
    {
      id: 'hill_esc_3_isca',
      texto: 'Você amarra Gregory no portão externo. Ele grita por misericórdia enquanto os Sussurradores se aproximam. "Isso vai nos dar tempo", Maggie diz, sem olhar para trás.',
      choices: [
        { rotulo: 'Preparar a defesa', nextNodeId: 'hill_climax_1' }
      ]
    },
    {
      id: 'hill_esc_3_parar_maggie',
      texto: '"Isso não é quem somos, Maggie!", você diz. Ela se afasta, furiosa. Lydia olha para você com uma mistura de medo e gratidão. "Obrigada... Daryl".',
      choices: [
        { rotulo: 'Conversar com Lydia', nextNodeId: 'hill_esc_4_conversa_lydia', addVars: { moral: 1 } },
        { rotulo: 'Vigiar o portão', nextNodeId: 'hill_esc_4_vigilia' }
      ]
    },
    {
      id: 'hill_esc_4_vigilia',
      texto: 'A noite é longa. Você fica no topo do muro, olhando para a escuridão. De repente, centenas de olhos brilham na floresta. Eles chegaram.',
      choices: [
        { rotulo: 'Soar o alarme', nextNodeId: 'hill_climax_1' }
      ]
    },
    {
      id: 'hill_esc_3_julgamento',
      texto: 'Maggie reúne todos na praça. O povo de Hilltop está furioso. "Traidor!", eles gritam. Gregory olha para você, esperando misericórdia.',
      choices: [
        { rotulo: 'Votar pela execução', nextNodeId: 'hill_esc_4_morte_gregory', addVars: { moral: -1, coragem: 1 } },
        { rotulo: 'Votar pelo exílio', nextNodeId: 'hill_esc_4_exilio_gregory', addVars: { moral: 1 } },
        { rotulo: 'Deixar Maggie decidir', nextNodeId: 'hill_esc_4_maggie_decide', addVars: { relacao_maggie: 1 } }
      ]
    },
    {
      id: 'hill_esc_4_exilio_gregory',
      texto: '"Vá embora e nunca mais volte!", você ordena. Gregory corre para a floresta, mas você sabe que ele não durará uma hora lá fora.',
      choices: [
        { rotulo: 'Preparar para a guerra', nextNodeId: 'hill_ponr_start' }
      ]
    },
    {
      id: 'hill_esc_4_maggie_decide',
      texto: 'Maggie não hesita. Ela chuta o banco e Gregory balança na corda. O silêncio que se segue é pesado. "Acabou", ela diz.',
      choices: [
        { rotulo: 'Preparar para a guerra', nextNodeId: 'hill_ponr_start', killCharacter: ['gregory'] }
      ]
    },
    {
      id: 'hill_esc_4_conversa_lydia',
      texto: 'Lydia conta sobre Beta, o braço direito de Alfa. "Ele é um monstro. Ele nunca tira a máscara. Ele virá por mim". Você sente um calafrio.',
      choices: [
        { rotulo: 'Prometer proteção', nextNodeId: 'hill_ponr_start', addVars: { moral: 2 } },
        { rotulo: 'Dizer que ela é apenas uma moeda de troca', nextNodeId: 'hill_ponr_start', addVars: { moral: -1 } }
      ]
    },
    {
      id: 'hill_esc_4_morte_gregory',
      texto: 'Gregory é enforcado ao amanhecer. O silêncio em Hilltop é pesado. Maggie assume o controle total, mas a desconfiança paira no ar. Alguém deixou o portão lateral destrancado.',
      choices: [
        { rotulo: 'Investigar o portão', nextNodeId: 'hill_esc_5_sabotagem', addVars: { informacao: 1 } },
        { rotulo: 'Ignorar e focar na horda', nextNodeId: 'hill_ponr_start' }
      ]
    },
    {
      id: 'hill_esc_5_sabotagem',
      texto: 'Você encontra pegadas de lama dentro de Hilltop. Eles já estão aqui. Você ouve um sussurro vindo do celeiro: "Alfa está chegando".',
      choices: [
        { rotulo: 'Correr para o celeiro', nextNodeId: 'hill_ponr_start', addVars: { coragem: 1 } }
      ]
    },

    // --- PONTO SEM RETORNO (41-50) ---
    {
      id: 'hill_ponr_start',
      chapterTitle: 'O Preço do Sangue',
      chapterNumber: 3,
      isCritical: true,
      criticalNode: true,
      texto: 'Alfa aparece nos portões com uma horda massiva. Ela tem dois prisioneiros: Alden e Luke. "Minha filha pelo seu povo. Ou todos morrem hoje". Lydia está segurando sua mão, tremendo. Maggie olha para você, a decisão é sua.',
      choices: [
        { rotulo: 'Entregar Lydia para salvar Alden e Luke', nextNodeId: 'hill_ponr_troca', relationshipFeedback: 'Lydia se sente traída. Maggie concorda com o pragmatismo.', addVars: { moral: -5, relacao_maggie: 2, risco: -2 }, critical: true, criticalLevel: 3 },
        { rotulo: 'Recusar a troca e atacar', nextNodeId: 'hill_ponr_guerra', relationshipFeedback: 'Lydia vê esperança em você. Maggie teme o massacre.', addVars: { moral: 3, relacao_maggie: -3, coragem: 3, risco: 5 }, critical: true, criticalLevel: 3 },
        { rotulo: 'Tentar um resgate furtivo', nextNodeId: 'hill_ponr_resgate', addVars: { coragem: 2, risco: 4 }, critical: true, criticalLevel: 2 }
      ]
    },
    {
      id: 'hill_ponr_troca',
      texto: 'Lydia caminha em direção à mãe. Alfa a esbofeteia e a arrasta para a horda. Alden e Luke são soltos, mas eles estão traumatizados. "Daryl... você não devia ter feito isso", Alden sussurra.',
      choices: [
        { rotulo: 'Preparar para o cerco inevitável', nextNodeId: 'hill_climax_1', killCharacter: ['lydia'] }
      ]
    },
    {
      id: 'hill_ponr_guerra',
      texto: 'Alfa corta a garganta de Luke diante de todos. "Então que seja sangue!", ela grita. A horda avança contra os muros. Hilltop entra em pânico total.',
      choices: [
        { rotulo: 'Defender a brecha no muro', nextNodeId: 'hill_climax_1', addVars: { coragem: 2 } }
      ]
    },
    {
      id: 'hill_ponr_resgate',
      texto: 'Você salta do muro e tenta chegar aos prisioneiros, mas Beta surge das sombras. O combate é curto e brutal. Você consegue salvar Alden, mas Luke é levado. Beta deixa uma cicatriz profunda no seu rosto.',
      choices: [
        { rotulo: 'Recuar ferido', nextNodeId: 'hill_climax_1', addVars: { coragem: 1, risco: 2 } }
      ]
    },

    // --- CLÍMAX (51-65) ---
    {
      id: 'hill_climax_1',
      chapterTitle: 'O Cerco de Hilltop',
      chapterNumber: 4,
      isCritical: true,
      texto: 'Hilltop está em chamas. Flechas com fogo chovem do céu. Os Sussurradores estão usando catapultas de resina inflamável. O celeiro explode. Maggie está presa sob os escombros. Alfa está entrando pelo portão principal.',
      choices: [
        { rotulo: 'Salvar Maggie dos escombros', nextNodeId: 'hill_climax_2_maggie', addVars: { moral: 3, relacao_maggie: 3 } },
        { rotulo: 'Enfrentar Alfa no portão', nextNodeId: 'hill_climax_2_alfa', addVars: { coragem: 3, risco: 3 } },
        { rotulo: 'Liderar a evacuação secreta', nextNodeId: 'hill_climax_2_evacuacao', addVars: { moral: 2, risco: 1 } }
      ]
    },
    {
      id: 'hill_climax_2_evacuacao',
      texto: 'Enquanto Maggie distrai Alfa no portão, você lidera o povo pelos túneis secretos. O som de Hilltop queimando ecoa acima de vocês.',
      choices: [
        { rotulo: 'Seguir para a segurança', nextNodeId: 'hill_consequencias_start' }
      ]
    },
    {
      id: 'hill_climax_2_maggie',
      texto: 'Você levanta a viga de madeira com um esforço sobre-humano. Maggie sai tossindo, mas viva. "Daryl... o portão... eles entraram!". Vocês dois correm para a batalha final.',
      choices: [
        { rotulo: 'Carga final contra a horda', nextNodeId: 'hill_climax_3_batalha' }
      ]
    },
    {
      id: 'hill_climax_2_alfa',
      texto: 'Você e Alfa se enfrentam no meio do fogo. Ela usa duas facas, você sua besta como clava e sua faca. É uma dança de morte. Ela corta seu braço, você chuta o peito dela.',
      choices: [
        { rotulo: 'Finalizar Alfa', nextNodeId: 'hill_climax_3_morte_alfa', addVars: { coragem: 3 } },
        { rotulo: 'Beta interfere', nextNodeId: 'hill_climax_3_beta', addVars: { risco: 4 } }
      ]
    },
    {
      id: 'hill_climax_3_beta',
      texto: 'Beta surge das chamas como um demônio. Ele te joga contra o muro com uma força brutal. Maggie tenta ajudar, mas Alfa a intercepta. O caos é total.',
      choices: [
        { rotulo: 'Sobreviver ao ataque', nextNodeId: 'hill_consequencias_start' }
      ]
    },
    {
      id: 'hill_climax_3_batalha',
      texto: 'Hilltop é um inferno. Mas vocês lutam como demônios. Daryl, Maggie e Jesus formam um triângulo de morte. Os Sussurradores começam a recuar diante da ferocidade de vocês.',
      choices: [
        { rotulo: 'Perseguir os fugitivos', nextNodeId: 'hill_consequencias_start', addVars: { coragem: 1 } },
        { rotulo: 'Apagar o fogo', nextNodeId: 'hill_consequencias_start', addVars: { moral: 1 } }
      ]
    },
    {
      id: 'hill_climax_3_morte_alfa',
      texto: 'Você enterra sua faca no pescoço de Alfa. Ela olha para você com surpresa antes de cair no fogo. Beta solta um grito de fúria que faz a horda estremecer. Ele jura vingança antes de desaparecer na fumaça.',
      choices: [
        { rotulo: 'Sobreviver à noite', nextNodeId: 'hill_consequencias_start' }
      ]
    },

    // --- CONSEQUÊNCIAS (66-75) ---
    {
      id: 'hill_consequencias_start',
      chapterTitle: 'Renascimento das Cinzas',
      chapterNumber: 5,
      texto: 'O amanhecer revela a escala da destruição. Hilltop é apenas uma carcaça fumegante. Mas o povo está vivo. Maggie olha para Daryl. "Nós vencemos, Daryl. Mas a que custo?".',
      choices: [
        { rotulo: 'Ver Resultado Final', nextNodeId: 'hill_final_check' }
      ]
    },
    {
      id: 'hill_final_check',
      texto: 'O destino de Hilltop e a alma de Daryl foram testados.',
      choices: [
        { rotulo: 'O Farol da Esperança', nextNodeId: 'hill_end_hero', condition: 'moral > 5 && relacao_maggie > 0' },
        { rotulo: 'Cinzas e Silêncio', nextNodeId: 'hill_end_tragic', condition: 'moral < 0' },
        { rotulo: 'O Legado de Alfa', nextNodeId: 'hill_end_dark', condition: 'moral >= 0 && moral <= 5' }
      ]
    },
    {
      id: 'hill_end_hero',
      texto: 'Hilltop será reconstruída. Lydia é agora uma de vocês. Alfa está morta e o grupo está mais unido do que nunca. O futuro é incerto, mas vocês o enfrentarão juntos.',
      isEnding: true,
      endingId: 'hill_hero',
      endingTitle: 'Final Heróico: Renascimento das Cinzas',
      endingType: 'heroico'
    },
    {
      id: 'hill_end_tragic',
      texto: 'Hilltop foi abandonada. Maggie partiu com um grupo pequeno, culpando Daryl pela perda de Luke e Alden. Daryl vaga sozinho pela floresta, um fantasma de quem já foi.',
      isEnding: true,
      endingId: 'hill_tragic',
      endingTitle: 'Final Trágico: Silêncio Mortal',
      endingType: 'tragico'
    },
    {
      id: 'hill_end_dark',
      texto: 'Alfa fugiu, mas Hilltop sobreviveu. O medo agora é o governante. Cada sussurro na floresta traz pânico. A guerra não acabou, ela apenas mudou de forma.',
      isEnding: true,
      endingId: 'hill_dark',
      endingTitle: 'Final Sombrio: O Medo que Resta',
      endingType: 'sombrio'
    }
  ]
};

/**
 * EPISÓDIO 3: NEGAN - MISERICÓRDIA VS VINGANÇA
 */
export const EPISODE_NEGAN: Episode = {
  id: 'negan',
  titulo: 'Misericórdia vs Vingança',
  descricao: 'O confronto final contra Negan. Rick deve decidir se o futuro será construído com sangue ou com perdão.',
  startNodeId: 'negan_setup_1',
  characters: [
    { id: 'negan', name: 'Negan', status: 'alive', description: 'O líder carismático e brutal dos Salvadores.' },
    { id: 'rick', name: 'Rick Grimes', status: 'alive', description: 'O líder de Alexandria, levado ao seu limite.' },
    { id: 'daryl', name: 'Daryl Dixon', status: 'alive', description: 'Prisioneiro de Negan, mantendo sua rebeldia.' },
    { id: 'maggie', name: 'Maggie Greene', status: 'alive', description: 'Buscando vingança pela morte de Glenn.' },
    { id: 'glenn', name: 'Glenn Rhee', status: 'alive', description: 'O coração do grupo.' },
    { id: 'abraham', name: 'Abraham Ford', status: 'alive', description: 'Um soldado destemido.' },
    { id: 'eugene', name: 'Eugene Porter', status: 'alive', description: 'Gênio da fabricação de munição.' },
    { id: 'rosita', name: 'Rosita Espinosa', status: 'alive', description: 'Sobrevivente habilidosa e determinada.' },
    { id: 'sasha', name: 'Sasha Williams', status: 'alive', description: 'Atiradora de elite em busca de propósito.' },
    { id: 'carl', name: 'Carl Grimes', status: 'alive', description: 'O futuro do novo mundo.' }
  ],
  nodes: [
    // --- SETUP (1-15) ---
    {
      id: 'negan_setup_1',
      chapterTitle: 'O Fim da Estrada',
      chapterNumber: 1,
      timer: 10,
      isCritical: true,
      defaultNextNodeId: 'negan_setup_2_wait',
      texto: 'O Santuário está em chamas. Rick e Negan estão sozinhos em uma clareira, sob uma árvore de carvalho retorcida. Ambos estão exaustos, cobertos de poeira e sangue. Negan segura Lucille, Rick sua machadinha. "Acabou, Rick. Um de nós morre hoje. E eu aposto que vai ser o cara com o complexo de herói", Negan diz, cuspindo sangue.',
      choices: [
        { rotulo: 'Atacar com fúria', nextNodeId: 'negan_setup_2_attack', addVars: { coragem: 2, risco: 2 } },
        { rotulo: 'Tentar falar sobre Carl', nextNodeId: 'negan_setup_2_carl', addVars: { moral: 2, informacao: 1 } },
        { rotulo: 'Esperar ele atacar', nextNodeId: 'negan_setup_2_wait', addVars: { risco: -1, coragem: 1 } }
      ]
    },
    {
      id: 'negan_setup_2_attack',
      texto: 'Você avança com um grito. O som da madeira de Lucille batendo no seu ombro é seco e doloroso. Você cai, mas consegue chutar as pernas dele. Negan ri, uma gargalhada rouca. "É isso que eu gosto em você, Rick! Você nunca desiste, mesmo quando está quebrado!"',
      choices: [
        { rotulo: 'Luta de solo brutal', nextNodeId: 'negan_setup_3_luta', addVars: { coragem: 1, risco: 2 } },
        { rotulo: 'Tentar desarmá-lo', nextNodeId: 'negan_setup_3_desarme', addVars: { coragem: 2 } }
      ]
    },
    {
      id: 'negan_setup_3_desarme',
      texto: 'Você agarra o cabo de Lucille. A farpa do arame farpado corta suas palmas, mas você não solta. Negan tenta te chutar para longe, mas você o puxa junto. A arma cai entre vocês.',
      choices: [
        { rotulo: 'Luta de solo brutal', nextNodeId: 'negan_setup_3_luta' }
      ]
    },
    {
      id: 'negan_setup_2_carl',
      texto: 'Negan hesita ao ouvir o nome de Carl. O sorriso dele desaparece por um segundo, substituído por uma sombra de tristeza genuína. "Carl... ele era um garoto especial. Ele queria paz. Ele via algo em mim que nem eu vejo. Mas olhe para nós, Rick. Estamos cobertos de sangue e ódio".',
      choices: [
        { rotulo: 'Dizer que ainda há tempo', nextNodeId: 'negan_setup_3_paz', addVars: { moral: 2 } },
        { rotulo: 'Aproveitar a hesitação para atacar', nextNodeId: 'negan_setup_2_attack', addVars: { moral: -2, coragem: 1 } }
      ]
    },
    {
      id: 'negan_setup_2_wait',
      texto: 'Você fica imóvel, observando cada movimento dele. Negan circula você, como um lobo. "O silêncio do herói. Clássico. Mas o silêncio não vai te salvar quando eu esmagar sua cabeça". Ele avança com um golpe descendente.',
      timer: 5,
      defaultNextNodeId: 'negan_setup_3_ferido',
      choices: [
        { rotulo: 'Esquivar e contra-atacar', nextNodeId: 'negan_setup_3_esquiva' }
      ]
    },
    {
      id: 'negan_setup_3_esquiva',
      texto: 'Você rola para o lado no último milésimo de segundo. Lucille atinge o chão com um impacto que levanta poeira. Você se levanta e atinge Negan com um soco direto no queixo.',
      choices: [
        { rotulo: 'Luta de solo brutal', nextNodeId: 'negan_setup_3_luta' }
      ]
    },
    {
      id: 'negan_setup_3_ferido',
      texto: 'O golpe te atinge de raspão na cabeça. Sua visão escurece por um momento e você cai de joelhos. Negan se prepara para o golpe final, rindo.',
      choices: [
        { rotulo: 'Luta de solo brutal', nextNodeId: 'negan_setup_3_luta' }
      ]
    },
    {
      id: 'negan_setup_3_luta',
      texto: 'Vocês rolam na terra, trocando socos e cabeçadas. É uma briga de bar no fim do mundo. Você sente o gosto de ferro na boca. Negan tenta enfiar os dedos nos seus olhos.',
      choices: [
        { rotulo: 'Morder a mão dele', nextNodeId: 'negan_setup_4_mordida', addVars: { coragem: 1, moral: -1 } },
        { rotulo: 'Usar o joelho no estômago', nextNodeId: 'negan_setup_4_joelhada', addVars: { coragem: 1 } }
      ]
    },
    {
      id: 'negan_setup_4_joelhada',
      texto: 'Você atinge o estômago dele com força. Negan perde o fôlego e se afasta, tossindo. "Golpe baixo, Rick! Eu esperava mais de você!".',
      choices: [
        { rotulo: 'Rolar para longe', nextNodeId: 'negan_esc_1_standoff' }
      ]
    },
    {
      id: 'negan_setup_3_paz',
      texto: '"Carl escreveu uma carta, Negan. Ele queria que parássemos. Ele queria um futuro". Negan baixa Lucille por um momento. "Cartas não mudam o que eu fiz, Rick. Eu matei seus amigos. Eu quebrei você".',
      choices: [
        { rotulo: 'Mostrar a carta (se tiver)', nextNodeId: 'negan_setup_4_carta', addVars: { moral: 1 } },
        { rotulo: 'Dizer que o perdão é possível', nextNodeId: 'negan_setup_4_perdao', addVars: { moral: 2 } }
      ]
    },
    {
      id: 'negan_setup_4_carta',
      texto: 'Você tira a carta amassada do bolso. Negan a pega com mãos trêmulas. Ele lê em silêncio por um longo tempo. Uma lágrima solitária corta a sujeira no rosto dele. "Ele... ele era melhor que todos nós".',
      choices: [
        { rotulo: 'Aproveitar o momento de paz', nextNodeId: 'negan_esc_1_standoff' }
      ]
    },
    {
      id: 'negan_setup_4_perdao',
      texto: '"O perdão não é para você, Negan. É para nós. Para que possamos ser algo mais do que monstros", você diz. Ele te olha com uma mistura de ódio e admiração.',
      choices: [
        { rotulo: 'Aproveitar o momento de paz', nextNodeId: 'negan_esc_1_standoff' }
      ]
    },
    {
      id: 'negan_setup_4_mordida',
      texto: 'Negan grita e se afasta, segurando a mão sangrando. "Seu animal! Você é igual a mim!". Ele recupera Lucille e se prepara para um golpe final.',
      choices: [
        { rotulo: 'Rolar para longe', nextNodeId: 'negan_esc_1_standoff' }
      ]
    },

    // --- ESCALADA (16-40) ---
    {
      id: 'negan_esc_1_standoff',
      chapterTitle: 'Sangue e Poeira',
      chapterNumber: 2,
      texto: 'A luta é interrompida pelo som de motores. Um grupo de Salvadores sobreviventes aparece no topo da colina, liderados por Simon. Eles não parecem querer ajudar Negan. Simon segura um rifle. "Olhem só... os dois reis na lama. É hora de uma nova gerência".',
      choices: [
        { rotulo: 'Propor trégua temporária com Negan', nextNodeId: 'negan_esc_2_tregua', addVars: { moral: 1, coragem: 2 } },
        { rotulo: 'Tentar atirar em Simon', nextNodeId: 'negan_esc_2_tiro_simon', addVars: { coragem: 1, risco: 2 } },
        { rotulo: 'Negan ataca Simon sozinho', nextNodeId: 'negan_esc_2_negan_furia', addVars: { risco: 1 } }
      ]
    },
    {
      id: 'negan_esc_2_negan_furia',
      texto: 'Negan solta um grito primal e corre em direção a Simon, ignorando as balas. "SIMON! SEU VERME TRAIDOR!". Ele derruba dois Salvadores antes de ser cercado. Você precisa agir.',
      choices: [
        { rotulo: 'Ajudar Negan', nextNodeId: 'negan_esc_3_batalha' }
      ]
    },
    {
      id: 'negan_esc_2_tregua',
      texto: 'Você olha para Negan. Ele entende. "Parece que temos um problema em comum, Rick". Vocês dois se levantam, ombro a ombro contra Simon e seus traidores. Simon ri. "Que fofo. Os dois vão morrer juntos".',
      choices: [
        { rotulo: 'Lutar contra os traidores', nextNodeId: 'negan_esc_3_batalha', addVars: { coragem: 2, relacao_grupo: 1 } }
      ]
    },
    {
      id: 'negan_esc_2_tiro_simon',
      texto: 'Você dispara sua última bala. Simon é atingido no ombro, mas não cai. "Rick Grimes... você acabou de assinar sua sentença!". Os Salvadores de Simon começam a atirar.',
      choices: [
        { rotulo: 'Buscar cobertura com Negan', nextNodeId: 'negan_esc_3_cobertura' }
      ]
    },
    {
      id: 'negan_esc_3_batalha',
      texto: 'É uma carnificina. Você e Negan lutam como se fossem parceiros há anos. Ele protege suas costas, você as dele. Simon cai sob o peso de Lucille. "Isso... é... por... Alexandria!", Negan ruge a cada golpe.',
      choices: [
        { rotulo: 'Ajudar Negan contra Simon', nextNodeId: 'negan_esc_4_simon_morte', addVars: { moral: 1, coragem: 1 } },
        { rotulo: 'Deixar Negan finalizar', nextNodeId: 'negan_esc_4_simon_morte', addVars: { moral: -1 } }
      ]
    },
    {
      id: 'negan_esc_4_simon_morte',
      texto: 'Simon está morto. Os outros Salvadores traidores fogem. Negan cai de joelhos, exausto. O corte no pescoço dele, feito durante a luta inicial, está sangrando muito. Ele está pálido. "Bem... Rick... parece que... eu ganhei um pouco mais de tempo".',
      choices: [
        { rotulo: 'Aproximar-se de Negan', nextNodeId: 'negan_ponr_start' }
      ]
    },
    {
      id: 'negan_esc_3_cobertura',
      texto: 'Vocês se escondem atrás de um caminhão tombado. Balas ricocheteiam no metal. "Rick, se morrermos aqui, eu quero que saiba... eu teria matado você com prazer, mas Simon... Simon é um verme".',
      choices: [
        { rotulo: 'Planejar um flanco', nextNodeId: 'negan_esc_3_batalha', addVars: { coragem: 1 } }
      ]
    },

    // --- PONTO SEM RETORNO (41-50) ---
    {
      id: 'negan_ponr_start',
      chapterTitle: 'Misericórdia ou Vingança',
      chapterNumber: 3,
      isCritical: true,
      criticalNode: true,
      texto: 'O resto do seu grupo chega. Maggie, Daryl, Michonne e os outros cercam a clareira. Maggie vê Negan no chão e saca sua arma. "Rick! Saia da frente! Agora!". Negan olha para você, esperando o golpe final. Ele não implora. Ele apenas aceita.',
      choices: [
        { rotulo: 'Cortar a garganta de Negan: "Isso é pelo Glenn"', nextNodeId: 'negan_climax_vinganca', relationshipFeedback: 'Maggie sente que a justiça foi feita, mas Michonne vê o fim da esperança.', addVars: { moral: -10, relacao_grupo: 5 }, critical: true, criticalLevel: 3 },
        { rotulo: 'Salvar Negan: "Minha misericórdia prevalece sobre minha vingança"', nextNodeId: 'negan_climax_perdao', relationshipFeedback: 'Maggie te odeia agora, mas você honrou o desejo de Carl.', addVars: { moral: 15, relacao_grupo: -5 }, critical: true, criticalLevel: 3 },
        { rotulo: 'Deixar Maggie decidir', nextNodeId: 'negan_climax_maggie', addVars: { moral: -2, relacao_grupo: 2 }, critical: true, criticalLevel: 2 }
      ]
    },
    {
      id: 'negan_climax_vinganca',
      texto: 'Você enterra sua faca no pescoço de Negan. O sangue jorra quente em suas mãos. Ele engasga, um último sorriso desafiador nos lábios, e morre. Maggie cai de joelhos, chorando de alívio. Mas Michonne se afasta, o rosto sombrio. "Rick... o que nós nos tornamos?".',
      choices: [
        { rotulo: 'Ver Consequências', nextNodeId: 'negan_consequencias_start', killCharacter: ['negan'] }
      ]
    },
    {
      id: 'negan_climax_perdao',
      texto: 'Você grita: "Siddiq! Salve ele!". Maggie tenta avançar, mas Daryl a segura. "NÃO! ELE MATOU O GLENN!", ela grita, a voz quebrada. Você olha para todos. "Nós vamos construir algo novo. E não começa com uma execução. Carl queria isso. Eu quero isso".',
      choices: [
        { rotulo: 'Ver Consequências', nextNodeId: 'negan_consequencias_start' }
      ]
    },
    {
      id: 'negan_climax_maggie',
      texto: 'Você se afasta. Maggie caminha até Negan, a arma apontada para a testa dele. Negan olha para ela. "Faça logo, Maggie. Você merece". Maggie treme, o dedo no gatilho.',
      choices: [
        { rotulo: 'Maggie atira', nextNodeId: 'negan_climax_vinganca' },
        { rotulo: 'Maggie desiste e chora', nextNodeId: 'negan_climax_perdao' }
      ]
    },

    // --- CONSEQUÊNCIAS (51-65) ---
    {
      id: 'negan_consequencias_start',
      chapterTitle: 'O Novo Mundo',
      chapterNumber: 4,
      texto: 'Meses se passaram. Alexandria, Hilltop e o Reino estão tentando viver em paz. O Santuário foi desmantelado. Rick está no topo do muro, olhando para as plantações. O mundo ainda é perigoso, mas há uma chance.',
      choices: [
        { rotulo: 'Ver Resultado Final', nextNodeId: 'negan_final_check' }
      ]
    },
    {
      id: 'negan_final_check',
      texto: 'O destino do novo mundo foi decidido pelas suas mãos.',
      choices: [
        { rotulo: 'A Promessa de Carl', nextNodeId: 'negan_end_hero', condition: 'moral > 10' },
        { rotulo: 'O Ciclo de Ódio', nextNodeId: 'negan_end_tragic', condition: 'moral < 0' },
        { rotulo: 'Paz Armada', nextNodeId: 'negan_end_dark', condition: 'moral >= 0 && moral <= 10' }
      ]
    },
    {
      id: 'negan_end_hero',
      texto: 'Negan está em uma cela, mas vivo. Ele se tornou uma lembrança do que não devemos ser. As comunidades prosperam e a visão de Carl de um futuro pacífico está se tornando realidade. Você é o líder que o mundo precisava.',
      characterAlive: ['negan'],
      isEnding: true,
      endingId: 'negan_hero',
      endingTitle: 'Final Heróico: A Promessa de Carl',
      endingType: 'heroico'
    },
    {
      id: 'negan_end_tragic',
      texto: 'Negan está morto, mas a morte dele não trouxe paz. Maggie se separou de Alexandria e uma guerra civil entre as comunidades parece iminente. O sangue só trouxe mais sangue, e o sonho de Carl morreu com Negan.',
      characterDead: ['negan'],
      isEnding: true,
      endingId: 'negan_tragic',
      endingTitle: 'Final Trágico: Sangue por Sangue',
      endingType: 'tragico'
    },
    {
      id: 'negan_end_dark',
      texto: 'A paz é frágil. Negan foi poupado, mas o ressentimento é profundo. Muitos abandonaram as comunidades, incapazes de perdoar. Você governa sobre um povo dividido e amargo. A sobrevivência continua, mas a alma do grupo está ferida.',
      isEnding: true,
      endingId: 'negan_dark',
      endingTitle: 'Final Sombrio: Paz de Vidro',
      endingType: 'sombrio'
    }
  ]
};

export const ALL_EPISODES: Episode[] = [
  EPISODE_ALEXANDRIA,
  EPISODE_HILLTOP,
  EPISODE_NEGAN
];
