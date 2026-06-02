# Sistema de Gerenciamento de Eventos

> Projeto Final — Disciplina: Projeto de Banco de Dados  
> Curso: Análise e Desenvolvimento de Sistemas — UNAMA  
> Banco de Dados: MongoDB (NoSQL)

---

## Descrição do Sistema

O **Sistema de Gerenciamento de Eventos** é uma API REST desenvolvida para gerenciar eventos comunitários realizados em bairros, escolas e igrejas de Belém do Pará. O sistema permite o cadastro de eventos, usuários, categorias, locais, inscrições, avaliações, comentários, patrocinadores, organizadores e notificações.

A aplicação foi construída com **Node.js + Express** no backend e **MongoDB** como banco de dados principal, aproveitando a flexibilidade do modelo de documentos para representar entidades com estruturas variadas e relacionamentos dinâmicos.

---

## Tecnologias Utilizadas

| Tecnologia | Versão | Finalidade |
|---|---|---|
| Node.js | 20.x | Runtime do servidor |
| Express | 4.x | Framework HTTP |
| MongoDB | 7.x | Banco de dados NoSQL |
| Mongoose | 8.x | ODM para MongoDB |
| Docker | 24.x | Containerização |
| Docker Compose | 2.x | Orquestração dos serviços |

---

## Estrutura do Projeto

```
eventos-db/
├── docker-compose.yml
├── scripts_mongodb.js      ← Seeds e queries completas
├── README.md
└── src/
    ├── server.js
    ├── routes/
    │   ├── eventos.js
    │   ├── usuarios.js
    │   ├── inscricoes.js
    │   └── ...
    └── models/
        ├── Evento.js
        ├── Usuario.js
        └── ...
```

---

## Como Executar Localmente

