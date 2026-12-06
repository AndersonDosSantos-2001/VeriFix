export const CANAIS_OFICIAIS = [
  {
    id: 'delegacia-pe',
    nome: 'Delegacia pela Internet (Polícia Civil de Pernambuco)',
    descricao:
      'Para registrar o Boletim de Ocorrência (BO) online sem sair de casa, ou procure a delegacia mais próxima.',
    url: 'https://servicos.sds.pe.gov.br/delegacia/',
    // ATENÇÃO EQUIPE: confirme se o endereço da SDS-PE segue ativo antes dos testes com usuários
  },
  {
    id: 'banco-central',
    nome: 'Banco Central do Brasil (Reclamações e Registrato)',
    descricao:
      'Use para reclamar se o banco não der suporte adequado ou para consultar contas e chaves Pix no seu CPF (Registrato).',
    url: 'https://www.bcb.gov.br/',
  },
  {
    id: 'consumidor-gov',
    nome: 'Consumidor.gov.br',
    descricao:
      'Canal oficial gratuito para registrar reclamações contra bancos, lojas ou empresas de pagamento.',
    url: 'https://www.consumidor.gov.br/',
  },
  {
    id: 'procon-pe',
    nome: 'Procon Pernambuco',
    descricao:
      'Orientação e defesa do consumidor em casos envolvendo instituições financeiras ou compras online.',
    url: 'https://www.pe.gov.br/app/procon-reclamaprocon',
  },
];

