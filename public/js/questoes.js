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
