// Conteudo das paginas internas da Clinica Firenze (ficticia). Explica exames e procedimentos com riscos, sem prometer resultado.
export const detalhes = {
  clinica: {
    titulo: 'Clínica médica em Porto Alegre', medico: 'vanessa',
    abre: 'É a porta de entrada da clínica. A Dra. Vanessa Kleinert avalia a saúde do adulto como um todo e chama outro especialista quando é preciso.',
    quando: ['Faz tempo que você não passa por uma avaliação geral', 'Você tem pressão alta, diabetes ou colesterol e precisa de acompanhamento', 'Sente cansaço, tontura ou dor sem causa conhecida', 'Vai a vários especialistas e quer um médico que junte as informações'],
    procs: [
      ['Consulta e avaliação geral', 'Conversa sobre o que você sente, o seu histórico, os remédios e os hábitos, seguida do exame físico.'],
      ['Check-up', 'Os exames são escolhidos conforme a sua idade, o seu histórico e os seus riscos. Não existe uma lista única que sirva para todo mundo.'],
      ['Acompanhamento de pressão, diabetes e colesterol', 'Retornos com intervalo combinado, revisão dos exames e ajuste do tratamento quando necessário.'],
      ['Leitura de exames e encaminhamento', 'A médica explica os resultados em palavras simples e encaminha você ao especialista, se for o caso.'],
    ],
    leve: 'Exames anteriores, a lista dos remédios que você toma e as suas dúvidas anotadas.',
  },
  cardio: {
    titulo: 'Cardiologia em Porto Alegre', medico: 'olavo',
    abre: 'O Dr. Olavo Brandt Santos cuida do coração e da circulação. O eletrocardiograma, o Holter e o MAPA são feitos aqui mesmo, sem ir a outro endereço.',
    quando: ['Você tem pressão alta ou casos de doença do coração na família', 'Sente palpitação, falta de ar ao esforço ou inchaço nas pernas', 'Vai fazer uma cirurgia ou começar um treino intenso', 'Já teve infarto, arritmia ou outro problema cardíaco'],
    procs: [
      ['Eletrocardiograma', 'Registra a atividade elétrica do coração em poucos minutos, com eletrodos sobre a pele. Não dói e não pede jejum.'],
      ['Holter de 24 horas', 'Um aparelho pequeno grava os batimentos enquanto você segue a rotina. Venha de banho tomado, porque ele não pode molhar.'],
      ['MAPA', 'Uma braçadeira mede a pressão várias vezes ao longo de 24 horas, inclusive durante o sono. Ela aperta o braço por alguns segundos em cada medida.'],
      ['Avaliação cardiológica antes de cirurgia', 'O médico analisa o seu risco e escreve um parecer para o cirurgião. Traga o pedido e os exames que você já fez.'],
    ],
    leve: 'Exames do coração que você já fez, as medidas de pressão anotadas em casa e a lista dos seus remédios.',
  },
  dermato: {
    titulo: 'Dermatologia em Porto Alegre', medico: 'livia',
    abre: 'A Dra. Lívia Brandt Santos atende pele, cabelo e unhas. Os pequenos procedimentos acontecem em uma sala própria, no mesmo andar.',
    quando: ['Uma pinta mudou de cor, de tamanho ou de formato', 'Uma ferida não cicatriza há mais de quatro semanas', 'Você tem acne, manchas, coceira ou queda de cabelo que não passa', 'Toma muito sol ou tem casos de câncer de pele na família'],
    procs: [
      ['Exame de pintas com dermatoscópio', 'Uma lente com luz própria mostra detalhes da pinta que não aparecem a olho nu. Não dói.'],
      ['Biópsia de pele', 'Com anestesia local, a médica retira um pequeno fragmento, que vai para análise em laboratório. Fica uma marca pequena no lugar.'],
      ['Crioterapia', 'Aplicação de nitrogênio líquido em lesões selecionadas. O local pode arder, formar bolha e mudar de cor.'],
      ['Retirada de lesões', 'Pequena cirurgia com anestesia local, quando há indicação. Toda retirada deixa cicatriz, e há risco de sangramento e infecção. A médica explica tudo antes.'],
    ],
    leve: 'Venha sem maquiagem e sem esmalte, com a lista dos produtos e remédios que você usa.',
  },
  orto: {
    titulo: 'Ortopedia em Porto Alegre', medico: 'henrique',
    abre: 'O Dr. Henrique Vasconi atende dores e lesões em ossos, músculos e articulações, do escritório à quadra.',
    quando: ['A dor no joelho, no ombro ou na coluna dura mais de algumas semanas', 'Você torceu, caiu ou bateu, e o local inchou', 'A dor volta sempre que você treina', 'Sente formigamento ou perda de força em um braço ou perna'],
    procs: [
      ['Avaliação de joelho, ombro e coluna', 'O médico examina o movimento, a força e os pontos de dor. Exames de imagem são pedidos só quando ajudam a decidir.'],
      ['Lesões do esporte', 'Entorses, tendinites e dores que voltam com o treino. O plano inclui quando e como retomar a atividade.'],
      ['Infiltração articular', 'Aplicação de medicamento dentro ou perto da articulação, quando há indicação. Pode doer no local e, raramente, causar infecção.'],
      ['Imobilização', 'Tala ou órtese para proteger a região enquanto ela se recupera.'],
    ],
    leve: 'Radiografias e ressonâncias que você já tem, e uma roupa que deixe examinar a região.',
  },
} as const;

