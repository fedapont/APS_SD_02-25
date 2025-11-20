# Backend - Monitoramento de Alagamento

API intermediária em Node.js + Express para monitoramento de áreas de alagamento.

## Instalação

1. Instale as dependências:
```bash
npm install
```

2. Crie um arquivo `.env` com:
```env
WEATHERAPI_KEY=sua_chave_api_aqui
PORT=3000
```

3. Obtenha sua chave da API em: https://www.weatherapi.com
   - Ou use a chave fornecida: `ed3143d6ffe5480b87a230758250911`

4. Inicie o servidor:
```bash
npm start
```

## Endpoints

- `GET /clima?cidade=Praia%20Grande,BR` - Busca dados meteorológicos
- `GET /health` - Status do servidor

## Dependências

- express
- axios
- cors
- dotenv

