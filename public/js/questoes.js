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
  ]
};

// Provas no site das bancas. Os enunciados delas não são copiados para cá.
export const PROVAS = {
  receita: [
    ['Analista 2023, manhã, tipo 1', 'https://conhecimento.fgv.br/sites/default/files/concursos/cns102-analista-tributario-da-receita-federal-do-brasil-atrfbcns102-tipo-1.pdf'],
    ['Analista 2023, tarde, tipo 1', 'https://conhecimento.fgv.br/sites/default/files/concursos/cns202-analista-tributario-da-receita-federal-do-brasil-atrfbcns202-tipo-1.pdf'],
    ['Gabarito definitivo de 2023', 'https://conhecimento.fgv.br/sites/default/files/concursos/gabarito-definitivo-rfb_analista-_0.pdf'],
  ],
  anpd: [
    ['Anatel 2024, conhecimentos básicos', 'https://cdn.cebraspe.org.br/concursos/ANATEL_24/arquivos/961_ANATEL_CB1_01.PDF'],
    ['Anatel 2024, específicos de Direito', 'https://cdn.cebraspe.org.br/concursos/ANATEL_24/arquivos/961_ANATEL_003_01.PDF'],
    ['Itens anulados e gabaritos alterados', 'https://cdn.cebraspe.org.br/concursos/ANATEL_24/arquivos/ANATEL_24_JUSTIFICATIVAS_DE_ALTERAES_DE_GABARITO.PDF'],
  ],
};
