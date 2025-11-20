# Arquitetura do Sistema - Monitoramento de Alagamento

## 📐 Visão Geral da Arquitetura

```
┌─────────────────┐         HTTP/REST          ┌──────────────────┐         HTTP/REST          ┌──────────────────┐
│                 │                             │                  │                             │                  │
│   Mobile App    │ ──────────────────────────> │  API Backend     │ ──────────────────────────> │  WeatherAPI.com  │
│  (React Native) │                             │  (Node.js/Express)│                             │  (API Externa)   │
│                 │ <────────────────────────── │                  │ <────────────────────────── │                  │
│                 │        JSON Response        │                  │        JSON Response        │                  │
└─────────────────┘                             └──────────────────┘                             └──────────────────┘
```

## 🏗️ Componentes do Sistema

### 1. Mobile App (React Native + Expo)

**Tecnologias:**
- React Native
- Expo SDK 49
- Axios (cliente HTTP)
- React Hooks (useState)

**Responsabilidades:**
- Interface do usuário
- Captura de entrada (nome da cidade)
- Envio de requisições HTTP para o backend
- Exibição de dados meteorológicos
- Tratamento de erros do usuário
- Indicadores visuais (loading, erro, risco)

**Fluxo de Dados:**
1. Usuário digita cidade
2. App envia requisição GET para `/clima?cidade=X`
3. App recebe JSON com dados processados
4. App exibe dados formatados na interface
5. App exibe risco de alagamento com cor apropriada

### 2. API Backend (Node.js + Express)

**Tecnologias:**
- Node.js
- Express.js
- Axios (cliente HTTP)
- CORS (Cross-Origin Resource Sharing)
- dotenv (variáveis de ambiente)

**Responsabilidades:**
- Receber requisições do mobile app
- Validar parâmetros de entrada
- Consumir API externa (WeatherAPI.com)
- Processar e transformar dados
- Calcular risco de alagamento
- Normalizar formato de resposta
- Tratar erros e retornar mensagens amigáveis
- Habilitar CORS para comunicação com mobile

**Endpoints:**
- `GET /health` - Verificação de saúde do servidor
- `GET /clima?cidade=X` - Buscar dados meteorológicos

**Fluxo de Dados:**
1. Recebe requisição do mobile
2. Valida chave da API (variável de ambiente)
3. Faz requisição para WeatherAPI.com
4. Processa resposta da API externa
5. Calcula risco de alagamento baseado em precipitação
6. Normaliza formato de resposta
7. Retorna JSON padronizado
8. Trata erros e retorna mensagens adequadas

### 3. WeatherAPI.com (API Externa)

**Responsabilidades:**
- Fornecer dados meteorológicos em tempo real
- Suportar buscas por cidade
- Retornar dados em formato JSON
- Fornecer dados de precipitação, temperatura, umidade, etc.

**Dados Utilizados:**
- Nome da cidade
- País
- Temperatura (Celsius)
- Umidade (%)
- Precipitação (mm)
- Descrição das condições

## 🔄 Fluxo de Dados Completo

### Requisição Bem-Sucedida

```
1. Usuário (Mobile)
   └─> Digita "São Paulo,BR"
       └─> Clica em "Buscar"

2. Mobile App
   └─> Envia GET http://localhost:3000/clima?cidade=São Paulo,BR
       └─> Exibe indicador de carregamento

3. API Backend
   └─> Recebe requisição
       └─> Valida WEATHERAPI_KEY
           └─> Envia GET https://api.weatherapi.com/v1/current.json?key=XXX&q=São Paulo,BR

4. WeatherAPI.com
   └─> Processa requisição
       └─> Retorna JSON com dados meteorológicos

5. API Backend
   └─> Recebe dados da API externa
       └─> Extrai: cidade, país, temperatura, umidade, precipitação
           └─> Calcula risco de alagamento
               └─> Normaliza formato
                   └─> Retorna JSON padronizado

6. Mobile App
   └─> Recebe JSON
       └─> Processa dados
           └─> Exibe na interface
               └─> Exibe risco com cor apropriada
```

### Tratamento de Erros

