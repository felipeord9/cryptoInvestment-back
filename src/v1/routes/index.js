const express = require('express')
const coinMarketCapRoutes = require('./coinMarketRoutes')

function routerApi(app) {
    const router = express.Router()

    app.use('/api/v1/', router)

    router.use('/coinmarketcap', coinMarketCapRoutes)
}

module.exports = routerApi