const express = require('express')
const axios = require('axios');
const { config } = require("../../config/config");
const { models } = require('../../libs/sequelize')
const router = express.Router()

router.get('/', async (req, res, next) => {
    try {
        // permite recibir start/limit desde querystring
        const { start = 1 } = req.query;
        console.log('entra a la ruta principal')
        
        const response = await axios.get('https://sandbox-api.coinmarketcap.com/v1/cryptocurrency/listings/latest', {
            headers: {
                'X-CMC_PRO_API_KEY': config.cmcApi,
            },
            /* params: { 
                start
            } */
        });

        const data = response.data.data.map(coin => ({
          id: coin.id,
          name: coin.name,
          symbol: coin.symbol,
          rank: coin.cmc_rank,
          price: coin.quote.USD.price,
          volume_24h: coin.quote.USD.volume_24h,
          percent_change_24h: coin.quote.USD.percent_change_24h,
          last_updated: coin.quote.USD.last_updated,
        }));

        // 🔹 2. Guardar en la BD
        for (let item of data) {

          const { id, name, symbol, price, volume_24h, percent_change_24h } = item;

          // 2.1 Buscar o crear crypto
          const [crypto] = await models.Crypto.findOrCreate({
            where: { symbol }, // clave para evitar duplicados
            defaults: { id, name, symbol }
          });

          // 2.2 Insertar precio
          await models.Price.create({
            price,
            volume_24h,
            percent_change_24h,
            timestamp: new Date(),
            cryptoId: crypto.id,
          });
        }

        // devuelve la data al cliente
        res.status(200).json({
          message: 'OK',
          data
        });
    } catch(error) {
        console.error('Error en /api/cmc:', error.message);
        // si la API devolvió un error con status, reenviarlo
        if (error.response) {
        return res.status(error.response.status).json({ error: error.response.data });
        }
        next(error);
    }
})

// endpoint para consultar las monedas especificas
router.get('/quotes', async (req, res, next) => {
  try {
    const { symbol, id } = req.query;
    if (!symbol && !id) return res.status(400).json({ error: 'Provide symbol or id' });

    const params = symbol ? { symbol } : { id };
    const response = await axios.get(`https://sandbox-api.coinmarketcap.com/v1/cryptocurrency/listings/latest`, {
      headers: { 
        'X-CMC_PRO_API_KEY': config.cmcApi,
    },
      params
    });

    res.status(200).json({
      message: 'OK',
      data: response.data
    });
  } catch (error) {
    console.error('Error en /api/cmc/quotes:', error.message);
    if (error.response) return res.status(error.response.status).json({ error: error.response.data });
    next(error);
  }
});


module.exports = router