export const perfis = {
  olavo: { dias: 'Segundas, quartas e sextas', bio: 'Abriu a clínica sozinho, em 1994, e atendeu por muitos anos na casa antiga. Hoje acompanha pacientes com pressão alta, arritmia e depois de infarto. Como diretor técnico, responde pela parte médica da clínica.' },
  vanessa: { dias: 'De segunda a quinta', bio: 'Começou em enfermaria hospitalar e entrou na equipe em 2018. Atende adultos de todas as idades e costuma ser a primeira médica de quem chega sem saber qual especialista procurar.' },
  livia: { dias: 'Terças, quintas e sextas', bio: 'Cresceu entre a casa antiga e o consultório do pai. Atende consultas de pele, cabelo e unhas, e faz os pequenos procedimentos da clínica.' },
  henrique: { dias: 'Segundas, terças e quintas', bio: 'Entrou em 2023, quando a clínica mudou para o prédio atual. Atende dores do dia a dia e lesões do esporte, e trabalha junto com o fisioterapeuta de cada paciente.' },
} as const;

export const passos = [
  ['Mande uma mensagem', 'Diga o seu nome e a especialidade. Não envie exames nem detalhes de saúde pelo WhatsApp.'],
  ['Escolha o horário', 'A recepção oferece os horários livres e confirma o dia, a hora e o nome do médico.'],
  ['Venha com calma', 'Chegue dez minutos antes, com documento com foto e os exames que você já tem.'],
] as const;

export const perguntas = [
  { id: 'agendar', t: 'Agendamento', itens: [
    ['Como marco uma consulta?', 'Pelo WhatsApp, de segunda a sexta, das 8h às 18h. Mensagens fora desse horário são respondidas no próximo dia útil.'],
    ['Não sei qual especialista procurar. O que faço?', 'Marque com a clínica médica. A Dra. Vanessa avalia o caso e, se for preciso, encaminha você para outro médico, da equipe ou de fora dela.'],
    ['Preciso desmarcar. Como faço?', 'Avise pelo WhatsApp assim que souber. Com um dia de antecedência, a recepção consegue oferecer o horário a outra pessoa.'],
  ] },
  { id: 'consulta', t: 'Consulta', itens: [
    ['Quanto tempo dura?', 'A primeira consulta dura cerca de 50 minutos. Os retornos costumam ser mais curtos.'],
    ['O que levo?', 'Documento com foto, exames anteriores e a lista dos remédios que você usa. A página de cada especialidade diz o que mais ajuda.'],
    ['Posso ir com acompanhante?', 'Pode. Se você quiser conversar sozinho com o médico, é só pedir.'],
    ['A clínica atende crianças?', 'Não. Os quatro médicos atendem adultos, a partir de 18 anos.'],
  ] },
  { id: 'exames', t: 'Exames e procedimentos', itens: [
    ['São feitos no mesmo dia?', 'Depende do caso. O médico avalia primeiro e combina a data com você. Alguns exames pedem preparo.'],
    ['Todo procedimento tem risco?', 'Sim. O médico explica os riscos, os cuidados e as outras opções antes, e você decide com calma.'],
    ['Quem explica o resultado?', 'O médico que pediu o exame, em consulta de retorno.'],
  ] },
  { id: 'pagamento', t: 'Pagamento', itens: [
    ['A clínica atende plano de saúde?', 'O atendimento é particular. O recibo serve para pedir reembolso, e quem define se há devolução é o plano.'],
    ['Como sei o valor?', 'A recepção informa o valor da consulta pelo WhatsApp antes de confirmar o horário.'],
  ] },
] as const;
