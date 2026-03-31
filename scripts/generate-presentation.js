const pptxgen = require('pptxgenjs');

const pptx = new pptxgen();

pptx.author = 'OpenAI Codex';
pptx.company = 'OpenAI';
pptx.subject = 'Sistema de Gerenciamento de Clientes para Salao de Beleza';
pptx.title = 'Apresentacao - Sistema de Gerenciamento de Clientes';
pptx.lang = 'pt-BR';
pptx.layout = 'LAYOUT_WIDE';
pptx.theme = {
  headFontFace: 'Aptos Display',
  bodyFontFace: 'Aptos',
  lang: 'pt-BR'
};

const colors = {
  navy: '102033',
  teal: '1D8A8A',
  mint: '1DBF8D',
  sand: 'F5EFE8',
  ink: '23313F',
  muted: '5E6B77',
  white: 'FFFFFF',
  gold: 'E5A93D',
  line: 'D9E2E8'
};

function addHeader(slide, title, subtitle) {
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 0.75,
    fill: { color: colors.navy },
    line: { color: colors.navy }
  });

  slide.addText(title, {
    x: 0.55,
    y: 0.18,
    w: 8.8,
    h: 0.3,
    fontSize: 25,
    bold: true,
    color: colors.white
  });

  if (subtitle) {
    slide.addText(subtitle, {
      x: 9.2,
      y: 0.2,
      w: 3.45,
      h: 0.24,
      align: 'right',
      fontSize: 10,
      color: 'D9E6F2'
    });
  }
}

function addFooter(slide, text = 'Projeto Angular com CRUD local') {
  slide.addText(text, {
    x: 0.5,
    y: 7.02,
    w: 12.3,
    h: 0.2,
    fontSize: 9,
    color: colors.muted,
    align: 'right'
  });
}

function addBulletList(slide, items, x, y, w, h, options = {}) {
  const runs = [];

  items.forEach((item) => {
    runs.push({
      text: item,
      options: { bullet: { indent: 16 } }
    });
  });

  slide.addText(runs, {
    x,
    y,
    w,
    h,
    fontSize: options.fontSize || 20,
    color: options.color || colors.ink,
    breakLine: true,
    paraSpaceAfterPt: 14,
    valign: 'top'
  });
}

function addInfoCard(slide, title, body, x, y, w, h, fill) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: 'FFFFFF' },
    line: { color: colors.line, pt: 1.2 },
    shadow: {
      type: 'outer',
      color: 'B5C3CE',
      blur: 2,
      angle: 45,
      distance: 1,
      opacity: 0.12
    }
  });

  slide.addShape(pptx.ShapeType.rect, {
    x,
    y,
    w,
    h: 0.55,
    fill: { color: fill },
    line: { color: fill }
  });

  slide.addText(title, {
    x: x + 0.22,
    y: y + 0.13,
    w: w - 0.44,
    h: 0.18,
    fontSize: 17,
    bold: true,
    color: colors.white
  });

  slide.addText(body, {
    x: x + 0.22,
    y: y + 0.78,
    w: w - 0.44,
    h: h - 0.98,
    fontSize: 14,
    color: colors.ink,
    valign: 'top'
  });
}

