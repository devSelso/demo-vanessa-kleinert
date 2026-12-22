// Dados e textos do site do Consultório Kleinert. Textos revisados pela Vera (06-revisao-cfm.md): nao mudar o sentido sem passar por ela.
const MSG = "Oi, Selso! Vi o site institucional de clínica médica da Splash e quero um site assim.";
export const WA = `https://wa.me/5551982135882?text=${encodeURIComponent(MSG)}`;

export const ENDERECO = 'Rua Felipe Camarão, 380, sala 904, 9º andar, bairro Rio Branco, Porto Alegre, RS. CEP 90035-140.';
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rua Felipe Camarão, 380, Rio Branco, Porto Alegre, RS, 90035-140');

// WhatsApp da Splash com a mensagem de cada pagina (05c-institucional-ampliado.md, secao 6)
export const waPag = (nome: string) =>
  `https://wa.me/5551982135882?text=${encodeURIComponent(`Oi, Selso! Vi a página '${nome}' do site institucional de clínica médica da Splash e quero um site assim.`)}`;

export const TITULO = 'Clínica médica em Porto Alegre | Dra. Vanessa Kleinert';
export const DESCRICAO = 'Consulta de clínica médica em Porto Alegre com a Dra. Vanessa Kleinert. Atendimento particular, com hora marcada e tempo para conversar.';
export const CRED = 'Dra. Vanessa Kleinert · CRM-RS 104385 · Clínica Médica, RQE 71204';

// Paginas internas. Ordem = ordem do menu. "privacidade" fica so no rodape.
export type Pagina = { slug: string; href: string; nome: string; menu: string; titulo: string; desc: string; noMenu?: boolean };
export const paginas: Pagina[] = [
  { slug: 'quando-procurar', href: '/quando-procurar', nome: 'Quando procurar', menu: 'Quando procurar', titulo: 'Quando procurar a clínica médica', desc: 'Motivos de consulta de clínica médica em Porto Alegre e acompanhamento de pressão, diabetes, colesterol e tireoide.' },
  { slug: 'consulta', href: '/consulta', nome: 'A consulta', menu: 'A consulta', titulo: 'Como é a consulta de clínica médica', desc: 'Como funciona a consulta com a Dra. Vanessa Kleinert: primeira consulta, retorno, o que levar e como é o consultório.' },
  { slug: 'check-up', href: '/check-up', nome: 'Check-up e prevenção', menu: 'Check-up', titulo: 'Check-up e prevenção em Porto Alegre', desc: 'O que costuma ser conversado em um check-up por faixa etária, como agendar e o que levar. Informação geral, sem substituir consulta.' },
  { slug: 'medica', href: '/medica', nome: 'A médica', menu: 'A médica', titulo: 'Dra. Vanessa Kleinert · Clínica Médica, RQE 71204', desc: 'Dra. Vanessa Kleinert, CRM-RS 104385, Clínica Médica, RQE 71204. Formação, trajetória e forma de atender em Porto Alegre.' },
  { slug: 'exames-e-documentos', href: '/exames-e-documentos', nome: 'Exames e documentos', menu: 'Exames', titulo: 'Exames, receitas e recibos', desc: 'Como funcionam exames, receitas, atestados, recibo, reembolso e prontuário no Consultório Kleinert, em Porto Alegre.' },
  { slug: 'conteudos', href: '/conteudos', nome: 'Conteúdos', menu: 'Conteúdos', titulo: 'Orientações gerais de saúde', desc: 'Textos curtos da Dra. Vanessa Kleinert: preparo para a consulta, pressão em casa e sono. Informação geral.' },
  { slug: 'duvidas', href: '/duvidas', nome: 'Dúvidas', menu: 'Dúvidas', titulo: 'Dúvidas sobre a consulta', desc: '33 respostas sobre agendamento, consulta, exames, check-up, pagamento, acesso e privacidade no Consultório Kleinert.' },
  { slug: 'contato', href: '/contato', nome: 'Contato', menu: 'Contato', titulo: 'Contato e como chegar', desc: 'Endereço, horário, estacionamento, acessibilidade e como agendar no Consultório Kleinert, em Porto Alegre.' },
  { slug: 'privacidade', href: '/privacidade', nome: 'Privacidade', menu: 'Privacidade', noMenu: true, titulo: 'Política de privacidade', desc: 'Como o Consultório Kleinert trata dados pessoais e de saúde, por quanto tempo guarda e quais são os seus direitos (LGPD).' },
];
export const pag = (slug: string) => paginas.find((p) => p.slug === slug)!;

