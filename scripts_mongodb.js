// =============================================================
//  SISTEMA DE GERENCIAMENTO DE EVENTOS — MongoDB Scripts
//  Disciplina: Projeto de Banco de Dados — UNAMA
// =============================================================
//  Execute no mongosh:  load("scripts_mongodb.js")
//  ou cole cada seção diretamente no MongoDB Compass / mongosh
// =============================================================

use("eventos_db");

// ─────────────────────────────────────────────
//  SEÇÃO 1 — INSERÇÃO DE DADOS (CREATE)
// ─────────────────────────────────────────────

// ── 1.1 Categorias ──────────────────────────
db.categorias.insertMany([
  {
    _id: ObjectId("aaa000000000000000000001"),
    nome: "Cultural",
    descricao: "Eventos de arte, música e cultura popular",
    icone: "🎨",
    cor_hex: "#FF6B6B",
    ativo: true
  },
  {
    _id: ObjectId("aaa000000000000000000002"),
    nome: "Esportivo",
    descricao: "Competições, torneios e atividades físicas",
    icone: "⚽",
    cor_hex: "#4CAF50",
    ativo: true
  },
  {
    _id: ObjectId("aaa000000000000000000003"),
    nome: "Educacional",
    descricao: "Palestras, workshops e cursos comunitários",
    icone: "📚",
    cor_hex: "#2196F3",
    ativo: true
  },
  {
    _id: ObjectId("aaa000000000000000000004"),
    nome: "Religioso",
    descricao: "Celebrações e festividades religiosas",
    icone: "🙏",
    cor_hex: "#9C27B0",
    ativo: true
  }
]);

// ── 1.2 Locais ──────────────────────────────
db.locais.insertMany([
  {
    _id: ObjectId("bbb000000000000000000001"),
    nome: "Praça da República",
    endereco: {
      rua: "Praça da República",
      numero: "s/n",
      bairro: "Campina",
      cidade: "Belém",
      estado: "PA",
      cep: "66017-090"
    },
    coordenadas: { lat: -1.4554, lng: -48.5044 },
    capacidade_max: 5000,
    tipo: "externo",
    fotos: ["https://exemplo.com/praca1.jpg"],
    ativo: true
  },
  {
    _id: ObjectId("bbb000000000000000000002"),
    nome: "Escola Municipal João Paulo II",
    endereco: {
      rua: "Av. Almirante Barroso",
      numero: "1234",
      bairro: "Marco",
      cidade: "Belém",
      estado: "PA",
      cep: "66093-020"
    },
    coordenadas: { lat: -1.4270, lng: -48.4710 },
    capacidade_max: 300,
    tipo: "interno",
    fotos: ["https://exemplo.com/escola1.jpg"],
    ativo: true
  },
  {
    _id: ObjectId("bbb000000000000000000003"),
    nome: "Ginásio do Mangueirão",
    endereco: {
      rua: "Av. Augusto Montenegro",
      numero: "s/n",
      bairro: "Mangueirão",
      cidade: "Belém",
      estado: "PA",
      cep: "66640-000"
    },
    coordenadas: { lat: -1.3940, lng: -48.4560 },
    capacidade_max: 10000,
    tipo: "interno",
    fotos: ["https://exemplo.com/ginasio1.jpg"],
    ativo: true
  }
]);

