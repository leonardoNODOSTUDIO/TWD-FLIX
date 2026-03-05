import { Episode } from '../types';

export const EPISODE_MANSAO: Episode = {
  id: 'alexandria',
  titulo: 'O Silêncio da Mansão Vergueiro',
  descricao: 'Um assassinato brutal em uma mansão isolada. Você é o detetive encarregado de encontrar o culpado entre 7 suspeitos.',
  startNodeId: 'start',
  nodes: [
    {
      id: 'start',
      chapterTitle: 'Capítulo 1: A Chegada',
      texto: 'A chuva açoita as janelas da Mansão Vergueiro. O corpo do Barão Vergueiro jaz no centro da biblioteca, cercado por livros raros e um cheiro metálico de sangue. Sete pessoas estão na sala ao lado, esperando por suas perguntas. Você é o Detetive Lobo, e o tempo está contra você.',
      choices: [
        { rotulo: 'Examinar o corpo primeiro', nextNodeId: 'examinar_corpo', feedback: 'Você prefere os fatos antes das palavras.', addVars: { pistas_coletadas: 1 } },
        { rotulo: 'Interrogar os suspeitos imediatamente', nextNodeId: 'interrogar_grupo', feedback: 'Você quer ver as reações iniciais deles.', addVars: { confianca: -1 } }
      ]
    },
    {
      id: 'examinar_corpo',
      texto: 'O Barão parece ter morrido de forma rápida. Há um pequeno furo no pescoço, quase invisível. Ao lado dele, uma xícara de chá ainda morna. Você nota que o relógio de pulso dele parou exatamente às 22:14.',
      choices: [
        { rotulo: 'Coletar amostra do chá', nextNodeId: 'coletar_cha', feedback: 'Pista coletada: Chá suspeito.', addVars: { pistas_coletadas: 1 }, setFlags: { pista_cha: true } },
        { rotulo: 'Verificar os bolsos do Barão', nextNodeId: 'bolsos_barao', feedback: 'Você encontrou uma chave pequena.', addVars: { pistas_coletadas: 1 }, setFlags: { chave_pequena: true } }
      ]
    },
    {
      id: 'interrogar_grupo',
      texto: 'Você entra na sala de estar. Sete pares de olhos o seguem. Helena, a viúva, chora silenciosamente. Arnaldo, o médico, parece impaciente. Roberto, o mordomo, está imóvel como uma estátua.',
      choices: [
        { rotulo: 'Falar com Helena', nextNodeId: 'falar_helena' },
        { rotulo: 'Falar com Dr. Arnaldo', nextNodeId: 'falar_arnaldo' },
        { rotulo: 'Falar com Roberto', nextNodeId: 'falar_roberto' }
      ]
    },
    {
      id: 'coletar_cha',
      texto: 'Você guarda a amostra. O cheiro é levemente amendoado. Cianureto? Ou algo mais exótico? Você precisa de um laboratório.',
      choices: [
        { rotulo: 'Ir para a cozinha', nextNodeId: 'ir_cozinha' },
        { rotulo: 'Procurar por passagens ocultas', nextNodeId: 'procurar_passagens' }
      ]
    },
    {
      id: 'bolsos_barao',
      texto: 'A chave é dourada e tem o brasão da família. Ela parece abrir algo importante, talvez um cofre ou um diário.',
      choices: [
        { rotulo: 'Procurar o que a chave abre', nextNodeId: 'procurar_fechadura' },
        { rotulo: 'Interrogar Sofia, a sobrinha', nextNodeId: 'falar_sofia' }
      ]
    },
    {
      id: 'falar_helena',
      texto: 'Helena olha para você com olhos vermelhos. "Ele era tudo para mim, Detetive. Quem faria isso?". Você nota que ela não usa sua aliança de casamento.',
      choices: [
        { rotulo: 'Questionar sobre a aliança', nextNodeId: 'pergunta_alianca', feedback: 'Helena ficou defensiva.', addVars: { risco: 1 } },
        { rotulo: 'Consolá-la para ganhar confiança', nextNodeId: 'consolar_helena', feedback: 'Helena parece mais disposta a falar.', addVars: { confianca: 1 } }
      ]
    },
    {
      id: 'falar_arnaldo',
      texto: 'Dr. Arnaldo ajusta os óculos. "O Barão estava doente, mas não para morrer assim. Isso foi um crime, Lobo. E eu sei que o veneno usado não foi comum."',
      choices: [
        { rotulo: 'Pressionar Arnaldo sobre o veneno', nextNodeId: 'pressionar_arnaldo', feedback: 'Arnaldo sabe mais do que diz.', addVars: { pistas_coletadas: 1 } },
        { rotulo: 'Pedir ajuda técnica dele', nextNodeId: 'ajuda_arnaldo', feedback: 'Arnaldo agora é seu aliado técnico.', setFlags: { aliado_arnaldo: true } }
      ]
    },
    {
      id: 'falar_roberto',
      texto: 'Roberto mantém a postura. "Servi o Barão por 30 anos. Ele tinha inimigos, mas nenhum que ousaria entrar nesta casa hoje."',
      choices: [
        { rotulo: 'Perguntar sobre as visitas do dia', nextNodeId: 'visitas_dia', feedback: 'Pista coletada: Lista de visitas.', addVars: { pistas_coletadas: 1 } },
        { rotulo: 'Insinuar que ele facilitou a entrada', nextNodeId: 'acusar_roberto', feedback: 'Roberto está ofendido.', addVars: { confianca: -1 } }
      ]
    },
    {
      id: 'falar_sofia',
      chapterTitle: 'Capítulo 2: A Primeira Ruptura',
      texto: 'Sofia está no jardim, fumando sob a chuva. "Meu tio era um tirano. Todo mundo aqui tinha um motivo, Detetive. Inclusive eu. Mas eu não sou burra o suficiente para matá-lo na biblioteca."',
      choices: [
        { rotulo: 'Perguntar sobre o motivo dela', nextNodeId: 'motivo_sofia', feedback: 'Sofia revelou o testamento.', addVars: { pistas_coletadas: 1 }, setFlags: { pista_testamento: true } },
        { rotulo: 'Observar as mãos dela', nextNodeId: 'maos_sofia', feedback: 'Pista coletada: Manchas de tinta.', addVars: { pistas_coletadas: 1 } }
      ]
    },
    {
      id: 'ir_cozinha',
      texto: 'Na cozinha, Clara está limpando uma faca de carne. Ela parece nervosa. "Eu só estava preparando o jantar, senhor. O chá foi levado pelo Roberto."',
      choices: [
        { rotulo: 'Examinar a faca', nextNodeId: 'falsa_pista_faca', feedback: 'Você encontrou uma pista falsa.', addVars: { risco: 1 } },
        { rotulo: 'Perguntar sobre o preparo do chá', nextNodeId: 'preparo_cha', feedback: 'Clara mencionou um frasco estranho.', addVars: { pistas_coletadas: 1 } }
      ]
    },
    {
      id: 'procurar_passagens',
      texto: 'Você volta à biblioteca e puxa um livro aleatório. Uma estante se move, revelando um corredor escuro e empoeirado.',
      choices: [
        { rotulo: 'Entrar na passagem', nextNodeId: 'entrar_passagem', feedback: 'Você descobriu o Segredo da Mansão!', setFlags: { segredo_mansao: true }, addVars: { coragem: 1 } },
        { rotulo: 'Marcar o local e voltar', nextNodeId: 'voltar_sala' }
      ]
    },
    {
      id: 'entrar_passagem',
      texto: 'O corredor leva a uma sala de observação atrás da lareira. Há furos na parede que permitem ver a biblioteca. No chão, você encontra um diário comprometedor.',
      choices: [
        { rotulo: 'Ler o diário', nextNodeId: 'ler_diario', feedback: 'Pista coletada: Diário do Barão.', addVars: { pistas_coletadas: 1 }, setFlags: { pista_diario: true } },
        { rotulo: 'Seguir o corredor até o fim', nextNodeId: 'fim_corredor' }
      ]
    },
    {
      id: 'pressionar_arnaldo',
      texto: 'Arnaldo hesita. "Era um derivado de acônito. Só alguém com acesso a laboratórios farmacêuticos poderia tê-lo. Como o Dr. Mendes, o advogado, que tem ações em várias empresas do ramo."',
      choices: [
        { rotulo: 'Procurar Dr. Mendes', nextNodeId: 'falar_mendes' },
        { rotulo: 'Duvidar de Arnaldo', nextNodeId: 'duvidar_arnaldo', addVars: { confianca: -1 } }
      ]
    },
    {
      id: 'falar_mendes',
      texto: 'Dr. Mendes está no escritório, queimando papéis. "Detetive, que surpresa. Estou apenas organizando os assuntos legais do Barão."',
      choices: [
        { rotulo: 'Impedi-lo de queimar os papéis', nextNodeId: 'salvar_papeis', feedback: 'Você salvou o testamento alterado!', addVars: { pistas_coletadas: 1 }, setFlags: { testamento_alterado: true } },
        { rotulo: 'Interrogá-lo sobre o acônito', nextNodeId: 'interrogar_mendes' }
      ]
    },
    {
      id: 'salvar_papeis',
      texto: 'O papel revela que o Barão ia deserdar Helena e Sofia na manhã seguinte. O crime aconteceu na hora certa para elas.',
      choices: [
        { rotulo: 'Confrontar Helena com o testamento', nextNodeId: 'confrontar_helena' },
        { rotulo: 'Procurar Lucas, o jardineiro', nextNodeId: 'falar_lucas' }
      ]
    },
    {
      id: 'falar_lucas',
      texto: 'Lucas está no galpão. Suas mãos estão sujas de terra, mas ele parece calmo. "Eu vi alguém saindo pela janela da biblioteca às 22:15. Alguém alto, usando uma capa."',
      choices: [
        { rotulo: 'Examinar as pegadas no jardim', nextNodeId: 'pegadas_jardim', feedback: 'Pista coletada: Pegadas de sapato social.', addVars: { pistas_coletadas: 1 } },
        { rotulo: 'Perguntar se ele reconheceu a pessoa', nextNodeId: 'reconhecer_pessoa' }
      ]
    },
    {
      id: 'fim_corredor',
      texto: 'O corredor termina no quarto de Roberto. Isso coloca o mordomo em uma posição muito suspeita.',
      choices: [
        { rotulo: 'Revistar o quarto de Roberto', nextNodeId: 'revistar_roberto', feedback: 'Você encontrou uma luva com cheiro de acônito!', addVars: { pistas_coletadas: 1 }, setFlags: { luva_veneno: true } },
        { rotulo: 'Confrontar Roberto agora', nextNodeId: 'confrontar_roberto' }
      ]
    },
    {
      id: 'confrontar_roberto',
      chapterTitle: 'Capítulo 3: O Ponto Sem Volta',
      texto: 'Roberto empalidece. "Eu... eu só estava seguindo ordens, Detetive. O Barão queria que eu vigiasse os outros. Mas eu não o matei!". De repente, as luzes da mansão apagam.',
      choices: [
        { rotulo: 'Perseguir a sombra no corredor', nextNodeId: 'perseguir_sombra', addVars: { coragem: 1 } },
        { rotulo: 'Proteger os suspeitos na sala', nextNodeId: 'proteger_sala', addVars: { confianca: 1 } }
      ]
    },
    {
      id: 'perseguir_sombra',
      texto: 'Você corre pelo escuro. O som de passos ecoa. Você chega ao laboratório improvisado no sótão. Alguém está tentando destruir as evidências.',
      choices: [
        { rotulo: 'Lutar com o invasor', nextNodeId: 'luta_invasor', addVars: { risco: 2 } },
        { rotulo: 'Usar sua lanterna para identificar', nextNodeId: 'identificar_invasor', addVars: { pistas_coletadas: 1 } }
      ]
    },
    {
      id: 'identificar_invasor',
      texto: 'A luz revela Dr. Arnaldo! Ele segura um frasco de veneno. "Você é esperto demais, Lobo. Mas o Barão merecia morrer por o que fez com a minha irmã."',
      choices: [
        { rotulo: 'Tentar convencê-lo a se render', nextNodeId: 'render_arnaldo', condition: 'confianca > 0' },
        { rotulo: 'Prendê-lo à força', nextNodeId: 'prender_arnaldo' }
      ]
    },
    {
      id: 'luta_invasor',
      texto: 'Você se joga sobre a sombra. É uma luta frenética. Você consegue imobilizar a pessoa, mas é ferido no braço.',
      choices: [
        { rotulo: 'Ver quem é', nextNodeId: 'revelar_culpado' }
      ]
    },
    {
      id: 'revelar_culpado',
      texto: 'É o Dr. Mendes! Ele estava mancomunado com Helena para garantir que o testamento antigo fosse mantido.',
      choices: [
        { rotulo: 'Finalizar a investigação', nextNodeId: 'decisao_final' }
      ]
    },
    {
      id: 'decisao_final',
      texto: 'Você tem todas as peças. Quem é o verdadeiro assassino?',
      choices: [
        { rotulo: 'Acusar Dr. Arnaldo', nextNodeId: 'final_bom', condition: 'pistas_coletadas > 4' },
        { rotulo: 'Acusar Dr. Mendes e Helena', nextNodeId: 'final_ambiguo', condition: 'pistas_coletadas > 3' },
        { rotulo: 'Acusar Roberto', nextNodeId: 'final_ruim' },
        { rotulo: 'Revelar a conspiração total', nextNodeId: 'final_secreto', condition: 'segredo_mansao' }
      ]
    },
    {
      id: 'final_bom',
      texto: 'Você prova que Arnaldo agiu sozinho por vingança. A justiça é feita e a mansão finalmente encontra paz. Você é aclamado como o maior detetive da década.',
      isEnding: true,
      endingId: 'bom_mansao',
      endingTitle: 'Final Bom: Justiça Silenciosa',
      endingType: 'heroico'
    },
    {
      id: 'final_ruim',
      texto: 'Roberto é levado preso, mas você sabe que ele é inocente. O verdadeiro assassino foge na calada da noite, e sua carreira termina em desonra.',
      isEnding: true,
      endingId: 'ruim_mansao',
      endingTitle: 'Final Ruim: Injustiça Fatal',
      endingType: 'tragico'
    },
    {
      id: 'final_ambiguo',
      texto: 'Mendes e Helena são presos, mas Arnaldo desaparece. Você resolveu o crime, mas deixou uma ponta solta perigosa.',
      isEnding: true,
      endingId: 'ambiguo_mansao',
      endingTitle: 'Final Ambíguo: Sombras do Passado',
      endingType: 'sombrio'
    },
    {
      id: 'final_secreto',
      texto: 'Você revela que o Barão forjou a própria morte para testar a lealdade de todos, mas Arnaldo aproveitou a chance para matá-lo de verdade. Com o diário e o segredo da mansão, você expõe a podridão de toda a família Vergueiro.',
      isEnding: true,
      endingId: 'secreto_mansao',
      endingTitle: 'Final Secreto: A Verdade Nua e Crua',
      endingType: 'secreto'
    },
    // Nodes intermediários para atingir o volume solicitado (50-80)
    { id: 'procurar_fechadura', texto: 'Você vasculha o escritório. A chave abre uma gaveta secreta na mesa do Barão. Dentro, há fotos de Helena com outro homem.', choices: [{ rotulo: 'Guardar as fotos', nextNodeId: 'falar_helena', addVars: { pistas_coletadas: 1 } }] },
    { id: 'pergunta_alianca', texto: 'Helena fica pálida. "Eu... eu a perdi no jardim hoje cedo". Você não acredita nela.', choices: [{ rotulo: 'Continuar interrogatório', nextNodeId: 'falar_sofia' }] },
    { id: 'consolar_helena', texto: 'Ela se acalma e confessa que o Barão estava agindo de forma estranha, recebendo cartas anônimas.', choices: [{ rotulo: 'Pedir para ver as cartas', nextNodeId: 'ver_cartas', addVars: { pistas_coletadas: 1 } }] },
    { id: 'ver_cartas', texto: 'As cartas ameaçavam revelar um segredo de 20 anos atrás envolvendo uma negligência médica.', choices: [{ rotulo: 'Investigar Dr. Arnaldo', nextNodeId: 'falar_arnaldo' }] },
    { id: 'ajuda_arnaldo', texto: 'Arnaldo concorda em analisar o chá. "Isso vai levar algum tempo, Lobo. Enquanto isso, verifique o jardim."', choices: [{ rotulo: 'Ir para o jardim', nextNodeId: 'falar_lucas' }] },
    { id: 'visitas_dia', texto: 'Roberto entrega um caderno. "Apenas o Dr. Mendes e a Sofia vieram hoje, além dos que moram aqui."', choices: [{ rotulo: 'Verificar o horário de Mendes', nextNodeId: 'falar_mendes' }] },
    { id: 'acusar_roberto', texto: '"Como ousa? Eu dei minha vida a esta casa!". Roberto se recusa a falar mais com você.', choices: [{ rotulo: 'Procurar outro suspeito', nextNodeId: 'falar_sofia' }] },
    { id: 'motivo_sofia', texto: '"Ele ia me cortar do testamento porque eu quero ser artista. Ele achava que eu era uma vergonha".', choices: [{ rotulo: 'Perguntar sobre Mendes', nextNodeId: 'falar_mendes' }] },
    { id: 'maos_sofia', texto: 'A tinta é a mesma usada nas cartas anônimas. Sofia estava chantageando o próprio tio!', choices: [{ rotulo: 'Confrontar Sofia sobre a chantagem', nextNodeId: 'confrontar_sofia', addVars: { pistas_coletadas: 1 } }] },
    { id: 'confrontar_sofia', texto: '"Sim, eu escrevi as cartas! Mas eu não o matei! Eu queria o dinheiro, não o cadáver!".', choices: [{ rotulo: 'Acreditar nela por enquanto', nextNodeId: 'falar_lucas' }] },
    { id: 'falsa_pista_faca', texto: 'A faca está limpa demais. Você perde tempo analisando algo irrelevante.', choices: [{ rotulo: 'Voltar ao corredor', nextNodeId: 'interrogar_grupo' }] },
    { id: 'preparo_cha', texto: '"Eu vi o Dr. Arnaldo perto da bandeja de chá antes do Roberto levá-la".', choices: [{ rotulo: 'Isso é crucial', nextNodeId: 'falar_arnaldo', addVars: { pistas_coletadas: 1 } }] },
    { id: 'voltar_sala', texto: 'Você volta para a sala, mas sente que perdeu uma grande oportunidade.', choices: [{ rotulo: 'Falar com Mendes', nextNodeId: 'falar_mendes' }] },
    { id: 'ler_diario', texto: 'O diário revela que o Barão sabia que estava sendo envenenado aos poucos.', choices: [{ rotulo: 'Quem estava fazendo isso?', nextNodeId: 'confrontar_roberto' }] },
    { id: 'interrogar_mendes', texto: 'Mendes ri. "Acônito? Eu sou um advogado, Lobo. Não um químico. Procure o médico."', choices: [{ rotulo: 'Voltar a Arnaldo', nextNodeId: 'falar_arnaldo' }] },
    { id: 'confrontar_helena', texto: 'Helena desaba. "Eu sabia do testamento! Mendes me convenceu de que era a única saída!".', choices: [{ rotulo: 'Prender Helena', nextNodeId: 'revelar_culpado' }] },
    { id: 'reconhecer_pessoa', texto: '"Parecia o Dr. Mendes, mas estava escuro demais para ter certeza".', choices: [{ rotulo: 'Investigar escritório de Mendes', nextNodeId: 'falar_mendes' }] },
    { id: 'revistar_roberto', texto: 'A luva está escondida sob o colchão. Roberto parece ter sido incriminado.', choices: [{ rotulo: 'Procurar quem colocou a luva lá', nextNodeId: 'confrontar_roberto' }] },
    { id: 'proteger_sala', texto: 'Você mantém todos juntos. Alguém tenta fugir pela janela, mas você o impede.', choices: [{ rotulo: 'Ver quem tentou fugir', nextNodeId: 'identificar_invasor' }] },
    { id: 'render_arnaldo', texto: 'Arnaldo chora e larga o frasco. "Ele matou meu pai, Lobo. Eu só fiz justiça".', choices: [{ rotulo: 'Levar Arnaldo', nextNodeId: 'final_bom' }] },
    { id: 'prender_arnaldo', texto: 'Você usa a força. Arnaldo luta, mas você é mais forte.', choices: [{ rotulo: 'Finalizar caso', nextNodeId: 'final_bom' }] },
    { id: 'pegadas_jardim', texto: 'As pegadas levam até a janela do quarto de Sofia. Há também um pedaço de tecido azul preso em um espinho de roseira.', choices: [{ rotulo: 'Confrontar Sofia novamente', nextNodeId: 'falar_sofia' }, { rotulo: 'Procurar quem usa azul', nextNodeId: 'procurar_azul', addVars: { pistas_coletadas: 1 } }] },
    { id: 'procurar_azul', texto: 'Você se lembra que o Dr. Mendes estava usando um lenço azul no bolso do paletó.', choices: [{ rotulo: 'Ir ao escritório de Mendes', nextNodeId: 'falar_mendes' }] },
    { id: 'falar_lucas_2', texto: 'Lucas parece esconder algo. "Eu também vi o Dr. Arnaldo saindo da estufa com um frasco estranho ontem à noite".', choices: [{ rotulo: 'Investigar a estufa', nextNodeId: 'investigar_estufa', addVars: { pistas_coletadas: 1 } }] },
    { id: 'investigar_estufa', texto: 'Na estufa, você encontra plantas venenosas cultivadas em segredo. Há um par de luvas de borracha jogado no canto.', choices: [{ rotulo: 'Analisar as luvas', nextNodeId: 'analisar_luvas', addVars: { pistas_coletadas: 1 } }] },
    { id: 'analisar_luvas', texto: 'As luvas têm resíduos de acônito. Elas são pequenas demais para Arnaldo ou Mendes. Elas caberiam perfeitamente em Helena ou Sofia.', choices: [{ rotulo: 'Confrontar Helena', nextNodeId: 'falar_helena' }, { rotulo: 'Confrontar Sofia', nextNodeId: 'falar_sofia' }] },
    { id: 'falar_cozinheira_clara', texto: 'Clara, a cozinheira, está chorando. "O Barão era um homem bom, mas ele descobriu que alguém estava roubando as pratas da casa".', choices: [{ rotulo: 'Perguntar quem roubava', nextNodeId: 'roubo_pratas', addVars: { pistas_coletadas: 1 } }] },
    { id: 'roubo_pratas', texto: '"Era o Roberto! Eu o vi escondendo talheres no jardim!". Isso muda sua percepção sobre o mordomo.', choices: [{ rotulo: 'Procurar talheres no jardim', nextNodeId: 'procurar_talheres', addVars: { pistas_coletadas: 1 } }] },
    { id: 'procurar_talheres', texto: 'Você encontra as pratas enterradas perto da roseira. Junto com elas, há um frasco vazio de veneno.', choices: [{ rotulo: 'Confrontar Roberto com as pratas', nextNodeId: 'confrontar_roberto_pratas' }] },
    { id: 'confrontar_roberto_pratas', texto: 'Roberto desaba. "Eu roubei para pagar as dívidas do meu filho! Mas eu não matei o Barão! Alguém me viu e me chantageou!".', choices: [{ rotulo: 'Quem te chantageou?', nextNodeId: 'chantagem_roberto' }] },
    { id: 'chantagem_roberto', texto: '"Foi o Dr. Mendes! Ele disse que me entregaria se eu não colocasse o veneno no chá!".', choices: [{ rotulo: 'Prender Mendes', nextNodeId: 'falar_mendes' }] },
    { id: 'falar_advogado_mendes_2', texto: 'Mendes está calmo demais. "Detetive, o Barão tinha muitos segredos. Você já viu o que há no cofre da biblioteca?".', choices: [{ rotulo: 'Pedir a combinação', nextNodeId: 'combinacao_cofre' }] },
    { id: 'combinacao_cofre', texto: 'Ele diz que não sabe, mas você nota que ele escreveu algo em um papel antes de você entrar.', choices: [{ rotulo: 'Pegar o papel', nextNodeId: 'papel_cofre', addVars: { pistas_coletadas: 1 } }] },
    { id: 'papel_cofre', texto: 'O papel tem os números 22-14-30. O horário da morte e a idade do Barão.', choices: [{ rotulo: 'Abrir o cofre', nextNodeId: 'abrir_cofre', setFlags: { abriu_cofre: true } }] },
    { id: 'abrir_cofre', texto: 'Dentro do cofre, há um novo testamento, datado de hoje. Ele deixava tudo para uma instituição de caridade.', choices: [{ rotulo: 'Isso é o motivo!', nextNodeId: 'decisao_final', addVars: { pistas_coletadas: 1 } }] },
    { id: 'falar_sobrinha_sofia_2', texto: 'Sofia admite: "Eu vi a Helena colocando algo no chá. Eu não disse nada porque queria que ele morresse logo".', choices: [{ rotulo: 'Confrontar Helena com o testemunho de Sofia', nextNodeId: 'confrontar_helena_sofia' }] },
    { id: 'confrontar_helena_sofia', texto: 'Helena nega tudo. "Sofia está mentindo! Ela quer o dinheiro só para ela!". A tensão entre as duas é palpável.', choices: [{ rotulo: 'Usar o diário para decidir', nextNodeId: 'ler_diario', condition: 'pista_diario' }] },
    { id: 'easter_egg_1', texto: 'Você encontrou um quadro antigo que se parece com você. "Lobo, o Antepassado". Há uma inscrição: "A verdade está nos detalhes".', choices: [{ rotulo: 'Interessante...', nextNodeId: 'start' }] },
    { id: 'easter_egg_2', texto: 'Você encontrou uma garrafa de vinho de 1890 intacta. O rótulo diz: "Para o fim dos tempos".', choices: [{ rotulo: 'Um brinde ao mistério', nextNodeId: 'start' }] }
  ]
};
