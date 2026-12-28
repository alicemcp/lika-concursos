// Questões autorais, conferidas em fontes públicas, sem revisão de professor.
// O id nunca muda: o histórico de respostas depende dele.
// receita: 5 alternativas. anpd: 0 = certo, 1 = errado.
export const BANK = {
  receita: [
    {
      "id": "rf-001",
      "disciplina": "Direito Tributário",
      "enunciado": "A empresa Alfa aderiu a um parcelamento de um débito de IRPJ e paga as parcelas em dia. Nesse período, o crédito tributário está:",
      "alternativas": [
        "extinto.",
        "excluído.",
        "com a exigibilidade suspensa.",
        "prescrito.",
        "remitido."
      ],
      "gabarito": 2,
      "explicacao": "O parcelamento suspende a exigibilidade: o crédito continua existindo, mas não pode ser cobrado enquanto o acordo é cumprido.",
      "fonte": "CTN, art. 151, VI"
    },
    {
      "id": "rf-002",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "A empresa Beta importa um insumo com tributos suspensos para fabricar um produto que será exportado. O regime que descreve essa operação é:",
      "alternativas": [
        "trânsito aduaneiro.",
        "drawback suspensão.",
        "loja franca.",
        "depósito afiançado.",
        "exportação temporária."
      ],
      "gabarito": 1,
      "explicacao": "No drawback suspensão, os tributos do insumo ficam suspensos porque ele será usado em um produto destinado à exportação.",
      "fonte": "Regulamento Aduaneiro, regime de drawback"
    },
    {
      "id": "rf-003",
      "disciplina": "Direito Tributário",
      "enunciado": "Qual destas hipóteses extingue o crédito tributário?",
      "alternativas": [
        "Moratória.",
        "Isenção.",
        "Anistia.",
        "Prescrição.",
        "Depósito do montante integral."
      ],
      "gabarito": 3,
      "explicacao": "A prescrição extingue o crédito. Moratória e depósito integral suspendem; isenção e anistia excluem.",
      "fonte": "CTN, arts. 151, 156 e 175"
    },
    {
      "id": "rf-004",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "Uma empresa estrangeira traz um equipamento ao Brasil apenas para uma feira e vai levá-lo de volta em prazo fixado. O regime adequado é:",
      "alternativas": [
        "drawback isenção.",
        "exportação temporária.",
        "trânsito aduaneiro.",
        "admissão temporária.",
        "loja franca."
      ],
      "gabarito": 3,
      "explicacao": "Na admissão temporária, o bem entra por prazo fixado, com suspensão de tributos, e depois sai do País.",
      "fonte": "Regulamento Aduaneiro, regime de admissão temporária"
    },
    {
      "id": "rf-005",
      "disciplina": "Contabilidade",
      "enunciado": "Uma empresa paga, à vista, uma dívida já registrada com um fornecedor. O efeito desse pagamento no balanço é:",
      "alternativas": [
        "reduzir o ativo e o passivo no mesmo valor.",
        "reduzir o ativo e o patrimônio líquido.",
        "aumentar o passivo e reduzir o ativo.",
        "aumentar a despesa e reduzir o passivo.",
        "não alterar o ativo nem o passivo."
      ],
      "gabarito": 0,
      "explicacao": "Sai caixa do ativo e sai a obrigação do passivo. A despesa ou o estoque já tinha sido registrado antes, então o patrimônio líquido não muda.",
      "fonte": "Fato contábil permutativo"
    },
    {
      "id": "rf-006",
      "disciplina": "Direito Tributário",
      "enunciado": "O fato gerador de um tributo ocorreu em 2024. Em 2025, uma lei alterou a alíquota. No lançamento feito em 2026, a autoridade deve aplicar a alíquota:",
      "alternativas": [
        "da lei de 2025, por ser a mais recente.",
        "da lei vigente em 2026, data do lançamento.",
        "da lei vigente em 2024, data do fato gerador.",
        "mais favorável ao contribuinte, em qualquer caso.",
        "média entre as duas leis."
      ],
      "gabarito": 2,
      "explicacao": "O lançamento olha para trás: segue a lei vigente na data do fato gerador, mesmo que ela tenha sido modificada depois.",
      "fonte": "CTN, art. 144"
    },
    {
      "id": "rf-007",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "Uma carga estrangeira chega ao porto de Santos e segue, sob controle aduaneiro e com tributos suspensos, até um recinto alfandegado em Campinas. Esse transporte ocorre no regime de:",
      "alternativas": [
        "exportação temporária.",
        "admissão temporária.",
        "drawback suspensão.",
        "loja franca.",
        "trânsito aduaneiro."
      ],
      "gabarito": 4,
      "explicacao": "O trânsito aduaneiro leva a mercadoria de um ponto a outro do território aduaneiro, sob controle e com suspensão dos tributos.",
      "fonte": "Regulamento Aduaneiro, regime de trânsito aduaneiro"
    },
    {
      "id": "rf-008",
      "disciplina": "Direito Previdenciário",
      "enunciado": "Uma lei publicada em 10 de março aumentou uma contribuição para a seguridade social. O aumento pode ser exigido:",
      "alternativas": [
        "imediatamente.",
        "após noventa dias da publicação, no mesmo ano.",
        "somente em 1º de janeiro do ano seguinte.",
        "no ano seguinte e após mais noventa dias.",
        "após trinta dias da publicação."
      ],
      "gabarito": 1,
      "explicacao": "Essas contribuições respeitam só os noventa dias. A regra de esperar o exercício seguinte não se aplica a elas.",
      "fonte": "Constituição, art. 195, § 6º"
    },
    {
      "id": "rf-009",
      "disciplina": "Direito Tributário",
      "enunciado": "Um contribuinte confessa uma infração e paga o tributo com juros de mora antes de qualquer fiscalização. Pelo CTN, a denúncia espontânea:",
      "alternativas": [
        "não produz efeito sem parcelamento.",
        "afasta só a multa punitiva, e a de mora continua devida.",
        "afasta também os juros de mora.",
        "exclui a responsabilidade pela infração, inclusive a multa de mora.",
        "depende de autorização judicial."
      ],
      "gabarito": 3,
      "explicacao": "O texto atual do art. 138 inclui expressamente a multa de mora. Os juros continuam devidos.",
      "fonte": "CTN, art. 138, com redação da LC 236/2026"
    },
    {
      "id": "rf-010",
      "disciplina": "Contabilidade",
      "enunciado": "Em 1º de outubro, uma empresa pagou R$ 12.000 por um seguro de 12 meses que começou nesse dia. Em 31 de dezembro, a despesa de seguro do ano será de:",
      "alternativas": [
        "R$ 3.000.",
        "R$ 4.000.",
        "R$ 9.000.",
        "R$ 12.000.",
        "zero."
      ],
      "gabarito": 0,
      "explicacao": "São R$ 1.000 por mês. Outubro, novembro e dezembro somam R$ 3.000. Os outros R$ 9.000 ficam no ativo como despesa antecipada.",
      "fonte": "Regime de competência"
    },
    {
      "id": "rf-011",
      "disciplina": "Direito Tributário",
      "enunciado": "Um tributo sujeito a lançamento de ofício teve fato gerador em março de 2021 e já podia ser lançado naquele ano. O prazo de cinco anos para constituir o crédito começou em:",
      "alternativas": [
        "março de 2021.",
        "31 de dezembro de 2021.",
        "março de 2022.",
        "1º de janeiro de 2023.",
        "1º de janeiro de 2022."
      ],
      "gabarito": 4,
      "explicacao": "Conta-se do primeiro dia do exercício seguinte àquele em que o lançamento poderia ter sido feito.",
      "fonte": "CTN, art. 173, I"
    },
    {
      "id": "rf-012",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "Uma obra de arte nacional sai do Brasil para uma exposição e deve voltar em prazo determinado, no mesmo estado. O regime é:",
      "alternativas": [
        "admissão temporária.",
        "exportação temporária.",
        "trânsito aduaneiro.",
        "drawback suspensão.",
        "depósito afiançado."
      ],
      "gabarito": 1,
      "explicacao": "Na exportação temporária, a mercadoria sai com o compromisso de voltar. A admissão temporária é o caminho inverso.",
      "fonte": "Regulamento Aduaneiro, art. 431"
    },
    {
      "id": "rf-013",
      "disciplina": "Direito Tributário",
      "enunciado": "Depois da constituição definitiva do crédito tributário, a ação para cobrá-lo prescreve em:",
      "alternativas": [
        "dois anos.",
        "três anos.",
        "cinco anos.",
        "oito anos.",
        "dez anos."
      ],
      "gabarito": 2,
      "explicacao": "São cinco anos contados da constituição definitiva. Antes dela, o prazo para lançar é de decadência.",
      "fonte": "CTN, art. 174"
    },
    {
      "id": "rf-014",
      "disciplina": "Direito Tributário",
      "enunciado": "Um contrato de aluguel diz que o inquilino pagará o IPTU, mas ele não paga. A lei do município define o proprietário como contribuinte. Perante o Fisco, o contrato:",
      "alternativas": [
        "transfere a dívida ao inquilino.",
        "divide a dívida entre os dois.",
        "suspende a cobrança até a decisão judicial.",
        "não muda quem a lei definiu como devedor.",
        "extingue a obrigação do proprietário."
      ],
      "gabarito": 3,
      "explicacao": "Acordo entre particulares não pode ser usado contra a Fazenda Pública para mudar o sujeito passivo, salvo se a lei permitir.",
      "fonte": "CTN, art. 123"
    },
    {
      "id": "rf-015",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "O pátio de um porto alfandegado, demarcado pela autoridade aduaneira, integra a:",
      "alternativas": [
        "zona primária.",
        "zona secundária.",
        "zona franca comercial.",
        "área de livre comércio.",
        "zona contígua."
      ],
      "gabarito": 0,
      "explicacao": "Áreas demarcadas em portos, aeroportos e pontos de fronteira alfandegados formam a zona primária.",
      "fonte": "Regulamento Aduaneiro, art. 3º"
    },
    {
      "id": "rf-016",
      "disciplina": "Direito Tributário",
      "enunciado": "A empresa Gama tem isenção de um tributo federal e deixou de entregar uma declaração obrigatória ligada a ele. A isenção:",
      "alternativas": [
        "dispensa a declaração.",
        "extingue a obrigação de informar.",
        "não dispensa as obrigações acessórias.",
        "suspende o prazo da declaração.",
        "transforma a declaração em facultativa."
      ],
      "gabarito": 2,
      "explicacao": "A isenção exclui o crédito, mas não dispensa as obrigações acessórias ligadas à obrigação principal.",
      "fonte": "CTN, art. 175, parágrafo único"
    },
    {
      "id": "rf-017",
      "disciplina": "Direito Tributário",
      "enunciado": "Um ato do governo federal, dentro dos limites da lei, elevou a alíquota do Imposto de Importação. Quanto à anterioridade, esse aumento:",
      "alternativas": [
        "só vale no ano seguinte.",
        "só vale após noventa dias.",
        "só vale no ano seguinte e após noventa dias.",
        "depende de lei complementar para valer.",
        "não precisa esperar o ano seguinte nem noventa dias."
      ],
      "gabarito": 4,
      "explicacao": "O Imposto de Importação está fora das duas esperas, a do exercício seguinte e a dos noventa dias.",
      "fonte": "Constituição, art. 150, § 1º"
    },
    {
      "id": "rf-018",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "Para calcular o Imposto de Importação de mercadoria despachada para consumo, considera-se ocorrido o fato gerador na data:",
      "alternativas": [
        "do embarque no exterior.",
        "do registro da declaração de importação.",
        "da chegada do navio.",
        "da entrega ao importador.",
        "do pagamento ao vendedor estrangeiro."
      ],
      "gabarito": 1,
      "explicacao": "A data do registro da declaração define a alíquota e o câmbio usados no cálculo.",
      "fonte": "Regulamento Aduaneiro, art. 73, I"
    },
    {
      "id": "rf-019",
      "disciplina": "Direito Tributário",
      "enunciado": "Um contribuinte conseguiu liminar em mandado de segurança contra uma cobrança tributária. Enquanto ela valer, o crédito fica:",
      "alternativas": [
        "extinto.",
        "excluído.",
        "remitido.",
        "com a exigibilidade suspensa.",
        "prescrito."
      ],
      "gabarito": 3,
      "explicacao": "A liminar não apaga o crédito. Ela só impede a cobrança enquanto estiver valendo.",
      "fonte": "CTN, art. 151, IV"
    },
    {
      "id": "rf-020",
      "disciplina": "Direito Tributário",
      "enunciado": "Em tributo lançado por homologação, com pagamento antecipado e sem dolo, fraude ou simulação, e sem outro prazo em lei, a homologação tácita ocorre após:",
      "alternativas": [
        "cinco anos do fato gerador.",
        "cinco anos do primeiro dia do ano seguinte.",
        "dois anos do pagamento.",
        "dez anos do fato gerador.",
        "cinco anos da inscrição em dívida ativa."
      ],
      "gabarito": 0,
      "explicacao": "Aqui a contagem parte do próprio fato gerador, não do exercício seguinte.",
      "fonte": "CTN, art. 150, § 4º"
    },
  ],
  anpd: [
    {
      "id": "an-001",
      "disciplina": "LGPD",
      "enunciado": "A informação sobre a convicção religiosa de uma pessoa natural é um dado pessoal sensível.",
      "gabarito": 0,
      "explicacao": "Convicção religiosa está na lista de dados sensíveis, ao lado de saúde, biometria e opinião política.",
      "fonte": "Lei 13.709/2018, art. 5º, II"
    },
    {
      "id": "an-002",
      "disciplina": "LGPD",
      "enunciado": "O tratamento de dados pessoais só pode ocorrer com o consentimento do titular.",
      "gabarito": 1,
      "explicacao": "O consentimento é uma das hipóteses. Há outras, como cumprimento de obrigação legal e execução de contrato. Desconfie do “só”.",
      "fonte": "Lei 13.709/2018, art. 7º"
    },
    {
      "id": "an-003",
      "disciplina": "LGPD",
      "enunciado": "O operador é quem toma as decisões sobre o tratamento de dados pessoais.",
      "gabarito": 1,
      "explicacao": "Quem decide é o controlador. O operador trata os dados em nome dele.",
      "fonte": "Lei 13.709/2018, art. 5º, VI e VII"
    },
    {
      "id": "an-004",
      "disciplina": "LGPD",
      "enunciado": "A LGPD não se aplica ao tratamento de dados feito por pessoa natural para fins exclusivamente particulares e não econômicos.",
      "gabarito": 0,
      "explicacao": "Sua agenda pessoal de contatos é um exemplo do que fica fora da lei.",
      "fonte": "Lei 13.709/2018, art. 4º, I"
    },
    {
      "id": "an-005",
      "disciplina": "Regulação",
      "enunciado": "Decisões de regulação de uma agência reguladora podem ser tomadas isoladamente por um diretor, pois a lei dispensa o caráter colegiado.",
      "gabarito": 1,
      "explicacao": "A lei diz o contrário: o processo de decisão em matéria de regulação tem caráter colegiado.",
      "fonte": "Lei 13.848/2019, art. 7º"
    },
    {
      "id": "an-006",
      "disciplina": "LGPD",
      "enunciado": "O consentimento pode ser revogado pelo titular a qualquer momento, por procedimento gratuito e facilitado.",
      "gabarito": 0,
      "explicacao": "Basta manifestação expressa. O tratamento feito antes da revogação continua válido, salvo pedido de eliminação.",
      "fonte": "Lei 13.709/2018, art. 8º, § 5º"
    },
    {
      "id": "an-007",
      "disciplina": "LGPD",
      "enunciado": "Informações relativas a uma pessoa jurídica, como seu faturamento, são dados pessoais para a LGPD.",
      "gabarito": 1,
      "explicacao": "Dado pessoal é informação ligada a uma pessoa natural identificada ou identificável.",
      "fonte": "Lei 13.709/2018, art. 5º, I"
    },
    {
      "id": "an-008",
      "disciplina": "ECA Digital",
      "enunciado": "O ECA Digital alcança apenas serviços criados especificamente para crianças e adolescentes.",
      "gabarito": 1,
      "explicacao": "Ele também alcança produtos e serviços de acesso provável por esse público. Desconfie do “apenas”.",
      "fonte": "Lei 15.211/2025, art. 1º"
    },
    {
      "id": "an-009",
      "disciplina": "LGPD",
      "enunciado": "O dado anonimizado não é considerado dado pessoal, salvo se a anonimização puder ser revertida com meios próprios ou esforços razoáveis.",
      "gabarito": 0,
      "explicacao": "Se dá para voltar à pessoa com esforço razoável, a proteção da lei volta também.",
      "fonte": "Lei 13.709/2018, art. 12"
    },
    {
      "id": "an-010",
      "disciplina": "Direito Administrativo",
      "enunciado": "A administração pública depende de autorização judicial para anular seus próprios atos ilegais.",
      "gabarito": 1,
      "explicacao": "Pela autotutela, ela mesma pode anular atos ilegais. O Judiciário ainda pode analisar o caso.",
      "fonte": "STF, Súmula 473"
    },
    {
      "id": "an-011",
      "disciplina": "LGPD",
      "enunciado": "O legítimo interesse do controlador é uma das hipóteses que autorizam o tratamento de dados pessoais sensíveis.",
      "gabarito": 1,
      "explicacao": "O legítimo interesse vale para dados pessoais comuns. Ele não está na lista dos dados sensíveis.",
      "fonte": "Lei 13.709/2018, arts. 7º, IX, e 11"
    },
    {
      "id": "an-012",
      "disciplina": "Regulação",
      "enunciado": "Atos normativos de interesse geral das agências reguladoras devem, em regra, ser precedidos de análise de impacto regulatório.",
      "gabarito": 0,
      "explicacao": "A análise reúne informações sobre os possíveis efeitos do ato antes de ele ser adotado.",
      "fonte": "Lei 13.848/2019, art. 6º"
    },
    {
      "id": "an-013",
      "disciplina": "LGPD",
      "enunciado": "O encarregado atua como canal de comunicação com os titulares dos dados e com a ANPD.",
      "gabarito": 0,
      "explicacao": "Ele faz a ponte entre os agentes de tratamento, os titulares e a ANPD.",
      "fonte": "Lei 13.709/2018, art. 5º, VIII"
    },
    {
      "id": "an-014",
      "disciplina": "LGPD",
      "enunciado": "O princípio da necessidade permite coletar dados além do mínimo, desde que possam ser úteis no futuro.",
      "gabarito": 1,
      "explicacao": "É o oposto: o tratamento se limita ao mínimo necessário para a finalidade.",
      "fonte": "Lei 13.709/2018, art. 6º, III"
    },
    {
      "id": "an-015",
      "disciplina": "LGPD",
      "enunciado": "A multa simples da LGPD pode chegar a 2% do faturamento no Brasil, limitada a R$ 50 milhões por infração.",
      "gabarito": 0,
      "explicacao": "O percentual incide sobre o faturamento do último exercício, sem os tributos.",
      "fonte": "Lei 13.709/2018, art. 52, II"
    },
    {
      "id": "an-016",
      "disciplina": "LGPD",
      "enunciado": "A ANPD pode aplicar multa simples a órgãos públicos pelas mesmas regras das empresas privadas.",
      "gabarito": 1,
      "explicacao": "A lista de sanções para o poder público inclui advertência e bloqueio, mas deixa as multas de fora.",
      "fonte": "Lei 13.709/2018, art. 52, § 3º"
    },
    {
      "id": "an-017",
      "disciplina": "Regulação",
      "enunciado": "A consulta pública das agências reguladoras dura, em regra, no mínimo 45 dias.",
      "gabarito": 0,
      "explicacao": "Há exceções, como urgência e relevância, desde que motivadas.",
      "fonte": "Lei 13.848/2019, art. 9º, § 2º"
    },
    {
      "id": "an-018",
      "disciplina": "LGPD",
      "enunciado": "A LGPD exige que a revisão de decisão automatizada seja feita por uma pessoa natural.",
      "gabarito": 1,
      "explicacao": "O titular pode pedir a revisão, mas o texto vigente não exige que uma pessoa a faça.",
      "fonte": "Lei 13.709/2018, art. 20"
    },
    {
      "id": "an-019",
      "disciplina": "LGPD",
      "enunciado": "O controlador deve comunicar à ANPD e ao titular o incidente de segurança que possa causar risco ou dano relevante.",
      "gabarito": 0,
      "explicacao": "A comunicação vai para os dois quando houver possibilidade de risco ou dano relevante.",
      "fonte": "Lei 13.709/2018, art. 48"
    },
    {
      "id": "an-020",
      "disciplina": "LGPD",
      "enunciado": "O operador que descumpre as instruções lícitas do controlador pode responder solidariamente pelos danos causados.",
      "gabarito": 0,
      "explicacao": "Nesse caso, ele é equiparado ao controlador, salvo as exclusões previstas na lei.",
      "fonte": "Lei 13.709/2018, art. 42, § 1º, I"
    },
  ],
};

// Percentual dos 220 pontos da prova objetiva da Receita, pelo edital de 2026.
export const PESOS = {
  "Analista": [
    [
      "Legislação Tributária",
      20
    ],
    [
      "Legislação Aduaneira",
      20
    ],
    [
      "Direito Tributário e Previdenciário",
      18.2
    ],
    [
      "Contabilidade Geral",
      14.5
    ],
    [
      "Língua Portuguesa",
      4.5
    ],
    [
      "Fluência em Dados",
      4.5
    ],
    [
      "Outras cinco matérias",
      18.2
    ]
  ],
  "Auditor": [
    [
      "Legislação Tributária",
      10.9
    ],
    [
      "Legislação Aduaneira",
      10.9
    ],
    [
      "Direito Tributário",
      10.9
    ],
    [
      "Contabilidade Geral e Avançada",
      10.9
    ],
    [
      "Comércio Internacional",
      10.9
    ],
    [
      "Direito Previdenciário",
      9.1
    ],
    [
      "Auditoria",
      9.1
    ],
    [
      "Oito matérias básicas",
      27.3
    ]
  ]
};