// ── 1.3 Usuários ────────────────────────────
db.usuarios.insertMany([
  {
    _id: ObjectId("ccc000000000000000000001"),
    nome: "Ana Silva",
    email: "ana.silva@email.com",
    senha_hash: "$2b$10$xJwL5v8Kp3mNqR2sT4uVOeG9YhBdCfEiAjKlMnOpQrStUvWxYzAb",
    telefone: "91999990001",
    perfil: "participante",
    foto_url: "https://exemplo.com/fotos/ana.jpg",
    criado_em: new Date("2024-01-15"),
    ativo: true
  },
  {
    _id: ObjectId("ccc000000000000000000002"),
    nome: "Carlos Mendes",
    email: "carlos.mendes@email.com",
    senha_hash: "$2b$10$aAbBcCdDeEfFgGhHiIjJkKlLmMnNoOpPqQrRsStTuUvVwWxXyYzZ",
    telefone: "91999990002",
    perfil: "organizador",
    foto_url: "https://exemplo.com/fotos/carlos.jpg",
    criado_em: new Date("2023-08-20"),
    ativo: true
  },
  {
    _id: ObjectId("ccc000000000000000000003"),
    nome: "Beatriz Costa",
    email: "beatriz.costa@email.com",
    senha_hash: "$2b$10$zZyYxXwWvVuUtTsSnNmMlLkKjJiIhHgGfFeEdDcCbBaA0011223344",
    telefone: "91999990003",
    perfil: "participante",
    foto_url: null,
    criado_em: new Date("2024-03-10"),
    ativo: true
  },
  {
    _id: ObjectId("ccc000000000000000000004"),
    nome: "Diego Farias",
    email: "diego.farias@email.com",
    senha_hash: "$2b$10$11223344556677889900aabbccddeeff00112233445566778899aabb",
    telefone: "91999990004",
    perfil: "organizador",
    foto_url: "https://exemplo.com/fotos/diego.jpg",
    criado_em: new Date("2023-05-01"),
    ativo: false
  },
  {
    _id: ObjectId("ccc000000000000000000005"),
    nome: "Fernanda Lima",
    email: "fernanda.lima@email.com",
    senha_hash: "$2b$10$aabbccddeeff00112233445566778899aabbccddeeff001122334455",
    telefone: "91999990005",
    perfil: "admin",
    foto_url: "https://exemplo.com/fotos/fernanda.jpg",
    criado_em: new Date("2023-01-01"),
    ativo: true
  }
]);

// ── 1.4 Organizadores ───────────────────────
db.organizadores.insertMany([
  {
    _id: ObjectId("ddd000000000000000000001"),
    usuario_id: ObjectId("ccc000000000000000000002"),
    nome_organizacao: "Associação Cultural Belém",
    cnpj: "12.345.678/0001-90",
    contato: {
      email: "contato@acbelem.org.br",
      telefone: "91988880001",
      site: "https://acbelem.org.br"
    },
    verificado: true,
    total_eventos: 15
  },
  {
    _id: ObjectId("ddd000000000000000000002"),
    usuario_id: ObjectId("ccc000000000000000000004"),
    nome_organizacao: "Instituto Esporte & Vida",
    cnpj: "98.765.432/0001-10",
    contato: {
      email: "contato@esportevida.org",
      telefone: "91988880002",
      site: null
    },
    verificado: false,
    total_eventos: 3
  }
]);

// ── 1.5 Patrocinadores ──────────────────────
db.patrocinadores.insertMany([
  {
    _id: ObjectId("eee000000000000000000001"),
    nome: "Banco da Amazônia",
    logo_url: "https://exemplo.com/logos/basa.png",
    eventos_patrocinados: [
      ObjectId("fff000000000000000000001"),
      ObjectId("fff000000000000000000002")
    ],
    nivel: "ouro",
    contato: { email: "marketing@basa.com.br", telefone: "9134780000" },
    ativo: true
  },
  {
    _id: ObjectId("eee000000000000000000002"),
    nome: "Supermercado Líder",
    logo_url: "https://exemplo.com/logos/lider.png",
    eventos_patrocinados: [ObjectId("fff000000000000000000001")],
    nivel: "prata",
    contato: { email: "mkt@lider.com.br", telefone: "9130000000" },
    ativo: true
  }
]);