// Cartao "Proximo" (fluxo de leitura): quem vem depois e a frase aprovada
export const proximo: Record<string, { slug: string; nome: string; frase: string } | null> = {
  'quando-procurar': { slug: 'consulta', nome: 'A consulta', frase: ': veja o que acontece, passo a passo.' },
  consulta: { slug: 'check-up', nome: 'Check-up e prevenção', frase: ': o que se conversa em cada faixa etária.' },
  'check-up': { slug: 'exames-e-documentos', nome: 'Exames e documentos', frase: ': como funcionam exames, receitas e recibos.' },
  'exames-e-documentos': { slug: 'medica', nome: 'A médica', frase: ': conheça a Dra. Vanessa.' },
  medica: { slug: 'conteudos', nome: 'Conteúdos', frase: ': orientações gerais, em português.' },
  conteudos: { slug: 'duvidas', nome: 'Dúvidas', frase: ': respostas para o que mais perguntam antes de agendar.' },
  duvidas: { slug: 'contato', nome: 'Contato e onde fica', frase: '.' },
  contato: null,
  privacidade: null,
};

// o menu: paginas de conteudo (sem a de privacidade)
export const nav = paginas.filter((p) => !p.noMenu).map((p) => [p.href, p.menu] as const);

export const motivos = [
  ['Sintoma sem endereço', 'Você sente algo e não sabe se é caso de cardiologista, endocrinologista ou outro. A consulta ajuda a organizar isso.'],
  ['Avaliação geral', 'Conversa sobre o seu momento, histórico e hábitos, com exame físico e solicitação de exames quando fizerem sentido.'],
  ['Acompanhamento', 'Pressão, glicose, colesterol e outras condições crônicas, com retornos combinados conforme o seu caso.'],
  ['Exames na mão', 'Você trouxe resultados e quer entender o que eles dizem junto com a sua história.'],
  ['Receitas e documentos', 'Renovação de receitas, atestados e encaminhamentos, depois de avaliação médica.'],
  ['Segunda opinião', 'Você já passou por outros médicos e quer rever o conjunto com calma.'],
] as const;

export const passos = [
  ['Conversa', 'A Dra. Vanessa ouve sua história: o que sente, desde quando, o que já tentou e que remédios usa.'],
  ['Exame físico', 'Medida de pressão, ausculta e o exame que fizer sentido para o motivo da consulta.'],
  ['Exames, se precisar', 'Só quando ajudam a esclarecer o caso. Nem toda consulta termina com pedido de exame.'],
  ['Combinado final', 'Você sai entendendo o que foi encontrado e quais são os próximos passos, inclusive um encaminhamento, se for o caso.'],
] as const;

// 3 perguntas da home (as 33 ficam em /duvidas)
export const duvidas = [
  ['Preciso levar exames para a primeira consulta?', 'Não é obrigatório. Se tiver exames anteriores, leve. A médica decide na consulta se precisa de outros.'],
  ['A clínica médica serve para qualquer problema?', 'Serve para avaliar o quadro como um todo. Quando o caso pede um especialista, você recebe o encaminhamento.'],
  ['Atendem crianças?', 'O atendimento é de adultos. Para crianças, a indicação é o pediatra.'],
] as const;