### Pré-requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado
- [Node.js 20+](https://nodejs.org/) instalado (se rodar sem Docker)
- [mongosh](https://www.mongodb.com/try/download/shell) instalado (para rodar os scripts)

### Opção 1 — Com Docker (recomendado)

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/eventos-db.git
cd eventos-db

# Suba os containers (MongoDB + API)
docker compose up -d

# Aguarde ~10 segundos e execute os scripts de seed
mongosh mongodb://localhost:27017 < scripts_mongodb.js
```

A API estará disponível em `http://localhost:3000`.  
O MongoDB Compass pode conectar em `mongodb://localhost:27017`.

### Opção 2 — Sem Docker

```bash
# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite .env com sua string de conexão MongoDB

# Execute o servidor
npm start

# Em outro terminal, popule o banco
mongosh < scripts_mongodb.js
```

### docker-compose.yml (referência)

```yaml
version: "3.8"
services:
  mongodb:
    image: mongo:7
    container_name: eventos_mongo
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

  api:
    build: .
    container_name: eventos_api
    ports:
      - "3000:3000"
    environment:
      - MONGO_URI=mongodb://mongodb:27017/eventos_db
    depends_on:
      - mongodb

volumes:
  mongo_data:
```

---

## Coleções e Estrutura dos Documentos

O banco contém **10 coleções** organizadas em dois grupos:

### Coleções principais (core)

#### `eventos`
Entidade central do sistema. Referencia local, categoria e organizador.

```json
{
  "_id": "ObjectId",
  "titulo": "Festa Junina do Bairro Campina",
  "descricao": "A maior festa junina da região...",
  "data_inicio": "ISODate",
  "data_fim": "ISODate",
  "status": "ativo | cancelado | encerrado",
  "capacidade": 500,
  "vagas_disponiveis": 320,
  "categoria_id": "ObjectId → categorias",
  "local_id": "ObjectId → locais",
  "organizador_id": "ObjectId → organizadores",
  "imagem_url": "string",
  "tags": ["cultura", "família", "tradição"],
  "gratuito": true,
  "criado_em": "ISODate"
}
```

#### `usuarios`
Cadastro de todos os usuários do sistema, com perfil definindo permissões.

```json
{
  "_id": "ObjectId",
  "nome": "Ana Silva",
  "email": "ana.silva@email.com",
  "senha_hash": "$2b$10$...",
  "telefone": "91999990001",
  "perfil": "participante | organizador | admin",
  "foto_url": "string",
  "criado_em": "ISODate",
  "ativo": true
}
```

#### `comentarios`
Feedbacks textuais por evento. Usado nos pipelines de interação.

```json
{
  "_id": "ObjectId",
  "evento_id": "ObjectId → eventos",
  "usuario_id": "ObjectId → usuarios",
  "texto": "Evento incrível!",
  "criado_em": "ISODate",
  "editado": false,
  "curtidas": 12
}
```

#### `categorias`
Classifica os eventos. Exemplos: Cultural, Esportivo, Educacional, Religioso.

```json
{
  "_id": "ObjectId",
  "nome": "Cultural",
  "descricao": "Eventos de arte, música e cultura popular",
  "icone": "🎨",
  "cor_hex": "#FF6B6B",
  "ativo": true
}
```

#### `inscricoes`
Controla a participação de usuários em eventos. Base para agregar contagem de participantes.

```json
{
  "_id": "ObjectId",
  "evento_id": "ObjectId → eventos",
  "usuario_id": "ObjectId → usuarios",
  "data_inscricao": "ISODate",
  "status": "confirmado | cancelado | lista_espera",
  "presenca_confirmada": false,
  "qr_code": "string"
}
```

---

### Coleções de suporte

#### `locais`
Representa os locais dos eventos com sub-documento de endereço embutido.

```json
{
  "_id": "ObjectId",
  "nome": "Praça da República",
  "endereco": {
    "rua": "Praça da República",
    "numero": "s/n",
    "bairro": "Campina",
    "cidade": "Belém",
    "estado": "PA",
    "cep": "66017-090"
  },
  "coordenadas": { "lat": -1.4554, "lng": -48.5044 },
  "capacidade_max": 5000,
  "tipo": "externo | interno | virtual",
  "fotos": ["url1", "url2"],
  "ativo": true
}
```

#### `organizadores`
Perfil estendido para usuários com perfil `organizador`.

```json
{
  "_id": "ObjectId",
  "usuario_id": "ObjectId → usuarios",
  "nome_organizacao": "Associação Cultural Belém",
  "cnpj": "12.345.678/0001-90",
  "contato": {
    "email": "contato@acbelem.org.br",
    "telefone": "91988880001",
    "site": "https://acbelem.org.br"
  },
  "verificado": true,
  "total_eventos": 15
}
```

#### `avaliacoes`
Notas de 1 a 5 por evento, com subdivisão por aspectos. Usado na agregação de médias.

```json
{
  "_id": "ObjectId",
  "evento_id": "ObjectId → eventos",
  "usuario_id": "ObjectId → usuarios",
  "nota": 4.5,
  "aspectos": {
    "organizacao": 5,
    "local": 4,
    "conteudo": 5
  },
  "comentario": "Excelente evento!",
  "criado_em": "ISODate"
}
```

#### `patrocinadores`
Empresas que patrocinam eventos. Usa array de referências para múltiplos eventos.

```json
{
  "_id": "ObjectId",
  "nome": "Banco da Amazônia",
  "logo_url": "string",
  "eventos_patrocinados": ["ObjectId", "ObjectId"],
  "nivel": "ouro | prata | bronze",
  "contato": { "email": "string", "telefone": "string" },
  "ativo": true
}
```

#### `notificacoes`
Mensagens enviadas ao usuário sobre eventos de seu interesse.

```json
{
  "_id": "ObjectId",
  "usuario_id": "ObjectId → usuarios",
  "tipo": "inscricao | lembrete | cancelamento",
  "titulo": "Evento em 24 horas!",
  "mensagem": "string",
  "lida": false,
  "criado_em": "ISODate",
  "evento_id": "ObjectId → eventos"
}
```

---

## Justificativa das Decisões de Modelagem

### Referências vs. Embedding

O MongoDB permite duas estratégias para relacionar dados: **embedding** (embutir o documento filho dentro do pai) e **referências** (armazenar apenas o `ObjectId` e buscar com `$lookup`).

**Referências foram usadas para entidades independentes com ciclo de vida próprio.** `eventos` referencia `locais`, `categorias` e `organizadores` via `ObjectId` porque essas entidades existem de forma autônoma, são atualizadas com frequência e são compartilhadas entre múltiplos eventos. Atualizar o nome de um local, por exemplo, não exige modificar todos os eventos que o utilizam.

**Embedding foi usado para dados fortemente acoplados ao documento pai.** O campo `endereco` dentro de `locais` é um sub-documento embutido porque endereço nunca é consultado isoladamente — ele sempre aparece junto com o local. Esse padrão também demonstra o requisito de *consulta com campos aninhados* (`"endereco.bairro": "Campina"`).

Da mesma forma, `aspectos` dentro de `avaliacoes` é embutido pois organização, local e conteúdo são sempre consultados e exibidos juntos.

### Array de referências em `patrocinadores`

O campo `eventos_patrocinados` armazena um array de `ObjectId`. Essa abordagem é adequada porque um patrocinador normalmente apoia poucos eventos por vez, mantendo o array em tamanho controlado. Evita a necessidade de uma coleção intermediária de junção, que seria mais adequada em bancos relacionais.

### Soft Delete em `usuarios`

Em vez de remover fisicamente um usuário, utilizamos `ativo: false`. Isso preserva o histórico de inscrições, comentários e avaliações associados ao usuário, garantindo a integridade dos relatórios e pipelines de agregação.

### Por que MongoDB e não um banco relacional?

O sistema de eventos tem requisitos naturalmente adequados ao modelo de documentos:

- **Eventos têm estruturas variadas.** Um evento esportivo pode ter campos como `equipes` e `placar`, enquanto um workshop tem `carga_horaria` e `material_necessario`. No MongoDB, cada documento pode ter seu próprio conjunto de campos sem exigir migrações de schema.
- **Tags e arrays são cidadãos de primeira classe.** O campo `tags` em `eventos` e `eventos_patrocinados` em `patrocinadores` são arrays nativos, consultáveis com operadores como `$in` e `$push` sem tabelas associativas.
- **Leituras desnormalizadas são mais comuns que joins.** A tela de um evento exibe título, local, categoria e organizador juntos. Embedding parcial reduz o número de `$lookup` nas queries mais frequentes.

---

## Consultas Implementadas

Todas as consultas estão documentadas e comentadas em `scripts_mongodb.js`.

| # | Tipo | Descrição |
|---|---|---|
| 2.1 | Simples | Buscar eventos por status |
| 2.2 | Operadores | Eventos por capacidade e intervalo de datas |
| 2.3 | AND múltiplo | Eventos gratuitos, ativos e com vagas |
| 2.4 | Campo aninhado | Locais por bairro; avaliações por aspecto |
| 2.5 | Array (`$in`) | Eventos por tag |
| 2.6 | Projeção + sort | Listagem ordenada por data |

## Pipelines de Agregação Implementados

| # | Pipeline | Operadores usados |
|---|---|---|
| 5.1 | Participantes por evento | `$match`, `$group`, `$lookup`, `$unwind`, `$project`, `$sort` |
| 5.2 | Média de notas por categoria | `$lookup` duplo, `$group`, `$avg`, `$round` |
| 5.3 | Eventos com mais comentários | `$group`, `$lookup`, `$unwind`, `$sort` |
| 5.4 | Relatório consolidado | `$lookup` com pipeline interno, `$size`, expressões aritméticas |

---

## Integrantes da Equipe

| Nome | Matrícula |
|---|---|
| ... | ... |
| ... | ... |
| ... | ... |

---

*Universidade da Amazônia — UNAMA, Belém/PA — 2025*