// ── 1.6 Eventos ─────────────────────────────
db.eventos.insertMany([
  {
    _id: ObjectId("fff000000000000000000001"),
    titulo: "Festa Junina do Bairro Campina",
    descricao: "A maior festa junina da região, com quadrilha, comidas típicas e shows.",
    data_inicio: new Date("2025-06-14T18:00:00"),
    data_fim: new Date("2025-06-14T23:00:00"),
    status: "ativo",
    capacidade: 500,
    vagas_disponiveis: 320,
    categoria_id: ObjectId("aaa000000000000000000001"),
    local_id: ObjectId("bbb000000000000000000001"),
    organizador_id: ObjectId("ddd000000000000000000001"),
    imagem_url: "https://exemplo.com/eventos/junina.jpg",
    tags: ["cultura", "família", "tradição", "dança"],
    gratuito: true,
    criado_em: new Date("2025-04-01")
  },
  {
    _id: ObjectId("fff000000000000000000002"),
    titulo: "Workshop de Programação para Jovens",
    descricao: "Introdução à lógica de programação para jovens de 14 a 18 anos.",
    data_inicio: new Date("2025-07-05T09:00:00"),
    data_fim: new Date("2025-07-05T17:00:00"),
    status: "ativo",
    capacidade: 50,
    vagas_disponiveis: 12,
    categoria_id: ObjectId("aaa000000000000000000003"),
    local_id: ObjectId("bbb000000000000000000002"),
    organizador_id: ObjectId("ddd000000000000000000001"),
    imagem_url: "https://exemplo.com/eventos/workshop.jpg",
    tags: ["tecnologia", "educação", "jovens"],
    gratuito: true,
    criado_em: new Date("2025-05-10")
  },
  {
    _id: ObjectId("fff000000000000000000003"),
    titulo: "Torneio de Futsal Comunitário",
    descricao: "Campeonato aberto com equipes de todos os bairros.",
    data_inicio: new Date("2025-08-10T08:00:00"),
    data_fim: new Date("2025-08-10T18:00:00"),
    status: "ativo",
    capacidade: 300,
    vagas_disponiveis: 0,
    categoria_id: ObjectId("aaa000000000000000000002"),
    local_id: ObjectId("bbb000000000000000000003"),
    organizador_id: ObjectId("ddd000000000000000000002"),
    imagem_url: "https://exemplo.com/eventos/futsal.jpg",
    tags: ["esporte", "futsal", "comunidade"],
    gratuito: false,
    criado_em: new Date("2025-06-01")
  },
  {
    _id: ObjectId("fff000000000000000000004"),
    titulo: "Missa de Nossa Senhora de Nazaré",
    descricao: "Celebração especial em homenagem à padroeira do Pará.",
    data_inicio: new Date("2025-10-12T10:00:00"),
    data_fim: new Date("2025-10-12T12:00:00"),
    status: "ativo",
    capacidade: 2000,
    vagas_disponiveis: 1800,
    categoria_id: ObjectId("aaa000000000000000000004"),
    local_id: ObjectId("bbb000000000000000000001"),
    organizador_id: ObjectId("ddd000000000000000000001"),
    imagem_url: "https://exemplo.com/eventos/nazare.jpg",
    tags: ["religioso", "nazaré", "fé"],
    gratuito: true,
    criado_em: new Date("2025-07-01")
  }
]);

// ── 1.7 Inscrições ──────────────────────────
db.inscricoes.insertMany([
  {
    _id: ObjectId("ggg000000000000000000001"),
    evento_id: ObjectId("fff000000000000000000001"),
    usuario_id: ObjectId("ccc000000000000000000001"),
    data_inscricao: new Date("2025-04-10"),
    status: "confirmado",
    presenca_confirmada: true,
    qr_code: "QR_ANA_JUNINA_2025"
  },
  {
    _id: ObjectId("ggg000000000000000000002"),
    evento_id: ObjectId("fff000000000000000000001"),
    usuario_id: ObjectId("ccc000000000000000000003"),
    data_inscricao: new Date("2025-04-12"),
    status: "confirmado",
    presenca_confirmada: false,
    qr_code: "QR_BEATRIZ_JUNINA_2025"
  },
  {
    _id: ObjectId("ggg000000000000000000003"),
    evento_id: ObjectId("fff000000000000000000002"),
    usuario_id: ObjectId("ccc000000000000000000001"),
    data_inscricao: new Date("2025-05-20"),
    status: "confirmado",
    presenca_confirmada: false,
    qr_code: "QR_ANA_WORKSHOP_2025"
  },
  {
    _id: ObjectId("ggg000000000000000000004"),
    evento_id: ObjectId("fff000000000000000000003"),
    usuario_id: ObjectId("ccc000000000000000000003"),
    data_inscricao: new Date("2025-06-10"),
    status: "cancelado",
    presenca_confirmada: false,
    qr_code: null
  }
]);

// ── 1.8 Avaliações ──────────────────────────
db.avaliacoes.insertMany([
  {
    _id: ObjectId("hhh000000000000000000001"),
    evento_id: ObjectId("fff000000000000000000001"),
    usuario_id: ObjectId("ccc000000000000000000001"),
    nota: 5,
    aspectos: { organizacao: 5, local: 4, conteudo: 5 },
    comentario: "Perfeito, nota 10!",
    criado_em: new Date("2025-06-15")
  },
  {
    _id: ObjectId("hhh000000000000000000002"),
    evento_id: ObjectId("fff000000000000000000001"),
    usuario_id: ObjectId("ccc000000000000000000003"),
    nota: 4,
    aspectos: { organizacao: 4, local: 4, conteudo: 4 },
    comentario: "Muito bom, poderia ter mais banheiros.",
    criado_em: new Date("2025-06-15")
  },
  {
    _id: ObjectId("hhh000000000000000000003"),
    evento_id: ObjectId("fff000000000000000000002"),
    usuario_id: ObjectId("ccc000000000000000000001"),
    nota: 5,
    aspectos: { organizacao: 5, local: 5, conteudo: 5 },
    comentario: "Excelente workshop, recomendo!",
    criado_em: new Date("2025-07-06")
  }
]);