const slide1 = pptx.addSlide();
slide1.background = { color: colors.sand };
slide1.addShape(pptx.ShapeType.rect, {
  x: 0,
  y: 0,
  w: 13.33,
  h: 7.5,
  fill: {
    color: colors.sand,
    transparency: 0
  },
  line: { color: colors.sand }
});
slide1.addShape(pptx.ShapeType.roundRect, {
  x: 0.7,
  y: 0.9,
  w: 4.6,
  h: 5.55,
  fill: { color: colors.navy },
  line: { color: colors.navy }
});
slide1.addText('Sistema de Gerenciamento de Clientes', {
  x: 5.75,
  y: 1.35,
  w: 6.4,
  h: 1.5,
  fontSize: 25,
  bold: true,
  color: colors.navy
});
slide1.addText('Salao de Beleza', {
  x: 5.78,
  y: 2.95,
  w: 3.5,
  h: 0.35,
  fontSize: 20,
  bold: true,
  color: colors.teal
});
slide1.addText('Apresentacao do sistema desenvolvido em Angular com TypeScript e CRUD local para cadastro, edicao, listagem e exclusao de clientes.', {
  x: 5.78,
  y: 3.45,
  w: 6.2,
  h: 1.3,
  fontSize: 16,
  color: colors.ink,
  valign: 'mid'
});
slide1.addText('Aluno: ____________________\nDisciplina: ____________________\nData: ____ / ____ / ______', {
  x: 5.78,
  y: 5.1,
  w: 4.8,
  h: 1.05,
  fontSize: 15,
  color: colors.muted,
  breakLine: true
});
slide1.addText('Projeto 1o Bimestre', {
  x: 1.15,
  y: 3.15,
  w: 3.7,
  h: 0.45,
  align: 'center',
  fontSize: 24,
  bold: true,
  color: colors.white
});
slide1.addText('Angular | TypeScript | HTML | CSS', {
  x: 1.05,
  y: 3.85,
  w: 3.95,
  h: 0.55,
  align: 'center',
  fontSize: 16,
  color: 'D8E7F0'
});

const slide2 = pptx.addSlide();
slide2.background = { color: 'FFFFFF' };
addHeader(slide2, 'Objetivo do Sistema', 'Visao geral');
slide2.addText('Desenvolver um sistema simples para gerenciar clientes de um salao de beleza.', {
  x: 0.7,
  y: 1.15,
  w: 11.6,
  h: 0.6,
  fontSize: 23,
  bold: true,
  color: colors.ink
});
addBulletList(
  slide2,
  [
    'Cadastrar clientes com nome, email, telefone e servico.',
    'Listar os registros em tabela para facilitar a consulta.',
    'Editar dados ja cadastrados diretamente pelo formulario.',
    'Excluir clientes quando necessario.',
    'Aplicar validacao basica de campos obrigatorios.'
  ],
  0.95,
  2.0,
  11.4,
  3.6
);
addFooter(slide2);

const slide3 = pptx.addSlide();
slide3.background = { color: 'FFFFFF' };
addHeader(slide3, 'Tecnologias Utilizadas', 'Ferramentas do projeto');
addInfoCard(slide3, 'Angular', 'Framework utilizado para estruturar a interface e o componente principal da aplicacao.', 0.65, 1.2, 3.95, 1.7, colors.navy);
addInfoCard(slide3, 'TypeScript', 'Linguagem utilizada para modelagem da classe Cliente e implementacao das regras do sistema.', 4.7, 1.2, 3.95, 1.7, colors.teal);
addInfoCard(slide3, 'HTML e CSS', 'Responsaveis pela construcao do formulario, tabela de listagem e visual da tela.', 8.75, 1.2, 3.95, 1.7, colors.mint);
addInfoCard(slide3, 'Service com CRUD', 'O ClienteService simula um banco de dados em memoria com os metodos listar, inserir, alterar e remover.', 0.65, 3.35, 5.95, 1.9, colors.gold);
addInfoCard(slide3, 'Boas praticas', 'Organizacao por model, service e componente, com validacao dos campos obrigatorios e fluxo de edicao.', 6.75, 3.35, 5.95, 1.9, '7A8792');
addFooter(slide3);

const slide4 = pptx.addSlide();
slide4.background = { color: colors.sand };
addHeader(slide4, 'Estrutura do Projeto', 'Arquitetura basica');
addTextBlock(slide4, 'Model', 'Classe Cliente contendo os atributos do sistema: id, nome, email, telefone e servico.', 0.85, 1.4, 3.8, 1.5);
addTextBlock(slide4, 'Service', 'ClienteService com array interno e operacoes de CRUD para simular persistencia de dados.', 0.85, 3.15, 3.8, 1.5);
addTextBlock(slide4, 'Componente', 'Tela principal com formulario para cadastro/edicao e tabela para listagem e exclusao.', 8.55, 1.4, 3.9, 1.5);
addTextBlock(slide4, 'Fluxo', 'O usuario preenche o formulario, aciona o service e a lista e atualizada na mesma tela.', 8.55, 3.15, 3.9, 1.5);
slide4.addShape(pptx.ShapeType.line, {
  x: 4.85,
  y: 2.0,
  w: 3.0,
  h: 0,
  line: { color: colors.teal, pt: 2.2, beginArrowType: 'none', endArrowType: 'triangle' }
});
slide4.addShape(pptx.ShapeType.line, {
  x: 4.85,
  y: 3.75,
  w: 3.0,
  h: 0,
  line: { color: colors.teal, pt: 2.2, beginArrowType: 'none', endArrowType: 'triangle' }
});
slide4.addText('Model + Service alimentam a interface', {
  x: 4.45,
  y: 2.7,
  w: 3.8,
  h: 0.5,
  fontSize: 15,
  bold: true,
  align: 'center',
  color: colors.teal
});
addFooter(slide4);

