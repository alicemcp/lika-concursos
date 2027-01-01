// Questões autorais, conferidas em fontes públicas, sem revisão de professor.
// O id nunca muda: o histórico de respostas depende dele.
// enap e receita: 5 alternativas. anpd: 0 = certo, 1 = errado.
// As da Receita saíram do treino, menos as de Constitucional e Administrativo, que servem ao ENAP (bancos, em nucleo.js).
export const BANK = {
  enap: [
    {
      "id": "en-001",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Citada em ação pelo procedimento comum, sem prazo próprio em lei, a União tem para contestar:",
      "alternativas": [
        "30 dias úteis.",
        "15 dias úteis.",
        "15 dias corridos.",
        "30 dias corridos.",
        "60 dias úteis."
      ],
      "gabarito": 0,
      "explicacao": "O prazo comum é de 15 dias, a Fazenda conta em dobro e os prazos processuais correm em dias úteis.",
      "fonte": "CPC, arts. 183, 219 e 335"
    },
    {
      "id": "en-002",
      "disciplina": "Direito Processual Civil",
      "enunciado": "O prazo em dobro da Fazenda Pública NÃO se aplica quando:",
      "alternativas": [
        "há litisconsórcio com particular.",
        "o ato é um recurso.",
        "o réu é uma autarquia.",
        "a lei fixa prazo próprio para o ente.",
        "o processo é eletrônico."
      ],
      "gabarito": 3,
      "explicacao": "Autarquias também têm o benefício, e ele vale em autos eletrônicos. A exceção é o prazo que a lei já fixa de forma expressa para o ente público.",
      "fonte": "CPC, art. 183, § 2º"
    },
    {
      "id": "en-003",
      "disciplina": "Direito Processual Civil",
      "enunciado": "A remessa necessária é dispensada, para a União, quando o valor certo e líquido da condenação é inferior a:",
      "alternativas": [
        "500 salários mínimos.",
        "1.000 salários mínimos.",
        "200 salários mínimos.",
        "60 salários mínimos.",
        "100 salários mínimos."
      ],
      "gabarito": 1,
      "explicacao": "São 1.000 para a União, 500 para estados e capitais e 100 para os demais municípios.",
      "fonte": "CPC, art. 496, § 3º"
    },
    {
      "id": "en-004",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Um juiz condena a União em sentença fundada em súmula de tribunal superior. A União não apela. A remessa necessária:",
      "alternativas": [
        "só cabe se houver multa.",
        "é obrigatória em qualquer valor.",
        "depende de pedido do autor.",
        "vai direto ao tribunal superior.",
        "é dispensada."
      ],
      "gabarito": 4,
      "explicacao": "A lei dispensa o reexame quando a sentença segue súmula de tribunal superior, repetitivo, IRDR, IAC ou orientação vinculante do próprio ente.",
      "fonte": "CPC, art. 496, § 4º"
    },
    {
      "id": "en-005",
      "disciplina": "Direito Processual Civil",
      "enunciado": "No cumprimento de sentença que a condena a pagar quantia, a Fazenda Pública é intimada para:",
      "alternativas": [
        "pagar em 15 dias, sob multa de 10%.",
        "embargar em 15 dias.",
        "impugnar em 30 dias.",
        "indicar bens à penhora em 5 dias.",
        "pagar em 3 dias."
      ],
      "gabarito": 2,
      "explicacao": "A Fazenda não é intimada para pagar, porque seu pagamento segue precatório ou RPV. Por isso, a multa de 10% também não se aplica.",
      "fonte": "CPC, arts. 534, § 2º, e 535"
    },
    {
      "id": "en-006",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Em regra, o teto da requisição de pequeno valor contra a União é de:",
      "alternativas": [
        "30 salários mínimos.",
        "60 salários mínimos.",
        "100 salários mínimos.",
        "20 salários mínimos.",
        "40 salários mínimos."
      ],
      "gabarito": 1,
      "explicacao": "O teto federal é o mesmo valor que define a competência do Juizado Especial Federal.",
      "fonte": "Lei 10.259/2001, arts. 3º e 17, § 1º"
    },
    {
      "id": "en-007",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Nas causas do Juizado Especial Federal, a União tem prazo:",
      "alternativas": [
        "em quádruplo para contestar.",
        "fixado pelo juiz em cada caso.",
        "em dobro para recorrer.",
        "em dobro para tudo.",
        "igual ao do particular."
      ],
      "gabarito": 4,
      "explicacao": "No juizado não há prazo diferenciado para pessoa jurídica de direito público, nem remessa necessária.",
      "fonte": "Lei 10.259/2001, arts. 9º e 13"
    },
    {
      "id": "en-008",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Mesmo com valor de até 60 salários mínimos, NÃO pode tramitar no Juizado Especial Federal:",
      "alternativas": [
        "revisão de benefício previdenciário.",
        "pedido de aposentadoria ao INSS.",
        "mandado de segurança.",
        "indenização contra autarquia federal.",
        "cobrança contra empresa pública federal."
      ],
      "gabarito": 2,
      "explicacao": "A lei exclui, entre outras, mandado de segurança, desapropriação, ação popular, execução fiscal e improbidade.",
      "fonte": "Lei 10.259/2001, art. 3º, § 1º, I"
    },
    {
      "id": "en-009",
      "disciplina": "Direito Processual Civil",
      "enunciado": "O executado oferece embargos à execução fiscal. O prazo é de:",
      "alternativas": [
        "30 dias, depois de garantir a execução.",
        "15 dias, mesmo sem garantir a execução.",
        "10 dias, depois da citação.",
        "30 dias, contados da citação.",
        "5 dias, depois da penhora."
      ],
      "gabarito": 0,
      "explicacao": "Na execução fiscal, a garantia do juízo ainda é exigida para embargar. O prazo conta do depósito, da juntada da prova da fiança ou do seguro, ou da intimação da penhora.",
      "fonte": "Lei 6.830/1980, art. 16"
    },
    {
      "id": "en-010",
      "disciplina": "Direito Processual Civil",
      "enunciado": "A tutela da evidência se distingue da tutela de urgência porque:",
      "alternativas": [
        "só cabe contra a Fazenda.",
        "exige caução em todos os casos.",
        "não pode ser revogada.",
        "dispensa a prova de perigo de dano.",
        "só cabe na sentença."
      ],
      "gabarito": 3,
      "explicacao": "Na evidência, o direito é tão claro, ou a defesa tão frágil, que a demora não precisa ser demonstrada.",
      "fonte": "CPC, art. 311"
    },
    {
      "id": "en-011",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Uma liminar suspende obra federal e causa grave lesão à ordem e à economia públicas. Além do recurso, a União pode pedir a suspensão da liminar:",
      "alternativas": [
        "ao Conselho Nacional de Justiça.",
        "ao Advogado-Geral da União.",
        "ao presidente do tribunal competente para o recurso.",
        "ao próprio juiz da causa, em até 48 horas após a decisão.",
        "ao relator sorteado do agravo, somente."
      ],
      "gabarito": 2,
      "explicacao": "A suspensão é dirigida ao presidente do tribunal e não depende do agravo de instrumento, que pode correr ao mesmo tempo.",
      "fonte": "Lei 8.437/1992, art. 4º"
    },
    {
      "id": "en-012",
      "disciplina": "Direito Processual Civil",
      "enunciado": "O incidente de resolução de demandas repetitivas exige, ao mesmo tempo, risco à isonomia e à segurança jurídica e:",
      "alternativas": [
        "repetição efetiva de processos sobre a mesma questão de direito.",
        "valor da causa acima de 1.000 salários mínimos.",
        "repetição potencial de processos sobre o mesmo fato.",
        "repetição potencial de processos sobre a mesma questão de fato.",
        "repercussão geral já reconhecida."
      ],
      "gabarito": 0,
      "explicacao": "A repetição precisa ser efetiva, e a controvérsia, unicamente de direito. Se não houver repetição, o caminho pode ser a assunção de competência.",
      "fonte": "CPC, art. 976"
    },
    {
      "id": "en-013",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Uma questão de direito relevante, com grande repercussão social, aparece em um recurso, mas SEM repetição em múltiplos processos. O instrumento adequado é:",
      "alternativas": [
        "o incidente de resolução de demandas repetitivas.",
        "a ação rescisória.",
        "o recurso especial repetitivo.",
        "o incidente de assunção de competência.",
        "a remessa necessária."
      ],
      "gabarito": 3,
      "explicacao": "A falta de repetição é o que separa a assunção de competência do IRDR. O acórdão dela também vincula juízes e órgãos fracionários.",
      "fonte": "CPC, art. 947"
    },
    {
      "id": "en-014",
      "disciplina": "Direito Processual Civil",
      "enunciado": "A reclamação é inadmissível quando proposta:",
      "alternativas": [
        "por quem é parte no processo.",
        "depois do trânsito em julgado da decisão.",
        "contra decisão de juiz de primeiro grau.",
        "com prova documental.",
        "antes do julgamento do recurso."
      ],
      "gabarito": 1,
      "explicacao": "A reclamação não faz o papel da ação rescisória.",
      "fonte": "CPC, art. 988, § 5º, I"
    },
    {
      "id": "en-015",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Em regra, o direito de propor ação rescisória se extingue em:",
      "alternativas": [
        "4 anos da descoberta do vício.",
        "1 ano da última decisão de mérito.",
        "2 anos da publicação da sentença de primeiro grau, com ou sem recurso.",
        "5 anos do trânsito em julgado.",
        "2 anos do trânsito em julgado da última decisão do processo."
      ],
      "gabarito": 4,
      "explicacao": "O prazo é decadencial e corre da última decisão proferida no processo.",
      "fonte": "CPC, art. 975"
    },
    {
      "id": "en-016",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Ao propor ação rescisória, a União:",
      "alternativas": [
        "precisa de caução em dinheiro.",
        "deposita 5% do valor da causa.",
        "deposita 10% do valor da causa.",
        "está dispensada do depósito de 5%.",
        "deposita só se perder."
      ],
      "gabarito": 3,
      "explicacao": "O depósito não se aplica à União, aos estados, ao Distrito Federal, aos municípios, às suas autarquias e fundações públicas, ao Ministério Público, à Defensoria e a quem tem gratuidade.",
      "fonte": "CPC, art. 968, § 1º"
    },
    {
      "id": "en-017",
      "disciplina": "Direito Processual Civil",
      "enunciado": "A Fazenda perde uma causa com condenação de 150 salários mínimos. Os honorários devem ficar entre:",
      "alternativas": [
        "8% e 10%.",
        "10% e 20%.",
        "5% e 8%.",
        "3% e 5%.",
        "1% e 3%."
      ],
      "gabarito": 1,
      "explicacao": "Até 200 salários mínimos, a faixa é de 10% a 20%. Os percentuais caem nas faixas seguintes.",
      "fonte": "CPC, art. 85, § 3º, I"
    },
    {
      "id": "en-018",
      "disciplina": "Direito Processual Civil",
      "enunciado": "O STF só pode recusar um recurso extraordinário por falta de repercussão geral com o voto de:",
      "alternativas": [
        "maioria absoluta do plenário.",
        "três quintos dos seus membros.",
        "unanimidade da turma.",
        "maioria simples da turma.",
        "dois terços dos seus membros."
      ],
      "gabarito": 4,
      "explicacao": "São oito ministros. A exigência protege o acesso ao tribunal.",
      "fonte": "Constituição, art. 102, § 3º"
    },
    {
      "id": "en-019",
      "disciplina": "Direito Processual Civil",
      "enunciado": "A Emenda 125, de 2022, criou um novo requisito para o recurso especial, que é a demonstração:",
      "alternativas": [
        "do valor mínimo de 1.000 salários mínimos em toda causa.",
        "da unanimidade do acórdão recorrido.",
        "da relevância da questão federal infraconstitucional.",
        "da repercussão geral da questão constitucional.",
        "da transcendência da causa trabalhista."
      ],
      "gabarito": 2,
      "explicacao": "A relevância está para o recurso especial como a repercussão geral está para o extraordinário. A própria Constituição a presume em alguns casos, como ações penais e de improbidade.",
      "fonte": "Constituição, art. 105, §§ 2º e 3º"
    },
    {
      "id": "en-020",
      "disciplina": "Direito Processual Civil",
      "enunciado": "A parte invoca um precedente, e o juiz decide de outro modo. Para a decisão ser considerada fundamentada, ele precisa:",
      "alternativas": [
        "mostrar a distinção do caso ou a superação do entendimento.",
        "remeter o processo ao plenário.",
        "citar a lei aplicável e declarar que não está vinculado.",
        "pedir autorização ao tribunal.",
        "afirmar que tem livre convencimento."
      ],
      "gabarito": 0,
      "explicacao": "Sem apontar distinção ou superação, a decisão é tratada como não fundamentada.",
      "fonte": "CPC, art. 489, § 1º, VI"
    },
    {
      "id": "en-021",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Tem legitimidade para propor ação popular:",
      "alternativas": [
        "a associação com um ano de existência.",
        "o partido político.",
        "a Defensoria Pública.",
        "qualquer pessoa jurídica.",
        "o cidadão."
      ],
      "gabarito": 4,
      "explicacao": "A prova da cidadania se faz com o título de eleitor ou documento equivalente. Pessoa jurídica não pode propor.",
      "fonte": "Lei 4.717/1965, art. 1º; STF, Súmula 365"
    },
    {
      "id": "en-022",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Uma ação civil pública sobre dano ambiental difuso é julgada improcedente por falta de provas. Nesse caso:",
      "alternativas": [
        "só cabe ação rescisória, no prazo de dois anos da sentença.",
        "a decisão vincula só o Ministério Público.",
        "outro legitimado pode propor nova ação, com prova nova.",
        "a sentença é nula.",
        "ninguém mais pode discutir o dano."
      ],
      "gabarito": 2,
      "explicacao": "A coisa julgada não se forma para todos quando a improcedência vem de prova insuficiente.",
      "fonte": "Lei 7.347/1985, art. 16; CDC, art. 103, I"
    },
    {
      "id": "en-023",
      "disciplina": "Direito Processual Civil",
      "enunciado": "O prazo para impetrar mandado de segurança é de:",
      "alternativas": [
        "120 dias, contados da ciência do ato.",
        "2 anos, contados do ato.",
        "30 dias, contados da ciência do ato.",
        "90 dias, contados do ato.",
        "180 dias, contados da ciência do ato."
      ],
      "gabarito": 0,
      "explicacao": "O prazo é decadencial. O STF considera constitucional que a lei o fixe.",
      "fonte": "Lei 12.016/2009, art. 23; STF, Súmula 632"
    },
    {
      "id": "en-024",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Dois órgãos federais divergem sobre a interpretação de uma lei. Pela Lei de Mediação, a composição extrajudicial do conflito cabe:",
      "alternativas": [
        "ao Superior Tribunal de Justiça.",
        "ao Tribunal de Contas da União.",
        "ao Conselho Nacional de Justiça.",
        "à Advocacia-Geral da União.",
        "ao Ministério Público Federal."
      ],
      "gabarito": 3,
      "explicacao": "Se não houver acordo sobre a controvérsia jurídica, cabe ao Advogado-Geral da União resolvê-la.",
      "fonte": "Lei 13.140/2015, art. 36"
    },
    {
      "id": "en-025",
      "disciplina": "Direito Processual Civil",
      "enunciado": "A arbitragem que envolve a administração pública:",
      "alternativas": [
        "pode ser por equidade e sigilosa.",
        "é sempre de direito e respeita a publicidade.",
        "é vedada em contratos administrativos.",
        "só trata de direitos indisponíveis.",
        "depende de lei específica para cada caso."
      ],
      "gabarito": 1,
      "explicacao": "A administração pode usar arbitragem em direitos patrimoniais disponíveis, mas não por equidade nem em segredo como regra.",
      "fonte": "Lei 9.307/1996, arts. 1º, § 1º, e 2º, § 3º"
    },
    {
      "id": "en-026",
      "disciplina": "Direito Processual Civil",
      "enunciado": "A União não contesta uma ação que discute direito indisponível. A falta de contestação:",
      "alternativas": [
        "não faz presumir verdadeiros os fatos alegados.",
        "obriga o juiz a julgar procedente.",
        "extingue o processo.",
        "impede a União de intervir depois no processo.",
        "gera confissão imediata."
      ],
      "gabarito": 0,
      "explicacao": "A revelia não produz esse efeito quando o litígio versa sobre direitos indisponíveis. O réu revel também pode intervir em qualquer fase, no estado em que o processo estiver.",
      "fonte": "CPC, arts. 345, II, e 346, parágrafo único"
    },
    {
      "id": "en-027",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Uma empresa particular é ré em ação cuja decisão pode afetar a União de forma indireta, só no plano econômico. Pela Lei 9.469, a União:",
      "alternativas": [
        "substitui a empresa no polo passivo.",
        "precisa propor ação autônoma.",
        "não pode intervir, porque o interesse é econômico.",
        "pode intervir sem demonstrar interesse jurídico.",
        "só intervém se provar interesse jurídico."
      ],
      "gabarito": 3,
      "explicacao": "É a chamada intervenção anômala. Serve para esclarecer questões de fato e de direito e juntar documentos.",
      "fonte": "Lei 9.469/1997, art. 5º, parágrafo único"
    },
    {
      "id": "en-028",
      "disciplina": "Direito Processual Civil",
      "enunciado": "Salvo exceção legal, NÃO cabe contra o poder público medida liminar que:",
      "alternativas": [
        "dependa de prova documental.",
        "esgote, no todo ou em parte, o objeto da ação.",
        "seja pedida por pessoa física ou por sindicato.",
        "trate de direito à saúde.",
        "seja concedida por tribunal."
      ],
      "gabarito": 1,
      "explicacao": "A vedação vale para ações cautelares e preventivas. Os tribunais a interpretam de forma restritiva, sobretudo em saúde.",
      "fonte": "Lei 8.437/1992, art. 1º, § 3º"
    },
    {
      "id": "en-029",
      "disciplina": "Direito Civil",
      "enunciado": "Pelo Código Civil em vigor, é absolutamente incapaz:",
      "alternativas": [
        "a pessoa com deficiência mental.",
        "o ébrio habitual.",
        "o pródigo.",
        "quem não pode exprimir sua vontade.",
        "o menor de 16 anos."
      ],
      "gabarito": 4,
      "explicacao": "Desde o Estatuto da Pessoa com Deficiência, só a idade gera incapacidade absoluta. Os demais exemplos, quando há incapacidade, são de incapacidade relativa.",
      "fonte": "Código Civil, arts. 3º e 4º"
    },
    {
      "id": "en-030",
      "disciplina": "Direito Civil",
      "enunciado": "A desconsideração da personalidade jurídica, no Código Civil, exige abuso caracterizado por:",
      "alternativas": [
        "encerramento irregular, por si só.",
        "prejuízo da empresa em dois anos seguidos.",
        "desvio de finalidade ou confusão patrimonial.",
        "existência de grupo econômico.",
        "simples falta de pagamento."
      ],
      "gabarito": 2,
      "explicacao": "Insolvência e grupo econômico, sozinhos, não bastam. É a chamada teoria maior.",
      "fonte": "Código Civil, art. 50"
    },
    {
      "id": "en-031",
      "disciplina": "Direito Civil",
      "enunciado": "Uma família ocupa por 30 anos um terreno dominical da União, sem oposição. O terreno:",
      "alternativas": [
        "pode ser usucapido se tiver até 250 m².",
        "não pode ser adquirido por usucapião.",
        "foi adquirido por abandono.",
        "pode ser usucapido em 15 anos.",
        "pode ser usucapido em 10 anos."
      ],
      "gabarito": 1,
      "explicacao": "Nenhum bem público se adquire por usucapião, nem os dominicais.",
      "fonte": "Código Civil, art. 102; Constituição, art. 183, § 3º"
    },
    {
      "id": "en-032",
      "disciplina": "Direito Civil",
      "enunciado": "Duas pessoas simulam uma venda para esconder uma doação. O negócio simulado é:",
      "alternativas": [
        "ineficaz só para credores.",
        "anulável em 4 anos.",
        "anulável em 2 anos.",
        "válido entre as partes.",
        "nulo."
      ],
      "gabarito": 4,
      "explicacao": "A simulação gera nulidade. O negócio que se escondeu subsiste se for válido na substância e na forma.",
      "fonte": "Código Civil, art. 167"
    },
    {
      "id": "en-033",
      "disciplina": "Direito Civil",
      "enunciado": "O prazo para anular um negócio feito sob coação é de:",
      "alternativas": [
        "4 anos, contados do negócio.",
        "2 anos, contados do negócio.",
        "4 anos, contados do fim da coação.",
        "3 anos, contados do fim da coação.",
        "10 anos, contados do negócio."
      ],
      "gabarito": 2,
      "explicacao": "O prazo é decadencial. Em erro, dolo, fraude contra credores, estado de perigo e lesão, conta do dia do negócio.",
      "fonte": "Código Civil, art. 178"
    },
    {
      "id": "en-034",
      "disciplina": "Direito Civil",
      "enunciado": "Segundo o STJ, sem prazo específico em lei, a pretensão de indenização por descumprimento de CONTRATO prescreve em:",
      "alternativas": [
        "10 anos.",
        "5 anos.",
        "2 anos.",
        "1 ano.",
        "3 anos."
      ],
      "gabarito": 0,
      "explicacao": "Os 3 anos da reparação civil ficam para a responsabilidade extracontratual. A contratual segue a regra geral.",
      "fonte": "Código Civil, arts. 205 e 206, § 3º, V; STJ, EREsp 1.281.594"
    },
    {
      "id": "en-035",
      "disciplina": "Direito Civil",
      "enunciado": "Sobre a prescrição, é correto afirmar que:",
      "alternativas": [
        "só pode ser alegada na contestação.",
        "não corre contra empresas.",
        "as partes podem reduzir seus prazos.",
        "as partes não podem alterar seus prazos.",
        "a renúncia prévia é válida."
      ],
      "gabarito": 3,
      "explicacao": "A renúncia só vale depois de consumada a prescrição, e a alegação cabe em qualquer grau de jurisdição.",
      "fonte": "Código Civil, arts. 191 a 193"
    },
    {
      "id": "en-036",
      "disciplina": "Direito Civil",
      "enunciado": "A solidariedade entre devedores:",
      "alternativas": [
        "depende de decisão judicial.",
        "presume-se quando há mais de um devedor.",
        "resulta da lei ou da vontade das partes.",
        "exige escritura pública.",
        "só existe em dívida tributária."
      ],
      "gabarito": 2,
      "explicacao": "Solidariedade não se presume.",
      "fonte": "Código Civil, art. 265"
    },
    {
      "id": "en-037",
      "disciplina": "Direito Civil",
      "enunciado": "O credor cede seu crédito a um terceiro. Para valer contra o devedor, a cessão precisa:",
      "alternativas": [
        "ser notificada a ele.",
        "ser autorizada por ele.",
        "ser feita por escritura pública.",
        "ser homologada em juízo.",
        "ser registrada na junta comercial."
      ],
      "gabarito": 0,
      "explicacao": "Basta a notificação, e o devedor não precisa concordar. Já a assunção de dívida exige o consentimento expresso do credor.",
      "fonte": "Código Civil, arts. 290 e 299"
    },
    {
      "id": "en-038",
      "disciplina": "Direito Civil",
      "enunciado": "Um terceiro quer assumir a dívida de outra pessoa. O credor recebe prazo para consentir e fica em silêncio. O silêncio vale como:",
      "alternativas": [
        "novação.",
        "perdão da dívida.",
        "aceitação com ressalva.",
        "recusa.",
        "aceitação."
      ],
      "gabarito": 3,
      "explicacao": "A regra geral é a recusa. Há exceção para quem compra imóvel hipotecado: nesse caso, o silêncio do credor notificado por 30 dias vale como consentimento.",
      "fonte": "Código Civil, arts. 299, parágrafo único, e 303"
    },
    {
      "id": "en-039",
      "disciplina": "Direito Civil",
      "enunciado": "Por anos, uma parte deixa de exercer um direito do contrato e cria na outra a confiança de que não o exercerá. A perda desse direito chama-se:",
      "alternativas": [
        "novação.",
        "supressio.",
        "evicção.",
        "exceptio doli.",
        "duty to mitigate."
      ],
      "gabarito": 1,
      "explicacao": "A supressio é aplicação da boa-fé objetiva. Seu reverso, o direito que nasce para a outra parte, é a surrectio.",
      "fonte": "Código Civil, art. 422"
    },
    {
      "id": "en-040",
      "disciplina": "Direito Civil",
      "enunciado": "O comprador perde o bem porque uma decisão judicial reconhece direito anterior de outra pessoa. Isso é:",
      "alternativas": [
        "confusão.",
        "vício redibitório.",
        "lesão.",
        "novação.",
        "evicção."
      ],
      "gabarito": 4,
      "explicacao": "Nos contratos onerosos, o alienante responde pela evicção, mesmo em hasta pública.",
      "fonte": "Código Civil, art. 447"
    },
    {
      "id": "en-041",
      "disciplina": "Direito Civil",
      "enunciado": "Em contrato de execução continuada, um evento extraordinário e imprevisível torna a prestação excessivamente onerosa para um lado, com extrema vantagem para o outro. O devedor pode pedir:",
      "alternativas": [
        "a nulidade do contrato desde o início.",
        "a prescrição da dívida.",
        "a evicção.",
        "a resolução do contrato.",
        "a conversão em doação."
      ],
      "gabarito": 3,
      "explicacao": "O réu pode evitar a resolução oferecendo mudar as condições de forma equitativa.",
      "fonte": "Código Civil, arts. 478 e 479"
    },
    {
      "id": "en-042",
      "disciplina": "Direito Civil",
      "enunciado": "Quem exerce um direito excedendo manifestamente os limites da boa-fé, dos bons costumes ou do seu fim econômico ou social:",
      "alternativas": [
        "comete só infração moral.",
        "comete ato ilícito.",
        "responde apenas se houver crime.",
        "pratica ato nulo, sem dever de indenizar.",
        "age em exercício regular de direito."
      ],
      "gabarito": 1,
      "explicacao": "É o abuso de direito. A doutrina majoritária dispensa a prova de culpa.",
      "fonte": "Código Civil, art. 187"
    },
    {
      "id": "en-043",
      "disciplina": "Direito Civil",
      "enunciado": "O empregado causa dano a terceiro no exercício do trabalho. O empregador responde:",
      "alternativas": [
        "nunca, porque a culpa é pessoal.",
        "somente se houver contrato escrito.",
        "somente se escolheu mal o empregado.",
        "somente se vigiou mal.",
        "ainda que não tenha culpa."
      ],
      "gabarito": 4,
      "explicacao": "A responsabilidade do empregador por ato do empregado é objetiva.",
      "fonte": "Código Civil, arts. 932, III, e 933"
    },
    {
      "id": "en-044",
      "disciplina": "Direito Civil",
      "enunciado": "O caseiro que cuida do sítio e segue as ordens do dono é:",
      "alternativas": [
        "comodatário.",
        "possuidor direto.",
        "detentor.",
        "possuidor indireto.",
        "usufrutuário."
      ],
      "gabarito": 2,
      "explicacao": "Quem conserva a posse em nome de outro, em relação de dependência, tem apenas detenção.",
      "fonte": "Código Civil, art. 1.198"
    },
    {
      "id": "en-045",
      "disciplina": "Direito Civil",
      "enunciado": "O possuidor de má-fé fez benfeitorias no imóvel. Ele tem direito a:",
      "alternativas": [
        "ressarcimento das necessárias, sem retenção.",
        "ressarcimento das úteis e necessárias, com retenção.",
        "ressarcimento das úteis, com retenção.",
        "retirar todas as úteis.",
        "nenhum ressarcimento."
      ],
      "gabarito": 0,
      "explicacao": "Para o possuidor de boa-fé a regra é outra: indenização das necessárias e úteis, com retenção.",
      "fonte": "Código Civil, arts. 1.219 e 1.220"
    },
    {
      "id": "en-046",
      "disciplina": "Direito Civil",
      "enunciado": "Entre vivos, a propriedade de um imóvel se transfere com:",
      "alternativas": [
        "o pagamento do preço.",
        "a entrega das chaves.",
        "o contrato de gaveta.",
        "a assinatura da escritura no cartório de notas.",
        "o registro do título no Registro de Imóveis."
      ],
      "gabarito": 4,
      "explicacao": "Enquanto o título não é registrado, o alienante continua sendo o dono.",
      "fonte": "Código Civil, art. 1.245"
    },
    {
      "id": "en-047",
      "disciplina": "Direito Civil",
      "enunciado": "A garantia real em que o credor recebe os frutos e rendimentos do imóvel para abater a dívida é:",
      "alternativas": [
        "fiança.",
        "aval.",
        "anticrese.",
        "hipoteca.",
        "penhor."
      ],
      "gabarito": 2,
      "explicacao": "Na hipoteca o devedor segue usando o imóvel. Fiança e aval são garantias pessoais.",
      "fonte": "Código Civil, art. 1.506"
    },
    {
      "id": "en-048",
      "disciplina": "Direito Civil",
      "enunciado": "A herança se transmite aos herdeiros:",
      "alternativas": [
        "no momento da morte.",
        "no pagamento do imposto.",
        "na abertura do inventário.",
        "na partilha.",
        "no registro do formal."
      ],
      "gabarito": 0,
      "explicacao": "É o princípio da saisine. A partilha só individualiza o que já foi transmitido.",
      "fonte": "Código Civil, art. 1.784"
    },
    {
      "id": "en-049",
      "disciplina": "Direito Civil",
      "enunciado": "Quem tem herdeiros necessários pode dispor em testamento de:",
      "alternativas": [
        "toda a herança.",
        "um terço da herança.",
        "um quarto da herança.",
        "metade da herança.",
        "nenhuma parte da herança."
      ],
      "gabarito": 3,
      "explicacao": "A outra metade é a legítima, reservada aos herdeiros necessários.",
      "fonte": "Código Civil, arts. 1.789 e 1.846"
    },
    {
      "id": "en-050",
      "disciplina": "Direito Civil",
      "enunciado": "A renúncia à herança deve ser feita por:",
      "alternativas": [
        "declaração verbal no inventário.",
        "instrumento público ou termo judicial.",
        "silêncio por 30 dias.",
        "mensagem aos demais herdeiros.",
        "documento particular com testemunhas."
      ],
      "gabarito": 1,
      "explicacao": "A renúncia é expressa e não pode ser parcial.",
      "fonte": "Código Civil, arts. 1.806 e 1.808"
    },
    {
      "id": "en-051",
      "disciplina": "Direito Civil",
      "enunciado": "Em compra pela internet, o consumidor pode desistir do contrato em:",
      "alternativas": [
        "7 dias.",
        "90 dias.",
        "48 horas.",
        "30 dias.",
        "15 dias."
      ],
      "gabarito": 0,
      "explicacao": "O prazo conta da assinatura ou do recebimento. Não é preciso justificar.",
      "fonte": "CDC, art. 49"
    },
    {
      "id": "en-052",
      "disciplina": "Direito Civil",
      "enunciado": "O direito de reclamar de vício aparente em produto durável caduca em:",
      "alternativas": [
        "5 anos.",
        "30 dias.",
        "7 dias.",
        "90 dias.",
        "1 ano."
      ],
      "gabarito": 3,
      "explicacao": "São 30 dias para não duráveis. Cinco anos é o prazo de prescrição para reparar danos de acidente de consumo.",
      "fonte": "CDC, arts. 26 e 27"
    },
    {
      "id": "en-053",
      "disciplina": "Direito Civil",
      "enunciado": "No CDC, a responsabilidade pessoal do profissional liberal por falha no serviço é apurada:",
      "alternativas": [
        "sem culpa, sempre.",
        "mediante verificação de culpa.",
        "só em caso de dolo.",
        "só se houver contrato escrito.",
        "só na esfera penal."
      ],
      "gabarito": 1,
      "explicacao": "É a exceção à regra da responsabilidade objetiva do fornecedor.",
      "fonte": "CDC, art. 14, § 4º"
    },
    {
      "id": "en-054",
      "disciplina": "Direito Civil",
      "enunciado": "Depois da Lei 14.905, de 2024, a taxa legal de juros do Código Civil corresponde à:",
      "alternativas": [
        "taxa fixa de 0,5% ao mês.",
        "Selic, somada ao índice de correção monetária.",
        "TR somada a 6% ao ano.",
        "taxa fixa de 1% ao mês.",
        "Selic, descontado o índice de correção monetária."
      ],
      "gabarito": 4,
      "explicacao": "Se o resultado for negativo, a taxa do período é zero. O índice de correção, na falta de outro, é o IPCA.",
      "fonte": "Código Civil, arts. 389 e 406"
    },
    {
      "id": "en-055",
      "disciplina": "Direitos Humanos",
      "enunciado": "Um tratado de direitos humanos equivale a emenda constitucional quando é aprovado:",
      "alternativas": [
        "só pelo Senado, por três quintos.",
        "por decreto do Presidente da República.",
        "em cada Casa, em dois turnos, por três quintos.",
        "em sessão conjunta, por maioria absoluta.",
        "em cada Casa, em turno único, por dois terços."
      ],
      "gabarito": 2,
      "explicacao": "É o mesmo quórum das emendas. Sem esse rito, o tratado de direitos humanos tem outra posição na hierarquia.",
      "fonte": "Constituição, art. 5º, § 3º"
    },
    {
      "id": "en-056",
      "disciplina": "Direitos Humanos",
      "enunciado": "A Convenção Americana sobre Direitos Humanos não passou pelo rito das emendas. Para o STF, ela tem força:",
      "alternativas": [
        "apenas moral.",
        "supralegal.",
        "de emenda constitucional.",
        "de lei ordinária.",
        "de lei complementar."
      ],
      "gabarito": 1,
      "explicacao": "Fica abaixo da Constituição e acima das leis. Foi o que afastou a prisão civil do depositário infiel.",
      "fonte": "STF, RE 466.343; Súmula Vinculante 25"
    },
    {
      "id": "en-057",
      "disciplina": "Direitos Humanos",
      "enunciado": "Foi aprovada no Brasil com equivalência de emenda constitucional:",
      "alternativas": [
        "a Convenção Americana sobre Direitos Humanos, de 1969.",
        "o Pacto de Direitos Civis e Políticos.",
        "a Convenção 169 da OIT.",
        "a Convenção sobre os Direitos da Criança.",
        "a Convenção sobre os Direitos das Pessoas com Deficiência."
      ],
      "gabarito": 4,
      "explicacao": "Também seguiram esse rito o Protocolo Facultativo dela, o Tratado de Marraqueche e a Convenção Interamericana contra o Racismo.",
      "fonte": "Decreto 6.949/2009; Constituição, art. 5º, § 3º"
    },
    {
      "id": "en-058",
      "disciplina": "Direitos Humanos",
      "enunciado": "A Declaração Universal dos Direitos Humanos foi adotada, em 1948, como:",
      "alternativas": [
        "sentença da Corte Internacional de Justiça.",
        "resolução do Conselho de Segurança.",
        "resolução da Assembleia Geral da ONU.",
        "convenção da OEA.",
        "tratado sujeito a ratificação."
      ],
      "gabarito": 2,
      "explicacao": "Ela não nasceu como tratado. Os dois pactos de 1966 deram forma convencional a seus direitos.",
      "fonte": "Resolução 217 A (III) da Assembleia Geral da ONU"
    },
    {
      "id": "en-059",
      "disciplina": "Direitos Humanos",
      "enunciado": "O órgão de peritos que monitora o Pacto Internacional de Direitos Civis e Políticos é:",
      "alternativas": [
        "o Comitê de Direitos Humanos.",
        "o Conselho de Segurança.",
        "o Tribunal Penal Internacional.",
        "o Conselho de Direitos Humanos.",
        "a Comissão Interamericana."
      ],
      "gabarito": 0,
      "explicacao": "Não confunda: o Comitê nasce do Pacto e reúne peritos. O Conselho é formado por Estados e criado pela Assembleia Geral.",
      "fonte": "Pacto Internacional de Direitos Civis e Políticos, art. 28"
    },
    {
      "id": "en-060",
      "disciplina": "Direitos Humanos",
      "enunciado": "A Revisão Periódica Universal, que examina todos os Estados da ONU, é conduzida:",
      "alternativas": [
        "pela Organização dos Estados Americanos.",
        "pelo Comitê de Direitos Humanos.",
        "pela Corte Internacional de Justiça.",
        "pelo Conselho de Direitos Humanos.",
        "pelo Conselho de Segurança."
      ],
      "gabarito": 3,
      "explicacao": "Ela alcança todos os membros da ONU, tenham ou não ratificado cada tratado.",
      "fonte": "Resolução 60/251 da Assembleia Geral da ONU"
    },
    {
      "id": "en-061",
      "disciplina": "Direitos Humanos",
      "enunciado": "Podem submeter um caso à Corte Interamericana de Direitos Humanos:",
      "alternativas": [
        "qualquer pessoa ou grupo.",
        "as organizações não governamentais.",
        "os Estados partes e a Comissão.",
        "os tribunais nacionais.",
        "somente a vítima."
      ],
      "gabarito": 2,
      "explicacao": "Pessoas, grupos e ONGs apresentam petição à Comissão, não à Corte.",
      "fonte": "Convenção Americana, arts. 44 e 61"
    },
    {
      "id": "en-062",
      "disciplina": "Direitos Humanos",
      "enunciado": "Esgotados os recursos internos, a petição à Comissão Interamericana deve ser apresentada em:",
      "alternativas": [
        "6 meses da notificação da decisão definitiva.",
        "1 ano da publicação da decisão definitiva.",
        "30 dias da decisão definitiva.",
        "5 anos da violação.",
        "2 anos da violação."
      ],
      "gabarito": 0,
      "explicacao": "O prazo conta da data em que a pessoa foi notificada da decisão definitiva.",
      "fonte": "Convenção Americana, art. 46.1.b"
    },
    {
      "id": "en-063",
      "disciplina": "Direitos Humanos",
      "enunciado": "O processo interno demora muito, sem justificativa. Para a Comissão Interamericana, o esgotamento dos recursos internos:",
      "alternativas": [
        "é substituído por caução.",
        "depende da concordância do Estado.",
        "continua obrigatório sempre.",
        "pode ser dispensado.",
        "só é dispensado pelo STF."
      ],
      "gabarito": 3,
      "explicacao": "A Convenção dispensa o requisito quando há demora injustificada, falta de devido processo ou impedimento de acesso aos recursos.",
      "fonte": "Convenção Americana, art. 46.2"
    },
    {
      "id": "en-064",
      "disciplina": "Direitos Humanos",
      "enunciado": "A sentença da Corte Interamericana é:",
      "alternativas": [
        "válida só depois de homologada pelo STJ.",
        "definitiva e inapelável.",
        "sujeita a recurso à Assembleia da OEA.",
        "sujeita a recurso ao STF.",
        "apenas uma recomendação."
      ],
      "gabarito": 1,
      "explicacao": "Cabe só pedido de interpretação, em 90 dias. Não é sentença estrangeira, por isso não passa por homologação.",
      "fonte": "Convenção Americana, arts. 67 e 68"
    },
    {
      "id": "en-065",
      "disciplina": "Direitos Humanos",
      "enunciado": "Policiais estaduais praticam violação grave de direitos humanos. Perante o Sistema Interamericano, responde:",
      "alternativas": [
        "o estado da Federação.",
        "o município onde ocorreu.",
        "cada policial, pessoalmente.",
        "só o estado da Federação, por sua autonomia.",
        "o Estado brasileiro, representado pela União."
      ],
      "gabarito": 4,
      "explicacao": "A divisão interna de competências não afasta a responsabilidade internacional do país.",
      "fonte": "Convenção Americana, arts. 1º e 28"
    },
    {
      "id": "en-066",
      "disciplina": "Direitos Humanos",
      "enunciado": "No caso Gomes Lund (Guerrilha do Araguaia), a Corte Interamericana decidiu que a Lei de Anistia:",
      "alternativas": [
        "foi revogada pela Constituição.",
        "só vale para crimes comuns.",
        "depende de referendo.",
        "não pode impedir a investigação de graves violações.",
        "é compatível com a Convenção, por ser um acordo político."
      ],
      "gabarito": 3,
      "explicacao": "O STF, na ADPF 153, tinha considerado a lei recepcionada. Daí a tensão entre os dois tribunais.",
      "fonte": "Corte IDH, Gomes Lund e outros vs. Brasil (2010)"
    },
    {
      "id": "en-067",
      "disciplina": "Direitos Humanos",
      "enunciado": "A primeira condenação do Brasil na Corte Interamericana tratou da morte de um paciente em instituição psiquiátrica. É o caso:",
      "alternativas": [
        "Povo Xucuru.",
        "Ximenes Lopes.",
        "Herzog.",
        "Favela Nova Brasília.",
        "Fazenda Brasil Verde."
      ],
      "gabarito": 1,
      "explicacao": "Favela Nova Brasília trata de violência policial; Fazenda Brasil Verde, de trabalho escravo; Povo Xucuru, de terra indígena; Herzog, da ditadura.",
      "fonte": "Corte IDH, Ximenes Lopes vs. Brasil (2006)"
    },
    {
      "id": "en-068",
      "disciplina": "Direitos Humanos",
      "enunciado": "Uma medida administrativa pode afetar diretamente um povo indígena. Pela Convenção 169 da OIT, o governo deve:",
      "alternativas": [
        "indenizá-lo antes de qualquer conversa.",
        "apenas publicar a medida.",
        "ouvir só o órgão indigenista.",
        "pedir autorização à OIT.",
        "consultá-lo de boa-fé, por meios adequados."
      ],
      "gabarito": 4,
      "explicacao": "A consulta deve ser feita por meio das instituições representativas do povo, buscando acordo ou consentimento.",
      "fonte": "Convenção 169 da OIT, art. 6º"
    },
    {
      "id": "en-069",
      "disciplina": "Direitos Humanos",
      "enunciado": "Nos Princípios Orientadores da ONU sobre Empresas e Direitos Humanos, cabe às empresas:",
      "alternativas": [
        "legislar sobre direitos humanos.",
        "substituir o Estado na proteção.",
        "respeitar os direitos humanos.",
        "cumprir só a lei do país de origem.",
        "responder apenas por seus empregados."
      ],
      "gabarito": 2,
      "explicacao": "Os três pilares são: o Estado protege, a empresa respeita e as vítimas têm acesso à reparação.",
      "fonte": "Princípios Orientadores da ONU, 2011"
    },
    {
      "id": "en-070",
      "disciplina": "Direitos Humanos",
      "enunciado": "Enquanto não houver lei própria, o STF decidiu que a homofobia e a transfobia se enquadram:",
      "alternativas": [
        "na Lei do Racismo.",
        "na Lei Maria da Penha, somente.",
        "como fato atípico.",
        "só como ilícito civil.",
        "na Lei de Tortura."
      ],
      "gabarito": 0,
      "explicacao": "O Tribunal reconheceu a omissão do Congresso e deu interpretação conforme à Lei 7.716.",
      "fonte": "STF, ADO 26 e MI 4.733"
    },
    {
      "id": "en-071",
      "disciplina": "Direitos Humanos",
      "enunciado": "Em grave violação de direitos humanos, o pedido de deslocamento do caso para a Justiça Federal é feito:",
      "alternativas": [
        "pelo governador, ao STF.",
        "pelo Ministro da Justiça, ao CNJ.",
        "pelo Advogado-Geral da União, diretamente ao STF.",
        "pela vítima, ao STJ.",
        "pelo Procurador-Geral da República, ao STJ."
      ],
      "gabarito": 4,
      "explicacao": "A finalidade é assegurar o cumprimento de obrigações de tratados de direitos humanos.",
      "fonte": "Constituição, art. 109, § 5º"
    },
    {
      "id": "en-072",
      "disciplina": "Direitos Humanos",
      "enunciado": "Uma regra aparentemente neutra causa desvantagem particular a um grupo racial, sem justificativa razoável. Isso é:",
      "alternativas": [
        "tratamento igualitário.",
        "discriminação racial direta.",
        "discriminação racial indireta.",
        "ação afirmativa.",
        "discriminação múltipla."
      ],
      "gabarito": 2,
      "explicacao": "Na forma indireta, o que pesa é o efeito da regra, não a intenção de quem a criou.",
      "fonte": "Convenção Interamericana contra o Racismo, art. 1.2 (Decreto 10.932/2022)"
    },
    {
      "id": "en-073",
      "disciplina": "Direitos Humanos",
      "enunciado": "Um migrante em situação irregular procura um posto de saúde público. Pela Lei de Migração, o atendimento:",
      "alternativas": [
        "é garantido, sem discriminação pela condição migratória.",
        "depende de visto válido.",
        "é pago pelo país de origem.",
        "exige regularização prévia perante a Polícia Federal.",
        "só cabe em risco de morte."
      ],
      "gabarito": 0,
      "explicacao": "O acesso a serviços públicos de saúde, assistência e previdência é direito do migrante, nos termos da lei.",
      "fonte": "Lei 13.445/2017, art. 4º, VIII e § 1º"
    },
    {
      "id": "en-074",
      "disciplina": "Direito Digital",
      "enunciado": "A assinatura eletrônica que usa certificado digital da ICP-Brasil é chamada de:",
      "alternativas": [
        "avançada.",
        "digitalizada.",
        "biométrica.",
        "qualificada.",
        "simples."
      ],
      "gabarito": 3,
      "explicacao": "A lei prevê três níveis: simples, avançada e qualificada. A qualificada é a de maior confiabilidade.",
      "fonte": "Lei 14.063/2020, art. 4º"
    },
    {
      "id": "en-075",
      "disciplina": "Direito Digital",
      "enunciado": "O provedor de conexão à internet deve guardar os registros de conexão por:",
      "alternativas": [
        "30 dias.",
        "1 ano.",
        "2 anos.",
        "6 meses.",
        "5 anos."
      ],
      "gabarito": 1,
      "explicacao": "Não confunda com os registros de acesso a aplicações, que o provedor de aplicações guarda por 6 meses.",
      "fonte": "Lei 12.965/2014, arts. 13 e 15"
    },
    {
      "id": "en-076",
      "disciplina": "Direito Digital",
      "enunciado": "Uma vítima quer identificar o autor de uma ofensa e pede ao provedor os registros de acesso. A entrega desses registros:",
      "alternativas": [
        "depende de ordem judicial.",
        "é feita pela ANPD.",
        "pode ser feita por simples e-mail.",
        "é sempre proibida.",
        "depende só de boletim de ocorrência."
      ],
      "gabarito": 0,
      "explicacao": "O pedido precisa trazer indícios do ilícito, a utilidade dos registros e o período a que se referem.",
      "fonte": "Lei 12.965/2014, arts. 10, § 1º, e 22"
    },
    {
      "id": "en-077",
      "disciplina": "Direito Digital",
      "enunciado": "Imagens íntimas são divulgadas sem consentimento em uma plataforma. Para gerar o dever de retirada, basta:",
      "alternativas": [
        "ordem judicial específica, com a indicação do endereço.",
        "pedido de qualquer usuário.",
        "decisão da ANPD.",
        "notificação da pessoa exposta ou de seu representante.",
        "inquérito policial concluído."
      ],
      "gabarito": 3,
      "explicacao": "A notificação deve permitir identificar o material. Se o provedor não agir com diligência, responde de forma subsidiária.",
      "fonte": "Lei 12.965/2014, art. 21"
    },
    {
      "id": "en-078",
      "disciplina": "Direito Digital",
      "enunciado": "Em prova digital, comparar o código hash do arquivo original com o da cópia serve para:",
      "alternativas": [
        "recuperar arquivos apagados.",
        "verificar se o conteúdo foi alterado.",
        "provar que o fato narrado é verdadeiro.",
        "traduzir o arquivo para texto.",
        "descobrir quem é o autor."
      ],
      "gabarito": 1,
      "explicacao": "O hash indica integridade: qualquer mudança no arquivo gera outro código. Ele não prova a autoria nem a veracidade do que foi dito.",
      "fonte": "Cadeia de custódia, CPP, arts. 158-A e 158-B"
    },
    {
      "id": "en-079",
      "disciplina": "Direito Digital",
      "enunciado": "Para documentar o conteúdo de uma página da internet antes que mude, a parte pode pedir ao tabelião:",
      "alternativas": [
        "reconhecimento de firma.",
        "carta rogatória.",
        "escritura de doação.",
        "protesto de título.",
        "ata notarial."
      ],
      "gabarito": 4,
      "explicacao": "A ata atesta a existência e o modo de existir de um fato, inclusive imagem e som em arquivo eletrônico.",
      "fonte": "CPC, art. 384"
    },
    {
      "id": "en-080",
      "disciplina": "Direito Digital",
      "enunciado": "Um contrato é título executivo e foi assinado eletronicamente, com a integridade conferida pelo provedor de assinatura. As duas testemunhas:",
      "alternativas": [
        "são exigidas só contra a Fazenda.",
        "continuam obrigatórias.",
        "são dispensadas.",
        "precisam assinar em papel.",
        "são trocadas por fiador."
      ],
      "gabarito": 2,
      "explicacao": "A regra, de 2023, admite qualquer modalidade de assinatura eletrônica prevista em lei.",
      "fonte": "CPC, art. 784, § 4º"
    },
    {
      "id": "en-081",
      "disciplina": "Direito Digital",
      "enunciado": "No Brasil, autorizar e supervisionar as prestadoras de serviços de ativos virtuais cabe:",
      "alternativas": [
        "à ANPD.",
        "ao Banco Central.",
        "à Receita Federal.",
        "ao Cade.",
        "à Anatel."
      ],
      "gabarito": 1,
      "explicacao": "Se o ativo for valor mobiliário, a competência da CVM continua preservada.",
      "fonte": "Lei 14.478/2022; Decreto 11.563/2023"
    },
    {
      "id": "en-082",
      "disciplina": "Direito Digital",
      "enunciado": "Pelas regras do CNJ, um juiz pode usar inteligência artificial generativa para apoiar a redação de uma decisão, desde que:",
      "alternativas": [
        "a parte pague pela ferramenta.",
        "a parte contrária autorize o uso da ferramenta.",
        "o tribunal abra mão do controle.",
        "a ferramenta assine a decisão.",
        "revise o texto e continue responsável por ele."
      ],
      "gabarito": 4,
      "explicacao": "A ferramenta auxilia. A supervisão humana e a responsabilidade do magistrado permanecem.",
      "fonte": "Resolução CNJ 615/2025"
    },
    {
      "id": "en-083",
      "disciplina": "Direito Digital",
      "enunciado": "Uma empresa nega crédito com base apenas em tratamento automatizado de dados. Pela LGPD, o titular pode:",
      "alternativas": [
        "apagar o histórico de outros clientes.",
        "aplicar multa à empresa.",
        "pedir a revisão da decisão.",
        "exigir a aprovação do crédito.",
        "exigir o código-fonte do sistema."
      ],
      "gabarito": 2,
      "explicacao": "O controlador também deve informar os critérios usados, respeitados os segredos comercial e industrial.",
      "fonte": "Lei 13.709/2018, art. 20"
    },
    {
      "id": "en-084",
      "disciplina": "Direito Digital",
      "enunciado": "Uma petição eletrônica é tempestiva quando enviada no último dia do prazo até:",
      "alternativas": [
        "as 24 horas.",
        "o meio-dia.",
        "o fim do expediente do fórum.",
        "as 18 horas.",
        "as 20 horas."
      ],
      "gabarito": 0,
      "explicacao": "Vale o horário do juízo onde o ato deve ser praticado.",
      "fonte": "Lei 11.419/2006, art. 3º; CPC, art. 213"
    },
    {
      "id": "en-085",
      "disciplina": "Direito Digital",
      "enunciado": "Um documento eletrônico assinado com certificado da ICP-Brasil:",
      "alternativas": [
        "não serve como prova.",
        "vale só com cópia em papel.",
        "só vale se duas testemunhas também assinarem.",
        "presume-se verdadeiro em relação a quem assinou.",
        "só vale entre empresas."
      ],
      "gabarito": 3,
      "explicacao": "Outros meios de comprovar autoria e integridade também valem, se as partes os admitirem.",
      "fonte": "Medida Provisória 2.200-2/2001, art. 10"
    },
    {
      "id": "en-086",
      "disciplina": "Políticas Públicas",
      "enunciado": "No ciclo das políticas públicas, a fase em que um problema passa a receber a atenção do governo é:",
      "alternativas": [
        "a implementação.",
        "a avaliação.",
        "a formação da agenda.",
        "a extinção.",
        "a formulação."
      ],
      "gabarito": 2,
      "explicacao": "Na formulação, criam-se alternativas; na implementação, a decisão vira ação; na avaliação, medem-se os resultados.",
      "fonte": "Teoria do ciclo de políticas públicas"
    },
    {
      "id": "en-087",
      "disciplina": "Políticas Públicas",
      "enunciado": "Antes de criar um programa, o governo estuda o problema, as alternativas, os custos e os efeitos esperados. Essa avaliação é:",
      "alternativas": [
        "ex ante.",
        "somatória.",
        "de auditoria.",
        "ex post.",
        "de impacto realizado."
      ],
      "gabarito": 0,
      "explicacao": "A avaliação ex post examina o que já foi executado.",
      "fonte": "Guias federais de avaliação de políticas públicas"
    },
    {
      "id": "en-088",
      "disciplina": "Políticas Públicas",
      "enunciado": "A lei que fixa, de forma regionalizada, diretrizes, objetivos e metas para despesas de capital e programas de duração continuada é:",
      "alternativas": [
        "o plano diretor.",
        "a lei orçamentária anual.",
        "a lei de diretrizes orçamentárias.",
        "o plano plurianual.",
        "a lei de responsabilidade fiscal."
      ],
      "gabarito": 3,
      "explicacao": "A LDO traz metas e prioridades e orienta a LOA. A LOA estima a receita e fixa a despesa.",
      "fonte": "Constituição, art. 165, § 1º"
    },
    {
      "id": "en-089",
      "disciplina": "Políticas Públicas",
      "enunciado": "Desde a Emenda 109, de 2021, a Constituição determina que os órgãos da administração:",
      "alternativas": [
        "submetam toda política a plebiscito.",
        "avaliem as políticas públicas e divulguem os resultados.",
        "peçam autorização do Judiciário para cada novo programa.",
        "terceirizem a avaliação.",
        "mantenham a avaliação em sigilo."
      ],
      "gabarito": 1,
      "explicacao": "A avaliação pode ser individual ou conjunta e deve informar o objeto avaliado e os resultados alcançados.",
      "fonte": "Constituição, art. 37, § 16"
    },
    {
      "id": "en-090",
      "disciplina": "Políticas Públicas",
      "enunciado": "Falta pessoal em um hospital público, de forma grave. Segundo o STF, ao intervir na política pública, o juiz deve, em regra:",
      "alternativas": [
        "assumir a gestão do hospital.",
        "negar o pedido, por separação de Poderes.",
        "fixar cada medida e cada prazo, sem ouvir o gestor.",
        "nomear ele mesmo os servidores.",
        "apontar os resultados e pedir um plano à administração."
      ],
      "gabarito": 4,
      "explicacao": "A intervenção é possível quando o serviço falha de forma grave, mas a escolha dos meios fica com o gestor.",
      "fonte": "STF, Tema 698 (RE 684.612)"
    },
    {
      "id": "en-091",
      "disciplina": "Políticas Públicas",
      "enunciado": "O STF reconheceu o “estado de coisas inconstitucional” ao tratar:",
      "alternativas": [
        "do transporte escolar.",
        "da previdência rural.",
        "da falta de creches.",
        "do sistema prisional.",
        "da reforma agrária."
      ],
      "gabarito": 3,
      "explicacao": "O conceito descreve violação massiva e persistente de direitos, causada por falhas estruturais de vários órgãos.",
      "fonte": "STF, ADPF 347"
    },
    {
      "id": "en-092",
      "disciplina": "Políticas Públicas",
      "enunciado": "Pela política de governança da administração federal, os mecanismos da governança pública são:",
      "alternativas": [
        "eleição, mandato e consulta.",
        "liderança, estratégia e controle.",
        "planejamento, licitação e pagamento.",
        "hierarquia, disciplina e sigilo.",
        "arrecadação, gasto e auditoria."
      ],
      "gabarito": 1,
      "explicacao": "Governança não é gestão: ela avalia, direciona e monitora a gestão.",
      "fonte": "Decreto 9.203/2017, arts. 2º, I, e 5º"
    },
    {
      "id": "en-093",
      "disciplina": "Políticas Públicas",
      "enunciado": "Ao analisar a minuta de um programa social, o advogado público discorda da escolha política, mas não vê ilegalidade. Ele deve:",
      "alternativas": [
        "vetar o programa.",
        "refazer a minuta com a política que prefere.",
        "recusar-se a emitir parecer.",
        "pedir ao juiz que decida.",
        "afirmar a viabilidade jurídica e apontar riscos."
      ],
      "gabarito": 4,
      "explicacao": "O parecer examina a juridicidade. Conveniência e oportunidade são do gestor eleito ou nomeado para isso.",
      "fonte": "Constituição, art. 131; LC 73/1993, art. 11"
    },
    {
      "id": "en-094",
      "disciplina": "Políticas Públicas",
      "enunciado": "Na tipologia de Theodore Lowi, a política que tira recursos de um grupo para transferir a outro é:",
      "alternativas": [
        "regulatória.",
        "constitutiva.",
        "redistributiva.",
        "simbólica.",
        "distributiva."
      ],
      "gabarito": 2,
      "explicacao": "A distributiva entrega benefícios a grupos específicos, com custo diluído em toda a sociedade, e por isso gera menos conflito.",
      "fonte": "Teoria das políticas públicas, Theodore Lowi"
    },
    {
      "id": "en-095",
      "disciplina": "Políticas Públicas",
      "enunciado": "O conselho de saúde, previsto na Lei 8.142, é um órgão:",
      "alternativas": [
        "permanente e deliberativo.",
        "formado só por gestores.",
        "do Poder Legislativo.",
        "temporário e consultivo.",
        "privado e fiscalizador."
      ],
      "gabarito": 0,
      "explicacao": "Ele reúne governo, prestadores, profissionais e usuários. A representação dos usuários é paritária em relação aos demais.",
      "fonte": "Lei 8.142/1990, art. 1º, §§ 2º e 4º"
    },
    {
      "id": "en-096",
      "disciplina": "Políticas Públicas",
      "enunciado": "Um município alega que criar vagas em creche é só uma escolha do gestor. Para o STF, a educação infantil:",
      "alternativas": [
        "pode ser cobrada das famílias.",
        "é norma sem nenhum efeito.",
        "depende de lei de cada município.",
        "é dever só da União.",
        "é direito exigível individualmente."
      ],
      "gabarito": 4,
      "explicacao": "A creche e a pré-escola podem ser exigidas em juízo. O Poder Público tem o dever jurídico de garanti-las.",
      "fonte": "STF, Tema 548 (RE 1.008.166)"
    },
    {
      "id": "en-097",
      "disciplina": "Políticas Públicas",
      "enunciado": "A Agenda 2030 da ONU se organiza em:",
      "alternativas": [
        "8 Objetivos do Milênio.",
        "10 tratados obrigatórios.",
        "17 Objetivos de Desenvolvimento Sustentável.",
        "10 tratados de cumprimento obrigatório por todos.",
        "5 convenções climáticas."
      ],
      "gabarito": 2,
      "explicacao": "Os 8 Objetivos do Milênio vieram antes, com prazo até 2015.",
      "fonte": "Resolução 70/1 da Assembleia Geral da ONU"
    },
    {
      "id": "en-098",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Uma lei é publicada sem dizer quando começa a valer. No Brasil, ela entra em vigor em:",
      "alternativas": [
        "45 dias.",
        "90 dias.",
        "3 meses.",
        "no mesmo dia.",
        "30 dias."
      ],
      "gabarito": 0,
      "explicacao": "Três meses é o prazo nos Estados estrangeiros, quando a lei brasileira é admitida ali.",
      "fonte": "LINDB, art. 1º"
    },
    {
      "id": "en-099",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "A Lei B revoga a Lei A. Depois, a Lei C revoga a Lei B e nada diz sobre a Lei A. A Lei A:",
      "alternativas": [
        "volta a valer por decreto.",
        "vale só para casos antigos.",
        "volta a valer na hora.",
        "continua revogada.",
        "volta a valer em 45 dias."
      ],
      "gabarito": 3,
      "explicacao": "No Brasil, a repristinação não é automática: precisa estar expressa.",
      "fonte": "LINDB, art. 2º, § 3º"
    },
    {
      "id": "en-100",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Quando a lei é omissa, a LINDB manda o juiz decidir de acordo com:",
      "alternativas": [
        "o parecer da administração.",
        "a analogia, os costumes e os princípios gerais.",
        "a própria convicção moral.",
        "a opinião do Ministério Público.",
        "a lei estrangeira mais recente sobre o tema."
      ],
      "gabarito": 1,
      "explicacao": "O juiz não pode deixar de decidir alegando lacuna.",
      "fonte": "LINDB, art. 4º; CPC, art. 140"
    },
    {
      "id": "en-101",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Uma decisão de controle se apoia só no “interesse público”, sem examinar os efeitos concretos. Ela contraria a LINDB porque:",
      "alternativas": [
        "valor abstrato exige considerar as consequências práticas.",
        "princípios não têm força normativa.",
        "só a lei pode ser citada.",
        "interesse público é conceito sem validade no direito atual.",
        "o controlador não pode decidir."
      ],
      "gabarito": 0,
      "explicacao": "A motivação também deve mostrar a necessidade e a adequação da medida, diante das alternativas possíveis.",
      "fonte": "LINDB, art. 20"
    },
    {
      "id": "en-102",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Pela LINDB, o agente público responde pessoalmente por suas decisões ou opiniões técnicas em caso de:",
      "alternativas": [
        "culpa leve.",
        "divergência com o controlador.",
        "mudança de jurisprudência.",
        "dolo ou erro grosseiro.",
        "qualquer erro."
      ],
      "gabarito": 3,
      "explicacao": "A regra busca proteger o gestor honesto que precisa decidir em situação de incerteza.",
      "fonte": "LINDB, art. 28"
    },
    {
      "id": "en-103",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Um órgão muda a interpretação de norma de conteúdo indeterminado e cria novo dever. Pela LINDB, a decisão deve prever:",
      "alternativas": [
        "consulta prévia ao STF.",
        "regime de transição, quando indispensável.",
        "anulação dos atos anteriores.",
        "aplicação retroativa imediata.",
        "multa para quem seguia a regra antiga."
      ],
      "gabarito": 1,
      "explicacao": "A transição serve para que o novo dever seja cumprido de modo proporcional, equânime e eficiente.",
      "fonte": "LINDB, art. 23"
    },
    {
      "id": "en-104",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Ao julgar as contas de um gestor, o controlador deve considerar, pela LINDB:",
      "alternativas": [
        "a filiação política do gestor.",
        "só o texto literal da lei, sem olhar o contexto.",
        "só o resultado financeiro.",
        "a opinião pública.",
        "os obstáculos e as dificuldades reais do gestor."
      ],
      "gabarito": 4,
      "explicacao": "Entram na conta também as exigências das políticas públicas a cargo dele, sem prejuízo dos direitos dos administrados.",
      "fonte": "LINDB, art. 22"
    },
    {
      "id": "en-105",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Para Hans Kelsen, uma norma jurídica é válida porque:",
      "alternativas": [
        "é justa.",
        "é obedecida pela maioria das pessoas.",
        "foi produzida conforme uma norma superior.",
        "vem da vontade divina.",
        "gera bons resultados."
      ],
      "gabarito": 2,
      "explicacao": "A cadeia de validade termina na norma fundamental, que é pressuposta. Justiça e validade são questões distintas.",
      "fonte": "Hans Kelsen, Teoria Pura do Direito"
    },
    {
      "id": "en-106",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Para H. L. A. Hart, a regra que permite identificar quais normas pertencem ao sistema jurídico é:",
      "alternativas": [
        "a regra de ouro.",
        "a regra de reconhecimento.",
        "o imperativo categórico.",
        "a regra de alteração.",
        "a norma fundamental."
      ],
      "gabarito": 1,
      "explicacao": "Ela é uma prática social aceita pelas autoridades, enquanto a norma fundamental de Kelsen é pressuposta.",
      "fonte": "H. L. A. Hart, O Conceito de Direito"
    },
    {
      "id": "en-107",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Para Ronald Dworkin, diante de um conflito, os princípios se distinguem das regras porque:",
      "alternativas": [
        "precisam estar escritos.",
        "só existem na moral.",
        "valem no tudo ou nada.",
        "não obrigam o juiz.",
        "têm dimensão de peso."
      ],
      "gabarito": 4,
      "explicacao": "A regra válida se aplica ou não se aplica. O princípio pode ceder em um caso sem perder a validade.",
      "fonte": "Ronald Dworkin, Levando os Direitos a Sério"
    },
    {
      "id": "en-108",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Para Robert Alexy, os princípios são:",
      "alternativas": [
        "normas inválidas.",
        "regras sem sanção.",
        "mandamentos de otimização.",
        "comandos definitivos.",
        "conselhos ao legislador."
      ],
      "gabarito": 2,
      "explicacao": "Devem ser realizados na maior medida possível, dentro das possibilidades fáticas e jurídicas. Por isso a colisão se resolve por ponderação.",
      "fonte": "Robert Alexy, Teoria dos Direitos Fundamentais"
    },
    {
      "id": "en-109",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Uma lei geral nova trata do mesmo tema de uma lei especial antiga, sem revogá-la nem ser incompatível. Em regra:",
      "alternativas": [
        "a lei especial continua em vigor.",
        "a lei geral revoga a especial.",
        "as duas perdem a validade.",
        "vale a mais favorável ao Estado.",
        "o juiz escolhe livremente."
      ],
      "gabarito": 0,
      "explicacao": "Lei nova com disposições gerais ou especiais, a par das existentes, não revoga nem modifica a anterior.",
      "fonte": "LINDB, art. 2º, § 2º"
    },
    {
      "id": "en-110",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "O “véu da ignorância”, usado para escolher princípios de justiça sem saber a própria posição social, é ideia de:",
      "alternativas": [
        "Karl Marx.",
        "Jeremy Bentham.",
        "Thomas Hobbes.",
        "John Rawls.",
        "Robert Nozick."
      ],
      "gabarito": 3,
      "explicacao": "Na posição original, ninguém sabe se será rico ou pobre, e por isso todos buscam regras imparciais.",
      "fonte": "John Rawls, Uma Teoria da Justiça"
    },
    {
      "id": "en-111",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Em Aristóteles, a justiça que reparte bens e honras conforme o mérito de cada um é a:",
      "alternativas": [
        "retributiva.",
        "procedimental.",
        "distributiva.",
        "corretiva.",
        "comutativa."
      ],
      "gabarito": 2,
      "explicacao": "A distributiva segue a proporção. A corretiva restabelece a igualdade entre as partes de uma relação.",
      "fonte": "Aristóteles, Ética a Nicômaco, livro V"
    },
    {
      "id": "en-112",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Para Max Weber, a obediência a regras impessoais e a cargos com competência definida caracteriza a dominação:",
      "alternativas": [
        "legal-racional.",
        "patrimonial.",
        "tradicional.",
        "carismática.",
        "patriarcal."
      ],
      "gabarito": 0,
      "explicacao": "A burocracia é o tipo mais puro dessa forma. A tradicional se apoia no costume; a carismática, na pessoa do líder.",
      "fonte": "Max Weber, Economia e Sociedade"
    },
    {
      "id": "en-113",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Para Émile Durkheim, a coesão das sociedades modernas, baseada na divisão do trabalho, é a solidariedade:",
      "alternativas": [
        "mecânica.",
        "carismática.",
        "tradicional.",
        "orgânica.",
        "contratual pura."
      ],
      "gabarito": 3,
      "explicacao": "A mecânica é típica de sociedades em que as pessoas são muito parecidas, com forte direito repressivo.",
      "fonte": "Émile Durkheim, Da Divisão do Trabalho Social"
    },
    {
      "id": "en-114",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Uma sentença judicial estrangeira, em regra, só produz efeitos no Brasil depois de homologada:",
      "alternativas": [
        "pelo Ministério da Justiça.",
        "pelo STJ.",
        "pelo Senado.",
        "pela Justiça Federal de primeiro grau.",
        "pelo STF."
      ],
      "gabarito": 1,
      "explicacao": "A competência passou do STF para o STJ em 2004. O divórcio consensual simples dispensa a homologação.",
      "fonte": "Constituição, art. 105, I, i; CPC, art. 961"
    },
    {
      "id": "en-115",
      "disciplina": "Teoria Geral do Direito",
      "enunciado": "Um Advogado da União quer manter escritório particular para causas entre empresas privadas. Pela Lei Orgânica da AGU, ele:",
      "alternativas": [
        "pode, se avisar a OAB.",
        "pode, se não cobrar honorários.",
        "pode, se nenhuma das causas for contra a União.",
        "pode, com horário compatível.",
        "não pode advogar fora das atribuições do cargo."
      ],
      "gabarito": 4,
      "explicacao": "Membros efetivos da AGU não podem exercer a advocacia fora das atribuições institucionais.",
      "fonte": "LC 73/1993, art. 28, I"
    },
    {
      "id": "en-116",
      "disciplina": "Direito Constitucional",
      "enunciado": "A instituição que representa a União judicial e extrajudicialmente é:",
      "alternativas": [
        "a Controladoria-Geral da União.",
        "o Ministério Público Federal.",
        "a Defensoria Pública da União.",
        "a Advocacia-Geral da União.",
        "o Ministério da Justiça."
      ],
      "gabarito": 3,
      "explicacao": "Além de representar a União, a AGU presta consultoria e assessoramento jurídico ao Poder Executivo.",
      "fonte": "Constituição, art. 131"
    },
    {
      "id": "en-117",
      "disciplina": "Direito Constitucional",
      "enunciado": "Na execução da dívida ativa de natureza TRIBUTÁRIA, a União é representada:",
      "alternativas": [
        "pela Receita Federal.",
        "pela Procuradoria-Geral da Fazenda Nacional.",
        "pela Procuradoria-Geral Federal, como autarquia.",
        "pelo Ministério Público Federal.",
        "pelo Tribunal de Contas da União."
      ],
      "gabarito": 1,
      "explicacao": "A Procuradoria-Geral Federal representa autarquias e fundações públicas federais.",
      "fonte": "Constituição, art. 131, § 3º"
    },
    {
      "id": "en-118",
      "disciplina": "Direito Constitucional",
      "enunciado": "O Advogado-Geral da União é escolhido pelo Presidente da República entre:",
      "alternativas": [
        "nomes aprovados antes pelo Senado.",
        "ministros do STJ.",
        "advogados indicados pela OAB.",
        "membros da carreira, em lista tríplice votada por seus pares.",
        "cidadãos maiores de 35 anos, com notável saber jurídico."
      ],
      "gabarito": 4,
      "explicacao": "O cargo é de livre nomeação. A Constituição não exige que seja da carreira nem sabatina do Senado.",
      "fonte": "Constituição, art. 131, § 1º"
    },
    {
      "id": "en-119",
      "disciplina": "Direito Constitucional",
      "enunciado": "Na ação direta de inconstitucionalidade, a Constituição atribui ao Advogado-Geral da União o papel de:",
      "alternativas": [
        "relatar o processo.",
        "modular os efeitos.",
        "defender o ato impugnado.",
        "propor a ação.",
        "dar parecer imparcial."
      ],
      "gabarito": 2,
      "explicacao": "O STF admite que ele deixe de defender o ato em situações específicas, como quando já há decisão do Tribunal pela inconstitucionalidade.",
      "fonte": "Constituição, art. 103, § 3º"
    },
    {
      "id": "en-120",
      "disciplina": "Direito Constitucional",
      "enunciado": "O Código Tributário Nacional nasceu como lei ordinária e hoje só muda por lei complementar. Isso se explica:",
      "alternativas": [
        "pela recepção.",
        "pelo poder constituinte difuso.",
        "pela repristinação.",
        "pela desconstitucionalização.",
        "pela mutação constitucional."
      ],
      "gabarito": 0,
      "explicacao": "Na recepção, importa a compatibilidade de conteúdo. A norma antiga ganha a forma que a nova Constituição exige para a matéria.",
      "fonte": "Teoria da recepção; Constituição, art. 146"
    },
    {
      "id": "en-121",
      "disciplina": "Direito Constitucional",
      "enunciado": "Para questionar no STF, em controle concentrado, uma lei federal de 1970 que contraria preceito fundamental da Constituição de 1988, cabe:",
      "alternativas": [
        "ação direta de inconstitucionalidade.",
        "ação declaratória de constitucionalidade.",
        "ação direta por omissão.",
        "mandado de injunção.",
        "ADPF."
      ],
      "gabarito": 4,
      "explicacao": "Direito anterior à Constituição não é objeto de ADI: a questão é de recepção. A ADPF alcança os atos anteriores.",
      "fonte": "Lei 9.882/1999, art. 1º, parágrafo único, I"
    },
    {
      "id": "en-122",
      "disciplina": "Direito Constitucional",
      "enunciado": "Para aprovar súmula vinculante, o STF precisa do voto de:",
      "alternativas": [
        "maioria simples.",
        "três quintos dos seus membros.",
        "dois terços dos seus membros.",
        "todos os seus membros.",
        "maioria absoluta dos seus membros."
      ],
      "gabarito": 2,
      "explicacao": "São oito ministros, depois de reiteradas decisões sobre matéria constitucional.",
      "fonte": "Constituição, art. 103-A"
    },
    {
      "id": "en-123",
      "disciplina": "Direito Constitucional",
      "enunciado": "O texto da Constituição não muda, mas seu sentido passa a ser outro pela interpretação. Esse fenômeno é:",
      "alternativas": [
        "mutação constitucional.",
        "recepção.",
        "repristinação.",
        "emenda constitucional.",
        "revisão constitucional."
      ],
      "gabarito": 0,
      "explicacao": "É a mudança informal. A emenda e a revisão alteram o texto por procedimento formal.",
      "fonte": "Teoria da Constituição"
    },
    {
      "id": "en-124",
      "disciplina": "Direito Constitucional",
      "enunciado": "Os estados podem legislar sobre questões específicas de matéria privativa da União quando autorizados por:",
      "alternativas": [
        "resolução do Senado.",
        "lei ordinária.",
        "decreto do Presidente.",
        "lei complementar.",
        "medida provisória."
      ],
      "gabarito": 3,
      "explicacao": "Já na competência concorrente, os estados suplementam as normas gerais sem precisar dessa autorização.",
      "fonte": "Constituição, art. 22, parágrafo único"
    },
    {
      "id": "en-125",
      "disciplina": "Direito Constitucional",
      "enunciado": "Um aumento de IPI é publicado em março. Ele pode ser cobrado:",
      "alternativas": [
        "no mesmo dia.",
        "depois de 90 dias.",
        "só no ano seguinte.",
        "depois de 30 dias.",
        "depois de 180 dias."
      ],
      "gabarito": 1,
      "explicacao": "O IPI não segue a anterioridade anual, mas segue a nonagesimal.",
      "fonte": "Constituição, art. 150, III, c, e § 1º"
    },
    {
      "id": "en-126",
      "disciplina": "Direito Constitucional",
      "enunciado": "Salvo os casos previstos na Constituição, o Estado só explora diretamente atividade econômica quando necessário:",
      "alternativas": [
        "à segurança nacional ou a relevante interesse coletivo.",
        "à criação de empregos públicos.",
        "à concorrência com empresas privadas do mesmo setor.",
        "ao equilíbrio da previdência.",
        "ao aumento da arrecadação."
      ],
      "gabarito": 0,
      "explicacao": "A necessidade precisa ser definida em lei. A regra é a livre iniciativa.",
      "fonte": "Constituição, art. 173"
    },
    {
      "id": "en-127",
      "disciplina": "Direito Constitucional",
      "enunciado": "As terras tradicionalmente ocupadas pelos indígenas são:",
      "alternativas": [
        "bens dos estados.",
        "sujeitas a usucapião.",
        "alienáveis com licitação.",
        "inalienáveis e indisponíveis.",
        "de propriedade privada dos indígenas."
      ],
      "gabarito": 3,
      "explicacao": "Elas são bens da União. Aos indígenas cabem a posse permanente e o usufruto exclusivo das riquezas do solo, dos rios e dos lagos. Os direitos sobre elas são imprescritíveis.",
      "fonte": "Constituição, arts. 20, XI, e 231, §§ 2º e 4º"
    },
    {
      "id": "en-128",
      "disciplina": "Direito Administrativo",
      "enunciado": "Para licitar bens e serviços COMUNS, a Lei 14.133 torna obrigatória a modalidade:",
      "alternativas": [
        "diálogo competitivo.",
        "pregão.",
        "concorrência.",
        "concurso.",
        "leilão."
      ],
      "gabarito": 1,
      "explicacao": "Comum é o bem ou serviço cujo padrão pode ser definido de forma objetiva no edital, por especificações usuais de mercado.",
      "fonte": "Lei 14.133/2021, art. 6º, XLI"
    },
    {
      "id": "en-129",
      "disciplina": "Direito Administrativo",
      "enunciado": "Contratar artista consagrado pela crítica ou pelo público é hipótese de:",
      "alternativas": [
        "dispensa de licitação.",
        "licitação por concurso.",
        "licitação deserta.",
        "credenciamento obrigatório.",
        "inexigibilidade de licitação."
      ],
      "gabarito": 4,
      "explicacao": "Na inexigibilidade, a competição é inviável. Na dispensa, ela seria possível, mas a lei permite contratar diretamente.",
      "fonte": "Lei 14.133/2021, art. 74, II"
    },
    {
      "id": "en-130",
      "disciplina": "Direito Administrativo",
      "enunciado": "Segundo o STF, o poder de polícia pode ser delegado, por lei, a entidade de direito privado da administração indireta que:",
      "alternativas": [
        "atue em concorrência com empresas privadas.",
        "seja contratada por licitação para fiscalizar.",
        "tenha capital majoritariamente público e preste só serviço público, sem concorrência.",
        "seja uma associação civil sem vínculo com o Estado.",
        "tenha capital majoritariamente privado, desde que contratada por licitação e com fins lucrativos."
      ],
      "gabarito": 2,
      "explicacao": "O caso tratava de multas de trânsito aplicadas por sociedade de economia mista. A ordem de polícia, que é a fase legislativa, não se delega.",
      "fonte": "STF, Tema 532 (RE 633.782)"
    },
    {
      "id": "en-131",
      "disciplina": "Direito Administrativo",
      "enunciado": "Durante uma enchente, a autoridade usa o galpão de um particular para abrigar pessoas. Trata-se de:",
      "alternativas": [
        "tombamento.",
        "requisição administrativa.",
        "confisco.",
        "desapropriação.",
        "servidão administrativa."
      ],
      "gabarito": 1,
      "explicacao": "Exige iminente perigo público. A indenização é posterior e só cabe se houver dano.",
      "fonte": "Constituição, art. 5º, XXV"
    },
    {
      "id": "en-132",
      "disciplina": "Direito Administrativo",
      "enunciado": "Na concessão patrocinada, o parceiro privado recebe:",
      "alternativas": [
        "salário pago pelo Estado.",
        "só tarifa do usuário.",
        "só contraprestação pública, como usuária direta.",
        "só receita de publicidade.",
        "tarifa do usuário e contraprestação pública."
      ],
      "gabarito": 4,
      "explicacao": "Quando a administração é a usuária direta ou indireta do serviço, a concessão é administrativa.",
      "fonte": "Lei 11.079/2004, art. 2º"
    },
    {
      "id": "en-133",
      "disciplina": "Direito Administrativo",
      "enunciado": "O prazo máximo de um contrato de parceria público-privada, já com prorrogação, é de:",
      "alternativas": [
        "20 anos.",
        "25 anos.",
        "35 anos.",
        "50 anos.",
        "10 anos."
      ],
      "gabarito": 2,
      "explicacao": "O mínimo é de 5 anos, e o contrato deve ter valor de pelo menos 10 milhões de reais.",
      "fonte": "Lei 11.079/2004, arts. 2º, § 4º, e 5º, I"
    },
    {
      "id": "en-134",
      "disciplina": "Direito Administrativo",
      "enunciado": "Um servidor causa dano a um particular no exercício da função. Segundo o STF, a ação de indenização deve ser proposta contra:",
      "alternativas": [
        "o ente público.",
        "o ente e o servidor, sempre juntos.",
        "o chefe do servidor.",
        "qualquer um, à escolha da vítima.",
        "o servidor, somente."
      ],
      "gabarito": 0,
      "explicacao": "O servidor não é parte legítima. O Estado pode cobrá-lo depois, em ação de regresso, se houver dolo ou culpa.",
      "fonte": "STF, Tema 940 (RE 1.027.633); Constituição, art. 37, § 6º"
    },
    {
      "id": "en-135",
      "disciplina": "Direito Administrativo",
      "enunciado": "Segundo o STF, é imprescritível a ação de ressarcimento ao erário fundada em:",
      "alternativas": [
        "acidente de trânsito.",
        "decisão condenatória de tribunal de contas.",
        "qualquer ilícito civil.",
        "ato doloso de improbidade administrativa.",
        "ato culposo de servidor."
      ],
      "gabarito": 3,
      "explicacao": "Ilícito civil comum prescreve, e a cobrança baseada em decisão de tribunal de contas também.",
      "fonte": "STF, Temas 666, 897 e 899"
    },
    {
      "id": "en-136",
      "disciplina": "Direito Administrativo",
      "enunciado": "Em regra, a pretensão de um particular contra a Fazenda Pública prescreve em:",
      "alternativas": [
        "20 anos.",
        "3 anos.",
        "5 anos.",
        "10 anos.",
        "2 anos."
      ],
      "gabarito": 2,
      "explicacao": "Para o STJ, a regra especial prevalece sobre os 3 anos do Código Civil.",
      "fonte": "Decreto 20.910/1932, art. 1º; STJ, Tema 553"
    },
    {
      "id": "en-137",
      "disciplina": "Direito Administrativo",
      "enunciado": "Um servidor em cargo em comissão é exonerado, e o ato alega falta de verba. Prova-se que a verba existia. O ato é:",
      "alternativas": [
        "inválido, pela teoria dos motivos determinantes.",
        "válido, porque o cargo é de livre exoneração.",
        "válido, porque motivo não se controla.",
        "inexistente.",
        "revogado automaticamente."
      ],
      "gabarito": 0,
      "explicacao": "O motivo nem precisava ser dado. Uma vez declarado, a validade do ato passa a depender de ele ser verdadeiro.",
      "fonte": "Teoria dos motivos determinantes"
    },
    {
      "id": "en-138",
      "disciplina": "Direito Administrativo",
      "enunciado": "Entre os bens públicos, podem ser alienados, observada a lei, os:",
      "alternativas": [
        "de uso especial.",
        "afetados a serviço público.",
        "tombados como de uso comum.",
        "dominicais.",
        "de uso comum do povo."
      ],
      "gabarito": 3,
      "explicacao": "Os de uso comum e os de uso especial são inalienáveis enquanto conservarem essa qualificação.",
      "fonte": "Código Civil, arts. 99 a 101"
    },
    {
      "id": "en-139",
      "disciplina": "Direito Administrativo",
      "enunciado": "O Presidente da República pode, por decreto e sem lei, extinguir:",
      "alternativas": [
        "autarquias.",
        "cargos públicos vagos.",
        "empresas públicas.",
        "ministérios.",
        "cargos ocupados."
      ],
      "gabarito": 1,
      "explicacao": "O decreto autônomo também organiza a administração federal, se não aumentar despesa nem criar ou extinguir órgãos.",
      "fonte": "Constituição, art. 84, VI"
    },
    {
      "id": "en-140",
      "disciplina": "Direito Administrativo",
      "enunciado": "A concessionária descumpre o contrato de forma grave, e o poder concedente extingue a concessão. Trata-se de:",
      "alternativas": [
        "anulação.",
        "encampação.",
        "rescisão pela concessionária.",
        "reversão antecipada.",
        "caducidade."
      ],
      "gabarito": 4,
      "explicacao": "A encampação ocorre por interesse público, com lei autorizativa e indenização prévia, sem culpa da concessionária.",
      "fonte": "Lei 8.987/1995, arts. 37 e 38"
    },
    {
      "id": "en-141",
      "disciplina": "Direito Administrativo",
      "enunciado": "Em contrato de REFORMA de edifício, a administração pode impor acréscimos unilaterais de até:",
      "alternativas": [
        "25% do valor inicial atualizado.",
        "30% do valor inicial atualizado.",
        "75% do valor inicial atualizado.",
        "50% do valor inicial atualizado.",
        "100% do valor inicial atualizado."
      ],
      "gabarito": 3,
      "explicacao": "A regra geral é 25%. O limite de 50% vale só para acréscimos em reforma de edifício ou de equipamento.",
      "fonte": "Lei 14.133/2021, art. 125"
    },
  ],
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
    {
      "id": "rf-021",
      "disciplina": "Legislação Tributária",
      "enunciado": "Sobre a exportação de um produto prejudicial à saúde, o Imposto Seletivo:",
      "alternativas": [
        "não incide.",
        "incide com alíquota reduzida.",
        "incide, com direito a crédito.",
        "incide só se houver lucro.",
        "fica suspenso até o embarque."
      ],
      "gabarito": 0,
      "explicacao": "A Constituição afasta o Imposto Seletivo das exportações. Ele também não incide sobre energia elétrica e telecomunicações.",
      "fonte": "Constituição, art. 153, § 6º, I"
    },
    {
      "id": "rf-022",
      "disciplina": "Legislação Tributária",
      "enunciado": "Uma empresa apurou lucro real de R$ 100.000 no trimestre. Sem deduções, o IRPJ, incluído o adicional, será de:",
      "alternativas": [
        "R$ 10.000.",
        "R$ 15.000.",
        "R$ 17.000.",
        "R$ 19.000.",
        "R$ 25.000."
      ],
      "gabarito": 3,
      "explicacao": "São 15% de R$ 100.000, ou R$ 15.000. O adicional de 10% incide sobre o que passa de R$ 60.000 no trimestre: mais R$ 4.000.",
      "fonte": "Lei 9.249/1995, art. 3º"
    },
    {
      "id": "rf-023",
      "disciplina": "Legislação Tributária",
      "enunciado": "No lucro real, uma empresa tem lucro ajustado de R$ 200.000 e prejuízo fiscal anterior de R$ 90.000, sem relação com atividade rural. Ela pode compensar neste período até:",
      "alternativas": [
        "R$ 27.000.",
        "R$ 60.000.",
        "R$ 90.000.",
        "R$ 100.000.",
        "R$ 200.000."
      ],
      "gabarito": 1,
      "explicacao": "O limite é de 30% do lucro ajustado: 30% de R$ 200.000. Os R$ 30.000 restantes ficam para períodos seguintes.",
      "fonte": "Lei 9.065/1995, art. 15"
    },
    {
      "id": "rf-024",
      "disciplina": "Legislação Tributária",
      "enunciado": "Em um mês, uma empresa paga R$ 60.000 em dividendos, de lucros apurados em 2026, a um único sócio pessoa física residente no Brasil. A retenção de imposto de renda na fonte será de:",
      "alternativas": [
        "zero.",
        "R$ 1.000.",
        "R$ 6.000.",
        "R$ 9.000.",
        "R$ 16.500."
      ],
      "gabarito": 2,
      "explicacao": "Acima de R$ 50.000 no mês, a retenção de 10% incide sobre o total pago, e não só sobre o excesso.",
      "fonte": "Lei 9.250/1995, art. 6º-A, incluído pela Lei 15.270/2025"
    },
    {
      "id": "rf-025",
      "disciplina": "Legislação Tributária",
      "enunciado": "Na CBS, qual destes valores NÃO integra a base de cálculo?",
      "alternativas": [
        "Juros cobrados na operação.",
        "Frete cobrado pelo fornecedor.",
        "Multa contratual cobrada na operação.",
        "Desconto condicionado a evento futuro.",
        "Desconto incondicional."
      ],
      "gabarito": 4,
      "explicacao": "O desconto incondicional reduz o preço desde o início. O condicionado depende de algo que ainda pode não ocorrer, por isso fica na base.",
      "fonte": "LC 214/2025, art. 12"
    },
    {
      "id": "rf-026",
      "disciplina": "Legislação Tributária",
      "enunciado": "O trabalho prestado por um empregado ao seu empregador, dentro do contrato de emprego, para a CBS:",
      "alternativas": [
        "está fora da incidência.",
        "é tributado com alíquota zero.",
        "é tributado com alíquota cheia.",
        "tem o pagamento suspenso.",
        "gera crédito presumido ao empregado."
      ],
      "gabarito": 0,
      "explicacao": "A lei exclui da incidência os serviços prestados por pessoa física como empregada.",
      "fonte": "LC 214/2025, art. 6º, I"
    },
    {
      "id": "rf-027",
      "disciplina": "Legislação Tributária",
      "enunciado": "Uma sociedade registrada teve receita bruta de R$ 360.000 no ano. Sem outros impedimentos, para a LC 123 ela é:",
      "alternativas": [
        "microempreendedora individual.",
        "microempresa.",
        "empresa de pequeno porte.",
        "empresa de médio porte.",
        "empresa excluída do Simples Nacional."
      ],
      "gabarito": 1,
      "explicacao": "Microempresa é a que tem receita igual ou inferior a R$ 360.000. Acima disso, até R$ 4,8 milhões, é empresa de pequeno porte.",
      "fonte": "LC 123/2006, art. 3º, I e II"
    },
    {
      "id": "rf-028",
      "disciplina": "Legislação Tributária",
      "enunciado": "Uma optante do Simples Nacional importa uma mercadoria. Qual tributo é pago fora do recolhimento único?",
      "alternativas": [
        "IRPJ.",
        "CSLL.",
        "ISS próprio.",
        "Imposto de Importação.",
        "Contribuição patronal incluída no regime."
      ],
      "gabarito": 3,
      "explicacao": "O Imposto de Importação está na lista dos tributos cobrados à parte.",
      "fonte": "LC 123/2006, art. 13, § 1º"
    },
    {
      "id": "rf-029",
      "disciplina": "Legislação Tributária",
      "enunciado": "Uma microempresa com débitos tributários pede a baixa do seu registro. A baixa:",
      "alternativas": [
        "depende da quitação integral.",
        "depende de parcelamento prévio.",
        "pode ser feita, e a responsabilidade pelos débitos continua.",
        "extingue os débitos.",
        "exige autorização judicial."
      ],
      "gabarito": 2,
      "explicacao": "O registro da baixa não exige regularidade fiscal, mas também não perdoa a dívida.",
      "fonte": "LC 123/2006, art. 9º"
    },
    {
      "id": "rf-030",
      "disciplina": "Legislação Tributária",
      "enunciado": "No recolhimento da CBS por split payment, na liquidação financeira da operação:",
      "alternativas": [
        "o consumidor emite uma guia separada.",
        "o fornecedor paga só no ano seguinte.",
        "o banco assume a condição de contribuinte.",
        "o tributo deixa de ser devido.",
        "o prestador do serviço de pagamento separa e recolhe o tributo."
      ],
      "gabarito": 4,
      "explicacao": "O tributo é separado no próprio pagamento. O prestador do serviço de pagamento não vira contribuinte por isso.",
      "fonte": "LC 214/2025, arts. 31 e 34"
    },
    {
      "id": "rf-031",
      "disciplina": "Legislação Tributária",
      "enunciado": "O dono de uma pequena gleba rural, assim definida em lei, a explora e não possui outro imóvel. Quanto ao ITR, há:",
      "alternativas": [
        "isenção dada pelo município.",
        "redução de 50% do imposto.",
        "imunidade.",
        "suspensão da cobrança.",
        "incidência normal."
      ],
      "gabarito": 2,
      "explicacao": "A própria Constituição afasta o ITR nesse caso. Por isso é imunidade, e não isenção.",
      "fonte": "Constituição, art. 153, § 4º, II"
    },
    {
      "id": "rf-032",
      "disciplina": "Legislação Tributária",
      "enunciado": "Na tributação mínima do IRPF, a alíquota cresce de zero a 10% entre R$ 600 mil e R$ 1,2 milhão de rendimentos no ano, em linha reta. Para R$ 900 mil, ela é de:",
      "alternativas": [
        "2,5%.",
        "5%.",
        "7,5%.",
        "9%.",
        "10%."
      ],
      "gabarito": 1,
      "explicacao": "R$ 900 mil está no meio da faixa. Pela fórmula: 900.000 ÷ 60.000 − 10 = 5%.",
      "fonte": "Lei 9.250/1995, art. 16-A, incluído pela Lei 15.270/2025"
    },
    {
      "id": "rf-033",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "O território aduaneiro compreende:",
      "alternativas": [
        "só a faixa de fronteira.",
        "só os portos e aeroportos alfandegados.",
        "só a zona primária.",
        "todo o território nacional.",
        "o território dos países do Mercosul."
      ],
      "gabarito": 3,
      "explicacao": "Ele se divide em zona primária e zona secundária, que juntas cobrem o País inteiro.",
      "fonte": "Regulamento Aduaneiro, arts. 2º e 3º"
    },
    {
      "id": "rf-034",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "Um armazém alfandegado fica em uma cidade do interior, fora de porto, aeroporto, ponto de fronteira e zona de processamento de exportação. Ele está na:",
      "alternativas": [
        "zona primária.",
        "zona secundária.",
        "zona de vigilância, em qualquer caso.",
        "área de livre comércio.",
        "zona contígua."
      ],
      "gabarito": 1,
      "explicacao": "O alfandegamento não transforma o local em zona primária. O que sobra do território é zona secundária.",
      "fonte": "Regulamento Aduaneiro, art. 3º"
    },
    {
      "id": "rf-035",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "Uma mercadoria estrangeira foi devolvida ao exterior antes do registro da declaração de importação, na forma do regulamento. O Imposto de Importação:",
      "alternativas": [
        "é devido pela metade.",
        "é devido e depois restituído.",
        "fica suspenso por um ano.",
        "é devido pelo transportador.",
        "não incide."
      ],
      "gabarito": 4,
      "explicacao": "A devolução antes do registro da declaração está entre os casos de não incidência.",
      "fonte": "Regulamento Aduaneiro, art. 71"
    },
    {
      "id": "rf-036",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "A autoridade aduaneira apura o extravio de uma mercadoria que consta como importada. Para o Imposto de Importação, essa mercadoria:",
      "alternativas": [
        "é considerada entrada no território aduaneiro.",
        "é tratada como exportada.",
        "fica fora da incidência.",
        "recebe isenção automática.",
        "só é tributada se for localizada."
      ],
      "gabarito": 0,
      "explicacao": "O extravio apurado não afasta o imposto: a lei considera que a mercadoria entrou.",
      "fonte": "Regulamento Aduaneiro, art. 72, § 1º"
    },
    {
      "id": "rf-037",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "O depositário encarregado da custódia de mercadoria sob controle aduaneiro é, quanto ao Imposto de Importação:",
      "alternativas": [
        "contribuinte.",
        "sujeito ativo.",
        "responsável.",
        "imune.",
        "substituído."
      ],
      "gabarito": 2,
      "explicacao": "Contribuinte é, por exemplo, o importador. O transportador e o depositário são responsáveis.",
      "fonte": "Regulamento Aduaneiro, arts. 104 e 105"
    },
    {
      "id": "rf-038",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "Uma empresa exportou um produto feito com insumo importado e agora quer importar insumo equivalente, para repor o estoque, sem pagar os tributos. A modalidade adequada é:",
      "alternativas": [
        "admissão temporária.",
        "drawback suspensão.",
        "trânsito aduaneiro.",
        "drawback isenção.",
        "exportação temporária."
      ],
      "gabarito": 3,
      "explicacao": "Na suspensão, a exportação ainda vai acontecer. Na isenção, ela já aconteceu e o estoque é reposto.",
      "fonte": "Regulamento Aduaneiro, regime de drawback"
    },
    {
      "id": "rf-039",
      "disciplina": "Contabilidade",
      "enunciado": "Uma máquina custou R$ 60.000, tem valor residual de R$ 6.000 e vida útil de cinco anos. Pelo método linear, a depreciação anual é de:",
      "alternativas": [
        "R$ 9.000.",
        "R$ 10.800.",
        "R$ 11.000.",
        "R$ 12.000.",
        "R$ 13.200."
      ],
      "gabarito": 1,
      "explicacao": "Primeiro tire o valor residual: R$ 54.000. Depois divida por cinco anos.",
      "fonte": "NBC TG 27"
    },
    {
      "id": "rf-040",
      "disciplina": "Contabilidade",
      "enunciado": "Uma loja tinha estoque inicial de R$ 20.000, comprou R$ 50.000 e terminou com R$ 15.000 em estoque. O custo das mercadorias vendidas foi de:",
      "alternativas": [
        "R$ 35.000.",
        "R$ 45.000.",
        "R$ 50.000.",
        "R$ 70.000.",
        "R$ 55.000."
      ],
      "gabarito": 4,
      "explicacao": "Estoque inicial mais compras menos estoque final: 20.000 + 50.000 − 15.000.",
      "fonte": "Apuração do CMV"
    },
    {
      "id": "rf-041",
      "disciplina": "Contabilidade",
      "enunciado": "Uma empresa responde a um processo em que a perda é provável e o valor pode ser estimado com confiança. Ela deve:",
      "alternativas": [
        "reconhecer uma provisão.",
        "apenas divulgar em nota explicativa.",
        "não registrar nem divulgar.",
        "registrar um ativo contingente.",
        "esperar o trânsito em julgado."
      ],
      "gabarito": 0,
      "explicacao": "Saída provável, obrigação presente por fato passado e estimativa confiável levam à provisão. Se a perda fosse só possível, caberia a divulgação.",
      "fonte": "NBC TG 25"
    },
    {
      "id": "rf-042",
      "disciplina": "Contabilidade",
      "enunciado": "Uma empresa tem ativo total de R$ 500.000 e passivo exigível de R$ 320.000. Seu patrimônio líquido é de:",
      "alternativas": [
        "R$ 80.000.",
        "R$ 160.000.",
        "R$ 180.000.",
        "R$ 320.000.",
        "R$ 820.000."
      ],
      "gabarito": 2,
      "explicacao": "Patrimônio líquido é o ativo menos o passivo exigível.",
      "fonte": "Equação fundamental do patrimônio"
    },
    {
      "id": "rf-043",
      "disciplina": "Contabilidade",
      "enunciado": "Uma companhia tem capital social de R$ 1.000.000, reserva legal de R$ 50.000 e nenhuma reserva de capital. O lucro líquido do ano foi de R$ 200.000, sem prejuízos a compensar. Ela deve destinar à reserva legal:",
      "alternativas": [
        "R$ 2.000.",
        "R$ 4.000.",
        "R$ 5.000.",
        "R$ 10.000.",
        "R$ 40.000."
      ],
      "gabarito": 3,
      "explicacao": "São 5% do lucro líquido. O teto de 20% do capital seria R$ 200.000, e a reserva ainda está longe dele.",
      "fonte": "Lei 6.404/1976, art. 193"
    },
    {
      "id": "rf-044",
      "disciplina": "Direito Tributário",
      "enunciado": "No Código de Defesa do Contribuinte, a inadimplência é reiterada quando há créditos em situação irregular em, pelo menos:",
      "alternativas": [
        "dois períodos de apuração consecutivos.",
        "três períodos alternados em doze meses.",
        "quatro períodos consecutivos ou seis alternados em doze meses.",
        "doze períodos consecutivos.",
        "cinco anos seguidos."
      ],
      "gabarito": 2,
      "explicacao": "Para o devedor contumaz, ela ainda precisa ser substancial e injustificada.",
      "fonte": "LC 225/2026, art. 11"
    },
    {
      "id": "rf-045",
      "disciplina": "Direito Tributário",
      "enunciado": "Durante um procedimento, o Fisco pede ao contribuinte um documento que já está em poder da própria administração tributária. Pelo Código de Defesa do Contribuinte, ele:",
      "alternativas": [
        "tem o direito de não o fornecer novamente.",
        "deve entregá-lo com firma reconhecida.",
        "perde o direito de defesa se não o entregar.",
        "deve pagar taxa para a consulta interna.",
        "só pode recusar com ordem judicial."
      ],
      "gabarito": 0,
      "explicacao": "O Código reconhece o direito de não entregar o que a administração já possui.",
      "fonte": "LC 225/2026, art. 4º, IX"
    },
    {
      "id": "rf-046",
      "disciplina": "Direito Tributário",
      "enunciado": "A União é dona de um prédio onde funciona uma repartição federal. O município cobra IPTU sobre o imóvel. A cobrança é:",
      "alternativas": [
        "válida, pois o imóvel fica no município.",
        "válida, com redução de 50%.",
        "válida, se houver lei municipal.",
        "inválida, por isenção municipal.",
        "inválida, por imunidade recíproca."
      ],
      "gabarito": 4,
      "explicacao": "Um ente não pode cobrar impostos sobre patrimônio, renda ou serviços do outro. A regra vale para impostos, não para taxas.",
      "fonte": "Constituição, art. 150, VI, “a”"
    },
    {
      "id": "rf-047",
      "disciplina": "Direito Tributário",
      "enunciado": "Um município criou uma taxa para custear a iluminação pública das ruas. Segundo o STF, essa taxa é:",
      "alternativas": [
        "válida, por ser serviço essencial.",
        "válida, se o valor for baixo.",
        "válida, se cobrada na conta de luz.",
        "inconstitucional, pois o serviço não é específico e divisível.",
        "inconstitucional, pois só a União cria taxas."
      ],
      "gabarito": 3,
      "explicacao": "Não dá para medir quanto cada pessoa usa da luz da rua. Para esse custeio, a Constituição prevê uma contribuição própria.",
      "fonte": "STF, Súmula Vinculante 41"
    },
    {
      "id": "rf-048",
      "disciplina": "Direito Previdenciário",
      "enunciado": "Uma empresa contrata serviço com cessão de mão de obra e recebe nota fiscal de R$ 40.000. Pela regra geral da Lei 8.212, sem deduções, ela deve reter:",
      "alternativas": [
        "R$ 2.000.",
        "R$ 3.200.",
        "R$ 4.400.",
        "R$ 8.000.",
        "R$ 11.000."
      ],
      "gabarito": 2,
      "explicacao": "A retenção é de 11% do valor bruto da nota.",
      "fonte": "Lei 8.212/1991, art. 31"
    },
    {
      "id": "rf-049",
      "disciplina": "Direito Previdenciário",
      "enunciado": "Sobre o décimo terceiro salário, a Lei 8.212 diz que ele:",
      "alternativas": [
        "não integra o salário de contribuição.",
        "integra só metade do salário de contribuição.",
        "integra apenas para o empregado doméstico.",
        "entra no cálculo do benefício, mas não paga contribuição.",
        "integra o salário de contribuição, mas não entra no cálculo do benefício."
      ],
      "gabarito": 4,
      "explicacao": "Ele paga contribuição, mas fica fora da conta do valor do benefício.",
      "fonte": "Lei 8.212/1991, art. 28, § 7º"
    },
    {
      "id": "rf-050",
      "disciplina": "Direito Previdenciário",
      "enunciado": "Um contribuinte individual que recolhe por iniciativa própria deve pagar a contribuição até o dia:",
      "alternativas": [
        "15 do mês seguinte ao da competência.",
        "20 do mês seguinte ao da competência.",
        "30 do mês da competência.",
        "5 do mês seguinte ao da competência.",
        "10 do segundo mês seguinte."
      ],
      "gabarito": 0,
      "explicacao": "Dia 15 é o prazo dele e do facultativo. Dia 20 é o da empresa.",
      "fonte": "Lei 8.212/1991, art. 30, II"
    },
    {
      "id": "rf-051",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Em “Conquanto o contribuinte tivesse razão, perdeu o prazo”, a palavra “Conquanto” pode ser trocada, sem mudança de sentido, por:",
      "alternativas": [
        "Porque",
        "Desde que",
        "Embora",
        "Portanto",
        "À medida que"
      ],
      "gabarito": 2,
      "explicacao": "“Conquanto” introduz concessão, como “embora”: um fato que não impede o outro.",
      "fonte": "Conectores"
    },
    {
      "id": "rf-052",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Assinale a frase em que a concordância segue a norma-padrão.",
      "alternativas": [
        "Devem existir razões para o recurso.",
        "Devem haver razões para o recurso.",
        "Haviam razões para o recurso.",
        "Fazem dois meses que recorri.",
        "Existe muitas razões para o recurso."
      ],
      "gabarito": 0,
      "explicacao": "“Existir” concorda com o sujeito, e o auxiliar acompanha. “Haver”, com sentido de existir, e “fazer”, com sentido de tempo, ficam no singular.",
      "fonte": "Concordância verbal"
    },
    {
      "id": "rf-053",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Em qual frase o sinal indicativo de crase está correto?",
      "alternativas": [
        "O fiscal voltou à pé.",
        "Ela começou à revisar o texto.",
        "Entregou o documento à ele.",
        "Ficaram frente à frente.",
        "O aviso foi enviado à contribuinte ontem."
      ],
      "gabarito": 4,
      "explicacao": "“Enviado a” mais “a contribuinte” dá crase. Não há crase antes de verbo, de pronome pessoal “ele” nem entre palavras repetidas, e “a pé” não leva acento.",
      "fonte": "Crase"
    },
    {
      "id": "rf-054",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Compare: “Os recursos, que eram intempestivos, foram rejeitados.” Com as vírgulas, entende-se que:",
      "alternativas": [
        "só parte dos recursos foi rejeitada.",
        "nenhum recurso foi rejeitado.",
        "só os recursos dentro do prazo foram rejeitados.",
        "todos os recursos citados eram intempestivos.",
        "havia dúvida sobre o prazo."
      ],
      "gabarito": 3,
      "explicacao": "Entre vírgulas, a oração explica e vale para todos. Sem elas, restringiria o grupo.",
      "fonte": "Orações adjetivas"
    },
    {
      "id": "rf-055",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Na frase “O relatório, cuja conclusão foi contestada, voltou ao setor”, a palavra “cuja” estabelece relação de:",
      "alternativas": [
        "tempo.",
        "posse, entre “relatório” e “conclusão”.",
        "causa, entre “conclusão” e “contestada”.",
        "lugar.",
        "condição."
      ],
      "gabarito": 1,
      "explicacao": "A conclusão é do relatório. “Cujo” concorda com o que vem depois dele.",
      "fonte": "Pronomes relativos"
    },
    {
      "id": "rf-056",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "A negação de “Todos os processos foram julgados” é:",
      "alternativas": [
        "Nenhum processo foi julgado.",
        "Pelo menos um processo não foi julgado.",
        "Todos os processos não foram julgados.",
        "Alguns processos foram julgados.",
        "Só um processo foi julgado."
      ],
      "gabarito": 1,
      "explicacao": "Para derrubar “todos”, basta um caso contrário.",
      "fonte": "Negação de quantificadores"
    },
    {
      "id": "rf-057",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "“Se a guia venceu, então há multa” equivale logicamente a:",
      "alternativas": [
        "Se há multa, então a guia venceu.",
        "Se a guia não venceu, então não há multa.",
        "A guia venceu e não há multa.",
        "Se não há multa, então a guia não venceu.",
        "A guia não venceu e há multa."
      ],
      "gabarito": 3,
      "explicacao": "Na contrapositiva, inverta a ordem e negue as duas partes.",
      "fonte": "Equivalências lógicas"
    },
    {
      "id": "rf-058",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Um valor de R$ 800 subiu 10% e depois caiu 10%. O valor final é:",
      "alternativas": [
        "R$ 720.",
        "R$ 780.",
        "R$ 800.",
        "R$ 808.",
        "R$ 792."
      ],
      "gabarito": 4,
      "explicacao": "Subiu para R$ 880. Os 10% da queda incidem sobre R$ 880: menos R$ 88.",
      "fonte": "Porcentagem"
    },
    {
      "id": "rf-059",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "De um grupo de 5 servidores, quantas comissões diferentes de 2 pessoas podem ser formadas, sem distinção de função?",
      "alternativas": [
        "10.",
        "20.",
        "25.",
        "7.",
        "5."
      ],
      "gabarito": 0,
      "explicacao": "A ordem não importa: 5 × 4 ÷ 2 = 10.",
      "fonte": "Combinação"
    },
    {
      "id": "rf-060",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Os valores 2, 3, 3, 7 e 10 têm média e mediana, respectivamente, iguais a:",
      "alternativas": [
        "3 e 5.",
        "5 e 5.",
        "5 e 3.",
        "3 e 3.",
        "7 e 3."
      ],
      "gabarito": 2,
      "explicacao": "A soma é 25, dividida por 5. A mediana é o valor do meio na lista em ordem.",
      "fonte": "Estatística descritiva"
    },
    {
      "id": "rf-061",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Em um lote, 40% das declarações têm erro. Entre as que têm erro, 25% caem na malha. Escolhida uma declaração ao acaso, a chance de ela ter erro e cair na malha é de:",
      "alternativas": [
        "65%.",
        "25%.",
        "16%.",
        "10%.",
        "15%."
      ],
      "gabarito": 3,
      "explicacao": "Multiplique: 40% de 25% é 10%.",
      "fonte": "Probabilidade condicional"
    },
    {
      "id": "rf-062",
      "disciplina": "Direito Constitucional",
      "enunciado": "Uma norma constitucional que já produz todos os seus efeitos, mas permite que a lei restrinja seu alcance, tem eficácia:",
      "alternativas": [
        "plena.",
        "limitada.",
        "contida.",
        "programática.",
        "exaurida."
      ],
      "gabarito": 2,
      "explicacao": "Contida: nasce completa e pode ser reduzida. Limitada: depende de lei para produzir todos os efeitos.",
      "fonte": "Aplicabilidade das normas constitucionais"
    },
    {
      "id": "rf-063",
      "disciplina": "Direito Constitucional",
      "enunciado": "A casa é inviolável. Sem o consentimento do morador e sem flagrante, desastre ou necessidade de socorro, a entrada é permitida:",
      "alternativas": [
        "durante o dia, por determinação judicial.",
        "a qualquer hora, por determinação judicial.",
        "durante o dia, por ordem da autoridade fiscal.",
        "a qualquer hora, por ordem da autoridade policial.",
        "somente à noite, por determinação judicial."
      ],
      "gabarito": 0,
      "explicacao": "São duas exigências juntas: ordem do juiz e período do dia.",
      "fonte": "Constituição, art. 5º, XI"
    },
    {
      "id": "rf-064",
      "disciplina": "Direito Constitucional",
      "enunciado": "Segundo a Constituição, o controle externo das contas da União cabe:",
      "alternativas": [
        "ao Supremo Tribunal Federal.",
        "à Controladoria-Geral da União.",
        "ao Ministério Público, com auxílio do TCU.",
        "ao TCU, com auxílio do Congresso Nacional.",
        "ao Congresso Nacional, com auxílio do TCU."
      ],
      "gabarito": 4,
      "explicacao": "O titular é o Congresso. O Tribunal de Contas da União auxilia.",
      "fonte": "Constituição, arts. 70 e 71"
    },
    {
      "id": "rf-065",
      "disciplina": "Direito Constitucional",
      "enunciado": "Sobre a administração tributária, a Constituição diz que ela é:",
      "alternativas": [
        "serviço que pode ser livremente terceirizado.",
        "atividade essencial ao funcionamento do Estado, exercida por servidores de carreiras específicas.",
        "função exclusiva da União.",
        "atividade facultativa dos municípios.",
        "órgão auxiliar do Poder Legislativo."
      ],
      "gabarito": 1,
      "explicacao": "A regra vale para União, estados, Distrito Federal e municípios.",
      "fonte": "Constituição, art. 37, XXII"
    },
    {
      "id": "rf-066",
      "disciplina": "Direito Administrativo",
      "enunciado": "Um servidor federal foi aprovado em concurso e nomeado. A investidura no cargo ocorre com:",
      "alternativas": [
        "a nomeação.",
        "a homologação do concurso.",
        "o exercício.",
        "a posse.",
        "a estabilidade."
      ],
      "gabarito": 3,
      "explicacao": "A nomeação chama, a posse investe e o exercício é o início do trabalho.",
      "fonte": "Lei 8.112/1990, art. 7º"
    },
    {
      "id": "rf-067",
      "disciplina": "Direito Administrativo",
      "enunciado": "Pela Lei 9.784, a administração federal pode anular ato que beneficiou um particular de boa-fé em até:",
      "alternativas": [
        "cinco anos.",
        "dois anos.",
        "três anos.",
        "dez anos.",
        "vinte anos."
      ],
      "gabarito": 0,
      "explicacao": "O prazo é de decadência. Ele não protege quem agiu com má-fé comprovada.",
      "fonte": "Lei 9.784/1999, art. 54"
    },
    {
      "id": "rf-068",
      "disciplina": "Direito Administrativo",
      "enunciado": "Na Lei 9.784, NÃO pode ser delegada a:",
      "alternativas": [
        "organização da agenda do órgão.",
        "prática de atos de mera rotina.",
        "decisão de recursos administrativos.",
        "assinatura de ofícios.",
        "instrução de processos."
      ],
      "gabarito": 2,
      "explicacao": "Também não se delegam atos normativos nem matérias de competência exclusiva.",
      "fonte": "Lei 9.784/1999, art. 13"
    },
    {
      "id": "rf-069",
      "disciplina": "Direito Administrativo",
      "enunciado": "Depois das mudanças de 2021, a configuração dos atos de improbidade administrativa exige:",
      "alternativas": [
        "culpa leve.",
        "culpa grave.",
        "apenas o dano ao erário.",
        "apenas a ilegalidade do ato.",
        "dolo."
      ],
      "gabarito": 4,
      "explicacao": "A conduta só culposa deixou de configurar improbidade.",
      "fonte": "Lei 8.429/1992, art. 1º, com redação da Lei 14.230/2021"
    },
    {
      "id": "rf-070",
      "disciplina": "Fluência em Dados",
      "enunciado": "Em SQL, qual cláusula filtra grupos depois de uma agregação com GROUP BY?",
      "alternativas": [
        "WHERE.",
        "HAVING.",
        "ORDER BY.",
        "DISTINCT.",
        "LIMIT."
      ],
      "gabarito": 1,
      "explicacao": "WHERE filtra as linhas antes do agrupamento. HAVING filtra os grupos já formados.",
      "fonte": "SQL"
    },
    {
      "id": "rf-071",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um modelo de linguagem inventa uma lei que não existe e a apresenta com segurança. Esse erro é conhecido como:",
      "alternativas": [
        "sobreajuste.",
        "criptografia.",
        "normalização.",
        "alucinação.",
        "versionamento."
      ],
      "gabarito": 3,
      "explicacao": "O modelo produz texto provável, não texto garantido. Por isso a resposta precisa ser verificada.",
      "fonte": "Inteligência artificial generativa"
    },
    {
      "id": "rf-072",
      "disciplina": "Fluência em Dados",
      "enunciado": "No Git, o comando que registra no histórico local as alterações já preparadas é:",
      "alternativas": [
        "git commit.",
        "git push.",
        "git pull.",
        "git clone.",
        "git status."
      ],
      "gabarito": 0,
      "explicacao": "O commit grava no repositório local. O push é que envia ao remoto.",
      "fonte": "Versionamento de código"
    },
    {
      "id": "rf-073",
      "disciplina": "Fluência em Dados",
      "enunciado": "Uma base tem dois cadastros para a mesma pessoa, com o mesmo CPF. A dimensão de qualidade afetada de forma mais direta é a:",
      "alternativas": [
        "atualidade.",
        "confidencialidade.",
        "unicidade.",
        "acessibilidade.",
        "disponibilidade."
      ],
      "gabarito": 2,
      "explicacao": "Unicidade significa que cada entidade aparece uma só vez.",
      "fonte": "Qualidade de dados"
    },
    {
      "id": "rf-074",
      "disciplina": "Fluência em Dados",
      "enunciado": "Em um banco relacional, a coluna que identifica cada linha sem repetição e sem valor nulo é a:",
      "alternativas": [
        "chave estrangeira.",
        "visão.",
        "tabela temporária.",
        "consulta.",
        "chave primária."
      ],
      "gabarito": 4,
      "explicacao": "A chave estrangeira aponta para a chave de outra tabela. A primária identifica a própria linha.",
      "fonte": "Modelagem de dados"
    },
    {
      "id": "rf-075",
      "disciplina": "Fluência em Dados",
      "enunciado": "Uma mensagem de celular se passa por um banco e pede que a pessoa clique em um link para informar a senha. O nome desse golpe, por usar mensagem de texto, é:",
      "alternativas": [
        "ransomware.",
        "smishing.",
        "criptografia.",
        "backup.",
        "firewall."
      ],
      "gabarito": 1,
      "explicacao": "É o phishing feito por SMS ou mensagem de texto.",
      "fonte": "Engenharia social"
    },
    {
      "id": "rf-076",
      "disciplina": "Língua Inglesa",
      "enunciado": "Read: “Although the new rule reduced paperwork, many importers still complain about delays at the border.” According to the text, the new rule:",
      "alternativas": [
        "eliminated delays.",
        "increased paperwork.",
        "was welcomed by all importers.",
        "cut paperwork, but complaints about delays persist.",
        "has not taken effect yet."
      ],
      "gabarito": 3,
      "explicacao": "“Although” marca contraste: a papelada diminuiu, e as queixas sobre atrasos continuam.",
      "fonte": "Interpretação de texto"
    },
    {
      "id": "rf-077",
      "disciplina": "Língua Inglesa",
      "enunciado": "Read: “Taxpayers may file the form online; however, those without internet access must visit a local office.” The word “however” introduces:",
      "alternativas": [
        "a contrast.",
        "a cause.",
        "an example.",
        "a result.",
        "a time sequence."
      ],
      "gabarito": 0,
      "explicacao": "“However” equivale a “no entanto” e apresenta uma situação diferente da anterior.",
      "fonte": "Conectores em inglês"
    },
    {
      "id": "rf-078",
      "disciplina": "Direito Constitucional",
      "enunciado": "O Tribunal de Contas da União recebe o processo de uma aposentadoria para registro. Segundo o STF, ele tem quanto tempo para julgar a legalidade da concessão?",
      "alternativas": [
        "Dois anos, contados da publicação do ato.",
        "Cinco anos, contados da chegada do processo ao tribunal.",
        "Cinco anos, contados do pedido do servidor.",
        "Dez anos, contados da chegada do processo ao tribunal.",
        "Não há prazo."
      ],
      "gabarito": 1,
      "explicacao": "O prazo atende à segurança jurídica e à confiança legítima. O detalhe que mais confunde é o início da contagem.",
      "fonte": "STF, Tema 445"
    },
    {
      "id": "rf-079",
      "disciplina": "Direito Constitucional",
      "enunciado": "O STF declara uma lei federal inconstitucional em ação direta. Sem modulação, a decisão tem efeitos:",
      "alternativas": [
        "entre as partes e dali para a frente.",
        "entre as partes e retroativos.",
        "para todos e dali para a frente.",
        "para todos e retroativos.",
        "só para os órgãos da União."
      ],
      "gabarito": 3,
      "explicacao": "A regra é retroagir e valer para todos. Para limitar os efeitos no tempo, a lei exige dois terços dos ministros.",
      "fonte": "Lei 9.868/1999, arts. 27 e 28"
    },
    {
      "id": "rf-080",
      "disciplina": "Direito Constitucional",
      "enunciado": "Uma lei municipal contraria diretamente preceito fundamental da Constituição Federal. No controle concentrado perante o STF, a ação cabível é a:",
      "alternativas": [
        "ação direta de inconstitucionalidade.",
        "ação declaratória de constitucionalidade.",
        "arguição de descumprimento de preceito fundamental.",
        "ação popular.",
        "reclamação."
      ],
      "gabarito": 2,
      "explicacao": "A ação direta no STF alcança lei federal ou estadual. A arguição alcança também a municipal.",
      "fonte": "Constituição, art. 102; Lei 9.882/1999, art. 1º"
    },
    {
      "id": "rf-081",
      "disciplina": "Direito Administrativo",
      "enunciado": "Um servidor federal estável toma posse em outro cargo federal inacumulável e é inabilitado no estágio probatório. Ele voltará ao cargo anterior por:",
      "alternativas": [
        "recondução.",
        "reintegração.",
        "reversão.",
        "readaptação.",
        "promoção."
      ],
      "gabarito": 0,
      "explicacao": "Recondução é a volta do estável ao cargo de origem. Reintegração anula demissão, e reversão é a volta do aposentado.",
      "fonte": "Lei 8.112/1990, art. 29"
    },
    {
      "id": "rf-082",
      "disciplina": "Direito Administrativo",
      "enunciado": "Um órgão precisa alugar um imóvel cujas instalações e localização tornam necessária a sua escolha. Pela Lei 14.133, a contratação ocorre por:",
      "alternativas": [
        "concurso.",
        "leilão.",
        "dispensa em razão do valor.",
        "diálogo competitivo.",
        "inexigibilidade de licitação."
      ],
      "gabarito": 4,
      "explicacao": "Se a escolha daquele imóvel é necessária, a competição é inviável. Na lei antiga, o caso era de dispensa.",
      "fonte": "Lei 14.133/2021, art. 74, V"
    },
    {
      "id": "rf-083",
      "disciplina": "Direito Administrativo",
      "enunciado": "A ação disciplinar para punir infração de servidor federal sujeita a demissão prescreve em:",
      "alternativas": [
        "dois anos, contados do fato.",
        "cinco anos, contados de quando o fato se tornou conhecido.",
        "cinco anos, contados do fato.",
        "180 dias, contados de quando o fato se tornou conhecido.",
        "dez anos, contados do fato."
      ],
      "gabarito": 1,
      "explicacao": "A suspensão prescreve em dois anos e a advertência em 180 dias. A contagem começa no conhecimento do fato.",
      "fonte": "Lei 8.112/1990, art. 142"
    },
    {
      "id": "rf-084",
      "disciplina": "Direito Administrativo",
      "enunciado": "Descobre-se que um servidor já aposentado praticou, quando estava na ativa, falta punível com demissão. A penalidade cabível é:",
      "alternativas": [
        "a advertência.",
        "a suspensão convertida em multa.",
        "a cassação da aposentadoria.",
        "a remoção de ofício.",
        "nenhuma, porque ele está aposentado."
      ],
      "gabarito": 2,
      "explicacao": "A aposentadoria não apaga a falta cometida na atividade.",
      "fonte": "Lei 8.112/1990, art. 134"
    },
    {
      "id": "rf-085",
      "disciplina": "Direito Tributário",
      "enunciado": "A União precisa criar empréstimo compulsório para despesas extraordinárias de calamidade pública. O instrumento é:",
      "alternativas": [
        "a medida provisória.",
        "o decreto.",
        "a lei ordinária.",
        "a lei complementar.",
        "a resolução do Senado."
      ],
      "gabarito": 3,
      "explicacao": "Ele sempre depende de lei complementar. No caso de calamidade ou guerra, não espera o exercício seguinte nem os noventa dias.",
      "fonte": "Constituição, arts. 148 e 150, § 1º"
    },
    {
      "id": "rf-086",
      "disciplina": "Direito Tributário",
      "enunciado": "Qual destas medidas exige lei complementar?",
      "alternativas": [
        "Criar imposto da competência residual da União.",
        "Criar taxa federal.",
        "Aumentar a alíquota do imposto de renda.",
        "Alterar a alíquota do imposto de exportação dentro dos limites da lei.",
        "Conceder isenção de taxa federal."
      ],
      "gabarito": 0,
      "explicacao": "O imposto residual também precisa ser não cumulativo e ter fato gerador e base diferentes dos impostos já previstos na Constituição.",
      "fonte": "Constituição, art. 154, I"
    },
    {
      "id": "rf-087",
      "disciplina": "Direito Tributário",
      "enunciado": "Uma empresa parcelou seu débito tributário e está com as parcelas em dia. Ela tem direito à certidão:",
      "alternativas": [
        "negativa, porque o débito foi extinto.",
        "positiva, sem outros efeitos.",
        "de não contribuinte.",
        "nenhuma, até pagar tudo.",
        "positiva com efeitos de negativa."
      ],
      "gabarito": 4,
      "explicacao": "O débito existe, por isso a certidão é positiva. Como a cobrança está suspensa, ela vale como negativa.",
      "fonte": "CTN, arts. 151, VI, e 206"
    },
    {
      "id": "rf-088",
      "disciplina": "Direito Tributário",
      "enunciado": "O contribuinte presta à autoridade as informações sobre os fatos, e ela calcula o tributo e o notifica. Esse é o lançamento:",
      "alternativas": [
        "de ofício.",
        "por declaração.",
        "por homologação.",
        "por arbitramento.",
        "tácito."
      ],
      "gabarito": 1,
      "explicacao": "Na homologação, é o próprio contribuinte quem calcula e paga antes. No de ofício, o Fisco faz tudo.",
      "fonte": "CTN, art. 147"
    },
    {
      "id": "rf-089",
      "disciplina": "Direito Tributário",
      "enunciado": "Na contribuição de melhoria do CTN, o limite individual da cobrança é:",
      "alternativas": [
        "o valor venal do imóvel.",
        "a despesa total da obra.",
        "o acréscimo de valor que a obra trouxe ao imóvel.",
        "a renda do proprietário.",
        "a metragem do terreno."
      ],
      "gabarito": 2,
      "explicacao": "O limite total é a despesa da obra. O limite de cada um é a valorização do seu imóvel.",
      "fonte": "CTN, art. 81"
    },
    {
      "id": "rf-090",
      "disciplina": "Direito Tributário",
      "enunciado": "Um contribuinte pagou, por engano, um crédito tributário que já estava prescrito. O valor:",
      "alternativas": [
        "não pode ser devolvido, porque a dívida existia.",
        "só pode ser devolvido se houve coação.",
        "só pode ser compensado, nunca devolvido.",
        "pode ser restituído, porque a prescrição já tinha extinguido o crédito.",
        "pertence ao Fisco por renúncia do contribuinte."
      ],
      "gabarito": 3,
      "explicacao": "No direito civil, a dívida prescrita paga não volta. No tributário, a prescrição extingue o próprio crédito.",
      "fonte": "CTN, arts. 156, V, e 165"
    },
    {
      "id": "rf-091",
      "disciplina": "Direito Tributário",
      "enunciado": "Uma empresa compra, em alienação judicial no processo de falência, uma filial da falida. O comprador não tem ligação com a falida. Pelos tributos anteriores da filial, ele:",
      "alternativas": [
        "em regra, não responde.",
        "responde integralmente.",
        "responde de forma subsidiária.",
        "responde pela metade.",
        "responde só pelas multas."
      ],
      "gabarito": 0,
      "explicacao": "O CTN afasta a sucessão para tornar a venda viável. A regra não protege sócio, parente ou agente do falido.",
      "fonte": "CTN, art. 133, §§ 1º e 2º"
    },
    {
      "id": "rf-092",
      "disciplina": "Direito Previdenciário",
      "enunciado": "A criação de nova fonte de custeio da seguridade social, além das previstas na Constituição, exige:",
      "alternativas": [
        "decreto do Poder Executivo.",
        "lei ordinária.",
        "medida provisória.",
        "emenda à Constituição.",
        "lei complementar."
      ],
      "gabarito": 4,
      "explicacao": "A nova contribuição também deve ser não cumulativa e não repetir fato gerador ou base das que já existem.",
      "fonte": "Constituição, arts. 154, I, e 195, § 4º"
    },
    {
      "id": "rf-093",
      "disciplina": "Direito Previdenciário",
      "enunciado": "Um ministro de confissão religiosa, sem outra atividade, é segurado do Regime Geral como:",
      "alternativas": [
        "empregado.",
        "contribuinte individual.",
        "segurado especial.",
        "trabalhador avulso.",
        "segurado facultativo."
      ],
      "gabarito": 1,
      "explicacao": "A filiação é obrigatória, na categoria de contribuinte individual.",
      "fonte": "Lei 8.212/1991, art. 12, V, “c”"
    },
    {
      "id": "rf-094",
      "disciplina": "Direito Previdenciário",
      "enunciado": "A atividade preponderante de uma empresa tem risco médio de acidente do trabalho. Sem ajustes, a contribuição para financiar esses benefícios tem alíquota de:",
      "alternativas": [
        "0,5%.",
        "1%.",
        "2%.",
        "3%.",
        "5%."
      ],
      "gabarito": 2,
      "explicacao": "Risco leve é 1%, médio é 2% e grave é 3%.",
      "fonte": "Lei 8.212/1991, art. 22, II"
    },
    {
      "id": "rf-095",
      "disciplina": "Legislação Tributária",
      "enunciado": "Um tabelião recebe de pessoas físicas os emolumentos do seu serviço e não é pago pelos cofres públicos. Sobre esses valores, o imposto de renda é:",
      "alternativas": [
        "dispensado, por ser função pública.",
        "retido por cada cliente.",
        "pago só na declaração anual.",
        "recolhido mensalmente por ele, no carnê-leão.",
        "devido pelo cartório como pessoa jurídica."
      ],
      "gabarito": 3,
      "explicacao": "Quem recebe de pessoa física, sem retenção na fonte, recolhe todo mês. Isso alcança tabeliães e notários.",
      "fonte": "Lei 7.713/1988, art. 8º"
    },
    {
      "id": "rf-096",
      "disciplina": "Legislação Tributária",
      "enunciado": "Um decreto, dentro dos limites da lei, aumentou a alíquota do IPI. O aumento pode ser cobrado:",
      "alternativas": [
        "depois de noventa dias, mesmo no próprio ano.",
        "imediatamente.",
        "só no ano seguinte.",
        "no ano seguinte e após noventa dias.",
        "após trinta dias."
      ],
      "gabarito": 0,
      "explicacao": "O IPI não espera o ano seguinte, mas respeita os noventa dias.",
      "fonte": "Constituição, art. 150, § 1º"
    },
    {
      "id": "rf-097",
      "disciplina": "Legislação Tributária",
      "enunciado": "Um município firmou convênio com a União para fiscalizar e cobrar o ITR, sem reduzir o imposto. Da arrecadação sobre os imóveis do seu território, ele fica com:",
      "alternativas": [
        "nada.",
        "25%.",
        "50%.",
        "75%.",
        "100%."
      ],
      "gabarito": 4,
      "explicacao": "Sem o convênio, o município recebe 50%.",
      "fonte": "Constituição, arts. 153, § 4º, III, e 158, II"
    },
    {
      "id": "rf-098",
      "disciplina": "Legislação Tributária",
      "enunciado": "No IOF sobre operações de seguro, o contribuinte é:",
      "alternativas": [
        "a seguradora.",
        "o corretor.",
        "o segurado.",
        "o beneficiário da indenização.",
        "o banco que recebe o prêmio."
      ],
      "gabarito": 2,
      "explicacao": "O segurado é o contribuinte. A seguradora é quem cobra e recolhe.",
      "fonte": "Decreto 6.306/2007, arts. 19 e 20"
    },
    {
      "id": "rf-099",
      "disciplina": "Legislação Tributária",
      "enunciado": "Na apuração anual do IRPJ pelo lucro real, a empresa:",
      "alternativas": [
        "paga o imposto só no ano seguinte.",
        "faz pagamentos mensais por estimativa e um ajuste no fim do ano.",
        "fica dispensada de escrituração.",
        "calcula o imposto só sobre a receita bruta anual.",
        "muda de regime a cada trimestre."
      ],
      "gabarito": 1,
      "explicacao": "A regra geral é a apuração trimestral. Quem escolhe a anual antecipa o imposto mês a mês.",
      "fonte": "Lei 9.430/1996, arts. 1º a 3º"
    },
    {
      "id": "rf-100",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "No Acordo de Valoração Aduaneira, o primeiro método para apurar o valor da mercadoria é o:",
      "alternativas": [
        "do valor computado.",
        "do valor deduzido.",
        "da mercadoria similar.",
        "do valor de transação.",
        "do último recurso."
      ],
      "gabarito": 3,
      "explicacao": "Começa pelo preço pago ou a pagar, com os ajustes do Acordo. Os outros métodos entram, em ordem, quando ele não serve.",
      "fonte": "Acordo de Valoração Aduaneira, art. 1"
    },
    {
      "id": "rf-101",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "Qual destas NÃO é uma penalidade aduaneira do Regulamento Aduaneiro?",
      "alternativas": [
        "Perdimento do veículo.",
        "Perdimento da mercadoria.",
        "Perdimento de moeda.",
        "Multa.",
        "Detenção do importador pela Receita Federal."
      ],
      "gabarito": 4,
      "explicacao": "Prisão depende do processo penal. A aduana aplica perdimento, multa e sanção administrativa.",
      "fonte": "Regulamento Aduaneiro, art. 675"
    },
    {
      "id": "rf-102",
      "disciplina": "Legislação Aduaneira",
      "enunciado": "Uma declaração de importação foi direcionada ao canal amarelo. Em regra, haverá:",
      "alternativas": [
        "exame dos documentos.",
        "desembaraço automático.",
        "exame dos documentos e da mercadoria.",
        "perdimento da mercadoria.",
        "devolução da carga ao exterior."
      ],
      "gabarito": 0,
      "explicacao": "Verde é automático, amarelo é documental e vermelho inclui a mercadoria. O cinza acrescenta a apuração de indícios de fraude.",
      "fonte": "IN SRF 680/2006, art. 21"
    },
    {
      "id": "rf-103",
      "disciplina": "Contabilidade",
      "enunciado": "Um terreno custou R$ 100.000. Uma perda por desvalorização reduziu seu valor contábil para R$ 70.000. Depois, o valor recuperável subiu para R$ 120.000. Pelo modelo de custo, a reversão máxima é de:",
      "alternativas": [
        "zero.",
        "R$ 30.000.",
        "R$ 50.000.",
        "R$ 70.000.",
        "R$ 20.000."
      ],
      "gabarito": 1,
      "explicacao": "A reversão não pode levar o ativo acima do valor que ele teria sem a perda: R$ 100.000. Terreno, em regra, não deprecia.",
      "fonte": "NBC TG 01"
    },
    {
      "id": "rf-104",
      "disciplina": "Contabilidade",
      "enunciado": "Qual gasto, em regra, NÃO entra no custo do estoque de uma loja?",
      "alternativas": [
        "Preço de compra.",
        "Frete para trazer a mercadoria.",
        "Seguro do transporte de compra.",
        "Armazenagem da mercadoria pronta para venda.",
        "Imposto de importação não recuperável."
      ],
      "gabarito": 3,
      "explicacao": "A armazenagem só entra no custo quando é necessária entre uma etapa da produção e outra.",
      "fonte": "NBC TG 16"
    },
    {
      "id": "rf-105",
      "disciplina": "Contabilidade",
      "enunciado": "Presume-se influência significativa sobre outra empresa, salvo prova em contrário, quando o investidor tem pelo menos:",
      "alternativas": [
        "5% do poder de voto.",
        "10% do poder de voto.",
        "20% do poder de voto.",
        "40% do poder de voto.",
        "50% do poder de voto."
      ],
      "gabarito": 2,
      "explicacao": "Influência significativa não é controle. Ela leva à classificação como coligada.",
      "fonte": "NBC TG 18"
    },
    {
      "id": "rf-106",
      "disciplina": "Contabilidade",
      "enunciado": "Na demonstração dos fluxos de caixa pelo método indireto, partindo do lucro líquido, a despesa de depreciação é:",
      "alternativas": [
        "somada ao lucro.",
        "subtraída do lucro.",
        "classificada como investimento.",
        "classificada como financiamento.",
        "ignorada, em qualquer caso."
      ],
      "gabarito": 0,
      "explicacao": "Ela reduziu o lucro, mas não tirou dinheiro do caixa. Por isso volta na conta.",
      "fonte": "NBC TG 03"
    },
    {
      "id": "rf-107",
      "disciplina": "Administração",
      "enunciado": "Na burocracia descrita por Max Weber, a escolha das pessoas para os cargos se baseia em:",
      "alternativas": [
        "laços de família.",
        "competência técnica e regras impessoais.",
        "lealdade pessoal ao chefe.",
        "carisma do candidato.",
        "indicação política."
      ],
      "gabarito": 1,
      "explicacao": "Weber via a impessoalidade e o mérito como resposta ao favorecimento. A rigidez exagerada é a disfunção, não o modelo.",
      "fonte": "Teoria da burocracia"
    },
    {
      "id": "rf-108",
      "disciplina": "Administração",
      "enunciado": "Uma equipe produz mais depois que a chefia passa a ouvir as pessoas e a cuidar do convívio no grupo. Essa explicação é típica da abordagem:",
      "alternativas": [
        "clássica.",
        "burocrática.",
        "contingencial.",
        "das relações humanas.",
        "patrimonial."
      ],
      "gabarito": 3,
      "explicacao": "A abordagem clássica olha para a tarefa e a estrutura. A das relações humanas olha para o grupo e a motivação.",
      "fonte": "Teorias da administração"
    },
    {
      "id": "rf-109",
      "disciplina": "Administração",
      "enunciado": "“Não existe um único jeito certo de organizar; depende do ambiente e da tecnologia.” A frase resume a abordagem:",
      "alternativas": [
        "clássica.",
        "burocrática.",
        "contingencial.",
        "das relações humanas.",
        "científica."
      ],
      "gabarito": 2,
      "explicacao": "A palavra que denuncia a contingencial é “depende”.",
      "fonte": "Teorias da administração"
    },
    {
      "id": "rf-110",
      "disciplina": "Administração",
      "enunciado": "Definir a direção da organização como um todo, para prazo longo, é papel do planejamento:",
      "alternativas": [
        "estratégico.",
        "tático.",
        "operacional.",
        "de rotina.",
        "setorial."
      ],
      "gabarito": 0,
      "explicacao": "O tático traduz a estratégia para cada área. O operacional detalha as tarefas do dia a dia.",
      "fonte": "Níveis de planejamento"
    },
    {
      "id": "rf-111",
      "disciplina": "Administração",
      "enunciado": "Comparar o resultado obtido com o esperado e corrigir os desvios é a função de:",
      "alternativas": [
        "planejamento.",
        "organização.",
        "direção.",
        "coordenação de pessoal.",
        "controle."
      ],
      "gabarito": 4,
      "explicacao": "Planejar define o alvo, organizar distribui recursos, dirigir conduz as pessoas e controlar compara e corrige.",
      "fonte": "Funções da administração"
    },
    {
      "id": "rf-112",
      "disciplina": "Administração",
      "enunciado": "Uma campanha de vacinação aplicou todas as doses previstas, gastando mais que o necessário, e a doença caiu. A campanha foi:",
      "alternativas": [
        "eficiente, mas não eficaz.",
        "eficaz e efetiva, mas não eficiente.",
        "eficiente e efetiva, mas não eficaz.",
        "apenas eficiente.",
        "nem eficaz nem efetiva."
      ],
      "gabarito": 1,
      "explicacao": "Eficácia é cumprir a meta. Efetividade é mudar a realidade. Eficiência é usar bem os recursos, e foi ela que faltou.",
      "fonte": "Indicadores de desempenho"
    },
    {
      "id": "rf-113",
      "disciplina": "Administração",
      "enunciado": "Na teoria de Herzberg, salário e condições de trabalho são fatores:",
      "alternativas": [
        "motivacionais, que geram satisfação.",
        "de autorrealização.",
        "de expectativa.",
        "higiênicos, cuja falta gera insatisfação.",
        "sem relação com o trabalho."
      ],
      "gabarito": 3,
      "explicacao": "Fatores higiênicos evitam a insatisfação, mas não motivam sozinhos. Quem motiva é o conteúdo do trabalho, como reconhecimento e crescimento.",
      "fonte": "Teorias da motivação"
    },
    {
      "id": "rf-114",
      "disciplina": "Administração",
      "enunciado": "Representar um processo como ele funciona hoje, antes de propor melhorias, é modelar o estado:",
      "alternativas": [
        "futuro, ou “to be”.",
        "ideal.",
        "atual, ou “as is”.",
        "crítico.",
        "final."
      ],
      "gabarito": 2,
      "explicacao": "Primeiro entende-se o que existe. Depois desenha-se o que se quer.",
      "fonte": "Gestão de processos"
    },
    {
      "id": "rf-115",
      "disciplina": "Administração",
      "enunciado": "Uma repartição contrata seguro para passar a outro o prejuízo de um possível incêndio. A resposta ao risco foi:",
      "alternativas": [
        "compartilhar ou transferir.",
        "evitar.",
        "aceitar.",
        "identificar.",
        "monitorar."
      ],
      "gabarito": 0,
      "explicacao": "Evitar seria abandonar a atividade. Aceitar seria não agir. O seguro transfere o efeito financeiro.",
      "fonte": "Gestão de riscos"
    },
    {
      "id": "rf-116",
      "disciplina": "Administração",
      "enunciado": "No modelo patrimonial de administração pública, há confusão entre:",
      "alternativas": [
        "meta e indicador.",
        "serviço e produto.",
        "político e eleitor.",
        "estratégia e operação.",
        "o patrimônio público e o do governante."
      ],
      "gabarito": 4,
      "explicacao": "O modelo burocrático surgiu para combater essa confusão. O gerencial depois deslocou a atenção para resultados.",
      "fonte": "Evolução da administração pública"
    },
    {
      "id": "rf-117",
      "disciplina": "Administração",
      "enunciado": "Na política federal de governança, os três mecanismos para exercer a governança pública são:",
      "alternativas": [
        "planejar, executar e corrigir.",
        "liderança, estratégia e controle.",
        "orçamento, pessoal e auditoria.",
        "transparência, ética e punição.",
        "agenda, formulação e avaliação."
      ],
      "gabarito": 1,
      "explicacao": "Não confunda com as funções da governança: avaliar, direcionar e monitorar.",
      "fonte": "Decreto 9.203/2017, art. 5º"
    },
    {
      "id": "rf-118",
      "disciplina": "Administração",
      "enunciado": "Quem define a direção, avalia e monitora exerce governança. Planejar, executar e controlar as ações dentro dessa direção é papel da:",
      "alternativas": [
        "auditoria externa.",
        "agenda pública.",
        "participação social.",
        "gestão.",
        "função alocativa."
      ],
      "gabarito": 3,
      "explicacao": "A governança direciona, e a gestão executa. As duas se completam.",
      "fonte": "Governança e gestão públicas"
    },
    {
      "id": "rf-119",
      "disciplina": "Administração",
      "enunciado": "Um problema social passa a receber atenção séria do governo, que começa a discutir o que fazer. No ciclo de políticas públicas, isso é:",
      "alternativas": [
        "formação da agenda.",
        "formulação.",
        "implementação.",
        "monitoramento.",
        "avaliação."
      ],
      "gabarito": 0,
      "explicacao": "Primeiro o problema entra na pauta. Só depois vêm as alternativas, a decisão e a execução.",
      "fonte": "Ciclo de políticas públicas"
    },
    {
      "id": "rf-120",
      "disciplina": "Administração",
      "enunciado": "O governo oferece iluminação pública porque o mercado sozinho não a forneceria bem. A função econômica do Estado é a:",
      "alternativas": [
        "distributiva.",
        "estabilizadora.",
        "alocativa.",
        "arrecadatória.",
        "reguladora de câmbio."
      ],
      "gabarito": 2,
      "explicacao": "Alocar é prover bens que o mercado não provê bem. Distribuir mexe na renda. Estabilizar cuida de emprego e preços.",
      "fonte": "Finanças públicas"
    },
    {
      "id": "rf-121",
      "disciplina": "Administração",
      "enunciado": "Dar mais peso ao imposto de quem ganha mais e transferir renda a famílias pobres são exemplos da função:",
      "alternativas": [
        "alocativa.",
        "estabilizadora.",
        "empresarial.",
        "cambial.",
        "distributiva."
      ],
      "gabarito": 4,
      "explicacao": "O objetivo é corrigir a desigualdade de renda.",
      "fonte": "Finanças públicas"
    },
    {
      "id": "rf-122",
      "disciplina": "Língua Inglesa",
      "enunciado": "What did the office do when it launched the chat service?",
      "alternativas": [
        "It closed the phone lines.",
        "It kept the phone lines and split the staff.",
        "It hired younger staff.",
        "It stopped answering older taxpayers.",
        "It moved to another city."
      ],
      "gabarito": 1,
      "explicacao": "O texto diz que não fechou as linhas e que metade da equipe foi para o chat.",
      "fonte": "Texto autoral",
      "texto": "A tax office in a coastal city used to answer most questions by phone. Callers waited forty minutes on average, and many gave up. Last year the office launched a chat service on its website. It did not close the phone lines; instead, it moved half of the staff to the chat and kept the rest for callers who could not, or would not, go online.\n\nWaiting times fell on both channels. Yet the manager is cautious. Satisfaction rose sharply among younger taxpayers but barely changed among those over seventy. “Speed is only part of the service,” she says. “Some people call because they need reassurance, not just an answer.”"
    },
    {
      "id": "rf-123",
      "disciplina": "Língua Inglesa",
      "enunciado": "The manager is “cautious” because:",
      "alternativas": [
        "the chat service failed.",
        "waiting times rose on the phone.",
        "younger taxpayers complained.",
        "older taxpayers’ satisfaction hardly changed.",
        "the website was closed."
      ],
      "gabarito": 3,
      "explicacao": "“Barely changed” é quase não mudou. O “yet” avisa que vem um contraste com a boa notícia.",
      "fonte": "Texto autoral",
      "texto": "A tax office in a coastal city used to answer most questions by phone. Callers waited forty minutes on average, and many gave up. Last year the office launched a chat service on its website. It did not close the phone lines; instead, it moved half of the staff to the chat and kept the rest for callers who could not, or would not, go online.\n\nWaiting times fell on both channels. Yet the manager is cautious. Satisfaction rose sharply among younger taxpayers but barely changed among those over seventy. “Speed is only part of the service,” she says. “Some people call because they need reassurance, not just an answer.”"
    },
    {
      "id": "rf-124",
      "disciplina": "Língua Inglesa",
      "enunciado": "In “they need reassurance”, the word “reassurance” is closest in meaning to:",
      "alternativas": [
        "insurance.",
        "a refund.",
        "a fine.",
        "speed.",
        "comfort that all is well."
      ],
      "gabarito": 4,
      "explicacao": "É tranquilização. Parece “insurance”, seguro, mas não é a mesma coisa.",
      "fonte": "Texto autoral",
      "texto": "A tax office in a coastal city used to answer most questions by phone. Callers waited forty minutes on average, and many gave up. Last year the office launched a chat service on its website. It did not close the phone lines; instead, it moved half of the staff to the chat and kept the rest for callers who could not, or would not, go online.\n\nWaiting times fell on both channels. Yet the manager is cautious. Satisfaction rose sharply among younger taxpayers but barely changed among those over seventy. “Speed is only part of the service,” she says. “Some people call because they need reassurance, not just an answer.”"
    },
    {
      "id": "rf-125",
      "disciplina": "Língua Inglesa",
      "enunciado": "According to the text, risk analysis is used because:",
      "alternativas": [
        "officers cannot inspect every container.",
        "traders refuse inspections.",
        "containers are always safe.",
        "software is cheaper than ships.",
        "ports have no inspectors."
      ],
      "gabarito": 0,
      "explicacao": "A primeira frase dá o motivo, e o “therefore” liga causa e consequência.",
      "fonte": "Texto autoral",
      "texto": "Customs officers cannot open every container. Most ports therefore rely on risk analysis: software compares each shipment with past cases and flags the unusual ones. Supporters claim that this lets honest traders move faster while inspectors focus on what matters.\n\nCritics do not reject the idea, but they warn that a model trained on old inspections may simply repeat old habits. If officers seldom checked a certain route, the system will have little evidence about it and may wrongly treat it as safe. For that reason, some ports still select a small share of containers at random."
    },
    {
      "id": "rf-126",
      "disciplina": "Língua Inglesa",
      "enunciado": "The critics mentioned in the text:",
      "alternativas": [
        "reject risk analysis completely.",
        "want every container opened.",
        "accept the idea but point out a limitation.",
        "say that the software is too slow.",
        "defend old habits."
      ],
      "gabarito": 2,
      "explicacao": "“Do not reject the idea, but they warn”: aceitam com ressalva.",
      "fonte": "Texto autoral",
      "texto": "Customs officers cannot open every container. Most ports therefore rely on risk analysis: software compares each shipment with past cases and flags the unusual ones. Supporters claim that this lets honest traders move faster while inspectors focus on what matters.\n\nCritics do not reject the idea, but they warn that a model trained on old inspections may simply repeat old habits. If officers seldom checked a certain route, the system will have little evidence about it and may wrongly treat it as safe. For that reason, some ports still select a small share of containers at random."
    },
    {
      "id": "rf-127",
      "disciplina": "Língua Inglesa",
      "enunciado": "Why do some ports still select containers at random?",
      "alternativas": [
        "To make traders move faster.",
        "Because the software is illegal.",
        "To reduce the number of officers.",
        "Because the system may miss routes that were rarely checked.",
        "To repeat old inspections."
      ],
      "gabarito": 3,
      "explicacao": "“For that reason” retoma a falha descrita antes: pouca verificação gera pouca evidência.",
      "fonte": "Texto autoral",
      "texto": "Customs officers cannot open every container. Most ports therefore rely on risk analysis: software compares each shipment with past cases and flags the unusual ones. Supporters claim that this lets honest traders move faster while inspectors focus on what matters.\n\nCritics do not reject the idea, but they warn that a model trained on old inspections may simply repeat old habits. If officers seldom checked a certain route, the system will have little evidence about it and may wrongly treat it as safe. For that reason, some ports still select a small share of containers at random."
    },
    {
      "id": "rf-128",
      "disciplina": "Língua Inglesa",
      "enunciado": "In “If officers seldom checked a certain route”, “seldom” means:",
      "alternativas": [
        "always.",
        "rarely.",
        "recently.",
        "carefully.",
        "secretly."
      ],
      "gabarito": 1,
      "explicacao": "É quase nunca. Funciona como negação, por isso muda o sentido da frase inteira.",
      "fonte": "Texto autoral",
      "texto": "Customs officers cannot open every container. Most ports therefore rely on risk analysis: software compares each shipment with past cases and flags the unusual ones. Supporters claim that this lets honest traders move faster while inspectors focus on what matters.\n\nCritics do not reject the idea, but they warn that a model trained on old inspections may simply repeat old habits. If officers seldom checked a certain route, the system will have little evidence about it and may wrongly treat it as safe. For that reason, some ports still select a small share of containers at random."
    },
    {
      "id": "rf-129",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Em qual frase a crase está correta?",
      "alternativas": [
        "Entregou o documento à ele.",
        "Começou à trabalhar cedo.",
        "Referiu-se à lei anterior.",
        "Andou à cavalo.",
        "Pagou à prazo."
      ],
      "gabarito": 2,
      "explicacao": "“Referir-se a” mais “a lei” forma a crase. Ela não aparece antes de pronome “ele”, de verbo nem de palavra masculina nesses casos.",
      "fonte": "Emprego do sinal de crase"
    },
    {
      "id": "rf-130",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Em “Embora o prazo fosse curto, a equipe entregou o relatório”, a oração iniciada por “embora” expressa:",
      "alternativas": [
        "causa.",
        "condição.",
        "consequência.",
        "finalidade.",
        "concessão."
      ],
      "gabarito": 4,
      "explicacao": "Há um obstáculo que não impediu o resultado. “Ainda que” e “mesmo que” têm o mesmo valor.",
      "fonte": "Relações de subordinação"
    },
    {
      "id": "rf-131",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Qual frase respeita a concordância verbal na norma-padrão?",
      "alternativas": [
        "Havia muitas dúvidas sobre o tema.",
        "Haviam muitas dúvidas sobre o tema.",
        "Fazem dois anos que ele saiu.",
        "Devem haver soluções melhores.",
        "Houveram atrasos no envio."
      ],
      "gabarito": 0,
      "explicacao": "“Haver”, no sentido de existir, e “fazer”, para tempo, ficam no singular. O auxiliar também: “deve haver”.",
      "fonte": "Concordância verbal"
    },
    {
      "id": "rf-132",
      "disciplina": "Língua Portuguesa",
      "enunciado": "“Os servidores, que fizeram o curso, foram promovidos.” Com as vírgulas, entende-se que:",
      "alternativas": [
        "só alguns servidores fizeram o curso.",
        "nenhum servidor foi promovido.",
        "a promoção veio antes do curso.",
        "todos os servidores de que se fala fizeram o curso.",
        "o curso era obrigatório por lei."
      ],
      "gabarito": 3,
      "explicacao": "Entre vírgulas, a oração explica e vale para todos. Sem vírgulas, ela restringe a uma parte.",
      "fonte": "Efeitos de sentido da pontuação"
    },
    {
      "id": "rf-133",
      "disciplina": "Direito Previdenciário",
      "enunciado": "Quem deixa de exercer atividade remunerada mantém a qualidade de segurado, em regra, por até:",
      "alternativas": [
        "3 meses.",
        "12 meses.",
        "36 meses.",
        "5 anos.",
        "10 anos."
      ],
      "gabarito": 1,
      "explicacao": "É o período de graça. Ele pode crescer para quem tem mais de 120 contribuições ou comprova desemprego.",
      "fonte": "Lei 8.213/1991, art. 15"
    },
    {
      "id": "rf-134",
      "disciplina": "Direito Previdenciário",
      "enunciado": "O segurado facultativo que para de contribuir mantém a qualidade de segurado por até:",
      "alternativas": [
        "1 mês.",
        "3 meses.",
        "12 meses.",
        "24 meses.",
        "6 meses."
      ],
      "gabarito": 4,
      "explicacao": "O prazo do facultativo é menor que a regra geral de doze meses.",
      "fonte": "Lei 8.213/1991, art. 15, VI"
    },
    {
      "id": "rf-135",
      "disciplina": "Direito Previdenciário",
      "enunciado": "O prazo para a Receita constituir créditos de contribuições previdenciárias é de:",
      "alternativas": [
        "cinco anos.",
        "dez anos.",
        "vinte anos.",
        "trinta anos.",
        "dois anos."
      ],
      "gabarito": 0,
      "explicacao": "A lei falava em dez anos, mas o STF decidiu que prazo de decadência e prescrição tributária é tema de lei complementar. Vale o CTN.",
      "fonte": "STF, Súmula Vinculante 8"
    },
    {
      "id": "rf-136",
      "disciplina": "Direito Previdenciário",
      "enunciado": "Entre os dependentes do segurado, a dependência econômica é presumida para:",
      "alternativas": [
        "os pais.",
        "o irmão menor de 21 anos.",
        "o cônjuge e o filho menor de 21 anos.",
        "o sobrinho.",
        "qualquer pessoa que more com ele."
      ],
      "gabarito": 2,
      "explicacao": "É a primeira classe. Pais e irmãos precisam comprovar a dependência.",
      "fonte": "Lei 8.213/1991, art. 16"
    },
    {
      "id": "rf-137",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Considere a afirmação: “Se o contribuinte retificou a declaração, então a multa foi reduzida.”\nA negação lógica dessa afirmação é:",
      "alternativas": [
        "O contribuinte não retificou a declaração e a multa foi reduzida.",
        "Se o contribuinte não retificou a declaração, então a multa não foi reduzida.",
        "O contribuinte não retificou a declaração ou a multa foi reduzida.",
        "Se a multa não foi reduzida, então o contribuinte não retificou a declaração.",
        "O contribuinte retificou a declaração e a multa não foi reduzida."
      ],
      "gabarito": 4,
      "explicacao": "Para negar “se P, então Q”, mantenha P e negue Q, ligados por “e”. A negação de uma condicional não é outra condicional.",
      "fonte": "Negação da condicional"
    },
    {
      "id": "rf-138",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Um fiscal sai de um ponto, caminha 300 m para o norte, 400 m para o leste e, depois, 600 m para o sul. A distância em linha reta entre o ponto de partida e o de chegada é:",
      "alternativas": [
        "300 m.",
        "400 m.",
        "500 m.",
        "700 m.",
        "1.300 m."
      ],
      "gabarito": 2,
      "explicacao": "No eixo norte-sul, ele termina 300 m ao sul. No leste, 400 m. Por Pitágoras, a distância é a raiz de 300² + 400², ou seja, 500 m.",
      "fonte": "Orientação espacial e Pitágoras"
    },
    {
      "id": "rf-139",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "A tabela classifica 400 declarações.\n```\n                  Malha   Fora da malha\nPessoa física       30         270\nPessoa jurídica     20          80\n```\nSorteia-se uma declaração e verifica-se que ela está na malha. A probabilidade de ser de pessoa física é:",
      "alternativas": [
        "7,5%.",
        "10%.",
        "30%.",
        "60%.",
        "75%."
      ],
      "gabarito": 3,
      "explicacao": "A condição reduz o universo às 50 declarações na malha. Dessas, 30 são de pessoa física: 30 ÷ 50 = 60%. O valor 10% responde à pergunta inversa.",
      "fonte": "Probabilidade condicional"
    },
    {
      "id": "rf-140",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "A um modelo de regressão linear múltipla, estimado por mínimos quadrados com intercepto, acrescenta-se uma nova variável explicativa, sem mudar a amostra. O coeficiente de determinação (R²):",
      "alternativas": [
        "não diminui, mesmo que a nova variável seja irrelevante.",
        "permanece igual, pois depende só da variável resposta.",
        "passa a ser igual ao R² ajustado.",
        "aumenta apenas se a nova variável é significativa.",
        "diminui sempre que a nova variável é irrelevante."
      ],
      "gabarito": 0,
      "explicacao": "O R² nunca cai quando entra uma variável. Por isso, para comparar modelos de tamanhos diferentes, usa-se o R² ajustado, que penaliza variáveis a mais.",
      "fonte": "Regressão linear múltipla"
    },
    {
      "id": "rf-141",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Uma norma fictícia diz: “Só há restituição se houver pagamento indevido.”\nEssa frase equivale a:",
      "alternativas": [
        "Há restituição se, e somente se, houve pagamento indevido.",
        "Se não há restituição, então não houve pagamento indevido.",
        "Houve pagamento indevido e não há restituição.",
        "Se houve pagamento indevido, então há restituição.",
        "Se há restituição, então houve pagamento indevido."
      ],
      "gabarito": 4,
      "explicacao": "“Só há A se houver B” indica que B é condição necessária: se A, então B. O pagamento indevido, sozinho, não garante a restituição.",
      "fonte": "Condição necessária e suficiente"
    },
    {
      "id": "rf-142",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Em um conjunto de dados, o primeiro quartil é 20 e o terceiro quartil é 36. No boxplot usual, são marcados como atípicos os valores acima de Q3 + 1,5 × IQR, em que IQR é o intervalo interquartil. O limite superior é:",
      "alternativas": [
        "44.",
        "52.",
        "60.",
        "68.",
        "90."
      ],
      "gabarito": 2,
      "explicacao": "IQR = 36 − 20 = 16. Limite: 36 + 1,5 × 16 = 60.",
      "fonte": "Quartis e boxplot"
    },
    {
      "id": "rf-143",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Em uma regressão logística para a chance (odds) de atraso, o coeficiente da variável x é 0,693. Considere e^0,693 = 2. Mantidas as demais variáveis, o aumento de uma unidade em x:",
      "alternativas": [
        "aumenta em 69,3 pontos percentuais a probabilidade de atraso.",
        "soma 2 à chance (odds) de atraso.",
        "multiplica por 0,693 a chance (odds) de atraso.",
        "multiplica por 2 a chance (odds) de atraso.",
        "multiplica por 2 a probabilidade de atraso."
      ],
      "gabarito": 3,
      "explicacao": "O coeficiente age no logaritmo da chance. Exponenciado, vira a razão de chances: e^0,693 = 2. Chance é p ÷ (1 − p), diferente de probabilidade.",
      "fonte": "Regressão logística"
    },
    {
      "id": "rf-144",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Dos 80 servidores de uma unidade, 45 fizeram o curso de SQL, 38 fizeram o de Python e 12 não fizeram nenhum dos dois. O número de servidores que fizeram apenas o curso de SQL é:",
      "alternativas": [
        "15.",
        "23.",
        "30.",
        "33.",
        "45."
      ],
      "gabarito": 2,
      "explicacao": "Fizeram ao menos um curso 80 − 12 = 68. Os dois cursos: 45 + 38 − 68 = 15. Só SQL: 45 − 15 = 30.",
      "fonte": "Conjuntos"
    },
    {
      "id": "rf-145",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "No setor A, o tempo de análise tem média de 50 min e desvio padrão de 10 min. No setor B, a média é de 200 min e o desvio padrão, de 20 min. Comparando os coeficientes de variação, conclui-se que:",
      "alternativas": [
        "B tem maior dispersão relativa, com 10% contra 5% de A.",
        "os dois setores têm a mesma dispersão relativa.",
        "A tem maior dispersão relativa, com 5% contra 10% de B.",
        "B tem maior dispersão relativa, com 20% contra 10% de A.",
        "A tem maior dispersão relativa, com 20% contra 10% de B."
      ],
      "gabarito": 4,
      "explicacao": "O coeficiente de variação é o desvio dividido pela média: 10 ÷ 50 = 20% em A e 20 ÷ 200 = 10% em B. O desvio absoluto maior de B engana.",
      "fonte": "Coeficiente de variação"
    },
    {
      "id": "rf-146",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Entre duas variáveis, o coeficiente de correlação linear de Pearson é −0,9. É correto afirmar que:",
      "alternativas": [
        "a associação linear é forte e negativa, e isso não prova causa.",
        "as duas variáveis tendem a crescer juntas.",
        "o aumento de uma variável causa a queda da outra.",
        "uma regressão linear simples entre elas explicaria 90% da variação.",
        "a associação linear é fraca, porque o coeficiente é negativo."
      ],
      "gabarito": 0,
      "explicacao": "A força vem do módulo, 0,9, e o sentido vem do sinal. O R² seria 0,81, não 0,90. Correlação não demonstra causalidade.",
      "fonte": "Correlação"
    },
    {
      "id": "rf-147",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Hoje é quarta-feira. Um prazo vence exatamente daqui a 100 dias corridos. O vencimento cairá em:",
      "alternativas": [
        "uma quinta-feira.",
        "uma sexta-feira.",
        "um sábado.",
        "um domingo.",
        "uma segunda-feira."
      ],
      "gabarito": 1,
      "explicacao": "A cada 7 dias o dia da semana se repete. Como 100 = 7 × 14 + 2, basta andar 2 dias a partir de quarta: sexta-feira.",
      "fonte": "Orientação temporal"
    },
    {
      "id": "rf-148",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Todos os servidores de um setor receberam um aumento de R$ 500,00. Em relação à distribuição dos salários do setor, é correto afirmar que:",
      "alternativas": [
        "a média aumentou R$ 500,00 e o desvio padrão não mudou.",
        "a média aumentou R$ 500,00 e o coeficiente de variação não mudou.",
        "a média e a variância aumentaram R$ 500,00.",
        "a média e o desvio padrão aumentaram R$ 500,00.",
        "a média não mudou e o desvio padrão aumentou R$ 500,00."
      ],
      "gabarito": 0,
      "explicacao": "Somar uma constante desloca todos os valores juntos: a média sobe, a dispersão fica igual. O coeficiente de variação cai, porque o desvio é o mesmo e a média é maior.",
      "fonte": "Propriedades da média e do desvio padrão"
    },
    {
      "id": "rf-149",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Uma regressão linear simples estimou ŷ = 120 + 8x. Para x = 15, o valor observado de y foi 228. O resíduo dessa observação, definido como observado menos previsto, é:",
      "alternativas": [
        "−108.",
        "−12.",
        "0.",
        "12.",
        "108."
      ],
      "gabarito": 1,
      "explicacao": "Previsto: 120 + 8 × 15 = 240. Resíduo: 228 − 240 = −12. O sinal negativo indica que a reta superestimou o valor.",
      "fonte": "Regressão linear simples"
    },
    {
      "id": "rf-150",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "As letras da palavra RECEITA são escritas em sequência, repetidas sem espaço: RECEITARECEITAREC...\nA letra que ocupa a posição 2.027 é:",
      "alternativas": [
        "R.",
        "E.",
        "C.",
        "I.",
        "T."
      ],
      "gabarito": 1,
      "explicacao": "A palavra tem 7 letras. Como 2.027 = 7 × 289 + 4, a letra é a quarta de RECEITA: E.",
      "fonte": "Raciocínio sequencial"
    },
    {
      "id": "rf-151",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "A tabela mostra declarações analisadas em três portos.\n```\nPorto     Analisadas   Irregulares\nSantos       500           60\nItajaí       300           45\nSuape        200           36\n```\nConsiderados os três portos em conjunto, a porcentagem de declarações irregulares é:",
      "alternativas": [
        "12,0%.",
        "14,1%.",
        "15,0%.",
        "16,5%.",
        "18,0%."
      ],
      "gabarito": 1,
      "explicacao": "Some antes de dividir: 141 irregulares em 1.000 analisadas, ou 14,1%. A média simples das taxas (12%, 15% e 18%) daria 15%, mas os portos têm tamanhos diferentes.",
      "fonte": "Leitura de tabelas e média ponderada"
    },
    {
      "id": "rf-152",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Em uma amostra aleatória de 400 contribuintes, 50% usam o aplicativo. Com 1,96 como valor crítico e a aproximação normal, o intervalo de 95% de confiança para a proporção é, aproximadamente:",
      "alternativas": [
        "(40,2%; 59,8%).",
        "(45,1%; 54,9%).",
        "(47,5%; 52,5%).",
        "(48,0%; 52,0%).",
        "(49,8%; 50,2%)."
      ],
      "gabarito": 1,
      "explicacao": "Erro padrão: √(0,5 × 0,5 ÷ 400) = 0,025. Margem: 1,96 × 0,025 = 0,049. Intervalo: 50% ± 4,9%. Quem esquece o 1,96 chega a 47,5% e 52,5%.",
      "fonte": "Intervalo de confiança para proporção"
    },
    {
      "id": "rf-153",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Cinco processos, P, Q, R, S e T, serão analisados um por vez. Sabe-se que:\n• T é o terceiro;\n• Q é analisado imediatamente depois de P;\n• R é analisado antes de P;\n• S é o primeiro ou o último.\nO segundo processo analisado é:",
      "alternativas": [
        "P.",
        "Q.",
        "R.",
        "S.",
        "T."
      ],
      "gabarito": 2,
      "explicacao": "P e Q precisam de duas posições seguidas: 1 e 2 ou 4 e 5. Como R vem antes de P, são 4 e 5. S não pode ser o último, então é o primeiro, e R é o segundo.",
      "fonte": "Ordenação"
    },
    {
      "id": "rf-154",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Uma matriz A, de 3 linhas e 3 colunas, tem elementos dados por a(i, j) = 2i − j, em que i é a linha e j é a coluna. A soma de todos os elementos de A é:",
      "alternativas": [
        "6.",
        "9.",
        "12.",
        "18.",
        "36."
      ],
      "gabarito": 3,
      "explicacao": "As linhas são (1, 0, −1), (3, 2, 1) e (5, 4, 3). As somas são 0, 6 e 12, e o total é 18. O valor 6 é a soma só da diagonal principal.",
      "fonte": "Matrizes"
    },
    {
      "id": "rf-155",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Em um teste de hipóteses, a probabilidade do erro tipo II, para certo valor do parâmetro, é 0,20. O poder do teste para esse valor é:",
      "alternativas": [
        "0,20, a probabilidade de rejeitar a hipótese nula quando ela é verdadeira.",
        "0,20, a probabilidade de não rejeitar a hipótese nula quando ela é falsa.",
        "0,80, a probabilidade de não rejeitar a hipótese nula quando ela é verdadeira.",
        "0,95, a probabilidade de não rejeitar a hipótese nula quando ela é verdadeira.",
        "0,80, a probabilidade de rejeitar a hipótese nula quando ela é falsa."
      ],
      "gabarito": 4,
      "explicacao": "Erro tipo II é não rejeitar uma hipótese nula falsa. O poder é o complemento: 1 − 0,20 = 0,80, a chance de detectar que ela é falsa.",
      "fonte": "Poder do teste"
    },
    {
      "id": "rf-156",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Ana, Beto e Caio visitaram, cada um, um porto diferente (Santos, Itajaí e Suape), em dias diferentes (segunda, terça e quarta). Sabe-se que:\n• Ana não foi a Santos;\n• quem foi a Itajaí viajou na terça;\n• Beto viajou na segunda;\n• Caio não foi a Suape nem viajou na terça.\nÉ correto afirmar que:",
      "alternativas": [
        "Caio foi a Santos na terça.",
        "Ana foi a Suape na terça.",
        "Beto foi a Santos na segunda.",
        "Beto foi a Suape na segunda.",
        "Caio foi a Itajaí na quarta."
      ],
      "gabarito": 3,
      "explicacao": "Itajaí é terça, dia que não é de Beto nem de Caio: é de Ana. Caio fica com a quarta e, como não foi a Suape, foi a Santos. Sobra Suape, na segunda, para Beto.",
      "fonte": "Associação lógica"
    },
    {
      "id": "rf-157",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "No plano cartesiano, um triângulo tem vértices A(1, 1), B(7, 1) e C(4, 5). O perímetro desse triângulo é:",
      "alternativas": [
        "12.",
        "14.",
        "16.",
        "18.",
        "24."
      ],
      "gabarito": 2,
      "explicacao": "AB mede 6. AC e BC são hipotenusas de triângulos com catetos 3 e 4, e medem 5 cada. Perímetro: 6 + 5 + 5 = 16. O valor 12 é a área.",
      "fonte": "Distância no plano cartesiano"
    },
    {
      "id": "rf-158",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Um teste de hipóteses resultou em valor-p igual a 0,03. É correto afirmar que a hipótese nula:",
      "alternativas": [
        "é rejeitada aos níveis de 5% e de 1%.",
        "tem 3% de probabilidade de ser verdadeira.",
        "não é rejeitada ao nível de 5% nem ao de 1%.",
        "é rejeitada ao nível de 5%, mas não ao de 1%.",
        "é rejeitada ao nível de 1%, mas não ao de 5%."
      ],
      "gabarito": 3,
      "explicacao": "Rejeita-se quando o valor-p é menor ou igual ao nível de significância: 0,03 é menor que 0,05 e maior que 0,01. O valor-p não é a probabilidade de a hipótese nula ser verdadeira.",
      "fonte": "Valor-p"
    },
    {
      "id": "rf-159",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Ana, Bruno e Carla fizeram uma declaração cada um:\n• Ana: “Bruno mente.”\n• Bruno: “Carla mente.”\n• Carla: “Ana e Bruno mentem.”\nSabe-se que exatamente um dos três diz a verdade. Quem diz a verdade é:",
      "alternativas": [
        "Ana.",
        "Bruno.",
        "Carla.",
        "Ana ou Carla, sem que se possa decidir.",
        "qualquer um dos três, sem que se possa decidir."
      ],
      "gabarito": 1,
      "explicacao": "Teste cada caso. Se só Ana fosse verdadeira, Bruno mentiria e Carla diria a verdade, o que dá dois. Se só Carla fosse verdadeira, a mentira de Ana tornaria Bruno verdadeiro. Só Bruno funciona.",
      "fonte": "Verdades e mentiras"
    },
    {
      "id": "rf-160",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Um código é formado por 2 letras distintas, escolhidas entre A, B, C, D e E, seguidas de 2 algarismos distintos, de 0 a 9. O número de códigos possíveis é:",
      "alternativas": [
        "900.",
        "1.800.",
        "2.000.",
        "2.250.",
        "2.500."
      ],
      "gabarito": 1,
      "explicacao": "São 5 × 4 escolhas para as letras e 10 × 9 para os algarismos: 20 × 90 = 1.800. Com repetição seriam 2.500.",
      "fonte": "Princípio multiplicativo"
    },
    {
      "id": "rf-161",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Uma pesquisa usou amostra aleatória simples de 400 pessoas. Mantidos o nível de confiança e a variabilidade, para reduzir a margem de erro à metade, o tamanho da amostra deve ser:",
      "alternativas": [
        "200.",
        "566.",
        "800.",
        "1.200.",
        "1.600."
      ],
      "gabarito": 4,
      "explicacao": "A margem de erro depende de 1 ÷ √n. Para cair à metade, n precisa ser 4 vezes maior: 1.600. Dobrar a amostra não basta.",
      "fonte": "Tamanho da amostra"
    },
    {
      "id": "rf-162",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "São verdadeiras as afirmações:\n• Se Ana viaja, então Bruno trabalha.\n• Se Bruno trabalha, então Carla folga.\n• Carla não folgou.\nLogo:",
      "alternativas": [
        "Ana não viajou e Bruno não trabalhou.",
        "Ana viajou e Bruno não trabalhou.",
        "Ana viajou e Bruno trabalhou.",
        "Bruno não trabalhou, mas nada se conclui sobre Ana.",
        "Ana não viajou e Bruno trabalhou."
      ],
      "gabarito": 0,
      "explicacao": "Volte pela cadeia: Carla não folgou, então Bruno não trabalhou; se Bruno não trabalhou, Ana não viajou.",
      "fonte": "Contrapositiva em cadeia"
    },
    {
      "id": "rf-163",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "De um grupo de 5 auditores e 4 analistas, será formada uma comissão de 3 pessoas com pelo menos um analista. O número de comissões possíveis é:",
      "alternativas": [
        "40.",
        "60.",
        "70.",
        "74.",
        "84."
      ],
      "gabarito": 3,
      "explicacao": "Do total de C(9,3) = 84 comissões, tire as que só têm auditores, C(5,3) = 10. Restam 74.",
      "fonte": "Combinação com restrição"
    },
    {
      "id": "rf-164",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "O tempo de atendimento segue distribuição normal com média de 100 s e desvio padrão de 15 s. Se P(Z &lt; 2) = 0,977, em que Z é a normal padrão, a probabilidade de um atendimento passar de 130 s é:",
      "alternativas": [
        "0,023.",
        "0,046.",
        "0,159.",
        "0,477.",
        "0,977."
      ],
      "gabarito": 0,
      "explicacao": "Padronize: (130 − 100) ÷ 15 = 2. P(Z &gt; 2) = 1 − 0,977 = 0,023. O valor 0,046 soma as duas caudas.",
      "fonte": "Distribuição normal"
    },
    {
      "id": "rf-165",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Sobre as proposições P, Q e R, sabe-se que:\n• “Se P, então Q” é falsa;\n• “Q ou R” é verdadeira.\nÉ necessariamente verdadeira a proposição:",
      "alternativas": [
        "Q ou não R.",
        "Se R, então Q.",
        "Não P ou Q.",
        "P se, e somente se, Q.",
        "P e R."
      ],
      "gabarito": 4,
      "explicacao": "A condicional só é falsa com P verdadeira e Q falsa. Como “Q ou R” é verdadeira e Q é falsa, R é verdadeira. Logo, “P e R” é verdadeira.",
      "fonte": "Tabela-verdade"
    },
    {
      "id": "rf-166",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Um contêiner tem dimensões internas de 12 m, 2,5 m e 2,4 m (altura). Caixas cúbicas rígidas com 50 cm de aresta serão empilhadas nele, com as faces paralelas às paredes. O número máximo de caixas é:",
      "alternativas": [
        "480.",
        "500.",
        "576.",
        "600.",
        "720."
      ],
      "gabarito": 0,
      "explicacao": "Cabem 24 no comprimento, 5 na largura e só 4 na altura, pois 2,4 ÷ 0,5 = 4,8. Total: 24 × 5 × 4 = 480. Dividir os volumes daria 576, mas caixa não se corta.",
      "fonte": "Volume"
    },
    {
      "id": "rf-167",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Um canal recebe, em média, 3 denúncias por hora, segundo uma distribuição de Poisson. Use e⁻¹ = 0,37 e e⁻³ = 0,05. A probabilidade de chegar pelo menos uma denúncia em 20 minutos é:",
      "alternativas": [
        "0,05.",
        "0,37.",
        "0,63.",
        "0,67.",
        "0,95."
      ],
      "gabarito": 2,
      "explicacao": "Ajuste a média ao intervalo: 20 min é 1/3 de hora, então a média é 1. P(nenhuma) = e⁻¹ = 0,37. P(pelo menos uma) = 1 − 0,37 = 0,63.",
      "fonte": "Distribuição de Poisson"
    },
    {
      "id": "rf-168",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Em um órgão, são verdadeiras as afirmações:\n• Todo auditor do setor A fala inglês.\n• Algum membro da comissão não fala inglês.\nÉ correto concluir que:",
      "alternativas": [
        "algum auditor do setor A não é membro da comissão.",
        "algum auditor do setor A é membro da comissão.",
        "nenhum membro da comissão é auditor do setor A.",
        "algum membro da comissão não é auditor do setor A.",
        "todo membro da comissão que fala inglês é auditor do setor A."
      ],
      "gabarito": 3,
      "explicacao": "Quem não fala inglês não pode ser auditor do setor A. Existe um membro da comissão assim, e só sobre ele há certeza.",
      "fonte": "Quantificadores e diagramas"
    },
    {
      "id": "rf-169",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Uma verba de R$ 72.000,00 será dividida entre três unidades em partes diretamente proporcionais a 2, 3 e 4. A diferença entre a maior e a menor parte é:",
      "alternativas": [
        "R$ 8.000,00.",
        "R$ 12.000,00.",
        "R$ 16.000,00.",
        "R$ 24.000,00.",
        "R$ 32.000,00."
      ],
      "gabarito": 2,
      "explicacao": "São 9 partes de R$ 8.000,00. A maior e a menor diferem em 4 − 2 = 2 partes: R$ 16.000,00. R$ 32.000,00 é o valor da maior parte.",
      "fonte": "Divisão proporcional"
    },
    {
      "id": "rf-170",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Em uma importadora, 20% das cargas são selecionadas para conferência, de forma independente. Em 4 cargas, a probabilidade de exatamente uma ser selecionada é:",
      "alternativas": [
        "0,1024.",
        "0,2000.",
        "0,4096.",
        "0,5904.",
        "0,8000."
      ],
      "gabarito": 2,
      "explicacao": "Binomial: 4 × 0,2 × 0,8³ = 0,4096. Sem o fator 4, que conta qual das cargas foi a escolhida, o resultado seria 0,1024.",
      "fonte": "Distribuição binomial"
    },
    {
      "id": "rf-171",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "A sentença “Se a carga é perecível, então ela tem prioridade” é logicamente equivalente a:",
      "alternativas": [
        "A carga não é perecível ou ela tem prioridade.",
        "Se a carga não é perecível, então ela não tem prioridade.",
        "A carga é perecível e ela tem prioridade.",
        "Se a carga tem prioridade, então ela é perecível.",
        "A carga é perecível ou ela não tem prioridade."
      ],
      "gabarito": 0,
      "explicacao": "“Se P, então Q” equivale a “não P ou Q”. As opções que trocam a ordem ou só negam as duas partes são a recíproca e a inversa, que não equivalem.",
      "fonte": "Equivalência entre condicional e disjunção"
    },
    {
      "id": "rf-172",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Seis servidores, no mesmo ritmo, analisam 240 processos em 8 dias. Mantido o ritmo, dez servidores analisarão 450 processos em:",
      "alternativas": [
        "6 dias.",
        "8 dias.",
        "9 dias.",
        "12 dias.",
        "15 dias."
      ],
      "gabarito": 2,
      "explicacao": "Cada servidor analisa 240 ÷ (6 × 8) = 5 processos por dia. Dez analisam 50 por dia. Então, 450 ÷ 50 = 9 dias.",
      "fonte": "Regra de três composta"
    },
    {
      "id": "rf-173",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Os eventos A e B são independentes, com P(A) = 0,5 e P(B) = 0,4. A probabilidade de ocorrer pelo menos um deles é:",
      "alternativas": [
        "0,20.",
        "0,50.",
        "0,70.",
        "0,80.",
        "0,90."
      ],
      "gabarito": 2,
      "explicacao": "Pela independência, P(A e B) = 0,5 × 0,4 = 0,20. Então, P(A ou B) = 0,5 + 0,4 − 0,2 = 0,70. Somar direto daria 0,90, que conta a interseção duas vezes.",
      "fonte": "Independência e união de eventos"
    },
    {
      "id": "rf-174",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "A negação de “O sistema está no ar ou o prazo foi prorrogado” é:",
      "alternativas": [
        "O sistema não está no ar ou o prazo não foi prorrogado.",
        "O sistema está no ar e o prazo foi prorrogado.",
        "O sistema está no ar e o prazo não foi prorrogado.",
        "Se o sistema não está no ar, então o prazo foi prorrogado.",
        "O sistema não está no ar e o prazo não foi prorrogado."
      ],
      "gabarito": 4,
      "explicacao": "Pela lei de De Morgan, negue as duas partes e troque “ou” por “e”. Quem só nega as partes e mantém o “ou” erra.",
      "fonte": "Leis de De Morgan"
    },
    {
      "id": "rf-175",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Um capital de R$ 10.000,00 é aplicado a juros compostos de 2% ao mês. Após 3 meses, o montante é, aproximadamente:",
      "alternativas": [
        "R$ 10.600,00.",
        "R$ 10.612,08.",
        "R$ 10.620,00.",
        "R$ 10.630,20.",
        "R$ 10.824,32."
      ],
      "gabarito": 1,
      "explicacao": "Montante = 10.000 × 1,02³ = 10.612,08. O valor de R$ 10.600,00 é o dos juros simples.",
      "fonte": "Juros compostos"
    },
    {
      "id": "rf-176",
      "disciplina": "Raciocínio Lógico",
      "enunciado": "Em certa base, 2% das operações são fraudulentas. Um sistema emite alerta em 90% das fraudulentas e em 10% das regulares. Se uma operação gerou alerta, a probabilidade de ela ser fraudulenta é, aproximadamente:",
      "alternativas": [
        "1,8%.",
        "15,5%.",
        "18,0%.",
        "81,0%.",
        "90,0%."
      ],
      "gabarito": 1,
      "explicacao": "Em 1.000 operações, 20 são fraudes e 18 geram alerta. Das 980 regulares, 98 também geram. Logo, 18 ÷ 116 = 15,5%. Como fraude é rara, a maioria dos alertas é falsa.",
      "fonte": "Teorema de Bayes"
    },
    {
      "id": "rf-177",
      "disciplina": "Fluência em Dados",
      "enunciado": "Em uma base de fiscalização, cada contribuinte recebe uma faixa de risco: baixo, médio ou alto. Esse atributo é classificado como:",
      "alternativas": [
        "quantitativo contínuo.",
        "qualitativo nominal.",
        "quantitativo intervalar.",
        "quantitativo discreto.",
        "qualitativo ordinal."
      ],
      "gabarito": 4,
      "explicacao": "As faixas são categorias, mas têm ordem: baixo, médio, alto. Se não houvesse ordem, como em cor ou UF, seria nominal.",
      "fonte": "Tipos de atributos"
    },
    {
      "id": "rf-178",
      "disciplina": "Fluência em Dados",
      "enunciado": "Analise o código Python a seguir.\n```\nv = [12, 7, 20, 5, 18]\nr = [x * 2 for x in v if x &gt; 10]\nprint(r[-1], len(r))\n```\nO código exibe:",
      "alternativas": [
        "40 3",
        "10 5",
        "36 5",
        "36 3",
        "18 3"
      ],
      "gabarito": 3,
      "explicacao": "O filtro mantém 12, 20 e 18, que dobrados viram [24, 40, 36]. O índice −1 pega o último: 36. São 3 elementos.",
      "fonte": "Python, compreensão de listas"
    },
    {
      "id": "rf-179",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um classificador de fraude foi testado em 200 operações.\n```\n                 Previu fraude   Previu regular\nEra fraude            40               40\nEra regular           10              110\n```\nA revocação (recall) para a classe fraude é:",
      "alternativas": [
        "50,0%.",
        "61,5%.",
        "75,0%.",
        "80,0%.",
        "91,7%."
      ],
      "gabarito": 0,
      "explicacao": "Revocação: das 80 fraudes reais, 40 foram encontradas, ou 50%. Os 80% são a precisão (40 de 50 alertas), e os 75% são a acurácia, que esconde as fraudes perdidas.",
      "fonte": "Matriz de confusão"
    },
    {
      "id": "rf-180",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um modelo foi treinado com fiscalizações passadas, concentradas em poucos municípios, e passou a apontar risco alto quase só nesses lugares. A medida mais adequada para mitigar o problema é:",
      "alternativas": [
        "treinar de novo com os mesmos dados, por mais tempo.",
        "ocultar dos usuários os critérios usados pelo modelo.",
        "retirar a supervisão humana para evitar opiniões pessoais.",
        "aumentar o número de decisões automáticas nos mesmos municípios.",
        "avaliar os erros por grupo e corrigir a representatividade dos dados."
      ],
      "gabarito": 4,
      "explicacao": "O modelo repetiu o viés de seleção do histórico. É preciso medir o desempenho por grupo e rever os dados. Repetir o treino com a mesma base reproduz o viés.",
      "fonte": "Mitigação de vieses"
    },
    {
      "id": "rf-181",
      "disciplina": "Fluência em Dados",
      "enunciado": "A coluna multa da tabela T tem cinco linhas, com os valores 10, NULL, 20, NULL e 30. A consulta a seguir é executada.\n```\nSELECT COUNT(*), COUNT(multa), AVG(multa)\nFROM T;\n```\nO resultado é, respectivamente:",
      "alternativas": [
        "5, 3 e 12.",
        "3, 3 e 20.",
        "5, 5 e 12.",
        "5, 3 e 20.",
        "5, 5 e 20."
      ],
      "gabarito": 3,
      "explicacao": "COUNT(*) conta linhas; COUNT(coluna) e AVG ignoram NULL. A média é 60 ÷ 3 = 20, não 60 ÷ 5.",
      "fonte": "SQL, funções de agregação e NULL"
    },
    {
      "id": "rf-182",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um modelo acerta 99% dos casos de treinamento e 71% dos casos novos, vindos da mesma população. O problema mais provável e uma medida adequada são:",
      "alternativas": [
        "sobreajuste (overfitting); reduzir a complexidade ou usar regularização.",
        "sobreajuste (overfitting); treinar por mais tempo com os mesmos dados.",
        "subajuste (underfitting); retirar variáveis relevantes.",
        "subajuste (underfitting); aumentar a complexidade do modelo.",
        "desempenho adequado; nenhuma medida é necessária."
      ],
      "gabarito": 0,
      "explicacao": "O modelo decorou o treino e generaliza mal: é sobreajuste. No subajuste, o desempenho já seria ruim no próprio treino.",
      "fonte": "Aprendizado de máquina"
    },
    {
      "id": "rf-183",
      "disciplina": "Fluência em Dados",
      "enunciado": "Uma equipe avaliou um modelo com registros que também tinham sido usados no treinamento. A principal consequência é que a avaliação:",
      "alternativas": [
        "garante que o modelo não sofre de sobreajuste.",
        "superestima o desempenho do modelo em dados novos.",
        "corrige o viés existente nos dados de treinamento.",
        "torna desnecessária a etapa de validação.",
        "subestima o desempenho do modelo em dados novos."
      ],
      "gabarito": 1,
      "explicacao": "O modelo já viu as respostas, então a nota fica otimista. Treino, validação e teste devem ser separados.",
      "fonte": "Bases de treinamento, validação e teste"
    },
    {
      "id": "rf-184",
      "disciplina": "Fluência em Dados",
      "enunciado": "Considere as tabelas a seguir. Nem todo importador tem declaração.\n```\nIMPORTADOR        DECLARACAO\nid  nome          id  id_importador\n1   Alfa          10       1\n2   Beta          11       1\n3   Gama          12       3\n```\nA consulta a seguir é executada.\n```\nSELECT i.nome, d.id\nFROM IMPORTADOR i\nLEFT JOIN DECLARACAO d\n  ON d.id_importador = i.id;\n```\nO número de linhas do resultado é:",
      "alternativas": [
        "2.",
        "3.",
        "4.",
        "6.",
        "9."
      ],
      "gabarito": 2,
      "explicacao": "Alfa aparece duas vezes, Gama uma, e Beta aparece uma vez com NULL, porque o LEFT JOIN mantém quem não tem par. Total: 4. Um INNER JOIN daria 3.",
      "fonte": "SQL, LEFT JOIN"
    },
    {
      "id": "rf-185",
      "disciplina": "Fluência em Dados",
      "enunciado": "No CRISP-DM, a equipe já treinou o modelo e agora verifica se ele atende aos objetivos do negócio, antes de colocá-lo em uso. A fase descrita é a de:",
      "alternativas": [
        "implantação.",
        "modelagem.",
        "avaliação.",
        "entendimento dos dados.",
        "preparação dos dados."
      ],
      "gabarito": 2,
      "explicacao": "A avaliação confronta o resultado com o objetivo do negócio. A modelagem treina e ajusta o modelo; a implantação vem depois.",
      "fonte": "Ciclo de vida da ciência de dados"
    },
    {
      "id": "rf-186",
      "disciplina": "Fluência em Dados",
      "enunciado": "Com criptografia assimétrica, Ana quer enviar a Bruno um arquivo que só ele consiga ler. Ela deve cifrar o arquivo com:",
      "alternativas": [
        "a chave pública de Ana.",
        "a chave privada de Ana.",
        "a chave pública de Bruno.",
        "a chave privada de Bruno.",
        "as chaves públicas de Ana e de Bruno, nessa ordem."
      ],
      "gabarito": 2,
      "explicacao": "O que é cifrado com a chave pública de Bruno só abre com a chave privada dele. A chave privada de Ana serviria para assinar, não para dar sigilo.",
      "fonte": "Noções de criptografia"
    },
    {
      "id": "rf-187",
      "disciplina": "Fluência em Dados",
      "enunciado": "Considere a tabela AUTOS.\n```\nuf   valor\nSP    100\nSP    300\nRJ    200\nRJ     50\nMG    500\nMG     80\n```\nA consulta a seguir é executada.\n```\nSELECT uf, SUM(valor)\nFROM AUTOS\nWHERE valor &gt;= 100\nGROUP BY uf\nHAVING SUM(valor) &gt; 250;\n```\nO resultado contém:",
      "alternativas": [
        "apenas MG, com 500.",
        "SP, com 400, RJ, com 200, e MG, com 500.",
        "SP, com 400, e MG, com 580.",
        "SP, com 400, e MG, com 500.",
        "SP, com 400, RJ, com 250, e MG, com 580."
      ],
      "gabarito": 3,
      "explicacao": "O WHERE age antes: saem as linhas de 50 e 80. Os grupos ficam SP 400, RJ 200 e MG 500. Depois, o HAVING elimina RJ, que não passa de 250.",
      "fonte": "SQL, ordem de WHERE, GROUP BY e HAVING"
    },
    {
      "id": "rf-188",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um sistema precisa receber eventos continuamente e emitir alertas segundos depois de cada operação suspeita. A solução mais adequada é:",
      "alternativas": [
        "carga semanal em um data warehouse, com relatórios agendados.",
        "processamento de fluxo (streaming), com uma plataforma de eventos como o Apache Kafka.",
        "cópia diária do banco para um data mart, com consultas OLAP.",
        "exportação mensal para planilhas, com tabela dinâmica.",
        "processamento em lote noturno, com MapReduce sobre o HDFS."
      ],
      "gabarito": 1,
      "explicacao": "Alerta em segundos pede streaming. As outras opções processam em lote e só mostrariam a suspeita horas ou dias depois.",
      "fonte": "Processamento em lote e em fluxo"
    },
    {
      "id": "rf-189",
      "disciplina": "Fluência em Dados",
      "enunciado": "Uma servidora recebe um e-mail que cita seu nome, seu cargo e um processo real em que atua. A mensagem parece vir da chefia e pede a senha com urgência. O ataque descrito é:",
      "alternativas": [
        "spear phishing.",
        "smishing.",
        "negação de serviço.",
        "força bruta.",
        "ransomware."
      ],
      "gabarito": 0,
      "explicacao": "É phishing dirigido a uma pessoa específica, com dados dela para parecer legítimo. No smishing, o meio seria mensagem de texto.",
      "fonte": "Engenharia social"
    },
    {
      "id": "rf-190",
      "disciplina": "Fluência em Dados",
      "enunciado": "No Git, o comando que baixa as novidades do repositório remoto sem mesclá-las à branch atual é:",
      "alternativas": [
        "git pull.",
        "git push.",
        "git merge.",
        "git checkout.",
        "git fetch."
      ],
      "gabarito": 4,
      "explicacao": "git fetch só atualiza as referências remotas. git pull faz o fetch e, em seguida, integra as mudanças à branch atual.",
      "fonte": "Comandos do Git"
    },
    {
      "id": "rf-191",
      "disciplina": "Fluência em Dados",
      "enunciado": "Uma equipe quer publicar sua aplicação de análise sem administrar servidores, sistema operacional nem ambiente de execução, cuidando apenas do código e dos dados. O modelo de serviço em nuvem adequado é:",
      "alternativas": [
        "SaaS.",
        "colocation.",
        "PaaS.",
        "IaaS.",
        "nuvem privada."
      ],
      "gabarito": 2,
      "explicacao": "No PaaS, o provedor cuida da plataforma, e o cliente, da aplicação. No IaaS, o cliente ainda administra o sistema operacional. No SaaS, ele usa um programa pronto. Nuvem privada é modelo de implantação.",
      "fonte": "Modelos de serviço em nuvem"
    },
    {
      "id": "rf-192",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um painel com dados de contribuintes será compartilhado com uma equipe que só precisa consultar os totais da própria região. A configuração mais adequada ao princípio do menor privilégio é:",
      "alternativas": [
        "acesso de leitura à base completa, com aviso de sigilo.",
        "acesso só de leitura, individual, restrito aos totais da região.",
        "link aberto a qualquer pessoa que tenha o endereço.",
        "uma senha única compartilhada por toda a equipe.",
        "acesso de edição para a equipe, com registro de alterações."
      ],
      "gabarito": 1,
      "explicacao": "Menor privilégio: cada pessoa recebe só o acesso de que precisa. Senha compartilhada e link aberto impedem saber quem acessou.",
      "fonte": "Controle de acesso e compartilhamento seguro"
    },
    {
      "id": "rf-193",
      "disciplina": "Fluência em Dados",
      "enunciado": "Em um cadastro, o CPF de Maria está preenchido, no formato correto e com dígitos verificadores certos, sem repetição na base. Porém, o número pertence a outra pessoa. A dimensão de qualidade violada é a:",
      "alternativas": [
        "completude.",
        "unicidade.",
        "validade.",
        "tempestividade.",
        "acurácia."
      ],
      "gabarito": 4,
      "explicacao": "O dado existe, segue a regra de formato e não se repete, mas não corresponde à realidade. Isso é falta de acurácia. Validade trata só de respeitar o formato e as regras.",
      "fonte": "Dimensões da qualidade de dados"
    },
    {
      "id": "rf-194",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um órgão guarda dados brutos em vários formatos e só define a estrutura no momento da leitura, conforme a análise. Essa abordagem é típica de um:",
      "alternativas": [
        "data mart, com esquema na escrita.",
        "data lake, com esquema na escrita.",
        "banco relacional transacional, com esquema na leitura.",
        "data lake, com esquema na leitura.",
        "data warehouse, com esquema na leitura."
      ],
      "gabarito": 3,
      "explicacao": "O data lake aceita dados brutos e aplica o esquema na leitura (schema-on-read). O data warehouse tradicional estrutura os dados antes de gravar.",
      "fonte": "Arquitetura de Big Data"
    },
    {
      "id": "rf-195",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um notebook institucional desligado foi furtado. A medida que protege de forma mais direta os dados gravados no disco contra a leitura por terceiros é:",
      "alternativas": [
        "a criptografia do armazenamento.",
        "a assinatura digital dos documentos.",
        "a conexão por VPN à rede do órgão.",
        "o uso de HTTPS nos sites acessados.",
        "a cópia de segurança em outro local."
      ],
      "gabarito": 0,
      "explicacao": "Dados gravados são dados em repouso, protegidos pela criptografia do disco. HTTPS e VPN protegem dados em trânsito. O backup recupera os dados, mas não impede a leitura.",
      "fonte": "Criptografia em repouso e em trânsito"
    },
    {
      "id": "rf-196",
      "disciplina": "Fluência em Dados",
      "enunciado": "Em um órgão, um comitê central define padrões e políticas comuns de dados, e cada área aplica essas regras com autonomia sobre os dados do seu domínio. O modelo de governança descrito é:",
      "alternativas": [
        "descentralizado, sem coordenação.",
        "hierárquico de banco de dados.",
        "terceirizado.",
        "federado.",
        "centralizado."
      ],
      "gabarito": 3,
      "explicacao": "No modelo federado, há regras comuns no centro e autonomia nos domínios. No centralizado, uma única equipe decide e executa tudo.",
      "fonte": "Tipos de governança de dados"
    },
    {
      "id": "rf-197",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um projeto de Big Data reúne postagens, sensores e notas fiscais. A equipe percebe que parte dos dados é imprecisa e de origem duvidosa. O “V” do Big Data mais afetado é:",
      "alternativas": [
        "volume.",
        "velocidade.",
        "veracidade.",
        "visualização.",
        "variedade."
      ],
      "gabarito": 2,
      "explicacao": "Veracidade trata de confiança e precisão. Variedade seria a mistura de formatos, que existe no caso, mas não é o problema apontado.",
      "fonte": "Características do Big Data"
    },
    {
      "id": "rf-198",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um arquivo foi enviado com o resumo criptográfico (hash) calculado na origem. No destino, o hash recalculado é diferente do informado. Isso indica que foi afetada a:",
      "alternativas": [
        "confidencialidade do arquivo.",
        "disponibilidade do arquivo.",
        "classificação do arquivo.",
        "compressão do arquivo.",
        "integridade do arquivo."
      ],
      "gabarito": 4,
      "explicacao": "Hash diferente mostra que o conteúdo mudou, logo a integridade foi afetada. O hash não esconde o conteúdo nem revela quem o leu.",
      "fonte": "Fundamentos de segurança da informação"
    },
    {
      "id": "rf-199",
      "disciplina": "Fluência em Dados",
      "enunciado": "Na governança de dados de um órgão, uma pessoa da área de negócio cuida do dia a dia de um conjunto de dados: mantém definições, acompanha a qualidade e encaminha correções. Esse papel é o de:",
      "alternativas": [
        "curador de dados (data steward).",
        "encarregado pela proteção de dados (DPO).",
        "cientista de dados.",
        "engenheiro de dados.",
        "administrador de banco de dados (DBA)."
      ],
      "gabarito": 0,
      "explicacao": "O data steward zela pela definição e pela qualidade do dado no cotidiano. O DBA cuida da operação técnica do banco, e o encarregado, da comunicação sobre dados pessoais.",
      "fonte": "Papéis da governança de dados"
    },
    {
      "id": "rf-200",
      "disciplina": "Fluência em Dados",
      "enunciado": "Assinale a opção que associa corretamente os SGBDs não relacionais aos seus modelos principais.",
      "alternativas": [
        "MongoDB: chave-valor; Redis: documentos; Neo4j: grafos.",
        "MongoDB: documentos; Redis: chave-valor; Neo4j: grafos.",
        "MongoDB: chave-valor; Redis: grafos; Neo4j: documentos.",
        "MongoDB: documentos; Redis: grafos; Neo4j: chave-valor.",
        "MongoDB: grafos; Redis: documentos; Neo4j: chave-valor."
      ],
      "gabarito": 1,
      "explicacao": "MongoDB guarda documentos parecidos com JSON, Redis guarda pares de chave e valor, e Neo4j guarda nós e relações.",
      "fonte": "SGBDs NoSQL"
    },
    {
      "id": "rf-201",
      "disciplina": "Fluência em Dados",
      "enunciado": "Em processamento de linguagem natural, um sistema reduz “declarou”, “declarando” e “declaramos” à forma de dicionário “declarar”. Essa etapa é a:",
      "alternativas": [
        "tokenização.",
        "análise de sentimentos.",
        "remoção de stopwords.",
        "vetorização por contagem.",
        "lematização."
      ],
      "gabarito": 4,
      "explicacao": "A lematização leva a palavra ao lema, que é a forma de dicionário. A tokenização apenas divide o texto em unidades.",
      "fonte": "Processamento de linguagem natural"
    },
    {
      "id": "rf-202",
      "disciplina": "Fluência em Dados",
      "enunciado": "Assinale a opção que associa corretamente a biblioteca de visualização à linguagem em que ela é usada de forma nativa.",
      "alternativas": [
        "ggplot2: Python; Seaborn: JavaScript; D3.js: R.",
        "ggplot2: R; Seaborn: JavaScript; D3.js: Python.",
        "ggplot2: R; Seaborn: Python; D3.js: JavaScript.",
        "ggplot2: JavaScript; Seaborn: Python; D3.js: R.",
        "ggplot2: Python; Seaborn: R; D3.js: JavaScript."
      ],
      "gabarito": 2,
      "explicacao": "ggplot2 é do R. Seaborn é do Python, construída sobre a Matplotlib. D3.js é do JavaScript, como o “.js” indica.",
      "fonte": "Bibliotecas de visualização"
    },
    {
      "id": "rf-203",
      "disciplina": "Fluência em Dados",
      "enunciado": "Uma transação debita um valor na conta A e credita o mesmo valor na conta B. O sistema falha depois do débito e antes do crédito, e o SGBD desfaz o débito. A propriedade que exige esse “tudo ou nada” é a:",
      "alternativas": [
        "atomicidade.",
        "isolamento entre transações.",
        "disponibilidade.",
        "durabilidade.",
        "consistência."
      ],
      "gabarito": 0,
      "explicacao": "Atomicidade: a transação ocorre inteira ou não ocorre. Durabilidade só garante o que já foi confirmado. Disponibilidade não faz parte do ACID.",
      "fonte": "Propriedades ACID"
    },
    {
      "id": "rf-204",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um servidor quer colar dados sigilosos de um contribuinte em uma solução de IA para resumir um processo. Pela Portaria RFB nº 647/2026, a inserção desses dados em soluções de IA, no uso regular, é:",
      "alternativas": [
        "permitida em qualquer ferramenta, desde que gratuita.",
        "vedada, salvo se expressamente autorizada.",
        "permitida, desde que o contribuinte não seja identificado pelo nome.",
        "permitida, desde que o servidor apague a conversa depois.",
        "vedada em todos os casos, sem exceção."
      ],
      "gabarito": 1,
      "explicacao": "A regra é a vedação, e a exceção é a autorização expressa. Apagar a conversa ou só retirar o nome não supre a autorização.",
      "fonte": "Portaria RFB 647/2026, art. 16"
    },
    {
      "id": "rf-205",
      "disciplina": "Fluência em Dados",
      "enunciado": "No Microsoft Fabric, o repositório de dados único e unificado para toda a organização, usado em comum pelas diferentes cargas de trabalho da plataforma, é o:",
      "alternativas": [
        "Power Query.",
        "Data Factory.",
        "Power BI Desktop.",
        "OneLake.",
        "Data Activator."
      ],
      "gabarito": 3,
      "explicacao": "O OneLake é o data lake unificado que acompanha cada locatário do Fabric. O Data Factory integra e movimenta dados; o Power BI cuida da visualização.",
      "fonte": "Documentação do Microsoft Fabric, visão geral do OneLake"
    },
    {
      "id": "rf-206",
      "disciplina": "Fluência em Dados",
      "enunciado": "A tabela SERVIDOR tem chave primária matricula e as colunas nome, cod_unidade e nome_unidade. O nome da unidade depende apenas de cod_unidade. Todos os atributos são atômicos. A tabela viola:",
      "alternativas": [
        "a segunda forma normal, por dependência parcial da chave.",
        "a terceira forma normal, por dependência transitiva.",
        "a integridade de entidade, por chave primária nula.",
        "a primeira forma normal, por atributo multivalorado.",
        "a integridade referencial, por chave estrangeira sem par."
      ],
      "gabarito": 1,
      "explicacao": "matricula determina cod_unidade, que determina nome_unidade: dependência transitiva. Dependência parcial só existe com chave composta, e aqui a chave é simples.",
      "fonte": "Normalização"
    },
    {
      "id": "rf-207",
      "disciplina": "Fluência em Dados",
      "enunciado": "Segundo a Política de Inteligência Artificial da Receita Federal (Portaria RFB nº 647/2026), quando uma solução de IA sugere o resultado de uma análise, a decisão final:",
      "alternativas": [
        "é da solução de IA, se ela tiver sido homologada pela instituição.",
        "é do agente público, que fica vinculado ao resultado gerado pela solução.",
        "compete exclusivamente ao agente público responsável, com juízo crítico e independente.",
        "é do fornecedor da solução, que responde pelo ato administrativo.",
        "é automática nos casos de baixo valor e humana nos demais."
      ],
      "gabarito": 2,
      "explicacao": "As soluções de IA não substituem, não condicionam nem vinculam a competência do agente. Homologar a ferramenta não transfere a decisão para ela.",
      "fonte": "Portaria RFB 647/2026, art. 5º"
    },
    {
      "id": "rf-208",
      "disciplina": "Fluência em Dados",
      "enunciado": "A série mensal de importações de um produto sobe em todos os meses de novembro e cai em todos os meses de fevereiro, há dez anos, em torno de um nível médio estável. O componente que explica esse padrão é:",
      "alternativas": [
        "a tendência.",
        "o ruído aleatório.",
        "o ciclo econômico de duração variável.",
        "a quebra estrutural.",
        "a sazonalidade."
      ],
      "gabarito": 4,
      "explicacao": "Padrão que se repete em período fixo, como o ano, é sazonalidade. Tendência é o movimento de longo prazo, que aqui é estável.",
      "fonte": "Séries temporais"
    },
    {
      "id": "rf-209",
      "disciplina": "Fluência em Dados",
      "enunciado": "Em um modelo relacional, um auditor pode atuar em vários processos, e um processo pode ter vários auditores. A forma adequada de representar esse relacionamento é:",
      "alternativas": [
        "criar uma tabela associativa com chaves estrangeiras para as duas tabelas.",
        "usar a mesma chave primária para AUDITOR e PROCESSO.",
        "repetir em PROCESSO uma coluna para cada auditor possível.",
        "colocar a chave do processo como única chave estrangeira em AUDITOR.",
        "colocar a chave do auditor como única chave estrangeira em PROCESSO."
      ],
      "gabarito": 0,
      "explicacao": "Relacionamento de muitos para muitos pede uma tabela intermediária. Uma única chave estrangeira em um dos lados só representa um para muitos.",
      "fonte": "Modelagem de dados"
    },
    {
      "id": "rf-210",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um servidor pede a uma ferramenta de IA que classifique mensagens e inclui no prompt três mensagens já classificadas, como modelo. Essa técnica de engenharia de prompts é chamada de:",
      "alternativas": [
        "web scraping.",
        "zero-shot.",
        "tokenização.",
        "few-shot.",
        "fine-tuning."
      ],
      "gabarito": 3,
      "explicacao": "Few-shot dá alguns exemplos no próprio prompt. Zero-shot pede sem exemplos. Fine-tuning ajusta os parâmetros do modelo com novos dados.",
      "fonte": "Engenharia de prompts"
    },
    {
      "id": "rf-211",
      "disciplina": "Fluência em Dados",
      "enunciado": "A arrecadação de um tributo caiu em março. A equipe cruza dados por setor, região e tipo de contribuinte para descobrir por que a queda ocorreu. Essa etapa corresponde à análise:",
      "alternativas": [
        "diagnóstica.",
        "preditiva.",
        "descritiva.",
        "prescritiva.",
        "cognitiva."
      ],
      "gabarito": 0,
      "explicacao": "Descritiva diz o que houve; diagnóstica, por que houve; preditiva, o que deve ocorrer; prescritiva, o que fazer.",
      "fonte": "Tipos de analytics"
    },
    {
      "id": "rf-212",
      "disciplina": "Fluência em Dados",
      "enunciado": "Analise o código R a seguir.\n```\nx &lt;- c(4, NA, 10)\na &lt;- mean(x)\nb &lt;- mean(x, na.rm = TRUE)\n```\nAo final, os valores de a e b são, respectivamente:",
      "alternativas": [
        "NA e 14.",
        "0 e 7.",
        "7 e 7.",
        "NA e 7.",
        "14 e 7."
      ],
      "gabarito": 3,
      "explicacao": "Em R, NA contamina o cálculo: a média vira NA. Com na.rm = TRUE, o valor ausente é retirado, e a média de 4 e 10 é 7.",
      "fonte": "R, tratamento de valores ausentes"
    },
    {
      "id": "rf-213",
      "disciplina": "Fluência em Dados",
      "enunciado": "Para reduzir alucinações, um assistente passou a buscar trechos de normas em uma base oficial e a incluí-los no contexto antes de responder (RAG). Sobre essa técnica, é correto afirmar que ela:",
      "alternativas": [
        "elimina o risco de alucinação, o que dispensa a conferência humana.",
        "refaz o treinamento completo do modelo a cada pergunta recebida.",
        "reduz o risco de alucinação, mas a resposta ainda precisa ser conferida na fonte.",
        "impede que o modelo use qualquer conhecimento do treinamento.",
        "só funciona quando o modelo não recebe instruções no prompt."
      ],
      "gabarito": 2,
      "explicacao": "A geração aumentada por recuperação apoia a resposta em documentos, sem treinar o modelo de novo. Ele ainda pode interpretar mal ou citar errado. Desconfie de “elimina” e “dispensa”.",
      "fonte": "IA generativa, limitações e verificação"
    },
    {
      "id": "rf-214",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um atributo tem valor mínimo 20 e valor máximo 120 na base. Aplicada a normalização min-max para o intervalo de 0 a 1, o valor 70 passa a ser:",
      "alternativas": [
        "0,42.",
        "0,50.",
        "0,58.",
        "0,70.",
        "1,71."
      ],
      "gabarito": 1,
      "explicacao": "Min-max: (70 − 20) ÷ (120 − 20) = 0,50. Dividir só pelo máximo, sem tirar o mínimo, daria 0,58.",
      "fonte": "Transformação de dados"
    },
    {
      "id": "rf-215",
      "disciplina": "Fluência em Dados",
      "enunciado": "Analise o código Python a seguir, que usa a biblioteca pandas.\n```\nimport pandas as pd\ndf = pd.DataFrame({\n  'uf': ['SP', 'RJ', 'SP', 'RJ'],\n  'valor': [10, 40, 30, 20]\n})\ns = df.groupby('uf')['valor'].mean()\nprint(s['SP'], s['RJ'])\n```\nO código exibe:",
      "alternativas": [
        "10.0 40.0",
        "20.0 30.0",
        "25.0 25.0",
        "30.0 20.0",
        "40 60"
      ],
      "gabarito": 1,
      "explicacao": "O groupby separa por UF, e mean calcula a média: SP = (10 + 30) ÷ 2 = 20 e RJ = (40 + 20) ÷ 2 = 30. Os valores 40 e 60 seriam as somas.",
      "fonte": "Python, pandas e groupby"
    },
    {
      "id": "rf-216",
      "disciplina": "Fluência em Dados",
      "enunciado": "Um modelo de linguagem de grande escala (LLM) respondeu de duas formas diferentes à mesma pergunta, feita em conversas separadas. A explicação mais adequada é que o modelo:",
      "alternativas": [
        "executa regras fixas escritas por especialistas para cada assunto.",
        "consulta a cada resposta um banco de fatos verificados e atualizados.",
        "aprende de forma permanente com cada pergunta e altera seus parâmetros.",
        "só varia a resposta quando a primeira continha um erro factual.",
        "gera o texto por amostragem de probabilidades sobre os próximos tokens."
      ],
      "gabarito": 4,
      "explicacao": "O LLM estima probabilidades para o próximo token e pode sortear entre elas. Por isso a saída varia, e a variação não indica qual resposta está certa.",
      "fonte": "Modelos de linguagem"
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
    {
      "id": "an-021",
      "disciplina": "Normas da ANPD",
      "enunciado": "Em regra, o controlador tem três dias úteis para comunicar à ANPD um incidente relevante, contados de quando soube que ele afetou dados pessoais.",
      "gabarito": 0,
      "explicacao": "A contagem começa no conhecimento de que dados pessoais foram afetados, não na data da invasão.",
      "fonte": "Resolução CD/ANPD 15/2024, art. 6º"
    },
    {
      "id": "an-022",
      "disciplina": "Normas da ANPD",
      "enunciado": "O controlador só precisa registrar os incidentes de segurança que foram comunicados à ANPD.",
      "gabarito": 1,
      "explicacao": "O registro vale também para os incidentes não comunicados e deve ser guardado por, no mínimo, cinco anos.",
      "fonte": "Resolução CD/ANPD 15/2024, art. 10"
    },
    {
      "id": "an-023",
      "disciplina": "Normas da ANPD",
      "enunciado": "Basta que um incidente envolva dados sensíveis para que ele seja considerado de risco ou dano relevante.",
      "gabarito": 1,
      "explicacao": "São duas condições juntas: poder afetar significativamente os titulares e envolver ao menos um dos critérios da lista, como dados sensíveis.",
      "fonte": "Resolução CD/ANPD 15/2024, art. 5º"
    },
    {
      "id": "an-024",
      "disciplina": "Normas da ANPD",
      "enunciado": "A comunicação de incidente à ANPD pode ser complementada, com justificativa, em até vinte dias úteis contados da comunicação.",
      "gabarito": 0,
      "explicacao": "Primeiro se comunica no prazo. O que ainda faltar pode ser completado depois.",
      "fonte": "Resolução CD/ANPD 15/2024, art. 6º, § 3º"
    },
    {
      "id": "an-025",
      "disciplina": "Normas da ANPD",
      "enunciado": "Para exercer a função, o encarregado precisa ter certificação profissional em proteção de dados.",
      "gabarito": 1,
      "explicacao": "A norma não exige certificação, inscrição em entidade nem formação específica.",
      "fonte": "Resolução CD/ANPD 18/2024, art. 14"
    },
    {
      "id": "an-026",
      "disciplina": "Normas da ANPD",
      "enunciado": "O encarregado pelo tratamento de dados pessoais pode ser uma pessoa jurídica.",
      "gabarito": 0,
      "explicacao": "Ele pode ser pessoa natural, de dentro ou de fora da organização, ou pessoa jurídica.",
      "fonte": "Resolução CD/ANPD 18/2024, art. 12"
    },
    {
      "id": "an-027",
      "disciplina": "Normas da ANPD",
      "enunciado": "O encarregado responde, perante a ANPD, pela conformidade do tratamento de dados feito pelo controlador.",
      "gabarito": 1,
      "explicacao": "Quem responde pela conformidade é o agente de tratamento. O encarregado orienta e faz a comunicação.",
      "fonte": "Resolução CD/ANPD 18/2024, arts. 11 e 17"
    },
    {
      "id": "an-028",
      "disciplina": "Normas da ANPD",
      "enunciado": "A indicação de encarregado pelo operador é facultativa e pode contar como boa prática de governança.",
      "gabarito": 0,
      "explicacao": "O regulamento deixa a escolha ao operador e valoriza a indicação na análise de eventual sanção.",
      "fonte": "Resolução CD/ANPD 18/2024, art. 6º"
    },
    {
      "id": "an-029",
      "disciplina": "Normas da ANPD",
      "enunciado": "O agente de pequeno porte dispensado de indicar encarregado também fica dispensado de manter canal de comunicação com os titulares.",
      "gabarito": 1,
      "explicacao": "A dispensa é só do encarregado. O canal com o titular continua obrigatório.",
      "fonte": "Resolução CD/ANPD 2/2022, art. 11, § 1º"
    },
    {
      "id": "an-030",
      "disciplina": "Normas da ANPD",
      "enunciado": "Em regra, o agente de pequeno porte que faz tratamento de alto risco não se beneficia do regime simplificado.",
      "gabarito": 0,
      "explicacao": "O tamanho da empresa não basta: o risco do tratamento também conta.",
      "fonte": "Resolução CD/ANPD 2/2022, art. 3º, I"
    },
    {
      "id": "an-031",
      "disciplina": "Normas da ANPD",
      "enunciado": "Para o regime dos agentes de pequeno porte, o tratamento é de alto risco quando atende, ao mesmo tempo, a pelo menos um critério geral e um específico.",
      "gabarito": 0,
      "explicacao": "Exemplo: larga escala, que é critério geral, somada a dados de crianças, que é critério específico.",
      "fonte": "Resolução CD/ANPD 2/2022, art. 4º"
    },
    {
      "id": "an-032",
      "disciplina": "Direito Administrativo",
      "enunciado": "No processo de fiscalização da ANPD, as medidas preventivas, como o aviso e o plano de conformidade, são sanções administrativas.",
      "gabarito": 1,
      "explicacao": "Medida preventiva busca corrigir a conduta e não constitui sanção.",
      "fonte": "Resolução CD/ANPD 1/2021, arts. 31 e 32"
    },
    {
      "id": "an-033",
      "disciplina": "Direito Administrativo",
      "enunciado": "No processo administrativo sancionador da ANPD, o autuado tem dez dias úteis para apresentar defesa.",
      "gabarito": 0,
      "explicacao": "Os prazos desse regulamento são contados em dias úteis. O recurso também tem dez dias úteis.",
      "fonte": "Resolução CD/ANPD 1/2021, arts. 8º, 47 e 58"
    },
    {
      "id": "an-034",
      "disciplina": "Direito Administrativo",
      "enunciado": "O infrator que renuncia ao recurso contra decisão da ANPD e paga a multa no prazo tem redução de 50% no valor.",
      "gabarito": 1,
      "explicacao": "A redução é de 25%.",
      "fonte": "Resolução CD/ANPD 4/2023, art. 18"
    },
    {
      "id": "an-035",
      "disciplina": "Direito Administrativo",
      "enunciado": "No regulamento de dosimetria da ANPD, obstruir a atividade de fiscalização é infração grave.",
      "gabarito": 0,
      "explicacao": "A obstrução foi classificada diretamente como grave pelo regulamento.",
      "fonte": "Resolução CD/ANPD 4/2023, art. 8º, § 3º"
    },
    {
      "id": "an-036",
      "disciplina": "Direito Administrativo",
      "enunciado": "Na dosimetria da ANPD, há reincidência específica quando o agente comete qualquer nova infração em cinco anos.",
      "gabarito": 1,
      "explicacao": "A específica exige infração ao mesmo dispositivo. Se o dispositivo for outro, a reincidência é genérica.",
      "fonte": "Resolução CD/ANPD 4/2023, art. 2º, VIII e IX"
    },
    {
      "id": "an-037",
      "disciplina": "Normas da ANPD",
      "enunciado": "A coleta de dados feita diretamente do titular por um agente no exterior não se confunde com transferência internacional de dados.",
      "gabarito": 0,
      "explicacao": "Na transferência, um exportador envia os dados a um importador. Na coleta internacional, o próprio titular os fornece.",
      "fonte": "Resolução CD/ANPD 19/2024"
    },
    {
      "id": "an-038",
      "disciplina": "Normas da ANPD",
      "enunciado": "As cláusulas-padrão contratuais da ANPD podem ter o texto adaptado livremente pelas partes.",
      "gabarito": 1,
      "explicacao": "Elas devem ser adotadas na íntegra, sem alteração do texto.",
      "fonte": "Resolução CD/ANPD 19/2024, Anexo II"
    },
    {
      "id": "an-039",
      "disciplina": "LGPD",
      "enunciado": "Dados de crianças e adolescentes podem ser tratados com base nas hipóteses dos arts. 7º ou 11 da LGPD, desde que prevaleça o melhor interesse deles, avaliado no caso concreto.",
      "gabarito": 0,
      "explicacao": "A ANPD fixou que o consentimento dos pais não é a única base possível.",
      "fonte": "Enunciado CD/ANPD 1/2023"
    },
    {
      "id": "an-040",
      "disciplina": "LGPD",
      "enunciado": "A administração pública precisa do consentimento do titular para tratar dados necessários à execução de política pública prevista em lei.",
      "gabarito": 1,
      "explicacao": "A execução de políticas públicas é uma hipótese própria e não depende de consentimento.",
      "fonte": "Lei 13.709/2018, arts. 7º, III, e 23"
    },
    {
      "id": "an-041",
      "disciplina": "ECA Digital",
      "enunciado": "Nas redes sociais, a conta de adolescente de até 16 anos deve estar vinculada à de um responsável legal.",
      "gabarito": 0,
      "explicacao": "O provedor deve garantir esse vínculo.",
      "fonte": "Lei 15.211/2025, art. 24"
    },
    {
      "id": "an-042",
      "disciplina": "ECA Digital",
      "enunciado": "A autodeclaração de idade basta para liberar o acesso a conteúdo pornográfico.",
      "gabarito": 1,
      "explicacao": "É preciso um mecanismo confiável de verificação. Marcar “tenho mais de 18” não serve.",
      "fonte": "Lei 15.211/2025, art. 9º, § 1º"
    },
    {
      "id": "an-043",
      "disciplina": "ECA Digital",
      "enunciado": "O ECA Digital proíbe caixas de recompensa em jogos eletrônicos direcionados a crianças e adolescentes ou de acesso provável por eles.",
      "gabarito": 0,
      "explicacao": "São as compras em que o jogador paga sem saber o que vai receber.",
      "fonte": "Lei 15.211/2025, art. 20"
    },
    {
      "id": "an-044",
      "disciplina": "ECA Digital",
      "enunciado": "No ECA Digital, a própria ANPD aplica a sanção de proibição das atividades do fornecedor.",
      "gabarito": 1,
      "explicacao": "Advertência e multa cabem à autoridade administrativa. Suspensão e proibição cabem ao Poder Judiciário.",
      "fonte": "Lei 15.211/2025, art. 35, § 5º"
    },
    {
      "id": "an-045",
      "disciplina": "ECA Digital",
      "enunciado": "É proibido usar perfilamento para direcionar publicidade comercial a crianças e adolescentes.",
      "gabarito": 0,
      "explicacao": "A proibição alcança também a análise emocional para esse fim.",
      "fonte": "Lei 15.211/2025, art. 22"
    },
    {
      "id": "an-046",
      "disciplina": "ECA Digital",
      "enunciado": "A retirada de conteúdo que viole direitos de crianças e adolescentes depende sempre de ordem judicial.",
      "gabarito": 1,
      "explicacao": "Basta a comunicação da vítima, de seus representantes, do Ministério Público ou de entidade de defesa, com os requisitos da lei. Desconfie do “sempre”.",
      "fonte": "Lei 15.211/2025, art. 29"
    },
    {
      "id": "an-047",
      "disciplina": "ECA Digital",
      "enunciado": "O sinal de idade enviado pela loja de aplicativos deve informar a data de nascimento exata do usuário.",
      "gabarito": 1,
      "explicacao": "O sinal informa a faixa etária com o mínimo de dados, sem data exata nem identidade civil.",
      "fonte": "Decreto 12.880/2026, art. 25, § 1º"
    },
    {
      "id": "an-048",
      "disciplina": "ECA Digital",
      "enunciado": "A multa do ECA Digital pode chegar a 10% do faturamento do grupo econômico no Brasil, limitada a R$ 50 milhões por infração.",
      "gabarito": 0,
      "explicacao": "Compare com a LGPD: o teto em reais é igual, mas lá o percentual é de 2%.",
      "fonte": "Lei 15.211/2025, art. 35, II"
    },
    {
      "id": "an-049",
      "disciplina": "Direito Digital",
      "enunciado": "No Marco Civil da Internet, os registros de conexão devem ser guardados por um ano.",
      "gabarito": 0,
      "explicacao": "Conexão é um ano. Acesso a aplicações é seis meses.",
      "fonte": "Lei 12.965/2014, art. 13"
    },
    {
      "id": "an-050",
      "disciplina": "Direito Digital",
      "enunciado": "O provedor de aplicações com fins econômicos deve guardar os registros de acesso por, no mínimo, um ano.",
      "gabarito": 1,
      "explicacao": "Para aplicações, o prazo é de seis meses. Um ano é o prazo dos registros de conexão.",
      "fonte": "Lei 12.965/2014, art. 15"
    },
    {
      "id": "an-051",
      "disciplina": "Direito Digital",
      "enunciado": "O provedor de conexão à internet não responde civilmente por danos decorrentes de conteúdo gerado por terceiros.",
      "gabarito": 0,
      "explicacao": "Quem só fornece o acesso não responde pelo que os usuários publicam.",
      "fonte": "Lei 12.965/2014, art. 18"
    },
    {
      "id": "an-052",
      "disciplina": "Direito Digital",
      "enunciado": "Pela tese do STF sobre o art. 19 do Marco Civil, uma notificação extrajudicial basta para responsabilizar a plataforma por crime contra a honra não removido.",
      "gabarito": 1,
      "explicacao": "Nos crimes contra a honra, a responsabilização ainda depende do descumprimento de ordem judicial.",
      "fonte": "STF, Tema 987; Decreto 8.771/2016, art. 16-J"
    },
    {
      "id": "an-053",
      "disciplina": "Direito Digital",
      "enunciado": "Presume-se a responsabilidade do provedor por conteúdo ilícito em anúncio pago, mas ele pode provar que agiu com diligência e em tempo razoável.",
      "gabarito": 0,
      "explicacao": "A presunção não exige notificação prévia, mas admite prova em contrário.",
      "fonte": "STF, Tema 987; Decreto 8.771/2016, art. 16-L"
    },
    {
      "id": "an-054",
      "disciplina": "Direito Digital",
      "enunciado": "A existência de um único conteúdo ilícito isolado já caracteriza falha sistêmica do provedor.",
      "gabarito": 1,
      "explicacao": "A falha sistêmica está na falta de medidas adequadas de prevenção ou remoção. Um caso isolado não basta.",
      "fonte": "Decreto 8.771/2016, art. 16-B, § 3º"
    },
    {
      "id": "an-055",
      "disciplina": "Direito Digital",
      "enunciado": "O provedor notificado pela vítima tem 24 horas para remover conteúdo íntimo divulgado sem autorização.",
      "gabarito": 1,
      "explicacao": "Para conteúdo íntimo, o prazo é de até duas horas após a notificação.",
      "fonte": "Decreto 12.976/2026, art. 7º, § 1º"
    },
    {
      "id": "an-056",
      "disciplina": "Direito Constitucional",
      "enunciado": "A proteção dos dados pessoais, inclusive nos meios digitais, é direito fundamental expresso na Constituição.",
      "gabarito": 0,
      "explicacao": "A Emenda Constitucional 115/2022 incluiu esse direito no art. 5º.",
      "fonte": "Constituição, art. 5º, LXXIX"
    },
    {
      "id": "an-057",
      "disciplina": "Direito Constitucional",
      "enunciado": "União, estados e Distrito Federal têm competência concorrente para legislar sobre proteção e tratamento de dados pessoais.",
      "gabarito": 1,
      "explicacao": "A competência é privativa da União.",
      "fonte": "Constituição, art. 22, XXX"
    },
    {
      "id": "an-058",
      "disciplina": "Direito Constitucional",
      "enunciado": "A arguição de descumprimento de preceito fundamental não é admitida quando houver outro meio eficaz de sanar a lesão.",
      "gabarito": 0,
      "explicacao": "É o caráter subsidiário da ADPF.",
      "fonte": "Lei 9.882/1999, art. 4º, § 1º"
    },
    {
      "id": "an-059",
      "disciplina": "Direito Administrativo",
      "enunciado": "A revogação de um ato administrativo válido produz efeitos retroativos.",
      "gabarito": 1,
      "explicacao": "A revogação vale dali para a frente, por conveniência ou oportunidade. Quem em regra retroage é a anulação.",
      "fonte": "STF, Súmula 473"
    },
    {
      "id": "an-060",
      "disciplina": "Direito Administrativo",
      "enunciado": "Se a administração indica um motivo falso para praticar um ato, o ato é inválido, mesmo que a lei não exigisse motivação.",
      "gabarito": 0,
      "explicacao": "O motivo declarado vincula a validade do ato. É a teoria dos motivos determinantes.",
      "fonte": "Teoria dos motivos determinantes"
    },
    {
      "id": "an-061",
      "disciplina": "Regulação",
      "enunciado": "A ANPD está entre as agências reguladoras alcançadas pela Lei 13.848/2019.",
      "gabarito": 0,
      "explicacao": "Ela foi incluída na lista da lei por alteração posterior.",
      "fonte": "Lei 13.848/2019, art. 2º"
    },
    {
      "id": "an-062",
      "disciplina": "Regulação",
      "enunciado": "A natureza especial das agências reguladoras inclui a subordinação hierárquica ao ministério da sua área.",
      "gabarito": 1,
      "explicacao": "É o contrário: não há tutela nem subordinação hierárquica. Há autonomia, mandato fixo e estabilidade dos dirigentes.",
      "fonte": "Lei 13.848/2019, art. 3º"
    },
    {
      "id": "an-063",
      "disciplina": "Regulação",
      "enunciado": "A agência reguladora deve indicar os fundamentos da decisão também quando resolve não editar um ato normativo.",
      "gabarito": 0,
      "explicacao": "O dever de motivar vale para fazer e para não fazer.",
      "fonte": "Lei 13.848/2019, art. 5º"
    },
    {
      "id": "an-064",
      "disciplina": "Regulação",
      "enunciado": "O mandato do ouvidor de agência reguladora é de três anos, permitida uma recondução.",
      "gabarito": 1,
      "explicacao": "O mandato é de três anos, mas a recondução é vedada.",
      "fonte": "Lei 13.848/2019, arts. 22 a 24"
    },
    {
      "id": "an-065",
      "disciplina": "Regulação",
      "enunciado": "A ausência de análise de impacto regulatório deve ser suprida, no mínimo, por nota técnica ou documento equivalente que fundamente a decisão.",
      "gabarito": 0,
      "explicacao": "Dispensar a análise não dispensa explicar por que o ato foi editado.",
      "fonte": "Lei 13.848/2019, art. 6º"
    },
    {
      "id": "an-066",
      "disciplina": "Regulação",
      "enunciado": "O relatório de análise de impacto regulatório obriga a autoridade a adotar a alternativa que ele sugere.",
      "gabarito": 1,
      "explicacao": "Ele subsidia a decisão, sem vincular. A escolha contrária precisa de fundamentação.",
      "fonte": "Decreto 10.411/2020, art. 15"
    },
    {
      "id": "an-067",
      "disciplina": "Regulação",
      "enunciado": "A avaliação de resultado regulatório é feita antes da edição do ato normativo.",
      "gabarito": 1,
      "explicacao": "Antes vem a análise de impacto. A avaliação de resultado olha para os efeitos do ato já editado.",
      "fonte": "Decreto 10.411/2020, art. 2º"
    },
    {
      "id": "an-068",
      "disciplina": "Regulação",
      "enunciado": "A urgência é uma das hipóteses em que a análise de impacto regulatório pode ser dispensada, por decisão fundamentada.",
      "gabarito": 0,
      "explicacao": "Nesse caso, o ato deve passar por avaliação de resultado em até três anos da entrada em vigor.",
      "fonte": "Decreto 10.411/2020, arts. 4º e 12"
    },
    {
      "id": "an-069",
      "disciplina": "Regulação",
      "enunciado": "A poluição que uma fábrica causa aos vizinhos, sem que o custo entre no preço do produto, é exemplo de externalidade negativa.",
      "gabarito": 0,
      "explicacao": "O custo recai sobre quem não participou da compra nem da venda. Por isso é uma falha de mercado.",
      "fonte": "Teoria econômica da regulação"
    },
    {
      "id": "an-070",
      "disciplina": "Regulação",
      "enunciado": "Risco moral é o problema de informação que surge antes do contrato, quando uma das partes esconde suas características.",
      "gabarito": 1,
      "explicacao": "Esse é o conceito de seleção adversa. O risco moral aparece depois do contrato, na mudança de comportamento.",
      "fonte": "Assimetria de informação"
    },
    {
      "id": "an-071",
      "disciplina": "Regulação",
      "enunciado": "Na teoria da captura, o regulador passa a agir em favor dos interesses do setor que deveria regular.",
      "gabarito": 0,
      "explicacao": "O interesse público fica em segundo plano, porque o regulado passa a influenciar quem decide.",
      "fonte": "Teoria da captura"
    },
    {
      "id": "an-072",
      "disciplina": "Regulação",
      "enunciado": "Na regulação responsiva, a resposta do regulador varia conforme o comportamento do regulado, da persuasão às sanções mais severas.",
      "gabarito": 0,
      "explicacao": "A imagem clássica é a pirâmide: orientação na base, punição mais forte no topo.",
      "fonte": "Teoria da regulação responsiva"
    },
    {
      "id": "an-073",
      "disciplina": "Regulação",
      "enunciado": "Pela LINDB, o agente público responde pessoalmente por suas opiniões técnicas em qualquer caso de culpa.",
      "gabarito": 1,
      "explicacao": "A responsabilidade pessoal exige dolo ou erro grosseiro.",
      "fonte": "LINDB, art. 28"
    },
    {
      "id": "an-074",
      "disciplina": "Regulação",
      "enunciado": "A LINDB permite invalidar situação plenamente constituída com base em mudança posterior de orientação geral.",
      "gabarito": 1,
      "explicacao": "A revisão deve considerar a orientação da época. A mudança posterior não serve para invalidar o que já estava constituído.",
      "fonte": "LINDB, art. 24"
    },
    {
      "id": "an-075",
      "disciplina": "Ética",
      "enunciado": "Só existe conflito de interesses quando há dano ao patrimônio público.",
      "gabarito": 1,
      "explicacao": "O conflito independe de dano ao patrimônio e de o agente ter recebido vantagem.",
      "fonte": "Lei 12.813/2013, art. 4º, § 2º"
    },
    {
      "id": "an-076",
      "disciplina": "Ética",
      "enunciado": "As situações de conflito de interesses no exercício do cargo valem também para o agente em licença ou afastado.",
      "gabarito": 0,
      "explicacao": "Sair de licença não suspende o dever.",
      "fonte": "Lei 12.813/2013, art. 5º, parágrafo único"
    },
    {
      "id": "an-077",
      "disciplina": "Ética",
      "enunciado": "A proibição de usar informação privilegiada termina seis meses depois que o agente deixa o cargo.",
      "gabarito": 1,
      "explicacao": "Essa proibição não tem prazo. Os seis meses valem para outras restrições, como certas contratações.",
      "fonte": "Lei 12.813/2013, art. 6º"
    },
    {
      "id": "an-078",
      "disciplina": "Ética",
      "enunciado": "Há conflito de interesses quando o servidor presta serviços, ainda que eventuais, a empresa cuja atividade é regulada pelo órgão em que trabalha.",
      "gabarito": 0,
      "explicacao": "A palavra “eventuais” não salva a conduta.",
      "fonte": "Lei 12.813/2013, art. 5º"
    },
    {
      "id": "an-079",
      "disciplina": "Ética",
      "enunciado": "É impedido de atuar no processo administrativo o servidor que tenha interesse direto ou indireto na matéria.",
      "gabarito": 0,
      "explicacao": "Interesse na matéria é impedimento. Amizade íntima e inimizade notória são suspeição.",
      "fonte": "Lei 9.784/1999, art. 18, I"
    },
    {
      "id": "an-080",
      "disciplina": "Ética",
      "enunciado": "A amizade íntima entre a autoridade e o interessado é causa de impedimento no processo administrativo federal.",
      "gabarito": 1,
      "explicacao": "É causa de suspeição, assim como a inimizade notória.",
      "fonte": "Lei 9.784/1999, art. 20"
    },
    {
      "id": "an-081",
      "disciplina": "Ética",
      "enunciado": "A omissão do dever de comunicar o impedimento é falta grave, para efeitos disciplinares.",
      "gabarito": 0,
      "explicacao": "O servidor impedido deve comunicar o fato e deixar de atuar.",
      "fonte": "Lei 9.784/1999, art. 19"
    },
    {
      "id": "an-082",
      "disciplina": "Ética",
      "enunciado": "A pena aplicável ao servidor público por comissão de ética é a advertência.",
      "gabarito": 1,
      "explicacao": "A pena é a censura. A advertência é penalidade da Lei 8.112, aplicada em processo disciplinar.",
      "fonte": "Decreto 1.171/1994, Anexo, inciso XXII"
    },
    {
      "id": "an-083",
      "disciplina": "Ética",
      "enunciado": "O servidor tem o dever de cumprir as ordens superiores, exceto quando manifestamente ilegais.",
      "gabarito": 0,
      "explicacao": "A obediência hierárquica tem limite: a ordem claramente ilegal não deve ser cumprida.",
      "fonte": "Lei 8.112/1990, art. 116, IV"
    },
    {
      "id": "an-084",
      "disciplina": "Ética",
      "enunciado": "O servidor pode retirar documento da repartição sem autorização, desde que o devolva no mesmo dia.",
      "gabarito": 1,
      "explicacao": "A retirada exige prévia anuência da autoridade competente.",
      "fonte": "Lei 8.112/1990, art. 117, II"
    },
    {
      "id": "an-085",
      "disciplina": "Ética",
      "enunciado": "Em caso de dúvida sobre conflito de interesses, o agente público do Executivo federal deve consultar a Comissão de Ética Pública ou a CGU, conforme o caso.",
      "gabarito": 0,
      "explicacao": "A competência depende do cargo: a Comissão cuida da alta administração, e a CGU, dos demais.",
      "fonte": "Lei 12.813/2013, arts. 4º, § 1º, e 8º"
    },
    {
      "id": "an-086",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Na frase “Fazem cinco anos que a lei entrou em vigor”, a concordância do verbo “fazer” está correta.",
      "gabarito": 1,
      "explicacao": "Quando indica tempo decorrido, “fazer” é impessoal e fica no singular: “Faz cinco anos”.",
      "fonte": "Concordância verbal"
    },
    {
      "id": "an-087",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Em “Houve muitas denúncias”, a troca de “Houve” por “Ocorreram” mantém a correção gramatical.",
      "gabarito": 0,
      "explicacao": "“Haver” com sentido de existir é impessoal. “Ocorrer” tem sujeito e concorda com “muitas denúncias”.",
      "fonte": "Concordância verbal"
    },
    {
      "id": "an-088",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Em “A autoridade se referiu à dados sensíveis”, o emprego do sinal indicativo de crase está correto.",
      "gabarito": 1,
      "explicacao": "“Dados” é palavra masculina no plural. Ali só existe a preposição: “referiu a dados”.",
      "fonte": "Crase"
    },
    {
      "id": "an-089",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Em “O titular dos dados tem direito à informação”, a crase resulta da união da preposição pedida por “direito” com o artigo de “informação”.",
      "gabarito": 0,
      "explicacao": "Teste com um masculino: “direito ao sigilo”. Apareceu “ao”, então no feminino há crase.",
      "fonte": "Crase"
    },
    {
      "id": "an-090",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Em “Os servidores que concluíram o curso receberam certificado”, isolar entre vírgulas a oração “que concluíram o curso” não altera o sentido.",
      "gabarito": 1,
      "explicacao": "Sem vírgulas, só os que concluíram receberam. Com vírgulas, entende-se que todos concluíram e todos receberam.",
      "fonte": "Pontuação e orações adjetivas"
    },
    {
      "id": "an-091",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Em “Embora o prazo fosse curto, a equipe concluiu o relatório”, a palavra “Embora” pode ser substituída por “Ainda que”, sem mudança de sentido.",
      "gabarito": 0,
      "explicacao": "As duas introduzem concessão e aceitam o verbo “fosse”.",
      "fonte": "Conectores"
    },
    {
      "id": "an-092",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Em “A norma é clara; portanto, deve ser cumprida”, a palavra “portanto” expressa oposição.",
      "gabarito": 1,
      "explicacao": "Ela expressa conclusão. Para oposição, caberiam “porém” ou “no entanto”.",
      "fonte": "Conectores"
    },
    {
      "id": "an-093",
      "disciplina": "Língua Portuguesa",
      "enunciado": "A frase “Não informaram-me o resultado” segue a norma-padrão quanto à colocação do pronome.",
      "gabarito": 1,
      "explicacao": "A palavra negativa atrai o pronome: “Não me informaram o resultado”.",
      "fonte": "Colocação pronominal"
    },
    {
      "id": "an-094",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Em “A agência analisou o recurso e o rejeitou”, o pronome “o” retoma “recurso”.",
      "gabarito": 0,
      "explicacao": "O pronome evita repetir a palavra. É um mecanismo de coesão por referência.",
      "fonte": "Coesão textual"
    },
    {
      "id": "an-095",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Na redação oficial, o fecho “Atenciosamente” deve ser usado em comunicação dirigida a autoridade de hierarquia superior à do remetente.",
      "gabarito": 1,
      "explicacao": "Para autoridade superior, usa-se “Respeitosamente”. “Atenciosamente” serve para a mesma hierarquia, hierarquia inferior e demais casos.",
      "fonte": "Manual de Redação da Presidência da República"
    },
    {
      "id": "an-096",
      "disciplina": "Língua Portuguesa",
      "enunciado": "Na frase “Assistimos ao julgamento”, o verbo “assistir” tem o sentido de ver e, na norma-padrão, exige a preposição “a”.",
      "gabarito": 0,
      "explicacao": "Com o sentido de ajudar, a construção sem preposição também é aceita: “assistir o paciente”.",
      "fonte": "Regência verbal"
    },
    {
      "id": "an-097",
      "disciplina": "Direito Administrativo",
      "enunciado": "O pedido de acesso à informação que não possa ser atendido na hora deve ser respondido em até vinte dias, prorrogáveis por mais dez, com justificativa.",
      "gabarito": 0,
      "explicacao": "A regra é o acesso imediato. O prazo só vale quando ele não é possível.",
      "fonte": "Lei 12.527/2011, art. 11"
    },
    {
      "id": "an-098",
      "disciplina": "Direito Administrativo",
      "enunciado": "O cidadão que pede uma informação de interesse público deve explicar por que quer recebê-la.",
      "gabarito": 1,
      "explicacao": "A lei proíbe exigir os motivos do pedido de informação de interesse público.",
      "fonte": "Lei 12.527/2011, art. 10, § 3º"
    },
    {
      "id": "an-099",
      "disciplina": "Direito Administrativo",
      "enunciado": "A responsabilidade civil do Estado pelos danos que seus agentes, nessa qualidade, causem a terceiros independe de prova de dolo ou culpa do agente.",
      "gabarito": 0,
      "explicacao": "A culpa ou o dolo importam depois, na ação de regresso do Estado contra o agente.",
      "fonte": "Constituição, art. 37, § 6º"
    },
    {
      "id": "an-100",
      "disciplina": "Direito Administrativo",
      "enunciado": "A culpa exclusiva da vítima não interfere na responsabilidade civil do Estado, porque ela é objetiva.",
      "gabarito": 1,
      "explicacao": "A culpa exclusiva da vítima rompe o nexo causal e afasta a responsabilidade. Objetiva não quer dizer absoluta.",
      "fonte": "Teoria do risco administrativo"
    },
    {
      "id": "an-101",
      "disciplina": "Direito Administrativo",
      "enunciado": "No processo administrativo federal, a parte precisa ser assistida por advogado.",
      "gabarito": 1,
      "explicacao": "A assistência é facultativa, salvo quando a lei a exigir.",
      "fonte": "Lei 9.784/1999, art. 3º, IV; STF, Súmula Vinculante 5"
    },
    {
      "id": "an-102",
      "disciplina": "Direito Administrativo",
      "enunciado": "No processo administrativo federal, o recurso, em regra, não suspende os efeitos da decisão.",
      "gabarito": 0,
      "explicacao": "A autoridade pode suspender os efeitos se houver receio de prejuízo de difícil ou incerta reparação.",
      "fonte": "Lei 9.784/1999, art. 61"
    },
    {
      "id": "an-103",
      "disciplina": "Direito Administrativo",
      "enunciado": "A decisão de recursos administrativos pode ser delegada a órgão subordinado, desde que o ato seja publicado.",
      "gabarito": 1,
      "explicacao": "É uma das matérias indelegáveis, junto com atos normativos e competência exclusiva.",
      "fonte": "Lei 9.784/1999, art. 13"
    },
    {
      "id": "an-104",
      "disciplina": "Direito Administrativo",
      "enunciado": "A avocação de competência de órgão inferior é temporária e depende de motivos relevantes devidamente justificados.",
      "gabarito": 0,
      "explicacao": "Avocar é puxar para si a competência do subordinado. A lei trata isso como exceção.",
      "fonte": "Lei 9.784/1999, art. 15"
    },
    {
      "id": "an-105",
      "disciplina": "Direito Administrativo",
      "enunciado": "É possível convalidar um ato administrativo mesmo quando a convalidação causa prejuízo a terceiros.",
      "gabarito": 1,
      "explicacao": "A convalidação exige defeito sanável, ausência de lesão ao interesse público e ausência de prejuízo a terceiros.",
      "fonte": "Lei 9.784/1999, art. 55"
    },
    {
      "id": "an-106",
      "disciplina": "Direito Constitucional",
      "enunciado": "A inviolabilidade do sigilo das comunicações telefônicas pode ser afastada por ordem judicial, nas hipóteses da lei, para investigação criminal ou instrução processual penal.",
      "gabarito": 0,
      "explicacao": "Três travas: ordem judicial, previsão em lei e finalidade penal.",
      "fonte": "Constituição, art. 5º, XII"
    },
    {
      "id": "an-107",
      "disciplina": "Direito Constitucional",
      "enunciado": "O poder constituinte derivado reformador é juridicamente ilimitado.",
      "gabarito": 1,
      "explicacao": "Ilimitado é o originário. O reformador respeita limites como as cláusulas pétreas.",
      "fonte": "Constituição, art. 60"
    },
    {
      "id": "an-108",
      "disciplina": "Direito Constitucional",
      "enunciado": "A Constituição pode ser emendada durante a vigência de estado de sítio.",
      "gabarito": 1,
      "explicacao": "Também não pode haver emenda durante intervenção federal nem estado de defesa.",
      "fonte": "Constituição, art. 60, § 1º"
    },
    {
      "id": "an-109",
      "disciplina": "Direito Constitucional",
      "enunciado": "Quando dois direitos fundamentais entram em choque, a ponderação busca definir, no caso concreto, a medida em que cada um prevalece.",
      "gabarito": 0,
      "explicacao": "Nenhum dos dois é anulado de forma geral. A solução depende das circunstâncias.",
      "fonte": "Colisão de direitos fundamentais"
    },
    {
      "id": "an-110",
      "disciplina": "Direito Constitucional",
      "enunciado": "O teste da proporcionalidade costuma examinar a adequação, a necessidade e a proporcionalidade em sentido estrito.",
      "gabarito": 0,
      "explicacao": "A medida serve para o fim? Existe outra menos gravosa? O ganho compensa a restrição?",
      "fonte": "Princípio da proporcionalidade"
    },
    {
      "id": "an-111",
      "disciplina": "Direito Constitucional",
      "enunciado": "Na ação direta de inconstitucionalidade por omissão, o STF edita a lei que falta quando o Congresso está em mora.",
      "gabarito": 1,
      "explicacao": "A regra é dar ciência da mora ao Poder competente. Para órgão administrativo, a providência deve ser tomada em trinta dias.",
      "fonte": "Constituição, art. 103, § 2º"
    },
    {
      "id": "an-112",
      "disciplina": "Direito Digital",
      "enunciado": "Quem compra pela internet pode desistir do contrato em sete dias, contados da assinatura ou do recebimento do produto ou serviço.",
      "gabarito": 0,
      "explicacao": "É o direito de arrependimento nas contratações feitas fora do estabelecimento comercial.",
      "fonte": "Lei 8.078/1990, art. 49"
    },
    {
      "id": "an-113",
      "disciplina": "Direito Digital",
      "enunciado": "O provedor de conexão pode guardar os registros de acesso a aplicações de internet dos seus clientes.",
      "gabarito": 1,
      "explicacao": "Na provisão de conexão, essa guarda é vedada. O provedor de conexão guarda os registros de conexão.",
      "fonte": "Lei 12.965/2014, art. 14"
    },
    {
      "id": "an-114",
      "disciplina": "Direito Digital",
      "enunciado": "A neutralidade de rede impõe tratamento isonômico aos pacotes de dados, sem distinção por conteúdo, origem, destino ou aplicação.",
      "gabarito": 0,
      "explicacao": "As exceções são restritas: requisitos técnicos indispensáveis e serviços de emergência.",
      "fonte": "Lei 12.965/2014, art. 9º"
    },
    {
      "id": "an-115",
      "disciplina": "Direito Digital",
      "enunciado": "O fornecimento dos registros de conexão guardados pelo provedor pode ser feito por simples pedido da autoridade policial.",
      "gabarito": 1,
      "explicacao": "A entrega depende de ordem judicial. O pedido direto da autoridade serve para preservar os registros por mais tempo.",
      "fonte": "Lei 12.965/2014, arts. 10 e 13"
    },
    {
      "id": "an-116",
      "disciplina": "Regulação",
      "enunciado": "A regulação econômica costuma tratar de preços, entrada e qualidade nos mercados. A social protege, por exemplo, a saúde, a segurança e o meio ambiente.",
      "gabarito": 0,
      "explicacao": "As duas podem aparecer juntas no mesmo setor.",
      "fonte": "Teoria da regulação"
    },
    {
      "id": "an-117",
      "disciplina": "Regulação",
      "enunciado": "O ambiente regulatório experimental, ou sandbox, dispensa de forma permanente a empresa participante de cumprir as normas do setor.",
      "gabarito": 1,
      "explicacao": "A autorização é temporária e segue limites e condições fixados pelo regulador.",
      "fonte": "LC 182/2021, arts. 2º e 11"
    },
    {
      "id": "an-118",
      "disciplina": "Regulação",
      "enunciado": "O controle externo das agências reguladoras é exercido pelo Congresso Nacional, com auxílio do Tribunal de Contas da União.",
      "gabarito": 0,
      "explicacao": "A autonomia da agência não a deixa fora do controle externo.",
      "fonte": "Lei 13.848/2019, art. 14"
    },
    {
      "id": "an-119",
      "disciplina": "Regulação",
      "enunciado": "O silêncio da administração nunca gera aprovação de pedido de liberação de atividade econômica.",
      "gabarito": 1,
      "explicacao": "Vencido o prazo fixado, a Lei da Liberdade Econômica prevê a aprovação tácita, com exceções. Desconfie do “nunca”.",
      "fonte": "Lei 13.874/2019, art. 3º, IX"
    },
    {
      "id": "an-120",
      "disciplina": "LGPD",
      "enunciado": "Pela LGPD, dados sensíveis só podem ser tratados com o consentimento do titular.",
      "gabarito": 1,
      "explicacao": "O consentimento é uma das hipóteses. A lei prevê outras, como obrigação legal e proteção da vida.",
      "fonte": "Lei 13.709/2018, art. 11"
    },
  ],
};

// Provas no site das bancas. Os enunciados delas não são copiados para cá.
export const PROVAS = {
  enap: [
    ['Inscrição e edital no Cebraspe', 'https://www.cebraspe.org.br/concursos/AGU_26_ENAP'],
  ],
  anpd: [
    ['Anatel 2024, conhecimentos básicos', 'https://cdn.cebraspe.org.br/concursos/ANATEL_24/arquivos/961_ANATEL_CB1_01.PDF'],
    ['Anatel 2024, específicos de Direito', 'https://cdn.cebraspe.org.br/concursos/ANATEL_24/arquivos/961_ANATEL_003_01.PDF'],
    ['Itens anulados e gabaritos alterados', 'https://cdn.cebraspe.org.br/concursos/ANATEL_24/arquivos/ANATEL_24_JUSTIFICATIVAS_DE_ALTERAES_DE_GABARITO.PDF'],
  ],
};