// ── 1.9 Comentários ─────────────────────────
db.comentarios.insertMany([
  {
    _id: ObjectId("iii000000000000000000001"),
    evento_id: ObjectId("fff000000000000000000001"),
    usuario_id: ObjectId("ccc000000000000000000001"),
    texto: "Mal posso esperar pela Festa Junina! 🎉",
    criado_em: new Date("2025-04-15"),
    editado: false,
    curtidas: 12
  },
  {
    _id: ObjectId("iii000000000000000000002"),
    evento_id: ObjectId("fff000000000000000000001"),
    usuario_id: ObjectId("ccc000000000000000000003"),
    texto: "Vai ter canjica? Adorei o evento do ano passado!",
    criado_em: new Date("2025-04-20"),
    editado: false,
    curtidas: 8
  },
  {
    _id: ObjectId("iii000000000000000000003"),
    evento_id: ObjectId("fff000000000000000000002"),
    usuario_id: ObjectId("ccc000000000000000000001"),
    texto: "Workshop incrível! Aprendi muito sobre algoritmos.",
    criado_em: new Date("2025-07-05"),
    editado: false,
    curtidas: 5
  },
  {
    _id: ObjectId("iii000000000000000000004"),
    evento_id: ObjectId("fff000000000000000000003"),
    usuario_id: ObjectId("ccc000000000000000000003"),
    texto: "Torneio muito bem organizado!",
    criado_em: new Date("2025-08-10"),
    editado: true,
    curtidas: 3
  }
]);

// ── 1.10 Notificações ───────────────────────
db.notificacoes.insertMany([
  {
    _id: ObjectId("jjj000000000000000000001"),
    usuario_id: ObjectId("ccc000000000000000000001"),
    tipo: "inscricao",
    titulo: "Inscrição confirmada!",
    mensagem: "Sua inscrição na Festa Junina do Bairro Campina foi confirmada.",
    lida: true,
    criado_em: new Date("2025-04-10"),
    evento_id: ObjectId("fff000000000000000000001")
  },
  {
    _id: ObjectId("jjj000000000000000000002"),
    usuario_id: ObjectId("ccc000000000000000000001"),
    tipo: "lembrete",
    titulo: "Evento em 24 horas!",
    mensagem: "Lembre-se: a Festa Junina começa amanhã às 18h.",
    lida: false,
    criado_em: new Date("2025-06-13"),
    evento_id: ObjectId("fff000000000000000000001")
  },
  {
    _id: ObjectId("jjj000000000000000000003"),
    usuario_id: ObjectId("ccc000000000000000000003"),
    tipo: "cancelamento",
    titulo: "Inscrição cancelada",
    mensagem: "Sua inscrição no Torneio de Futsal foi cancelada com sucesso.",
    lida: false,
    criado_em: new Date("2025-06-11"),
    evento_id: ObjectId("fff000000000000000000003")
  }
]);

print("✅ SEÇÃO 1 — Dados inseridos com sucesso!");


// ─────────────────────────────────────────────
//  SEÇÃO 2 — LEITURA (READ / CONSULTAS)
// ─────────────────────────────────────────────

// ── 2.1 Consulta Simples: buscar por um campo ──
print("\n📌 2.1 — Todos os eventos com status 'ativo':");
db.eventos.find({ status: "ativo" }).pretty();

// ── 2.2 Consulta com Operadores de Comparação ──
print("\n📌 2.2 — Eventos com capacidade maior que 200 vagas:");
db.eventos.find({ capacidade: { $gt: 200 } }).pretty();

print("\n📌 2.2b — Eventos entre duas datas:");
db.eventos.find({
  data_inicio: {
    $gte: new Date("2025-06-01"),
    $lte: new Date("2025-08-31")
  }
}).pretty();

// ── 2.3 Consulta com Múltiplas Condições (AND) ──
print("\n📌 2.3 — Eventos gratuitos E ativos E com vagas disponíveis:");
db.eventos.find({
  $and: [
    { status: "ativo" },
    { gratuito: true },
    { vagas_disponiveis: { $gt: 0 } }
  ]
}).pretty();

// ── 2.4 Consulta com Campos Aninhados ──────────
print("\n📌 2.4 — Locais no bairro Campina:");
db.locais.find({ "endereco.bairro": "Campina" }).pretty();

