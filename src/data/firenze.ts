// Clínica Firenze: clinica, equipe e historia FICTICIOS, criados pela Splash (pedido do Selso, 26/12/2026).
// Regras do CFM: sem promessa de resultado, sem superlativo, CRM/RQE sem destaque, diretor tecnico no rodape.
export const NOME = 'Clínica Firenze';
export const TITULO = 'Clínica Firenze | Clínica médica, cardiologia, dermatologia e ortopedia em Porto Alegre';
export const DESC = 'Clínica particular no bairro Rio Branco, em Porto Alegre, desde 1994. Clínica médica, cardiologia, dermatologia e ortopedia no mesmo endereço.';
const msg = 'Oi, Selso! Vi o site da Clínica Firenze, modelo da Splash, e quero um site assim.';
export const WA = `https://wa.me/5551982135882?text=${encodeURIComponent(msg)}`;
export const RUA = 'Rua Felipe Camarão, 380, Rio Branco, Porto Alegre';
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rua Felipe Camarão, 380, Rio Branco, Porto Alegre, RS');

export const menu = [
  ['/#historia', 'História'],
  ['/#especialidades', 'Especialidades'],
  ['/equipe', 'Equipe'],
  ['/duvidas', 'Dúvidas'],
  ['/contato', 'Contato'],
] as const;

// porta = onde fica a passagem para a proxima cena, em fracao da foto [x, y, largura, altura]
export const cenas = [
  { id: 'fachada', nome: 'Fachada', porta: [.705, .565, .085, .225], alt: 'Fachada da Clínica Firenze, prédio de dois andares em concreto e madeira', t: '', d: '' },
  { id: 'recepcao', nome: 'Recepção', porta: [.425, .39, .06, .13], alt: 'Recepção com balcão de madeira, plantas e luz do sol no piso de pedra', t: 'Recepção', d: 'Você chega e diz o seu nome. A equipe já está com o seu horário e avisa o médico.' },
  { id: 'espera', nome: 'Sala de espera', porta: [.005, .16, .07, .65], alt: 'Sala de espera com poltronas, cortinas de linho e uma oliveira junto à janela', t: 'Sala de espera', d: 'Poltronas separadas, luz natural e poucos pacientes por horário.' },
  { id: 'corredor', nome: 'Corredor', porta: [.33, .4, .03, .17], alt: 'Corredor claro com portas de madeira', t: 'Quatro consultórios', d: 'Uma sala para cada especialidade, no mesmo andar e sem degraus.' },
  { id: 'sala', nome: 'Consultório', porta: [0.5, 0.5, 0.1, 0.2], alt: 'Consultório com mesa de madeira, cadeiras e janela ampla', t: 'A consulta', d: 'Porta fechada e tempo para conversar. A primeira consulta dura cerca de 50 minutos.' },
];

export const historia = [
  { ano: '1994', img: 'casa94', alt: 'Fotografia antiga da casa branca, com porta azul e vasos na entrada', t: 'Uma casa e um médico', d: 'O cardiologista Olavo Brandt Santos abre a clínica em uma casa do bairro Rio Branco. O nome vem de Florença, a cidade da avó dele.' },
  { ano: '2008', img: 'sala08', alt: 'Sala antiga de parede verde, com mesa de madeira perto da janela', t: 'Os exames na mesma casa', d: 'Uma sala nova passa a receber o eletrocardiograma, o Holter e o MAPA. O paciente não precisa mais ir a outro endereço para fazê-los.' },
  { ano: '2018', img: 'jardim', alt: 'Entrada da casa reformada, com paredes brancas e portas claras', t: 'Chegam outras especialidades', d: 'A dermatologista Lívia Brandt Santos, filha do Dr. Olavo, e a médica clínica Vanessa Kleinert começam a atender na clínica.' },
  { ano: '2023', img: 'sede', alt: 'Prédio atual da clínica, em concreto e madeira', t: 'O prédio novo', d: 'A clínica muda para a sede atual, na mesma rua, com sala de procedimentos. O ortopedista Henrique Vasconi completa a equipe.' },
];