export const GOLPES = [
  {
    id: 'pix-golpista',
    titulo: 'Fiz um Pix para um golpista',
    descricaoCurta:
      'Falso parente pedindo dinheiro, falso advogado/processo judicial ou falso funcionário do banco.',
    icone: 'banknote',
    resumoUrgente:
      'Fale com o seu banco AGORA para contestar o Pix (pedir o MED). Não espere fazer o Boletim de Ocorrência antes de ligar para o banco.',
    alertaImportante:
      'Atenção: o MED (Mecanismo Especial de Devolução) é uma análise do banco e NÃO garante a devolução do dinheiro — tudo depende de ainda existir saldo na conta do golpista. Desconfie se alguém cobrar taxa para "recuperar" o valor.',
    mensagemFamiliarPadrao:
      'fiz um Pix por engano em um golpe e preciso avisar o banco com urgência',
    etapas: [
      {
        id: 'pix-1',
        titulo: 'Avise o seu banco agora mesmo (não espere o BO)',
        urgente: true,
        instrucaoSimples:
          'Entre no aplicativo do seu banco ou ligue para o número oficial que está atrás do seu cartão. Diga que sofreu um golpe e peça para abrir o MED (Mecanismo Especial de Devolução do Pix).',
        dicaPratica:
          'Cada minuto conta. Você pode ligar para o banco primeiro e fazer o Boletim de Ocorrência depois.',
      },
      {
        id: 'pix-2',
        titulo: 'Peça e anote o número de protocolo',
        urgente: true,
        instrucaoSimples:
          'Peça ao atendente o número de protocolo da sua solicitação do MED e anote a data e a hora da ligação.',
        dicaPratica:
          'Use o botão "Anotar informações" aqui do site para guardar o protocolo com segurança no seu aparelho.',
      },
      {
        id: 'pix-3',
        titulo: 'Guarde todas as provas do golpe',
        urgente: false,
        instrucaoSimples:
          'Não apague as mensagens. Salve o comprovante do Pix e tire fotos da tela (prints) das conversas, do telefone do golpista e de qualquer documento falso que ele enviou.',
        dicaPratica:
          'Se tiver dificuldade para tirar print, peça para um familiar fotografar a tela com outro celular.',
      },
      {
        id: 'pix-4',
        titulo: 'Registre o Boletim de Ocorrência (BO)',
        urgente: false,
        instrucaoSimples:
          'Faça o BO pela Delegacia pela Internet da Polícia Civil de Pernambuco ou vá a uma delegacia presencial levando os prints e o comprovante do Pix.',
        dicaPratica:
          'O BO serve como prova oficial do crime e pode ser pedido pelo banco para complementar a análise.',
      },
      {
        id: 'pix-5',
        titulo: 'Acompanhe a resposta do banco',
        urgente: false,
        instrucaoSimples:
          'O banco analisará o pedido do MED e informará se foi possível bloquear algum valor. Lembre-se: o MED não garante que o dinheiro voltará, pois depende de haver saldo na conta de destino.',
        dicaPratica:
          'Se o banco se recusar a registrar o MED ou não der retorno, abra uma reclamação no Banco Central ou no Consumidor.gov.br com o seu protocolo.',
      },
    ],
  },

  {
    id: 'falso-banco',
    titulo: 'Passei dados ou senhas para um falso funcionário do banco',
    descricaoCurta:
      'Recebi ligação ou mensagem no WhatsApp com a logo do banco pedindo senhas, códigos ou confirmações.',
    icone: 'shield-alert',
    resumoUrgente:
      'Desligue a ligação, bloqueie o contato e ligue imediatamente para o número oficial atrás do seu cartão para bloquear a conta e trocar senhas.',
    alertaImportante:
      'Bancos verdadeiros nunca pedem sua senha, códigos de SMS ou transferências "de teste". Não espere fazer o BO para pedir o bloqueio da conta ao banco.',
    mensagemFamiliarPadrao:
      'passei dados para alguém que se passou pelo banco e preciso bloquear minha conta agora',
    etapas: [
      {
        id: 'banco-1',
        titulo: 'Encerre o contato imediatamente',
        urgente: true,
        instrucaoSimples:
          'Desligue o telefone ou pare de responder no WhatsApp. Não informe nenhum código que chegar por SMS e não clique em nenhum link enviado pela pessoa.',
        dicaPratica:
          'Mesmo que a foto no WhatsApp tenha a marca do banco, golpistas copiam a imagem facilmente.',
      },
      {
        id: 'banco-2',
        titulo: 'Ligue para o banco pelo número atrás do seu cartão',
        urgente: true,
        instrucaoSimples:
          'Use outro telefone se desconfiar que a linha ficou presa. Ligue apenas para o número oficial impresso atrás do cartão ou vá até sua agência — sem esperar o BO.',
        dicaPratica:
          'Peça o bloqueio preventivo da conta, dos cartões e do acesso pelo aplicativo até trocar suas senhas.',
      },
      {
        id: 'banco-3',
        titulo: 'Troque suas senhas em um aparelho seguro',
        urgente: true,
        instrucaoSimples:
          'Altere a senha do aplicativo do banco, a senha do cartão e a senha do seu e-mail principal. Nunca use a mesma senha em vários lugares.',
        dicaPratica:
          'Anote as novas senhas em um caderno guardado em casa, nunca em mensagens de WhatsApp.',
      },
      {
        id: 'banco-4',
        titulo: 'Confira o extrato e conteste transações',
        urgente: false,
        instrucaoSimples:
          'Peça ao banco para verificar se houve Pix, compras ou pedidos de empréstimo sem sua autorização. Se houve Pix, peça o MED na hora (lembrando que ele passa por análise e não garante a devolução).',
        dicaPratica:
          'Anote o número de protocolo de tudo o que solicitar ao banco.',
      },
      {
        id: 'banco-5',
        titulo: 'Guarde provas e faça o Boletim de Ocorrência',
        urgente: false,
        instrucaoSimples:
          'Anote o número que ligou para você, tire prints das conversas no WhatsApp e registre o Boletim de Ocorrência na Polícia Civil.',
        dicaPratica:
          'Depois, com ajuda de um familiar, vale consultar o sistema Registrato (no site do Banco Central) para confirmar se não abriram contas no seu CPF.',
      },
    ],
  },

  {
    id: 'whatsapp-clonado',
    titulo: 'Clonaram ou invadiram meu WhatsApp',
    descricaoCurta:
      'Perdi o acesso ao WhatsApp ou alguém está usando minha foto em outro número para pedir dinheiro.',
    icone: 'message-circle-warning',
    resumoUrgente:
      'Avise seus familiares e amigos AGORA (por ligação ou SMS) para que ninguém faça Pix ou transfira dinheiro a seu pedido.',
    alertaImportante:
      'Se alguém da sua família já fez um Pix para o golpista, essa pessoa deve avisar o próprio banco imediatamente para pedir o MED (sem esperar o BO).',
    mensagemFamiliarPadrao:
      'meu WhatsApp foi invadido/clonado. Por favor, avise a família para ninguém fazer Pix para quem mandar mensagem com minha foto',
    etapas: [
      {
        id: 'wpp-1',
        titulo: 'Avise amigos e familiares imediatamente',
        urgente: true,
        instrucaoSimples:
          'Ligue para as pessoas mais próximas ou peça para um familiar mandar mensagem nos grupos da família avisando: "Não façam Pix se alguém pedir em meu nome".',
        dicaPratica:
          'Esse é o passo mais rápido para evitar que conhecidos percam dinheiro.',
      },
      {
        id: 'wpp-2',
        titulo: 'Identifique se invadiram sua conta ou só copiaram sua foto',
        urgente: true,
        instrucaoSimples:
          'Se o seu WhatsApp ainda funciona normalmente e o golpista está usando outro número com sua foto, sua conta NÃO foi invadida — peça para seus contatos denunciarem e bloquearem o número falso.',
        dicaPratica:
          'Se o seu WhatsApp desconectou sozinho e não abre mais, siga imediatamente para o Passo 3.',
      },
      {
        id: 'wpp-3',
        titulo: 'Tente recuperar o acesso ou pedir bloqueio ao WhatsApp',
        urgente: true,
        instrucaoSimples:
          'Abra o WhatsApp, coloque seu número e peça um novo código por SMS (isso derruba o invasor). Se não conseguir, envie um e-mail para support@whatsapp.com com o assunto "Conta clonada/roubada" e seu número completo com +55 e DDD.',
        dicaPratica:
          'Nunca informe o código de 6 dígitos que chega por SMS para ninguém.',
      },
      {
        id: 'wpp-4',
        titulo: 'Registre o Boletim de Ocorrência (BO)',
        urgente: false,
        instrucaoSimples:
          'Peça aos seus contatos prints das conversas com o golpista e registre o BO pela Delegacia pela Internet ou em uma delegacia presencial.',
        dicaPratica:
          'O BO ajuda a proteger você caso o golpista tenha aplicado fraudes usando o seu nome.',
      },
      {
        id: 'wpp-5',
        titulo: 'Ative a Confirmação em Duas Etapas',
        urgente: false,
        instrucaoSimples:
          'Assim que recuperar o WhatsApp, vá em Configurações > Conta > Confirmação em duas etapas e crie uma senha de 6 números.',
        dicaPratica:
          'Essa senha extra impede que outra pessoa consiga ativar o seu WhatsApp em outro celular.',
      },
    ],
  },

  {
    id: 'link-app-suspeito',
    titulo: 'Cliquei em um link suspeito ou baixei um aplicativo estranho',
    descricaoCurta:
      'Abri um link de falso prêmio, falsa entrega, falso benefício ou instalei um app que alguém mandou.',
    icone: 'smartphone-nfc',
    resumoUrgente:
      'Desligue a internet do celular agora (ative o Modo Avião) e use OUTRO aparelho para avisar o banco e trocar suas senhas.',
    alertaImportante:
      'Enquanto o aplicativo suspeito estiver instalado, o golpista pode ver o que você digita. Por isso, não digite senhas nem acesse o banco nesse celular até limpá-lo.',
    mensagemFamiliarPadrao:
      'cliquei em um link ou baixei um aplicativo suspeito no meu celular e preciso de ajuda para proteger minhas contas',
    etapas: [
      {
        id: 'link-1',
        titulo: 'Desligue a internet do celular agora',
        urgente: true,
        instrucaoSimples:
          'Ative o Modo Avião ou desligue o Wi-Fi e os dados móveis. Isso corta na hora o acesso remoto caso algum aplicativo malicioso tenha sido instalado.',
        dicaPratica:
          'Se o celular estiver travando ou abrindo telas sozinho, mantenha ele fora da internet e peça ajuda a um familiar.',
      },
      {
        id: 'link-2',
        titulo: 'Desinstale o aplicativo suspeito',
        urgente: true,
        instrucaoSimples:
          'Procure o aplicativo estranho que foi instalado recentemente e remova-o do aparelho. Se o celular não deixar desinstalar, não use bancos nele até restaurar o aparelho.',
        dicaPratica:
          'Se você apenas clicou no link e fechou a página sem digitar nada nem baixar arquivos, o risco é bem menor — mesmo assim, vale observar a conta.',
      },
      {
        id: 'link-3',
        titulo: 'Avise o banco e troque senhas usando OUTRO aparelho',
        urgente: true,
        instrucaoSimples:
          'Se você digitou senhas ou dados bancários no site falso, ligue para o banco usando outro telefone (sem esperar BO) e troque as senhas do banco, do e-mail e do Gov.br.',
        dicaPratica:
          'Peça ao banco para conferir se houve qualquer Pix ou movimentação suspeita. Se houve Pix, peça o MED imediatamente (lembre: é análise e não garante devolução).',
      },
      {
        id: 'link-4',
        titulo: 'Restaure o celular se o comportamento continuar estranho',
        urgente: false,
        instrucaoSimples:
          'Caso um aplicativo suspeito tenha sido instalado e você não tenha certeza se saiu totalmente, peça ajuda para salvar suas fotos e restaurar o celular para o padrão de fábrica.',
        dicaPratica:
          'Baixe aplicativos sempre apenas na loja oficial do aparelho (Google Play ou App Store).',
      },
      {
        id: 'link-5',
        titulo: 'Registre o Boletim de Ocorrência se houve prejuízo',
        urgente: false,
        instrucaoSimples:
          'Se houve perda de dinheiro ou uso indevido dos seus dados, guarde prints do link ou mensagem recebida e faça o BO na Polícia Civil.',
        dicaPratica:
          'Anote o protocolo do banco e o número do BO na área de anotações deste guia.',
      },
    ],
  },

  {
    id: 'cartao-clonado',
    titulo: 'Clonaram meu cartão ou vi compras que não fiz',
    descricaoCurta:
      'Apareceram cobranças desconhecidas na fatura, no extrato ou em alertas por SMS.',
    icone: 'credit-card',
    resumoUrgente:
      'Bloqueie o cartão AGORA no aplicativo do banco ou ligando para o número atrás do cartão. Não espere fazer o BO antes de avisar o banco.',
    alertaImportante:
      'Bloqueie tanto o cartão físico quanto o cartão virtual, se estiver em uso. Quanto mais rápido o banco for avisado, mais fácil evitar novas cobranças.',
    mensagemFamiliarPadrao:
      'apareceram compras que não fiz no meu cartão e preciso de ajuda para bloquear e contestar no banco',
    etapas: [
      {
        id: 'cartao-1',
        titulo: 'Bloqueie o cartão imediatamente',
        urgente: true,
        instrucaoSimples:
          'Entre no aplicativo do banco e clique em bloquear cartão, ou ligue na hora para o número oficial atrás do seu cartão. Não espere o Boletim de Ocorrência.',
        dicaPratica:
          'Se foi um cartão virtual, exclua esse cartão virtual no aplicativo imediatamente.',
      },
      {
        id: 'cartao-2',
        titulo: 'Conteste as compras que você não reconhece',
        urgente: true,
        instrucaoSimples:
          'Informe ao atendente ou no chat do banco exatamente quais compras não foram feitas por você e peça o cancelamento definitivo do cartão clonado (e envio de uma nova via).',
        dicaPratica:
          'Peça o número de protocolo do atendimento e pergunte qual é o prazo para o estorno aparecer na fatura.',
      },
      {
        id: 'cartao-3',
        titulo: 'Salve provas das cobranças',
        urgente: false,
        instrucaoSimples:
          'Tire prints da fatura ou do extrato mostrando o nome da loja, a data e o valor das compras desconhecidas, além dos SMS de alerta.',
        dicaPratica:
          'Guarde também o comprovante caso você estivesse em outra cidade ou local no momento de uma compra presencial.',
      },
      {
        id: 'cartao-4',
        titulo: 'Registre o Boletim de Ocorrência (BO)',
        urgente: false,
        instrucaoSimples:
          'Faça o BO online pela Polícia Civil de Pernambuco ou em uma delegacia presencial para formalizar a fraude.',
        dicaPratica:
          'Em muitos casos o banco já resolve a contestação direto, mas o BO protege você se precisar recorrer.',
      },
      {
        id: 'cartao-5',
        titulo: 'Confira a fatura do mês seguinte',
        urgente: false,
        instrucaoSimples:
          'Acompanhe a próxima fatura para ter certeza de que os valores foram estornados e nenhuma parcela desconhecida continuou sendo cobrada.',
        dicaPratica:
          'Se o banco negar o estorno de uma compra claramente fraudulenta, registre reclamação no Consumidor.gov.br ou Procon-PE.',
      },
    ],
  },

  {
    id: 'site-falso',
    titulo: 'Comprei em um site ou anúncio falso',
    descricaoCurta:
      'Paguei por um produto em anúncio de rede social ou site suspeito, o vendedor sumiu ou pediu novas taxas.',
    icone: 'shopping-bag',
    resumoUrgente:
      'Avise o seu banco agora (sem esperar o BO) para pedir o MED (se pagou por Pix) ou contestar a compra (se pagou no cartão). Não pague nenhuma taxa extra.',
    alertaImportante:
      'Golpistas costumam mandar mensagens cobrando "taxa de liberação", "imposto" ou "novo frete". NÃO pague nada a mais. E lembre-se: no Pix, o MED não garante a devolução do dinheiro.',
    mensagemFamiliarPadrao:
      'fiz uma compra em um site/anúncio falso e preciso de ajuda para avisar o banco e guardar os comprovantes',
    etapas: [
      {
        id: 'site-1',
        titulo: 'Fale com o banco agora (não espere o BO)',
        urgente: true,
        instrucaoSimples:
          'Se pagou via Pix, ligue para o banco e peça a abertura do MED por golpe. Se pagou com cartão de crédito, ligue para o banco e peça a contestação da compra por fraude/produto não entregue.',
        dicaPratica:
          'Anote o número de protocolo do atendimento. No caso de Pix, o MED depende de análise e saldo disponível, não garantindo reembolso automático.',
      },
      {
        id: 'site-2',
        titulo: 'Não pague nenhuma "taxa extra"',
        urgente: true,
        instrucaoSimples:
          'Se o suposto vendedor ou uma falsa transportadora mandar mensagem cobrando taxa de alfândega, imposto ou liberação para entregar o produto, ignore e bloqueie.',
        dicaPratica:
          'Esse é um segundo golpe aplicado sobre a mesma vítima para tirar mais dinheiro.',
      },
      {
        id: 'site-3',
        titulo: 'Salve todas as provas antes que o anúncio suma',
        urgente: false,
        instrucaoSimples:
          'Tire prints do site, do anúncio na rede social, do comprovante de pagamento, do CPF ou CNPJ de quem recebeu o dinheiro e de todas as conversas.',
        dicaPratica:
          'Páginas falsas costumam sair do ar em poucos dias, por isso salve os prints o quanto antes.',
      },
      {
        id: 'site-4',
        titulo: 'Registre o Boletim de Ocorrência (BO)',
        urgente: false,
        instrucaoSimples:
          'Faça o BO na Delegacia pela Internet da Polícia Civil de Pernambuco ou em uma delegacia presencial, anexando o comprovante e os dados do recebedor.',
        dicaPratica:
          'Informe o endereço exato do site ou o perfil da rede social no registro.',
      },
      {
        id: 'site-5',
        titulo: 'Denuncie o anúncio e busque os órgãos de defesa',
        urgente: false,
        instrucaoSimples:
          'Denuncie o perfil ou anúncio na rede social onde o encontrou. Se houve uma empresa intermediadora de pagamento envolvida, registre também uma reclamação no Consumidor.gov.br ou Procon-PE.',
        dicaPratica:
          'Se você digitou os dados do seu cartão de crédito nesse site falso, peça ao banco para cancelar esse cartão e emitir um novo.',
      },
    ],
  },
];