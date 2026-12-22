// Dados e textos da demo. Textos revisados pela Vera (06-revisao-cfm.md): nao mudar o sentido sem passar por ela.
const MSG = 'Oi, Selso! Vi a demo de clínica médica (projeto conceito) no site da Splash e quero um site assim.';
export const WA = `https://wa.me/5551982135882?text=${encodeURIComponent(MSG)}`;
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rua Felipe Camarão, 380, Rio Branco, Porto Alegre, RS');

// WhatsApp da Splash com a mensagem de cada pagina (05b-design-institucional.md, secao 3)
export const waPag = (nome: string) =>
  `https://wa.me/5551982135882?text=${encodeURIComponent(`Oi, Selso! Vi a página '${nome}' da demo de clínica médica da Splash e quero um site assim.`)}`;

export const TITULO = 'Clínica médica em Porto Alegre | Dra. Vanessa Kleinert';
export const DESCRICAO = 'Consulta de clínica médica em Porto Alegre com a Dra. Vanessa Kleinert. Atendimento particular, com hora marcada e tempo para conversar.';
export const CRED = 'Dra. Vanessa Kleinert · CRM-RS 00000 · Clínica Médica, RQE 00000';

// As 6 paginas internas (a home e a 7a). Ordem = ordem do menu.
export type Pagina = { slug: string; href: string; nome: string; menu: string; titulo: string; desc: string };
export const paginas: Pagina[] = [
  { slug: 'quando-procurar', href: '/quando-procurar', nome: 'Quando procurar', menu: 'Quando procurar', titulo: 'Quando procurar a clínica médica', desc: 'Motivos comuns de consulta de clínica médica em Porto Alegre e sinais de que é hora de procurar um pronto atendimento.' },
  { slug: 'consulta', href: '/consulta', nome: 'A consulta', menu: 'A consulta', titulo: 'Como é a consulta de clínica médica', desc: 'Veja como funciona a consulta com a Dra. Vanessa Kleinert: conversa, exame físico, exames se precisar e o que levar.' },
  { slug: 'exames-e-documentos', href: '/exames-e-documentos', nome: 'Exames e documentos', menu: 'Exames', titulo: 'Exames, receitas e recibos', desc: 'Como funcionam exames, receitas, atestados, recibo e reembolso no Consultório Kleinert, em Porto Alegre.' },
  { slug: 'medica', href: '/medica', nome: 'A médica', menu: 'A médica', titulo: 'Dra. Vanessa Kleinert · Clínica Médica, RQE 00000', desc: 'Dra. Vanessa Kleinert, CRM-RS 00000, Clínica Médica, RQE 00000. Formação e forma de atender.' },
  { slug: 'duvidas', href: '/duvidas', nome: 'Dúvidas', menu: 'Dúvidas', titulo: 'Dúvidas sobre a consulta', desc: 'Respostas sobre agendamento, consulta, exames, pagamento e privacidade no Consultório Kleinert.' },
  { slug: 'contato', href: '/contato', nome: 'Contato', menu: 'Contato', titulo: 'Contato e como chegar', desc: 'Endereço, horário e como agendar no Consultório Kleinert, em Porto Alegre. WhatsApp para marcar a consulta.' },
];
export const pag = (slug: string) => paginas.find((p) => p.slug === slug)!;

// Cartao "Proximo" (fluxo de leitura): quem vem depois e a frase aprovada
export const proximo: Record<string, { slug: string; nome: string; frase: string } | null> = {
  'quando-procurar': { slug: 'consulta', nome: 'A consulta', frase: ': veja o que acontece, passo a passo.' },
  consulta: { slug: 'exames-e-documentos', nome: 'Exames e documentos', frase: ': como funcionam exames, receitas e recibos.' },
  'exames-e-documentos': { slug: 'medica', nome: 'A médica', frase: ': conheça a Dra. Vanessa.' },
  medica: { slug: 'duvidas', nome: 'Dúvidas', frase: ': respostas para o que mais perguntam antes de agendar.' },
  duvidas: { slug: 'contato', nome: 'Contato e onde fica', frase: '.' },
  contato: null,
};

// o menu: 6 paginas
export const nav = paginas.map((p) => [p.href, p.menu] as const);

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

export const duvidas = [
  ['Preciso levar exames para a primeira consulta?', 'Não é obrigatório. Se tiver exames anteriores, leve. A médica decide na consulta se precisa de outros.'],
  ['A clínica médica serve para qualquer problema?', 'Serve para avaliar o quadro como um todo. Quando o caso pede um especialista, você recebe o encaminhamento.'],
  ['Atendem crianças?', 'O atendimento é de adultos. Para crianças, a indicação é o pediatra.'],
  ['Quanto custa a consulta?', 'Os valores não são divulgados no site. Pergunte pelo WhatsApp na hora de agendar.'],
  ['Atendem por plano de saúde?', 'O atendimento é particular. O consultório fornece recibo. Se o seu plano tem reembolso, quem define se há devolução e como pedir é o plano: confirme com ele antes de agendar.'],
  ['Quanto tempo dura a consulta?', 'O tempo é pensado para conversa, exame e explicação. A duração exata é informada na hora de agendar.'],
] as const;

// palavras da peca 3D (so palavras, sem alerta)
export const queixas = ['cansaço', 'pressão', 'exames', 'receita', 'dor de cabeça'];

// Frases com o dado que depende do cliente real: na demo, nunca colchete (Vera V11)
export const INFO_REAL = 'Informação do projeto real';