print("\n📌 2.4b — Avaliações com nota de organização >= 4:");
db.avaliacoes.find({ "aspectos.organizacao": { $gte: 4 } }).pretty();

// ── 2.5 Consulta com Array ($in) ───────────────
print("\n📌 2.5 — Eventos que contenham a tag 'família' ou 'educação':");
db.eventos.find({
  tags: { $in: ["família", "educação"] }
}).pretty();

// ── 2.6 Consulta com Projeção (só campos úteis) ─
print("\n📌 2.6 — Listagem de eventos (apenas título, data e status):");
db.eventos.find(
  {},
  { titulo: 1, data_inicio: 1, status: 1, _id: 0 }
).sort({ data_inicio: 1 });

print("✅ SEÇÃO 2 — Consultas executadas!");


// ─────────────────────────────────────────────
//  SEÇÃO 3 — ATUALIZAÇÃO (UPDATE)
// ─────────────────────────────────────────────

// ── 3.1 Atualizar um campo simples ─────────────
print("\n📌 3.1 — Reduzir vagas ao confirmar nova inscrição:");
db.eventos.updateOne(
  { _id: ObjectId("fff000000000000000000001") },
  { $inc: { vagas_disponiveis: -1 } }
);

// ── 3.2 Atualizar status do evento ─────────────
print("\n📌 3.2 — Encerrar evento após sua realização:");
db.eventos.updateOne(
  { _id: ObjectId("fff000000000000000000001") },
  { $set: { status: "encerrado" } }
);

// ── 3.3 Atualizar campo aninhado ───────────────
print("\n📌 3.3 — Atualizar site do organizador:");
db.organizadores.updateOne(
  { _id: ObjectId("ddd000000000000000000002") },
  { $set: { "contato.site": "https://esportevida.org" } }
);

// ── 3.4 Adicionar item a array ──────────────────
print("\n📌 3.4 — Adicionar nova tag ao evento:");
db.eventos.updateOne(
  { _id: ObjectId("fff000000000000000000002") },
  { $push: { tags: "programação" } }
);

// ── 3.5 Marcar notificação como lida ──────────
print("\n📌 3.5 — Marcar todas as notificações de um usuário como lidas:");
db.notificacoes.updateMany(
  { usuario_id: ObjectId("ccc000000000000000000001"), lida: false },
  { $set: { lida: true } }
);

print("✅ SEÇÃO 3 — Atualizações executadas!");


// ─────────────────────────────────────────────
//  SEÇÃO 4 — EXCLUSÃO (DELETE)
// ─────────────────────────────────────────────

// ── 4.1 Deletar inscrição cancelada ────────────
print("\n📌 4.1 — Remover inscrição cancelada:");
db.inscricoes.deleteOne({
  _id: ObjectId("ggg000000000000000000004")
});

// ── 4.2 Deletar comentários de evento encerrado ─
print("\n📌 4.2 — Remover todos os comentários de um evento específico:");
db.comentarios.deleteMany({
  evento_id: ObjectId("fff000000000000000000004")
});

// ── 4.3 Desativar usuário (soft delete) ─────────
print("\n📌 4.3 — Desativar usuário (soft delete, sem remover dados):");
db.usuarios.updateOne(
  { _id: ObjectId("ccc000000000000000000004") },
  { $set: { ativo: false } }
);

print("✅ SEÇÃO 4 — Exclusões executadas!");


// ─────────────────────────────────────────────
//  SEÇÃO 5 — PIPELINES DE AGREGAÇÃO
// ─────────────────────────────────────────────

// ── 5.1 Número de participantes por evento ──────
print("\n📊 5.1 — Participantes confirmados por evento:");
db.inscricoes.aggregate([
  // Filtra apenas inscrições confirmadas
  { $match: { status: "confirmado" } },

  // Agrupa por evento e conta participantes
  {
    $group: {
      _id: "$evento_id",
      total_participantes: { $sum: 1 },
      com_presenca: {
        $sum: { $cond: ["$presenca_confirmada", 1, 0] }
      }
    }
  },

  // Busca os dados do evento
  {
    $lookup: {
      from: "eventos",
      localField: "_id",
      foreignField: "_id",
      as: "evento"
    }
  },

  // Desfaz o array gerado pelo $lookup
  { $unwind: "$evento" },

  // Projeta apenas os campos relevantes
  {
    $project: {
      _id: 0,
      evento: "$evento.titulo",
      total_participantes: 1,
      com_presenca: 1
    }
  },

  // Ordena do mais concorrido ao menos
  { $sort: { total_participantes: -1 } }
]);

