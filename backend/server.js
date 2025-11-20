const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const WEATHERAPI_KEY = process.env.WEATHERAPI_KEY;

// Middlewares
app.use(cors());
app.use(express.json());

// Função para calcular risco de alagamento baseado na chuva
function calcularRiscoAlagamento(rainVolume) {
  if (!rainVolume || rainVolume === 0) {
    return 'baixo';
  } else if (rainVolume < 5) {
    return 'moderado';
  } else {
    return 'alto';
  }
}

// Rota principal
app.get('/clima', async (req, res) => {
  try {
    const cidade = req.query.cidade || 'Praia Grande,BR';

    if (!WEATHERAPI_KEY) {
      return res.status(500).json({
        erro: 'Chave da API não configurada',
        mensagem: 'Configure a variável WEATHERAPI_KEY no arquivo .env'
      });
    }

    // Chamada à API do WeatherAPI.com
    // Documentação: https://www.weatherapi.com/docs/
    const url = `https://api.weatherapi.com/v1/current.json?key=${WEATHERAPI_KEY}&q=${encodeURIComponent(cidade)}&lang=pt`;

    const response = await axios.get(url);
    const data = response.data;

    // Extrair dados relevantes da API do WeatherAPI.com
    // precip_mm: precipitação em mm (volume de chuva)
    const chuvaUltimaHora = data.current?.precip_mm || 0;
    const temperatura = Math.round(data.current?.temp_c || 0);
    const umidade = data.current?.humidity || 0;
    const descricao = data.current?.condition?.text || 'Sem descrição';
    
    const resultado = {
      cidade: data.location?.name || 'Cidade não identificada',
      pais: data.location?.country || 'País não identificado',
      temperatura: temperatura,
      umidade: umidade,
      chuva_ultima_hora: chuvaUltimaHora,
      risco_alagamento: calcularRiscoAlagamento(chuvaUltimaHora),
      descricao: descricao,
      timestamp: new Date().toISOString()
    };

    res.json(resultado);

  } catch (error) {
    console.error('Erro ao buscar dados do clima:', error.message);

    if (error.response) {
      // Erro da API do WeatherAPI.com
      const status = error.response.status;
      const errorData = error.response.data?.error || {};
      const message = errorData.message || error.response.data?.message || 'Erro ao buscar dados do clima';

      if (status === 404) {
        return res.status(404).json({
          erro: 'Cidade não encontrada',
          mensagem: 'Não foi possível encontrar a cidade especificada. Verifique o nome e tente novamente.'
        });
      } else if (status === 401) {
        return res.status(401).json({
          erro: 'Chave da API inválida',
          mensagem: 'A chave da API do WeatherAPI.com é inválida. Verifique o arquivo .env'
        });
      } else {
        return res.status(status).json({
          erro: 'Erro na API externa',
          mensagem: message
        });
      }
    } else if (error.request) {
      // Erro de conexão
      return res.status(503).json({
        erro: 'Serviço indisponível',
        mensagem: 'Não foi possível conectar à API do WeatherAPI.com. Verifique sua conexão com a internet.'
      });
    } else {
      // Outro tipo de erro
      return res.status(500).json({
        erro: 'Erro interno do servidor',
        mensagem: 'Ocorreu um erro inesperado ao processar a requisição.'
      });
    }
  }
});

// Rota de saúde do servidor
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Acesse http://localhost:${PORT}/clima?cidade=Praia%20Grande,BR`);
});

