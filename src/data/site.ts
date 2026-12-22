// Dados e textos da demo. Textos revisados pela Vera (06-revisao-cfm.md): nao mudar o sentido sem passar por ela.
const MSG = 'Oi, Selso! Vi a demo de clínica médica (projeto conceito) no site da Splash e quero um site assim.';
export const WA = `https://wa.me/5551982135882?text=${encodeURIComponent(MSG)}`;
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rua Felipe Camarão, 380, Rio Branco, Porto Alegre, RS');

export const TITULO = 'Clínica médica em Porto Alegre | Dra. Vanessa Kleinert';
export const DESCRICAO = 'Consulta de clínica médica em Porto Alegre com a Dra. Vanessa Kleinert. Atendimento particular, com hora marcada e tempo para conversar.';
export const CRED = 'Dra. Vanessa Kleinert · CRM-RS 00000 · Clínica Médica, RQE 00000';

export const nav = [
  ['#comecar', 'Por onde começar'],
  ['#consulta', 'A consulta'],
  ['#medica', 'A médica'],
  ['#duvidas', 'Dúvidas'],
  ['#onde', 'Onde fica'],
] as const;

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