// ── 5.2 Média de avaliações por categoria ───────
print("\n📊 5.2 — Média de notas por categoria de evento:");
db.avaliacoes.aggregate([
  // Busca os dados do evento avaliado
  {
    $lookup: {
      from: "eventos",
      localField: "evento_id",
      foreignField: "_id",
      as: "evento"
    }
  },
  { $unwind: "$evento" },

  // Busca a categoria do evento
  {
    $lookup: {
      from: "categorias",
      localField: "evento.categoria_id",
      foreignField: "_id",
      as: "categoria"
    }
  },
  { $unwind: "$categoria" },

  // Agrupa por categoria e calcula médias
  {
    $group: {
      _id: "$categoria.nome",
      media_geral: { $avg: "$nota" },
      media_organizacao: { $avg: "$aspectos.organizacao" },
      media_local: { $avg: "$aspectos.local" },
      media_conteudo: { $avg: "$aspectos.conteudo" },
      total_avaliacoes: { $sum: 1 }
    }
  },

  // Arredonda as médias para 2 casas decimais
  {
    $project: {
      _id: 0,
      categoria: "$_id",
      media_geral: { $round: ["$media_geral", 2] },
      media_organizacao: { $round: ["$media_organizacao", 2] },
      media_local: { $round: ["$media_local", 2] },
      media_conteudo: { $round: ["$media_conteudo", 2] },
      total_avaliacoes: 1
    }
  },

  { $sort: { media_geral: -1 } }
]);

// ── 5.3 Eventos com mais comentários ────────────
print("\n📊 5.3 — Eventos ranqueados por número de comentários:");
db.comentarios.aggregate([
  // Agrupa por evento
  {
    $group: {
      _id: "$evento_id",
      total_comentarios: { $sum: 1 },
      total_curtidas: { $sum: "$curtidas" }
    }
  },

  // Busca informações do evento
  {
    $lookup: {
      from: "eventos",
      localField: "_id",
      foreignField: "_id",
      as: "evento"
    }
  },
  { $unwind: "$evento" },

  // Busca a categoria do evento
  {
    $lookup: {
      from: "categorias",
      localField: "evento.categoria_id",
      foreignField: "_id",
      as: "categoria"
    }
  },
  { $unwind: "$categoria" },

  {
    $project: {
      _id: 0,
      titulo: "$evento.titulo",
      categoria: "$categoria.nome",
      total_comentarios: 1,
      total_curtidas: 1
    }
  },

  { $sort: { total_comentarios: -1 } }
]);

// ── 5.4 Relatório geral de eventos ──────────────
print("\n📊 5.4 — Relatório consolidado: eventos com inscrições e avaliações:");
db.eventos.aggregate([
  { $match: { status: { $in: ["ativo", "encerrado"] } } },

  // Traz inscrições confirmadas
  {
    $lookup: {
      from: "inscricoes",
      let: { ev_id: "$_id" },
      pipeline: [
        { $match: { $expr: { $and: [
          { $eq: ["$evento_id", "$$ev_id"] },
          { $eq: ["$status", "confirmado"] }
        ]}}}
      ],
      as: "inscricoes"
    }
  },

  // Traz avaliações
  {
    $lookup: {
      from: "avaliacoes",
      localField: "_id",
      foreignField: "evento_id",
      as: "avaliacoes"
    }
  },

  // Traz categoria
  {
    $lookup: {
      from: "categorias",
      localField: "categoria_id",
      foreignField: "_id",
      as: "categoria"
    }
  },
  { $unwind: "$categoria" },

  {
    $project: {
      titulo: 1,
      status: 1,
      categoria: "$categoria.nome",
      capacidade: 1,
      vagas_disponiveis: 1,
      total_inscritos: { $size: "$inscricoes" },
      total_avaliacoes: { $size: "$avaliacoes" },
      media_nota: { $round: [{ $avg: "$avaliacoes.nota" }, 2] },
      taxa_ocupacao: {
        $round: [{
          $multiply: [{
            $divide: [
              { $subtract: ["$capacidade", "$vagas_disponiveis"] },
              "$capacidade"
            ]
          }, 100]
        }, 1]
      }
    }
  },

  { $sort: { total_inscritos: -1 } }
]);

print("✅ SEÇÃO 5 — Pipelines de agregação executados!");
print("\n🎉 Script completo executado com sucesso!");