const reembolso = 'O atendimento é particular. O consultório fornece recibo. Se o seu plano tem reembolso, quem define se há devolução e como pedir é o plano: confirme com ele antes de agendar.';
// As 33 perguntas, por assunto. A resposta pode ter <a> (renderizada com set:html).
export type Faq = { id: string; t: string; itens: [string, string][] };
export const faq: Faq[] = [
  { id: 'agendar', t: 'Agendar', itens: [
    ['Como eu agendo?', 'Pelo WhatsApp. Basta dizer que você quer uma consulta. A secretária responde em horário comercial com os horários disponíveis.'],
    ['Quanto tempo leva para conseguir horário?', 'Depende da agenda. Ao chamar, você recebe as datas livres e escolhe a que funcionar.'],
    ['Posso remarcar ou cancelar?', 'Pode. Avise pelo WhatsApp com pelo menos 24 horas de antecedência, para outra pessoa poder usar o horário.'],
    ['E se eu me atrasar?', 'Avise pelo WhatsApp. Dependendo da agenda do dia, a consulta é feita no tempo que sobrar ou remarcada.'],
    ['Posso agendar para outra pessoa?', 'Pode, para um adulto que vá comparecer. A consulta é com quem está sendo atendido, e a secretária confirma os dados com ele no dia.'],
    ['Atendem crianças?', 'O atendimento é de adultos. Para crianças, a indicação é o pediatra.'],
  ] },
  { id: 'a-consulta', t: 'A consulta', itens: [
    ['A clínica médica serve para qualquer problema?', 'Serve para avaliar o quadro como um todo. Quando o caso pede um especialista, você recebe o encaminhamento.'],
    ['Quanto tempo dura a consulta?', 'A primeira consulta leva cerca de 50 minutos e o retorno, cerca de 30. O tempo pode variar conforme o seu caso.'],
    ['Posso ir acompanhado?', 'Pode. Uma pessoa pode entrar com você. Avise ao agendar.'],
    ['Preciso de jejum?', 'Para a consulta, não. Se a médica pedir exames de sangue, ela explica o preparo de cada um.'],
    ['Atende por vídeo?', 'O atendimento é presencial, com hora marcada.'],
    ['Posso gravar a consulta?', 'Se você quiser gravar, avise antes. A médica combina com você como fazer.'],
    ['A médica explica o que vai fazer no exame físico?', 'Sim. Antes de cada etapa, ela diz o que vai fazer e por quê. Se você preferir não fazer algo, é só dizer.'],
  ] },
  { id: 'exames-e-receitas', t: 'Exames e receitas', itens: [
    ['Preciso levar exames para a primeira consulta?', 'Não é obrigatório. Se tiver exames anteriores, leve. A médica decide na consulta se precisa de outros.'],
    ['Posso pedir uma receita sem consulta?', 'A receita é emitida depois de avaliação médica, quando a médica entender que faz sentido para o seu caso. Ela não é emitida por mensagem.'],
    ['Posso mandar meus exames pelo WhatsApp antes?', 'Prefira levar na consulta. Dados de saúde são sensíveis e a conversa de agendamento serve só para marcar o horário.'],
    ['Onde faço os exames que a médica pedir?', 'No laboratório ou na clínica que você preferir. O consultório não indica um único lugar.'],
    ['Quanto tempo o resultado de um exame leva?', 'Depende do exame e do laboratório. Quem faz o exame informa o prazo.'],
    ['A médica entrega atestado?', 'Entrega depois de avaliação médica, quando fizer sentido para o seu caso.'],
  ] },
  { id: 'check-up-e-acompanhamento', t: 'Check-up e acompanhamento', itens: [
    ['O que é um check-up?', 'É uma consulta para olhar o conjunto da sua saúde: conversa, exame físico e, quando fizer sentido, exames. O que entra depende da sua idade, do seu histórico e dos seus hábitos.'],
    ['Preciso fazer check-up todo ano?', 'A periodicidade é definida pela médica, conforme o seu caso. Não existe uma regra única para todas as pessoas.'],
    ['Quais exames fazem parte do check-up?', 'Não há uma lista fixa. A médica decide quais exames pedir depois de conversar e examinar você.'],
    ['A Dra. Vanessa acompanha pressão alta, diabetes, colesterol e tireoide?', 'Sim. O acompanhamento é feito em consulta de clínica médica, com retornos e exames combinados conforme o seu caso. Quando o caso pede um especialista, a médica indica.'],
    ['Com que frequência são os retornos?', 'A médica combina na consulta. Nem toda condição pede retorno no mesmo intervalo.'],
  ] },
  { id: 'pagamento', t: 'Pagamento', itens: [
    ['Quanto custa a consulta?', 'Os valores não são divulgados no site. Pergunte pelo WhatsApp na hora de agendar.'],
    ['Quais formas de pagamento o consultório aceita?', 'Pix, cartão de débito e cartão de crédito, no dia da consulta. Dinheiro também.'],
    ['Atendem por plano de saúde?', reembolso],
    ['O recibo vale para o imposto de renda?', 'O recibo traz os dados do atendimento. Como declarar é com o seu contador ou com a Receita Federal.'],
  ] },
  { id: 'chegar-ao-consultorio', t: 'Chegar ao consultório', itens: [
    ['Tem estacionamento?', 'O prédio tem estacionamento pago no subsolo, com vagas rotativas. Há também estacionamentos pagos nas ruas próximas.'],
    ['O consultório tem acessibilidade?', 'Sim: elevador, rampa na entrada, porta ampla e banheiro adaptado.'],
    ['Como chego de ônibus ou aplicativo?', 'Há paradas de ônibus próximas, e o endereço funciona em qualquer aplicativo de transporte. Veja detalhes em <a href="/contato">Contato</a>.'],
  ] },
  { id: 'privacidade', t: 'Privacidade', itens: [
    ['O que o site faz com os meus dados?', 'Este site não usa cookies. Não há formulário e o site não coleta dados de saúde. Ao clicar no WhatsApp, você fala com a Splash Sistemas, que criou este site, e a conversa segue a política do WhatsApp. Não envie exames, fotos nem a descrição de sintomas por lá.'],
    ['Por quanto tempo guardam a minha conversa e o meu prontuário?', 'A conversa feita pelo WhatsApp deste site é guardada pela Splash por até 12 meses após o último contato. O prontuário é guardado pelo prazo exigido por lei. Mais detalhes na <a href="/privacidade">política de privacidade</a>.'],
  ] },
];
export const semTags = (s: string) => s.replace(/<[^>]+>/g, '');