```
Erro na API Externa (404, 401, 500)
   └─> Backend captura erro
       └─> Trata e formata mensagem amigável
           └─> Retorna JSON com erro
               └─> Mobile exibe mensagem de erro

Erro de Conexão
   └─> Backend detecta timeout/falha de conexão
       └─> Retorna erro 503
           └─> Mobile exibe "Serviço indisponível"

Erro no Mobile
   └─> Mobile valida entrada
       └─> Verifica conexão com backend
           └─> Exibe mensagem apropriada
```

## 🎯 Conceitos de Sistemas Distribuídos Demonstrados

### 1. Arquitetura em Camadas (Layered Architecture)
- **Camada de Apresentação**: Mobile App
- **Camada de Aplicação**: API Backend
- **Camada de Serviço**: WeatherAPI.com

### 2. Comunicação entre Serviços
- **Protocolo**: HTTP/REST
- **Formato**: JSON
- **Método**: GET (stateless)

### 3. Processamento Distribuído
- Dados são processados em diferentes camadas
- Backend processa e transforma dados da API externa
- Mobile processa e formata dados para exibição

### 4. Desacoplamento (Loose Coupling)
- Mobile não conhece a API externa diretamente
- Backend abstrai detalhes da API externa
- Mudanças na API externa não afetam o mobile

### 5. Normalização de Dados
- Backend unifica formato de resposta
- Formato independente da API externa utilizada
- Facilita mudanças de provedor de API

### 6. Tratamento de Erros Distribuídos
- Erros são tratados em cada camada
- Mensagens de erro são formatadas para o usuário
- Fallbacks e validações em múltiplos pontos

### 7. Variáveis de Ambiente
- Configuração separada do código
- Segurança (chaves de API)
- Facilita deploy em diferentes ambientes

## 📊 Estrutura de Dados

### Requisição do Mobile para Backend
```
GET /clima?cidade=São Paulo,BR
```

### Resposta do Backend para Mobile
```json
{
  "cidade": "São Paulo",
  "pais": "BR",
  "temperatura": 25,
  "umidade": 75,
  "chuva_ultima_hora": 2.5,
  "risco_alagamento": "moderado",
  "descricao": "chuva leve",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Requisição do Backend para WeatherAPI.com
```
GET https://api.weatherapi.com/v1/current.json?key=XXX&q=São Paulo,BR&lang=pt
```

### Resposta da WeatherAPI.com para Backend
```json
{
  "location": {
    "name": "São Paulo",
    "country": "BR"
  },
  "current": {
    "temp_c": 25,
    "humidity": 75,
    "precip_mm": 2.5,
    "condition": {
      "text": "chuva leve"
    }
  }
}
```

## 🔐 Segurança

### Variáveis de Ambiente
- Chave da API armazenada em `.env`
- Arquivo `.env` não versionado (`.gitignore`)
- Chave não exposta no código

### CORS
- Habilitado no backend
- Permite requisições do mobile app
- Configuração adequada para desenvolvimento

### Validação de Entrada
- Validação de parâmetros no backend
- Validação de dados no mobile
- Sanitização de entrada

## 🚀 Escalabilidade

### Backend
- Stateless (cada requisição é independente)
- Pode ser escalado horizontalmente
- Sem estado compartilhado

### Mobile
- Cliente leve
- Requisições sob demanda
- Cache local opcional (futuro)

## 📈 Melhorias Futuras

### Backend
- Cache de respostas
- Rate limiting
- Logging estruturado
- Métricas e monitoramento
- Autenticação e autorização

### Mobile
- Cache de dados
- Offline support
- Notificações push
- Histórico de buscas
- Múltiplas cidades favoritas

### Arquitetura
- Load balancer
- Múltiplas instâncias do backend
- Banco de dados para histórico
- Fila de mensagens para processamento assíncrono

## 🔍 Monitoramento

### Logs
- Backend: console.log para erros
- Mobile: console.log para debug
- Futuro: Logging estruturado (Winston, Pino)

### Saúde do Sistema
- Endpoint `/health` no backend
- Verificação de conectividade
- Validação de dependências

## 📚 Referências

- **WeatherAPI.com**: https://www.weatherapi.com/docs/
- **Express.js**: https://expressjs.com/
- **React Native**: https://reactnative.dev/
- **Expo**: https://expo.dev/