export const especialidades = [
  { id: 'clinica', url: '/clinica-medica', nome: 'Clínica médica', medico: 'Dra. Vanessa Kleinert', img: 'sala2', alt: 'Sala de atendimento com mesa de madeira, cadeiras e janelas altas', d: 'Olha a saúde do adulto como um todo e acompanha o paciente ao longo dos anos.', itens: ['Consulta e avaliação geral', 'Check-up conforme idade e histórico', 'Acompanhamento de pressão, diabetes e colesterol', 'Leitura de exames e encaminhamento'] },
  { id: 'cardio', url: '/cardiologia', nome: 'Cardiologia', medico: 'Dr. Olavo Brandt Santos', img: 'sala3', alt: 'Sala de atendimento clara, com mesa e armário de madeira', d: 'Avalia o coração e a circulação, com exames feitos na própria clínica.', itens: ['Eletrocardiograma', 'Holter de 24 horas', 'MAPA, a medida da pressão por 24 horas', 'Avaliação cardiológica antes de cirurgia'] },
  { id: 'dermato', url: '/dermatologia', nome: 'Dermatologia', medico: 'Dra. Lívia Brandt Santos', img: 'proced', alt: 'Sala de procedimentos com maca e armários de madeira', d: 'Cuida da pele, do cabelo e das unhas, da consulta ao pequeno procedimento.', itens: ['Exame de pintas com dermatoscópio', 'Biópsia de pele', 'Crioterapia', 'Retirada de lesões, quando indicada'] },
  { id: 'orto', url: '/ortopedia', nome: 'Ortopedia e traumatologia', medico: 'Dr. Henrique Vasconi', img: 'proced2', alt: 'Sala de avaliação com maca, pia e armários de madeira', d: 'Avalia dores e lesões em ossos, músculos e articulações.', itens: ['Avaliação de joelho, ombro e coluna', 'Lesões do esporte', 'Infiltração articular, quando indicada', 'Imobilização'] },
];

export const equipe = [
  { id: 'olavo', nome: 'Dr. Olavo Brandt Santos', esp: 'Cardiologia', reg: 'Médico, CRM-RS 104112, RQE 71033', d: 'Fundou a clínica em 1994 e é o diretor técnico.' },
  { id: 'vanessa', nome: 'Dra. Vanessa Kleinert', esp: 'Clínica médica', reg: 'Médica, CRM-RS 104385, RQE 71204', d: 'Trabalhou em enfermaria hospitalar antes de entrar na equipe, em 2018.' },
  { id: 'livia', nome: 'Dra. Lívia Brandt Santos', esp: 'Dermatologia', reg: 'Médica, CRM-RS 104618, RQE 71390', d: 'Atende consultas e faz os pequenos procedimentos de pele desde 2018.' },
  { id: 'henrique', nome: 'Dr. Henrique Vasconi', esp: 'Ortopedia e traumatologia', reg: 'Médico, CRM-RS 104507, RQE 71285', d: 'Entrou na equipe em 2023, com a mudança para o prédio novo.' },
];

export const visita = [
  ['Endereço', 'Rua Felipe Camarão, 380, bairro Rio Branco, Porto Alegre, RS'],
  ['Horário', 'Segunda a sexta, das 8h às 18h, com hora marcada'],
  ['Atendimento', 'Particular, com recibo para pedir reembolso ao plano, se ele oferecer'],
  ['Estacionamento', 'Pago, ao lado do prédio'],
  ['Acessibilidade', 'Rampa na entrada, elevador e banheiro adaptado'],
] as const;

export const duvidas = [
  ['Não sei qual especialista procurar. O que faço?', 'Marque com a clínica médica. A Dra. Vanessa avalia o caso e, se for preciso, encaminha para outro médico da equipe ou de fora dela.'],
  ['Os exames e procedimentos são feitos no mesmo dia?', 'Depende do caso. O médico avalia primeiro e combina a data com você. Alguns pedem preparo.'],
  ['A clínica atende plano de saúde?', 'O atendimento é particular. O recibo serve para pedir reembolso, e quem define se há devolução é o plano.'],
  ['O que levo na primeira consulta?', 'Documento com foto, exames anteriores e a lista dos remédios que você usa.'],
] as const;

export const clinicaLd = {
  '@context': 'https://schema.org', '@type': 'MedicalClinic', name: NOME, foundingDate: '1994',
  medicalSpecialty: ['PrimaryCare', 'Cardiovascular', 'Dermatology', 'Musculoskeletal'],
  address: { '@type': 'PostalAddress', streetAddress: 'Rua Felipe Camarão, 380', addressLocality: 'Porto Alegre', addressRegion: 'RS', postalCode: '90035-140', addressCountry: 'BR' },
  openingHours: 'Mo-Fr 08:00-18:00',
};
