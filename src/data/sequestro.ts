import { Episode } from '../types';

export const EPISODE_SEQUESTRO: Episode = {
  id: 'hilltop',
  titulo: '48 Horas de Agonia',
  descricao: 'Seu filho foi sequestrado. O relógio está correndo. Você tem 48 horas para trazê-lo de volta.',
  startNodeId: 'start',
  nodes: [
    {
      id: 'start',
      chapterTitle: 'Capítulo 1: O Desaparecimento',
      texto: 'Você chega em casa e encontra a porta aberta. O berço está vazio. No chão, um bilhete escrito com recortes de jornal: "48 horas. Sem polícia. 1 milhão de reais". O relógio marca 18:00. A agonia começa agora.',
      choices: [
        { rotulo: 'Ligar para a polícia imediatamente', nextNodeId: 'ligar_policia', feedback: 'A polícia está a caminho, mas o risco aumentou.', addVars: { risco: 2, confianca: 1 } },
        { rotulo: 'Tentar resolver sozinho', nextNodeId: 'resolver_sozinho', feedback: 'Você escolheu o caminho do silêncio.', addVars: { risco: -1, coragem: 1 } }
      ]
    },
    {
      id: 'ligar_policia',
      texto: 'O Detetive Santos chega. Ele é experiente, mas você sente que ele esconde algo. "Vamos rastrear as chamadas, mas você precisa manter a calma".',
      choices: [
        { rotulo: 'Confiar em Santos', nextNodeId: 'confiar_santos', feedback: 'Santos agora é seu aliado oficial.', addVars: { confianca: 2 } },
        { rotulo: 'Investigar o passado de Santos', nextNodeId: 'investigar_santos', feedback: 'Você descobriu que Santos tem dívidas de jogo.', addVars: { pistas_coletadas: 1 } }
      ]
    },
    {
      id: 'resolver_sozinho',
      texto: 'Você vasculha o quarto. Encontra um rastro de lama que leva até o quintal. Há marcas de pneus de uma van branca.',
      choices: [
        { rotulo: 'Seguir o rastro de lama', nextNodeId: 'seguir_rastro', feedback: 'Pista coletada: Van branca.', addVars: { pistas_coletadas: 1 } },
        { rotulo: 'Verificar as câmeras do vizinho', nextNodeId: 'cameras_vizinho', feedback: 'Pista coletada: Placa parcial.', addVars: { pistas_coletadas: 1 } }
      ]
    },
    {
      id: 'cameras_vizinho',
      texto: 'O vizinho, Sr. Jorge, é um ex-militar paranoico. "Eu vi a van, mas só te mostro as imagens se você me ajudar com um problema".',
      choices: [
        { rotulo: 'Ajudar Jorge', nextNodeId: 'ajudar_jorge', feedback: 'Jorge te deu as imagens completas.', addVars: { confianca: 1, pistas_coletadas: 1 } },
        { rotulo: 'Ameaçar Jorge', nextNodeId: 'ameacar_jorge', feedback: 'Jorge te deu as imagens, mas agora ele te odeia.', addVars: { risco: 1, reputacao: -1 } }
      ]
    },
    {
      id: 'seguir_rastro',
      texto: 'O rastro termina em um galpão abandonado na periferia. O relógio marca 36 horas restantes. Você ouve um choro vindo de dentro.',
      choices: [
        { rotulo: 'Invadir o galpão', nextNodeId: 'invadir_galpao', feedback: 'Era uma armadilha! Você foi cercado.', addVars: { risco: 3 } },
        { rotulo: 'Observar de longe', nextNodeId: 'observar_galpao', feedback: 'Você viu um homem saindo. É o seu ex-marido.', addVars: { pistas_coletadas: 1 } }
      ]
    },
    {
      id: 'observar_galpao',
      chapterTitle: 'Capítulo 2: O Rastro Digital',
      texto: 'Seu ex-marido, Paulo, parece nervoso. Ele entra em um carro preto. Você decide segui-lo ou confrontá-lo?',
      choices: [
        { rotulo: 'Seguir Paulo', nextNodeId: 'seguir_paulo', feedback: 'Ele parou em um cyber café.', addVars: { pistas_coletadas: 1 } },
        { rotulo: 'Confrontar Paulo agora', nextNodeId: 'confrontar_paulo', feedback: 'Paulo jura que está sendo chantageado também.', addVars: { confianca: -1 } }
      ]
    },
    {
      id: 'seguir_paulo',
      texto: 'No cyber café, Paulo acessa a deep web. Você consegue ver a tela por cima do ombro dele. Ele está enviando coordenadas.',
      choices: [
        { rotulo: 'Fotografar a tela', nextNodeId: 'fotografar_tela', feedback: 'Pista coletada: Coordenadas do cativeiro.', addVars: { pistas_coletadas: 1 }, setFlags: { coordenadas_cativeiro: true } },
        { rotulo: 'Interrompê-lo', nextNodeId: 'interromper_paulo' }
      ]
    },
    {
      id: 'investigar_santos',
      texto: 'Você descobre que Santos frequenta o mesmo cassino clandestino que o seu ex-marido. A conexão é óbvia demais para ser coincidência.',
      choices: [
        { rotulo: 'Chantagear Santos', nextNodeId: 'chantagear_santos', feedback: 'Santos está sob seu controle agora.', addVars: { risco: 2, coragem: 1 } },
        { rotulo: 'Denunciar Santos anonimamente', nextNodeId: 'denunciar_santos', feedback: 'Santos foi afastado, mas agora você está sozinho.', addVars: { confianca: -2 } }
      ]
    },
    {
      id: 'ajudar_jorge',
      texto: 'Jorge te mostra que a van pertence a uma empresa de fachada chamada "Limpezas Rápidas". O relógio marca 24 horas restantes.',
      choices: [
        { rotulo: 'Ir até a sede da empresa', nextNodeId: 'sede_empresa', feedback: 'Pista coletada: Endereço da sede.', addVars: { pistas_coletadas: 1 } },
        { rotulo: 'Pesquisar a empresa online', nextNodeId: 'pesquisar_empresa', feedback: 'Pista coletada: O dono é um laranja.', addVars: { pistas_coletadas: 1 } }
      ]
    },
    {
      id: 'sede_empresa',
      texto: 'A sede é um escritório minúsculo. Você encontra um notebook aberto com um chat ativo. "O pacote está pronto para o embarque".',
      choices: [
        { rotulo: 'Responder ao chat', nextNodeId: 'responder_chat', feedback: 'Você marcou um encontro falso.', addVars: { risco: 2 } },
        { rotulo: 'Instalar um rastreador no notebook', nextNodeId: 'instalar_rastreador', feedback: 'Pista coletada: Localização em tempo real.', addVars: { pistas_coletadas: 1 }, setFlags: { rastreador_ativo: true } }
      ]
    },
    {
      id: 'responder_chat',
      texto: 'Eles marcam no Porto. O relógio marca 12 horas restantes. Você precisa de reforços ou vai sozinho?',
      choices: [
        { rotulo: 'Pedir ajuda ao Santos', nextNodeId: 'ajuda_santos', condition: 'confianca > 0' },
        { rotulo: 'Pedir ajuda ao Jorge', nextNodeId: 'ajuda_jorge', condition: 'confianca > 0' },
        { rotulo: 'Ir sozinho com uma arma', nextNodeId: 'ir_sozinho_porto', addVars: { coragem: 2 } }
      ]
    },
    {
      id: 'ir_sozinho_porto',
      chapterTitle: 'Capítulo 3: O Ponto Sem Volta',
      texto: 'O Porto está deserto. O som das ondas batendo nos cascos é a única trilha sonora. Você vê a van branca estacionada perto do armazém 4.',
      choices: [
        { rotulo: 'Aproximar-se furtivamente', nextNodeId: 'furtividade_porto', addVars: { coragem: 1 } },
        { rotulo: 'Atirar nos pneus da van', nextNodeId: 'atirar_pneus', addVars: { risco: 2 } }
      ]
    },
    {
      id: 'furtividade_porto',
      texto: 'Você entra no armazém. Seu filho está em uma caixa de madeira. Santos está lá, apontando uma arma para Paulo. "Você não devia ter vindo, Lobo".',
      choices: [
        { rotulo: 'Tentar negociar com Santos', nextNodeId: 'negociar_santos', feedback: 'Santos hesita.', addVars: { confianca: 1 } },
        { rotulo: 'Atacar Santos', nextNodeId: 'atacar_santos', addVars: { risco: 3 } }
      ]
    },
    {
      id: 'negociar_santos',
      texto: 'Santos revela que a babá, Clara, foi quem deu a chave da casa. Ela é a facilitadora interna.',
      choices: [
        { rotulo: 'Usar essa informação contra ele', nextNodeId: 'chantagem_final' },
        { rotulo: 'Chamar a polícia agora', nextNodeId: 'chamar_policia_final' }
      ]
    },
    {
      id: 'chantagem_final',
      texto: 'Você diz que já enviou as provas contra Clara e Santos para a corregedoria. Ele se rende. O relógio marca 1 hora restante.',
      choices: [
        { rotulo: 'Resgatar seu filho', nextNodeId: 'final_bom' }
      ]
    },
    {
      id: 'final_bom',
      texto: 'Você abraça seu filho. Santos e Clara são presos. Paulo pede perdão, mas você sabe que a confiança nunca voltará. Mas hoje, você venceu o relógio.',
      isEnding: true,
      endingId: 'bom_sequestro',
      endingTitle: 'Final Bom: O Resgate do Amanhã',
      endingType: 'heroico'
    },
    {
      id: 'final_ruim',
      texto: 'Você hesitou. Santos atirou. Tudo escurece enquanto você ouve o choro do seu filho se distanciando em um barco. Você falhou.',
      isEnding: true,
      endingId: 'ruim_sequestro',
      endingTitle: 'Final Ruim: Silêncio no Porto',
      endingType: 'tragico'
    },
    {
      id: 'final_ambiguo',
      texto: 'Você salvou seu filho, mas Santos fugiu com o dinheiro. Você vive com medo de que ele volte um dia para terminar o serviço.',
      isEnding: true,
      endingId: 'ambiguo_sequestro',
      endingTitle: 'Final Ambíguo: Liberdade Vigiada',
      endingType: 'sombrio'
    },
    {
      id: 'final_secreto',
      texto: 'Você descobre que o sequestro foi um teste de fidelidade orquestrado por uma organização maior da qual Santos faz parte. Você agora é um deles, para proteger seu filho.',
      isEnding: true,
      endingId: 'secreto_sequestro',
      endingTitle: 'Final Secreto: O Pacto de Sangue',
      endingType: 'secreto'
    },
    // Nodes adicionais para volume
    { id: 'confrontar_paulo', texto: '"Eu perdi tudo no jogo, Lobo! Eles disseram que se eu ajudasse, as dívidas sumiriam!". Paulo está desesperado.', choices: [{ rotulo: 'Usar Paulo como isca', nextNodeId: 'paulo_isca', addVars: { risco: 2 } }] },
    { id: 'paulo_isca', texto: 'Paulo vai ao encontro marcado. Você o segue de longe.', choices: [{ rotulo: 'Ver quem aparece', nextNodeId: 'furtividade_porto' }] },
    { id: 'interromper_paulo', texto: 'Paulo fecha o notebook rapidamente. "O que você está fazendo aqui?". Ele tenta fugir.', choices: [{ rotulo: 'Derrubar Paulo', nextNodeId: 'confrontar_paulo' }] },
    { id: 'fotografar_tela', texto: 'As coordenadas levam a uma ilha fluvial no Rio Tietê.', choices: [{ rotulo: 'Alugar um barco', nextNodeId: 'alugar_barco', addVars: { coragem: 1 } }] },
    { id: 'alugar_barco', texto: 'O barqueiro parece suspeito. "Lugar perigoso aquele, senhor".', choices: [{ rotulo: 'Pagar o dobro', nextNodeId: 'furtividade_porto' }] },
    { id: 'denunciar_santos', texto: 'A corregedoria age rápido. Santos é preso em flagrante com o dinheiro do resgate.', choices: [{ rotulo: 'Interrogá-lo na cela', nextNodeId: 'negociar_santos' }] },
    { id: 'pesquisar_empresa', texto: 'O dono é um homem morto há 5 anos. Alguém está usando a identidade dele.', choices: [{ rotulo: 'Rastrear o IP do site', nextNodeId: 'sede_empresa', addVars: { pistas_coletadas: 1 } }] },
    { id: 'instalar_rastreador', texto: 'O sinal se move para o Porto de Santos.', choices: [{ rotulo: 'Seguir o sinal', nextNodeId: 'ir_sozinho_porto' }] },
    { id: 'ajuda_jorge', texto: 'Jorge traz um rifle. "Vamos acabar com esses vermes".', choices: [{ rotulo: 'Ir com Jorge ao Porto', nextNodeId: 'furtividade_porto', addVars: { confianca: 2 } }] },
    { id: 'atirar_pneus', texto: 'A van derrapa e bate. Homens armados saem atirando.', choices: [{ rotulo: 'Procurar cobertura', nextNodeId: 'furtividade_porto' }] },
    { id: 'atacar_santos', texto: 'Você pula sobre ele. A arma dispara. Paulo é atingido.', choices: [{ rotulo: 'Verificar Paulo', nextNodeId: 'final_ambiguo' }] },
    { id: 'chamar_policia_final', texto: 'As sirenes ecoam. Santos tenta fugir, mas é cercado. Paulo é levado para o hospital.', choices: [{ rotulo: 'Finalizar resgate', nextNodeId: 'final_bom' }] },
    { id: 'falar_vizinho_jorge_2', texto: 'Jorge revela que viu a van passar por aqui várias vezes na última semana. "Eles estavam te vigiando, Lobo".', choices: [{ rotulo: 'Perguntar sobre outros carros', nextNodeId: 'outros_carros', addVars: { pistas_coletadas: 1 } }] },
    { id: 'outros_carros', texto: '"Um sedan preto costumava parar na esquina. O motorista falava com a sua babá, Clara".', choices: [{ rotulo: 'Confrontar Clara', nextNodeId: 'confrontar_clara', addVars: { pistas_coletadas: 1 } }] },
    { id: 'confrontar_clara', texto: 'Clara entra em pânico. "Eles ameaçaram minha família! Eu tive que dar a chave!". Ela te entrega um número de telefone.', choices: [{ rotulo: 'Rastrear o número', nextNodeId: 'rastrear_numero', addVars: { pistas_coletadas: 1 } }] },
    { id: 'rastrear_numero', texto: 'O número pertence a um galpão de cargas no aeroporto. O relógio marca 18 horas restantes.', choices: [{ rotulo: 'Ir ao aeroporto', nextNodeId: 'aeroporto_investigacao' }] },
    { id: 'aeroporto_investigacao', texto: 'No aeroporto, você vê Santos conversando com um piloto. Eles estão preparando um jato particular.', choices: [{ rotulo: 'Sabotar o jato', nextNodeId: 'sabotar_jato', addVars: { coragem: 2, risco: 2 } }, { rotulo: 'Chamar reforços', nextNodeId: 'ajuda_santos', condition: 'confianca > 0' }] },
    { id: 'sabotar_jato', texto: 'Você corta os cabos de combustível. O jato não vai a lugar nenhum. Mas um segurança te viu.', choices: [{ rotulo: 'Lutar com o segurança', nextNodeId: 'luta_seguranca', addVars: { risco: 3 } }] },
    { id: 'luta_seguranca', texto: 'Você o nocauteia, mas o alarme soa. Você tem que agir rápido.', choices: [{ rotulo: 'Correr para o hangar 4', nextNodeId: 'furtividade_porto' }] },
    { id: 'falar_midia', texto: 'Você decide falar com a imprensa para pressionar os sequestradores. "Eles não vão machucar uma criança com o mundo inteiro assistindo".', choices: [{ rotulo: 'Dar entrevista ao vivo', nextNodeId: 'entrevista_ao_vivo', addVars: { risco: 4, reputacao: 2 } }] },
    { id: 'entrevista_ao_vivo', texto: 'A entrevista é um sucesso, mas os sequestradores ligam furiosos. "Você quebrou a regra! O preço agora é o dobro!".', choices: [{ rotulo: 'Tentar acalmá-los', nextNodeId: 'acalmar_sequestradores', addVars: { confianca: -1 } }] },
    { id: 'acalmar_sequestradores', texto: 'Eles te dão mais 6 horas, mas exigem que você vá ao Porto sozinho.', choices: [{ rotulo: 'Ir ao Porto', nextNodeId: 'ir_sozinho_porto' }] },
    { id: 'investigar_passado_paulo', texto: 'Você descobre que Paulo tinha uma conta secreta no exterior com 1 milhão de reais. O dinheiro do sequestro já estava lá.', choices: [{ rotulo: 'Confrontar Paulo sobre a conta', nextNodeId: 'confrontar_paulo_conta', addVars: { pistas_coletadas: 1 } }] },
    { id: 'confrontar_paulo_conta', texto: '"Esse dinheiro era para o futuro dele, Lobo! Eu não roubei!". Paulo parece estar dizendo a verdade.', choices: [{ rotulo: 'Acreditar em Paulo', nextNodeId: 'confiar_paulo', addVars: { confianca: 1 } }] },
    { id: 'confiar_paulo', texto: 'Paulo te entrega um pendrive com os nomes de todos os envolvidos no esquema de lavagem de dinheiro do Santos.', choices: [{ rotulo: 'Usar o pendrive como moeda de troca', nextNodeId: 'negociar_santos', addVars: { pistas_coletadas: 1 } }] },
    { id: 'easter_egg_3', texto: 'Você encontrou um boneco do seu filho que toca uma música familiar. A música parece conter um código em morse.', choices: [{ rotulo: 'Isso me dá forças', nextNodeId: 'start' }] },
    { id: 'easter_egg_4', texto: 'Você encontrou um jornal de 1990 prevendo o seu futuro. A manchete diz: "O Lobo que Salvou a Criança".', choices: [{ rotulo: 'Sinistro...', nextNodeId: 'start' }] }
  ]
};
