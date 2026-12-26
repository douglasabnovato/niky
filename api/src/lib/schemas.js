/*
 * schemas.js · contratos de entrada (item 3) validados com zod.
 */
const { z } = require('zod')

/* Mensagens do zod em português: sem isto, tipo errado ou campo ausente responde em inglês. */
z.config(z.locales.pt())

/* Data que existe no calendário: 2000-02-31 é recusada. */
const date = z.iso.date('use uma data que exista, no formato AAAA-MM-DD')

/* Nascimento não pode ser depois de hoje (dia de Brasília). */
const hoje = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date())
const nascimento = date.refine((d) => d <= hoje(), 'a data de nascimento não pode ser no futuro')

const aluno = z.object({
    codigo_matricula: z.string().trim().min(1).max(20),
    data_matricula: date,
    nome: z.string().trim().min(2).max(120),
    endereco: z.string().trim().min(3).max(200),
    telefone: z.string().trim().min(8).max(20),
    data_nascimento: nascimento,
    altura_m: z.number().min(0.5).max(2.6),
    peso_kg: z.number().min(10).max(400)
})

const instrutor = z.object({
    rg: z.string().trim().min(5).max(20),
    nome: z.string().trim().min(2).max(120),
    data_nascimento: nascimento,
    titulacao: z.string().trim().min(2).max(120),
    telefones: z.array(z.string().trim().min(8).max(20)).min(1, 'informe ao menos um telefone')
})

const turmaBase = z.object({
    atividade_id: z.number().int().positive(),
    instrutor_id: z.number().int().positive(),
    monitor_aluno_id: z.number().int().positive().nullable(),
    capacidade_maxima: z.number().int().positive(),
    horario: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'use HH:MM'),
    duracao_minutos: z.number().int().min(10).max(300),
    data_inicial: date,
    data_final: date
})

/* O valor padrão fica só no cadastro: no PATCH, ele apagaria o monitor sempre que o campo não viesse. */
const turmaNova = turmaBase.extend({ monitor_aluno_id: turmaBase.shape.monitor_aluno_id.default(null) })
const turma = turmaNova.refine((t) => t.data_final >= t.data_inicial, { message: 'data_final deve ser igual ou posterior a data_inicial', path: ['data_final'] })

module.exports = {
    aluno,
    alunoParcial: aluno.partial(),
    atividade: z.object({ nome: z.string().trim().min(2).max(60) }),
    instrutor,
    turma,
    turmaParcial: turmaBase.partial(),
    matricula: z.object({ aluno_id: z.number().int().positive() }),
    /* Paginação: sem os limites, -1 devolvia todos os alunos e 1.5 derrubava a consulta. */
    paginacao: z.object({
        limit: z.coerce.number().int().min(1).max(100).default(50),
        offset: z.coerce.number().int().min(0).default(0)
    }),
    presenca: z.object({ data_aula: date, presente: z.boolean() })
}
/* fim de schemas.js */
