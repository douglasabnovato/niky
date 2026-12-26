/*
 * app.js · monta o Express com CORS (o front consome /categorias), helmet, JSON e erros padronizados.
 */
const express = require('express')
const helmet = require('helmet')
const cors = require('cors')
const createRouter = require('./routes')
const { HttpError } = require('./lib/errors')
const AlunoService = require('./services/AlunoService')
const TurmaService = require('./services/TurmaService')
const CadastroService = require('./services/CadastroService')

/* Erros do leitor de corpo: a mensagem dele vem em inglês; a resposta usa a daqui, pelo tipo. */
const ERROS_DO_CORPO = {
    'entity.parse.failed': 'JSON inválido.',
    'entity.too.large': 'Corpo da requisição grande demais (máximo de 20 kB).',
    'charset.unsupported': 'Charset não aceito. Use UTF-8.',
    'encoding.unsupported': 'Compressão não aceita. Use gzip, deflate ou br, ou envie sem compressão.'
}

/*
 * Cria a aplicação com os serviços conectados ao banco recebido.
 * As rotas da academia não têm login e guardam endereço, telefone e RG: API_ACADEMIA=desligada as tira do ar.
 */
function createApp(db, { academia = process.env.API_ACADEMIA !== 'desligada' } = {}) {
    const app = express()
    app.disable('x-powered-by')
    app.use(helmet())
    app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }))
    app.use(express.json({ limit: '20kb' }))

    app.get('/health', (req, res) => res.json({ status: 'ok' }))
    app.use(createRouter({
        alunos: new AlunoService(db),
        turmas: new TurmaService(db),
        cadastros: new CadastroService(db),
        academia
    }))

    app.use((req, res) => res.status(404).json({ error: 'Rota não encontrada.' }))
    app.use((error, req, res, next) => {
        if (ERROS_DO_CORPO[error.type]) return res.status(error.status).json({ error: ERROS_DO_CORPO[error.type] })
        if (error instanceof HttpError) return res.status(error.status).json({ error: error.message })
        if (error.status >= 400 && error.status < 500) return res.status(error.status).json({ error: 'Requisição inválida. Confira o endereço, o corpo e os cabeçalhos.' })
        console.error(error)
        res.status(500).json({ error: 'Erro interno.' })
    })
    return app
}

module.exports = { createApp }
/* fim de app.js */
