/**
 * Script simples para testar a API do backend
 * Execute: node test-api.js
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testHealth() {
  try {
    console.log('🔍 Testando /health...');
    const response = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check:', response.data);
    return true;
  } catch (error) {
    console.error('❌ Health check falhou:', error.message);
    return false;
  }
}

async function testClima(cidade = 'Praia Grande,BR') {
  try {
    console.log(`🔍 Testando /clima com cidade: ${cidade}...`);
    const response = await axios.get(`${BASE_URL}/clima`, {
      params: { cidade }
    });
    console.log('✅ Dados do clima:');
    console.log(JSON.stringify(response.data, null, 2));
    return true;
  } catch (error) {
    if (error.response) {
      console.error('❌ Erro na API:', error.response.status, error.response.data);
    } else {
      console.error('❌ Erro de conexão:', error.message);
    }
    return false;
  }
}

async function testCidadeInvalida() {
  try {
    console.log('🔍 Testando cidade inválida...');
    const response = await axios.get(`${BASE_URL}/clima`, {
      params: { cidade: 'CidadeInexistente123,XX' }
    });
    console.log('⚠️ Cidade inválida retornou dados (inesperado):', response.data);
    return false;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.log('✅ Erro 404 esperado para cidade inválida');
      return true;
    } else {
      console.error('❌ Erro inesperado:', error.message);
      return false;
    }
  }
}

async function runTests() {
  console.log('🚀 Iniciando testes da API...\n');
  
  const healthOk = await testHealth();
  console.log('');
  
  if (!healthOk) {
    console.log('❌ Servidor não está rodando. Inicie o servidor primeiro: npm start');
    process.exit(1);
  }
  
  const climaOk = await testClima();
  console.log('');
  
  await testClima('São Paulo,BR');
  console.log('');
  
  await testCidadeInvalida();
  console.log('');
  
  console.log('✅ Testes concluídos!');
}

// Executar testes
runTests().catch(console.error);


