window.ACADEMY_SEED = {
  "modules": [
    {
      "id": "ead915a4-b077-5b20-897b-8dc130e19064",
      "code": "CAD",
      "title": "Cadastro de produtos",
      "description": "Cadastro, saldo, fornecedores e publicação.",
      "icon": "package",
      "position": 1,
      "published": true
    },
    {
      "id": "f85ee48d-8f57-5066-a16f-3d3ec2a964f6",
      "code": "DEV",
      "title": "Trocas e devoluções",
      "description": "Postagem, recebimento, vale-compra e estornos.",
      "icon": "refresh-cw",
      "position": 2,
      "published": true
    },
    {
      "id": "173b83e2-2b78-5812-bd56-74edc0b3cdb3",
      "code": "TRK",
      "title": "Tracking",
      "description": "Monitoramento, manifestações e acompanhamento de entregas.",
      "icon": "truck",
      "position": 3,
      "published": true
    },
    {
      "id": "a125174a-0f65-5e44-aa28-096254c50086",
      "code": "ATD",
      "title": "Atendimento e suporte",
      "description": "Cadastro, conta e suporte à cliente.",
      "icon": "headphones",
      "position": 4,
      "published": true
    },
    {
      "id": "e211e3ba-0948-5a4f-991b-fc320ee15bd7",
      "code": "PED",
      "title": "Gestão de pedidos",
      "description": "Qualidade, avarias e resolução de ocorrências.",
      "icon": "shopping-bag",
      "position": 5,
      "published": true
    },
    {
      "id": "aac86a53-df80-563a-8423-37f565079301",
      "code": "PAG",
      "title": "Formas de pagamento",
      "description": "Pagaleve, vale-compra e pagamentos.",
      "icon": "credit-card",
      "position": 6,
      "published": true
    }
  ],
  "entries": [
    {
      "id": "50ee0682-fb76-52ad-a6cc-ae6ee0aaf292",
      "code": "MSG-001",
      "module_id": "f85ee48d-8f57-5066-a16f-3d3ec2a964f6",
      "kind": "message",
      "title": "Liberação de vale-compra",
      "published": true,
      "position": 1,
      "data": {
        "body": "Oiee, [Nome]! Tudo certinho? 🥰❤️\n\nSeu vale-compra já está liberado! Ele foi gerado no valor de *R$ [Valor]* e fica disponível para você utilizar em nosso site, sem prazo de validade!\n\nPara utilizar, basta acessar o link abaixo ou inserir o código no campo *“Adicionar cupom de desconto”*, durante a finalização da sua compra:\n\n🎟️ *VALE-COMPRA:* [Código]\n\n🔗 https://qvestido.com.br/discount/[Código]\n\nAgora é só escolher seus novos lookinhos e aproveitar! Temos várias novidades lindas esperando por você! 😍\n\nQualquer dúvida na hora de utilizar, pode me chamar que te ajudo! ❤️",
        "attention": "Conferir valor, código e disponibilidade do vale-compra.",
        "audience": "Cliente"
      },
      "parent_id": "bcd73767-fab6-5636-adde-57b5b28c444c"
    },
    {
      "id": "2dc9bf8c-0c71-591b-96a5-228f46d0a4c1",
      "code": "MSG-003",
      "module_id": "173b83e2-2b78-5812-bd56-74edc0b3cdb3",
      "kind": "message",
      "title": "Pedido aguardando retirada",
      "published": true,
      "position": 3,
      "data": {
        "body": "Olá, [Nome]! Tudo bem? Prazer, meu nome é [Atendente], aqui da QVestido! ❤️\n\nEstou passando para avisar que seu pedido [Pedido] está aguardando retirada na Agência dos Correios:\n\n📍 [Agência]\n\n> O PRAZO PARA RETIRADA É DE [Prazo]\n\nAproveite para pegar o quanto antes e desfrutar do que preparamos com tanto carinho. Se precisar de qualquer coisa, estou aqui para ajudar! 💛\n\n📦 Código de rastreio: [Rastreio]\n\nPara retirar, basta ir à agência informada com seu documento e mencionar o código de rastreio. 😊",
        "attention": "Confirmar agência e prazo de retirada informado para o objeto.",
        "audience": "Cliente"
      },
      "parent_id": null
    },
    {
      "id": "43e6c38c-009a-56a2-93d7-f692b7ceeecd",
      "code": "MSG-004",
      "module_id": "173b83e2-2b78-5812-bd56-74edc0b3cdb3",
      "kind": "message",
      "title": "Pedido saiu para entrega",
      "published": true,
      "position": 4,
      "data": {
        "body": "Oii, [Nome]! Tudo bem? 🌸\n\nPassando pra te avisar que o seu pedidinho já saiu para entrega hoje às [Horário].\n\n📦 Código de rastreio: [Rastreio]\n\nAgora é só aguardar que logo, logo ele chega para você! Ah, lembrando que é importante ter alguém no endereço para receber esse pacotinho preparado com muito carinho. 🥰",
        "attention": "Confirmar data, horário e código.",
        "audience": "Cliente"
      },
      "parent_id": null
    },
    {
      "id": "0e5e13df-02d6-5944-9162-057e701105b9",
      "code": "MSG-005",
      "module_id": "173b83e2-2b78-5812-bd56-74edc0b3cdb3",
      "kind": "message",
      "title": "Envio do código de rastreio",
      "published": true,
      "position": 5,
      "data": {
        "body": "Olá, [Nome]! Tudo bem? Aqui é a [Atendente] da QVestido! 💖\n\nSegue o código de rastreio do seu pedidinho:\n\n📦 Código de rastreio: [Rastreio]\n📅 Previsão de entrega: [Previsão]\n🔗 Acompanhar envio: https://rastreamento.correios.com.br/app/index.php?objetos=[Rastreio]",
        "attention": "Conferir transportadora, código e previsão.",
        "audience": "Cliente"
      },
      "parent_id": "403a735d-77b8-5766-bcdf-7e0b782ac9e0"
    },
    {
      "id": "783c7962-da21-508c-b1a2-ff3805862c3c",
      "code": "MSG-006",
      "module_id": "a125174a-0f65-5e44-aa28-096254c50086",
      "kind": "message",
      "title": "Solicitação de dados cadastrais",
      "published": true,
      "position": 6,
      "data": {
        "body": "Oi, [Nome]! 💖\nPara eu conseguir realizar o seu pedidinho, preciso que você me envie, por gentileza, as seguintes informações para o cadastro:\n\nNome completo:\nData de nascimento:\nTelefone com DDD:\nE-mail:\nCPF:\nEndereço e CEP:\nNúmero:\nComplemento:",
        "attention": "Solicitar somente dados necessários no canal oficial.",
        "audience": "Cliente"
      },
      "parent_id": null
    },
    {
      "id": "67e885b1-5348-5465-819a-66d3820633f5",
      "code": "MSG-007",
      "module_id": "e211e3ba-0948-5a4f-991b-fc320ee15bd7",
      "kind": "message",
      "title": "Comunicação de avaria",
      "published": true,
      "position": 7,
      "data": {
        "body": "Olá, [Nome]! Tudo bem?\nPrazer, meu nome é [Atendente] e faço parte do Suporte da QVestido! 🥰\n\nVerificamos que você realizou um pedido conosco pelo site #[Pedido] e durante a curadoria e separação das suas peças, identificamos que a peça [Peça], da marca [Marca], no tamanho [Tamanho], que você escolheu, apresentou uma avaria.\n\nComo prezamos muito pela qualidade dos nossos envios, optamos por não despachar a peça nessas condições, para garantir que você receba sempre com o padrão de qualidade que você merece.\n\nVocê gostaria de escolher outro modelinho no valor dessa peça? Prefere que a gente libere um vale-compra nesse valor ou deseja solicitar o reembolso?\n\nO vale-compra não tem prazo de validade, e você poderá utilizá-lo quando quiser em um novo pedidinho!\n\nFico no aguardo da sua resposta para darmos continuidade da melhor forma possível! 🥹🙏",
        "attention": "Confirmar avaria, peça, tamanho e alternativas disponíveis.",
        "audience": "Cliente"
      },
      "parent_id": "81669eb6-57e4-5b7b-9f64-cc238fa70ac5"
    },
    {
      "id": "0d6b2ecd-1fa9-55ce-a5b6-087399f5de2d",
      "code": "MSG-008",
      "module_id": "aac86a53-df80-563a-8423-37f565079301",
      "kind": "message",
      "title": "Pix Parcelado — Pagaleve",
      "published": true,
      "position": 8,
      "data": {
        "body": "O Pix Parcelado da Pagaleve é uma opção para você dividir o valor da sua compra em parcelas, sem precisar de cartão de crédito.\n\nAs condições de pagamento, incluindo a quantidade de parcelas e os vencimentos disponíveis, são definidas e apresentadas pela própria Pagaleve no momento da contratação, tá bom?",
        "attention": "Não prometer condições não apresentadas pela Pagaleve.",
        "audience": "Cliente"
      },
      "parent_id": "4087d775-9020-5e3a-b9b6-be6be6d78ed0"
    },
    {
      "id": "c9f718c5-cd74-5d8e-87ce-f8e780b31760",
      "code": "MSG-009",
      "module_id": "f85ee48d-8f57-5066-a16f-3d3ec2a964f6",
      "kind": "message",
      "title": "Explicação de estorno com vale-compra",
      "published": true,
      "position": 9,
      "data": {
        "body": "[Nome], verifiquei aqui com o Setor Financeiro e me passaram o seguinte sobre o seu estorno. Vou te explicar certinho como ele será feito:\n\nVocê optou por utilizar o valor de R$ [Vale utilizado] como vale-compra para abater em um novo pedido feito com a consultora [Consultora], na compra da peça [Peça], tamanho [Tamanho], da marca [Marca].\n\nO valor da peça era R$ [Valor da peça], porém foi aplicado:\n* R$ [Vale utilizado] do vale-compra.\n\nAssim, o valor que ficou efetivamente pago foi de R$ [Valor pago]. 🙏\n\nPor isso, o estorno que será realizado é de R$ [Estorno], que corresponde à diferença paga no pedido, e o valor de R$ [Vale devolvido] voltará como vale-compra para o seu cadastro no CPF. 🥰",
        "attention": "Validar cálculo com o Financeiro.",
        "audience": "Cliente"
      },
      "parent_id": "5e8c7ffc-6f82-502c-a922-fd9ef043ff2f"
    },
    {
      "id": "84ccd43c-62d1-594c-b84b-a0f9c3f3baa5",
      "code": "MSG-010",
      "module_id": "a125174a-0f65-5e44-aa28-096254c50086",
      "kind": "message",
      "title": "Ativação da conta",
      "published": true,
      "position": 10,
      "data": {
        "body": "Olá, [Nome]! Tudo bem? ❤️\n\nEnviamos um e-mail de ativação para o endereço cadastrado em sua conta na QVestido.\n\nPara acessar sua conta, basta abrir o e-mail recebido, clicar no link de ativação e, em seguida, realizar o acesso normalmente em nosso site.\n\nCaso não localize o e-mail em sua caixa de entrada, pedimos que verifique também a caixa de spam ou lixo eletrônico.\n\nQualquer dúvida, estou à disposição! 🥰",
        "attention": "Confirmar envio pela Nuvemshop.",
        "audience": "Cliente"
      },
      "parent_id": "339dc2ee-71ce-555a-97c7-927ebcde5b42"
    },
    {
      "id": "32af4dba-d6fe-5f97-b0c4-7f49873d3272",
      "code": "MSG-011",
      "module_id": "173b83e2-2b78-5812-bd56-74edc0b3cdb3",
      "kind": "message",
      "title": "Link de acompanhamento do pedido",
      "published": true,
      "position": 11,
      "data": {
        "body": "Olá, [Nome]! Tudo bem? 💖\n\nPara facilitar o acompanhamento da sua compra, segue o link de consulta do seu pedidinho:\n\n🔗 [Link]\n\nPor meio dele, você poderá visualizar as informações da sua compra e acompanhar as atualizações da entrega.\n\nQualquer dúvida, estou à disposição! 🥰",
        "attention": "Confirmar que o link corresponde à cliente.",
        "audience": "Cliente"
      },
      "parent_id": "59550f2c-92fe-5ba9-8bb6-0128d1a4944b"
    },
    {
      "id": "b298fc04-2d10-5e05-bbe4-8488efdb4948",
      "code": "PROC-001",
      "module_id": "a125174a-0f65-5e44-aa28-096254c50086",
      "kind": "process",
      "title": "Ativação da conta da cliente",
      "published": true,
      "position": 1,
      "data": {
        "objective": "Auxiliar a cliente que ainda não ativou a conta.",
        "tools": "Nuvemshop",
        "steps": "Acessar Clientes na Nuvemshop.\nLocalizar a cliente.\nClicar nos três pontos.\nEnviar e-mail de ativação.\nInformar que o e-mail foi enviado e orientar a clicar no link e entrar na conta.",
        "attention": "Conferir o cadastro e verificar se a conta já está ativa.",
        "checks": "Confirmar cliente e e-mail.\nConfirmar envio.\nConfirmar se conseguiu acessar."
      },
      "parent_id": "339dc2ee-71ce-555a-97c7-927ebcde5b42"
    },
    {
      "id": "ee997bfb-0af4-5fd5-bb6f-655a6c57dfd6",
      "code": "PROC-002",
      "module_id": "173b83e2-2b78-5812-bd56-74edc0b3cdb3",
      "kind": "process",
      "title": "Compartilhamento do link de acompanhamento",
      "published": true,
      "position": 2,
      "data": {
        "objective": "Facilitar a consulta do pedido pela cliente.",
        "tools": "Nuvemshop",
        "steps": "Acessar Pedidos.\nLocalizar o pedido correto.\nConferir o código de rastreio.\nNo final da página, clicar em Copiar link.\nEnviar o link para a cliente.",
        "checks": "Conferir se o pedido é da cliente.\nConferir o código de rastreio."
      },
      "parent_id": "59550f2c-92fe-5ba9-8bb6-0128d1a4944b"
    },
    {
      "id": "90723397-8641-5941-ad9a-c5d0b663f898",
      "code": "CHK-001",
      "module_id": "a125174a-0f65-5e44-aa28-096254c50086",
      "kind": "checklist",
      "title": "Conferência da ativação",
      "published": true,
      "position": 1,
      "data": {
        "checks": "Confirmar cadastro e e-mail\nConfirmar envio do e-mail de ativação\nConfirmar acesso à conta"
      },
      "parent_id": "339dc2ee-71ce-555a-97c7-927ebcde5b42"
    },
    {
      "id": "906ee7d7-cd52-59bb-8f9d-9735115120a7",
      "code": "CHK-002",
      "module_id": "173b83e2-2b78-5812-bd56-74edc0b3cdb3",
      "kind": "checklist",
      "title": "Conferência do link de pedido",
      "published": true,
      "position": 2,
      "data": {
        "checks": "Confirmar pedido correto\nConferir código de rastreio\nCopiar link de acompanhamento"
      },
      "parent_id": "59550f2c-92fe-5ba9-8bb6-0128d1a4944b"
    }
  ]
};
