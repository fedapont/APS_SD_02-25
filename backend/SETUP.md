# Configuração Rápida do Backend

## 1. Instalar Dependências
```bash
npm install
```

## 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na pasta `backend` com o seguinte conteúdo:

```env
WEATHERAPI_KEY=ed3143d6ffe5480b87a230758250911
PORT=3000
```

## 3. Iniciar o Servidor

```bash
npm start
```

Ou para desenvolvimento com auto-reload:

```bash
npm run dev
```

## 4. Testar a API

Abra no navegador ou use curl:

```bash
curl "http://localhost:3000/clima?cidade=Praia%20Grande,BR"
```

Ou acesse: http://localhost:3000/clima?cidade=Praia%20Grande,BR

## API Utilizada

- **WeatherAPI.com**: https://www.weatherapi.com
- **Documentação**: https://www.weatherapi.com/docs/
- **Endpoint usado**: `/v1/current.json`

## Estrutura de Resposta

A API retorna dados no formato:
```json
{
  "cidade": "Praia Grande",
  "pais": "BR",
  "temperatura": 25,
  "umidade": 75,
  "chuva_ultima_hora": 2.5,
  "risco_alagamento": "moderado",
  "descricao": "chuva leve",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Cálculo de Risco de Alagamento

- **Baixo**: Sem chuva ou volume = 0 mm
- **Moderado**: Chuva entre 0 e 5 mm
- **Alto**: Chuva acima de 5 mm