function addTextBlock(slide, title, body, x, y, w, h) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.05,
    fill: { color: 'FFFFFF' },
    line: { color: colors.line, pt: 1 }
  });
  slide.addText(title, {
    x: x + 0.2,
    y: y + 0.17,
    w: w - 0.4,
    h: 0.24,
    fontSize: 18,
    bold: true,
    color: colors.navy
  });
  slide.addText(body, {
    x: x + 0.2,
    y: y + 0.55,
    w: w - 0.4,
    h: h - 0.65,
    fontSize: 14,
    color: colors.ink,
    valign: 'mid'
  });
}

const slide5 = pptx.addSlide();
slide5.background = { color: 'FFFFFF' };
addHeader(slide5, 'Funcionalidades', 'CRUD implementado');
addInfoCard(slide5, 'Cadastrar', 'Permite inserir um novo cliente apos preencher todos os campos obrigatorios.', 0.7, 1.25, 2.9, 2.05, colors.teal);
addInfoCard(slide5, 'Listar', 'Exibe os clientes cadastrados em uma tabela com visual simples e organizado.', 3.9, 1.25, 2.9, 2.05, colors.navy);
addInfoCard(slide5, 'Editar', 'Carrega os dados selecionados no formulario para atualizacao do registro.', 7.1, 1.25, 2.9, 2.05, colors.mint);
addInfoCard(slide5, 'Excluir', 'Remove o cliente da lista com confirmacao antes da exclusao.', 10.3, 1.25, 2.3, 2.05, colors.gold);
slide5.addText('Destaques do funcionamento', {
  x: 0.8,
  y: 3.85,
  w: 4.5,
  h: 0.35,
  fontSize: 22,
  bold: true,
  color: colors.ink
});
addBulletList(
  slide5,
  [
    'Formulario unico para cadastro e alteracao.',
    'Atualizacao imediata da listagem apos cada acao.',
    'Tratamento de campos obrigatorios antes do envio.',
    'Estrutura simples e adequada para estudo de Angular.'
  ],
  0.95,
  4.35,
  11.1,
  2.0,
  { fontSize: 18 }
);
addFooter(slide5);

const slide6 = pptx.addSlide();
slide6.background = { color: colors.sand };
addHeader(slide6, 'Conclusao', 'Encerramento');
slide6.addText('O projeto atende ao CRUD basico solicitado e demonstra os principais conceitos estudados no bimestre.', {
  x: 0.95,
  y: 1.5,
  w: 11.2,
  h: 0.85,
  fontSize: 24,
  bold: true,
  align: 'center',
  color: colors.navy
});
addBulletList(
  slide6,
  [
    'Uso de Angular com TypeScript em uma aplicacao funcional.',
    'Organizacao do codigo em model, service e componente.',
    'Manipulacao de dados com operacoes de criar, listar, editar e remover.',
    'Interface pronta para apresentacao e demonstracao do sistema.'
  ],
  1.45,
  2.8,
  10.3,
  2.4,
  { fontSize: 20 }
);
slide6.addText('Obrigado!', {
  x: 4.8,
  y: 6.0,
  w: 3.7,
  h: 0.5,
  fontSize: 28,
  bold: true,
  align: 'center',
  color: colors.teal
});
addFooter(slide6, 'Apresentacao pronta para edicao final no PowerPoint');

async function main() {
  await pptx.writeFile({ fileName: 'Apresentacao_Salao_Beleza.pptx' });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