// Artigos da pagina Conteudos
export const artigos = [
  { id: 'preparo', titulo: 'Como se preparar para a consulta', data: '2026-11-10', dataTxt: '10 de novembro de 2026', min: 3 },
  { id: 'pressao', titulo: 'Medir a pressão em casa: orientações gerais', data: '2026-11-24', dataTxt: '24 de novembro de 2026', min: 4 },
  { id: 'sono', titulo: 'Sono e rotina: o que vale conversar na consulta', data: '2026-12-08', dataTxt: '8 de dezembro de 2026', min: 3 },
] as const;

// palavras da peca 3D (so palavras, sem alerta)
export const queixas = ['cansaço', 'pressão', 'exames', 'receita', 'dor de cabeça'];

// Dados estruturados (Physician e MedicalClinic) para a home e o Contato
export const clinicaLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MedicalClinic',
      '@id': '#consultorio',
      name: 'Consultório Kleinert',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rua Felipe Camarão, 380, sala 904, 9º andar',
        addressLocality: 'Porto Alegre',
        addressRegion: 'RS',
        postalCode: '90035-140',
        addressCountry: 'BR',
      },
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
      ],
    },
    {
      '@type': 'Physician',
      name: 'Dra. Vanessa Kleinert',
      address: { '@type': 'PostalAddress', streetAddress: 'Rua Felipe Camarão, 380, sala 904, 9º andar', addressLocality: 'Porto Alegre', addressRegion: 'RS', postalCode: '90035-140', addressCountry: 'BR' },
      worksFor: { '@id': '#consultorio' },
    },
  ],
};
