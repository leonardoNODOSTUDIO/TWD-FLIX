import { Episode } from '../types';

export const EPISODE_BLACKWOOD: Episode = {
  id: 'negan',
  titulo: 'O Eco de Blackwood',
  descricao: 'Uma pousada que guarda segredos sombrios. Siga as regras ou enfrente as consequências do que habita nas sombras.',
  startNodeId: 'start',
  nodes: [
    {
      id: 'start',
      chapterTitle: 'Capítulo 1: A Hospedagem',
      texto: 'Você chega à Pousada Blackwood sob um nevoeiro denso. A recepcionista, uma mulher pálida chamada Sra. Blackwood, entrega a chave do quarto 13. "Aqui estão as regras, hóspede. Siga-as e você terá uma noite tranquila. Ignore-as e... bem, ninguém ignora as regras aqui duas vezes".',
      choices: [
        { rotulo: 'Ler as regras com atenção', nextNodeId: 'ler_regras', feedback: 'Você agora conhece as 5 regras de Blackwood.', addVars: { pistas_coletadas: 1 }, setFlags: { leu_regras: true } },
        { rotulo: 'Ignorar as regras e ir para o quarto', nextNodeId: 'ir_quarto', feedback: 'Você escolheu o caminho da ignorância.', addVars: { risco: 2 } }
      ]
    },
    {
      id: 'ler_regras',
      texto: 'As regras são: 1. Não abrir a porta após a meia-noite. 2. Não seguir vozes que chamam seu nome. 3. Manter a luz do abajur acesa. 4. Não olhar no espelho do corredor. 5. Devolver tudo o que encontrar. O relógio na parede marca 23:30.',
      choices: [
        { rotulo: 'Trancar a porta e apagar a luz principal', nextNodeId: 'preparar_noite', feedback: 'Você está seguindo as regras.', addVars: { confianca: 1 } },
        { rotulo: 'Explorar a pousada antes da meia-noite', nextNodeId: 'explorar_pousada', feedback: 'Você está arriscando o seu pescoço.', addVars: { risco: 1 } }
      ]
    },
    {
      id: 'ir_quarto',
      texto: 'O quarto 13 é frio e cheira a mofo. Há um espelho grande na parede oposta à cama. Você sente que algo está errado, mas está cansado demais para pensar.',
      choices: [
        { rotulo: 'Dormir imediatamente', nextNodeId: 'dormir_quarto' },
        { rotulo: 'Olhar no espelho', nextNodeId: 'olhar_espelho', feedback: 'Você violou a regra 4!', addVars: { risco: 3 }, setFlags: { violou_regra_4: true } }
      ]
    },
    {
      id: 'explorar_pousada',
      texto: 'No corredor, você encontra uma fita cassete caída. Ela tem o seu nome escrito nela. O relógio marca 23:55.',
      choices: [
        { rotulo: 'Pegar a fita cassete', nextNodeId: 'pegar_fita', feedback: 'Objeto coletado: Fita Cassete.', addVars: { pistas_coletadas: 1 }, setFlags: { tem_fita: true } },
        { rotulo: 'Deixar a fita onde está', nextNodeId: 'deixar_fita', feedback: 'Você respeitou a regra 5.', addVars: { confianca: 1 } }
      ]
    },
    {
      id: 'pegar_fita',
      texto: 'Você guarda a fita. De repente, ouve um sussurro vindo do final do corredor: "Venha aqui, Lobo... eu tenho algo para você". É a voz da sua mãe, que morreu há anos.',
      choices: [
        { rotulo: 'Seguir a voz', nextNodeId: 'seguir_voz', feedback: 'Você violou a regra 2!', addVars: { risco: 3 }, setFlags: { violou_regra_2: true } },
        { rotulo: 'Voltar correndo para o quarto', nextNodeId: 'voltar_quarto', feedback: 'Você respeitou a regra 2.', addVars: { confianca: 1 } }
      ]
    },
    {
      id: 'preparar_noite',
      chapterTitle: 'Capítulo 2: O Despertar das Sombras',
      texto: 'Meia-noite. O silêncio é interrompido por três batidas lentas na porta. "Por favor, abra... está tão frio aqui fora...". É a voz da Sra. Blackwood, mas soa distorcida.',
      choices: [
        { rotulo: 'Abrir a porta', nextNodeId: 'abrir_porta', feedback: 'Você violou a regra 1!', addVars: { risco: 5 }, setFlags: { violou_regra_1: true } },
        { rotulo: 'Permanecer em silêncio', nextNodeId: 'silencio_quarto', feedback: 'Você respeitou a regra 1.', addVars: { confianca: 2 } }
      ]
    },
    {
      id: 'silencio_quarto',
      texto: 'As batidas cessam. Você ouve algo arranhando a madeira do lado de fora. A luz do abajur começa a piscar. Você nota um mapa da pousada escondido sob o travesseiro.',
      choices: [
        { rotulo: 'Estudar o mapa', nextNodeId: 'estudar_mapa', feedback: 'Objeto coletado: Mapa de Blackwood.', addVars: { pistas_coletadas: 1 }, setFlags: { tem_mapa: true } },
        { rotulo: 'Tentar dormir', nextNodeId: 'dormir_quarto' }
      ]
    },
    {
      id: 'olhar_espelho',
      texto: 'Seu reflexo no espelho não é você. É uma criatura com olhos negros e um sorriso rasgado. Ela aponta para o seu pescoço.',
      choices: [
        { rotulo: 'Quebrar o espelho', nextNodeId: 'quebrar_espelho', addVars: { coragem: 2, risco: 2 } },
        { rotulo: 'Desviar o olhar', nextNodeId: 'desviar_olhar', addVars: { coragem: -1 } }
      ]
    },
    {
      id: 'estudar_mapa',
      texto: 'O mapa mostra uma sala secreta atrás da recepção. Há uma anotação: "Onde o eco nasce". Você precisa de uma chave antiga para entrar lá.',
      choices: [
        { rotulo: 'Procurar a chave na recepção', nextNodeId: 'procurar_chave', feedback: 'Você está saindo do quarto após a meia-noite!', addVars: { risco: 3 } },
        { rotulo: 'Esperar o amanhecer', nextNodeId: 'esperar_amanhecer' }
      ]
    },
    {
      id: 'procurar_chave',
      texto: 'A recepção está vazia, mas cheia de sombras que se movem. Você encontra a chave antiga em um pote de vidro. Ao lado, há um gravador de fitas.',
      choices: [
        { rotulo: 'Pegar a chave', nextNodeId: 'pegar_chave', feedback: 'Objeto coletado: Chave Antiga.', addVars: { pistas_coletadas: 1 }, setFlags: { tem_chave: true } },
        { rotulo: 'Ouvir a fita cassete no gravador', nextNodeId: 'ouvir_fita', condition: 'tem_fita' }
      ]
    },
    {
      id: 'ouvir_fita',
      texto: 'A fita revela que a Sra. Blackwood sacrifica hóspedes para manter a pousada viva. "O eco precisa de sangue, o eco precisa de medo".',
      choices: [
        { rotulo: 'Confrontar a Sra. Blackwood', nextNodeId: 'confrontar_blackwood', addVars: { coragem: 3 } },
        { rotulo: 'Tentar fugir da pousada', nextNodeId: 'tentar_fugir' }
      ]
    },
    {
      id: 'confrontar_blackwood',
      chapterTitle: 'Capítulo 3: O Eco Eterno',
      texto: 'Ela está na cozinha, afiando um cutelo. "Você ouviu a fita, não é? Uma pena. Você era um hóspede tão obediente". As sombras na sala começam a se materializar.',
      choices: [
        { rotulo: 'Usar a chave antiga para abrir a sala secreta', nextNodeId: 'abrir_sala_secreta', condition: 'tem_chave' },
        { rotulo: 'Lutar com a Sra. Blackwood', nextNodeId: 'lutar_blackwood', addVars: { risco: 5 } }
      ]
    },
    {
      id: 'abrir_sala_secreta',
      texto: 'A sala secreta está cheia de espelhos. No centro, um coração pulsante feito de sombras. É a origem do eco.',
      choices: [
        { rotulo: 'Destruir o coração', nextNodeId: 'destruir_coracao', feedback: 'Você está acabando com a maldição!', addVars: { coragem: 5 } },
        { rotulo: 'Tornar-se o novo guardião', nextNodeId: 'novo_guardiao', feedback: 'Você sucumbiu à escuridão.', addVars: { risco: 10 } }
      ]
    },
    {
      id: 'destruir_coracao',
      texto: 'As sombras gritam e desaparecem. A pousada começa a desmoronar. Você corre para a saída.',
      choices: [
        { rotulo: 'Escapar', nextNodeId: 'final_bom', condition: 'pistas_coletadas > 2' }
      ]
    },
    {
      id: 'final_bom',
      texto: 'Você sai da pousada enquanto ela desaparece no nevoeiro. O sol nasce. Você sobreviveu a Blackwood e libertou as almas presas lá. Mas o eco ainda ressoa levemente em sua mente.',
      isEnding: true,
      endingId: 'bom_blackwood',
      endingTitle: 'Final Bom: O Despertar do Pesadelo',
      endingType: 'heroico'
    },
    {
      id: 'final_ruim',
      texto: 'Você violou regras demais. As sombras te alcançaram. Agora você é apenas mais um eco nos corredores de Blackwood, chamando pelo próximo hóspede.',
      isEnding: true,
      endingId: 'ruim_blackwood',
      endingTitle: 'Final Ruim: O Eco Eterno',
      endingType: 'tragico'
    },
    {
      id: 'final_ambiguo',
      texto: 'Você fugiu, mas levou a fita cassete com você. Em casa, você ouve a sua própria voz na fita, pedindo para voltar. Blackwood nunca te deixou de verdade.',
      isEnding: true,
      endingId: 'ambiguo_blackwood',
      endingTitle: 'Final Ambíguo: O Chamado das Sombras',
      endingType: 'sombrio'
    },
    {
      id: 'final_secreto',
      texto: 'Ao olhar no espelho da sala secreta com a fita completa, você percebe que VOCÊ é o verdadeiro Sr. Blackwood, e esta noite foi apenas uma repetição de um ciclo de cem anos.',
      isEnding: true,
      endingId: 'secreto_blackwood',
      endingTitle: 'Final Secreto: O Ciclo Infinito',
      endingType: 'secreto'
    },
    // Nodes adicionais
    { id: 'dormir_quarto', texto: 'Você tenta dormir, mas pesadelos vívidos te assombram. Você acorda com marcas de mãos no pescoço.', choices: [{ rotulo: 'Investigar o quarto', nextNodeId: 'ir_quarto' }] },
    { id: 'quebrar_espelho', texto: 'O espelho se estilhaça. Um grito inumano ecoa. Você encontrou um mapa escondido atrás do vidro!', choices: [{ rotulo: 'Pegar o mapa', nextNodeId: 'estudar_mapa', addVars: { pistas_coletadas: 1 } }] },
    { id: 'desviar_olhar', texto: 'Você fecha os olhos com força. Quando abre, o espelho está coberto por um pano preto.', choices: [{ rotulo: 'Sair do quarto', nextNodeId: 'explorar_pousada' }] },
    { id: 'deixar_fita', texto: 'Você ignora a fita. A Sra. Blackwood aparece no corredor. "Boa escolha, hóspede. A curiosidade matou muitos aqui".', choices: [{ rotulo: 'Voltar ao quarto', nextNodeId: 'preparar_noite' }] },
    { id: 'voltar_quarto', texto: 'Você se tranca. O sussurro continua do outro lado da porta até o amanhecer.', choices: [{ rotulo: 'Esperar o sol', nextNodeId: 'esperar_amanhecer' }] },
    { id: 'abrir_porta', texto: 'Não há ninguém lá fora. Apenas um par de sapatos velhos e um cheiro de terra molhada.', choices: [{ rotulo: 'Pegar os sapatos', nextNodeId: 'pegar_fita', addVars: { risco: 2 } }] },
    { id: 'esperar_amanhecer', texto: 'O sol nasce. A pousada parece normal agora. Mas a Sra. Blackwood não está em lugar nenhum.', choices: [{ rotulo: 'Partir', nextNodeId: 'final_ambiguo' }] },
    { id: 'tentar_fugir', texto: 'A porta da frente está trancada. As janelas não abrem. Você está preso.', choices: [{ rotulo: 'Procurar a chave', nextNodeId: 'procurar_chave' }] },
    { id: 'lutar_blackwood', texto: 'Ela é mais forte do que parece. Seus dedos são como garras.', choices: [{ rotulo: 'Tentar um golpe final', nextNodeId: 'final_ruim' }] },
    { id: 'novo_guardiao', texto: 'Você coloca a mão no coração de sombras. Ele para de bater e começa a pulsar no seu peito. Você sente o conhecimento de séculos fluindo.', choices: [{ rotulo: 'Aceitar o destino', nextNodeId: 'final_secreto' }] },
    { id: 'falar_hospede_antigo', texto: 'Você encontra um homem escondido no armário do quarto 14. "Eu estou aqui há anos... não saia do quarto, o corredor é uma armadilha!".', choices: [{ rotulo: 'Perguntar sobre a Sra. Blackwood', nextNodeId: 'pergunta_blackwood_hospede', addVars: { pistas_coletadas: 1 } }] },
    { id: 'pergunta_blackwood_hospede', texto: '"Ela não é humana. Ela é o eco da primeira dona, que morreu de solidão. Ela quer companhia para sempre".', choices: [{ rotulo: 'Procurar uma forma de libertá-lo', nextNodeId: 'libertar_hospede', addVars: { coragem: 1 } }] },
    { id: 'libertar_hospede', texto: 'Você precisa encontrar a certidão de óbito original na sala secreta.', choices: [{ rotulo: 'Ir para a sala secreta', nextNodeId: 'abrir_sala_secreta', condition: 'tem_chave' }] },
    { id: 'encontrar_certidao', texto: 'Na sala secreta, você encontra a certidão. O nome na certidão é o SEU nome.', choices: [{ rotulo: 'Isso não pode ser real', nextNodeId: 'crise_identidade', addVars: { risco: 5 } }] },
    { id: 'crise_identidade', texto: 'As paredes começam a sussurrar: "Bem-vindo ao lar, Lobo... bem-vindo ao lar...".', choices: [{ rotulo: 'Lutar contra a ilusão', nextNodeId: 'lutar_ilusao', addVars: { coragem: 2 } }, { rotulo: 'Aceitar a verdade', nextNodeId: 'final_secreto' }] },
    { id: 'lutar_ilusao', texto: 'Você queima a certidão. O fogo parece real e as sombras recuam por um momento.', choices: [{ rotulo: 'Correr para a saída', nextNodeId: 'destruir_coracao' }] },
    { id: 'investigar_porao', texto: 'O porão está cheio de malas de hóspedes que nunca partiram. Você encontra um diário de 1950.', choices: [{ rotulo: 'Ler o diário de 1950', nextNodeId: 'ler_diario_1950', addVars: { pistas_coletadas: 1 } }] },
    { id: 'ler_diario_1950', texto: 'O diário descreve um ritual para prender o eco usando um espelho de prata.', choices: [{ rotulo: 'Procurar o espelho de prata', nextNodeId: 'procurar_espelho_prata', addVars: { pistas_coletadas: 1 } }] },
    { id: 'procurar_espelho_prata', texto: 'O espelho está no quarto da Sra. Blackwood. Você terá que entrar lá enquanto ela está na cozinha.', choices: [{ rotulo: 'Entrar no quarto dela', nextNodeId: 'quarto_blackwood', addVars: { risco: 3 } }] },
    { id: 'quarto_blackwood', texto: 'O quarto é impecável, mas não há cama. Apenas um pedestal para o espelho de prata.', choices: [{ rotulo: 'Pegar o espelho', nextNodeId: 'pegar_espelho_prata', setFlags: { tem_espelho_prata: true } }] },
    { id: 'pegar_espelho_prata', texto: 'Com o espelho em mãos, você sente uma proteção contra as sombras.', choices: [{ rotulo: 'Confrontar a Sra. Blackwood com o espelho', nextNodeId: 'confrontar_blackwood_espelho', condition: 'tem_espelho_prata' }] },
    { id: 'confrontar_blackwood_espelho', texto: 'Ao ver o espelho, ela grita e começa a derreter. "Não! O reflexo da verdade não!".', choices: [{ rotulo: 'Usar o espelho para selar o eco', nextNodeId: 'final_bom' }] },
    { id: 'violacao_regras_consequencia', texto: 'Por ter violado as regras, a pousada agora é um labirinto sem fim. Cada porta leva de volta ao quarto 13.', choices: [{ rotulo: 'Tentar quebrar o ciclo', nextNodeId: 'final_ruim' }] },
    { id: 'easter_egg_5', texto: 'Você encontrou uma foto da sua família hospedada aqui em 1920. Você está na foto, exatamente como é hoje.', choices: [{ rotulo: 'Impossível...', nextNodeId: 'start' }] },
    { id: 'easter_egg_6', texto: 'Você encontrou um livro chamado "Como Sobreviver a IAs em 2026". O autor é você.', choices: [{ rotulo: 'Meta...', nextNodeId: 'start' }] }
  ]
};
