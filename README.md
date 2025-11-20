# Monitoramento de Áreas de Alagamento

Projeto acadêmico de Sistemas Distribuídos que demonstra a arquitetura de sistema distribuído através de um sistema de monitoramento meteorológico com avaliação de risco de alagamento.

## Arquitetura do Sistema

```
App Mobile (React Native) → API Intermediária (Node.js) → WeatherAPI.com API
```

## 📁 Estrutura do Projeto

```
.
├── backend/              # API intermediária em Node.js + Express
│   ├── server.js         # Servidor Express
│   ├── package.json      # Dependências
│   ├── test-api.js       # Script de testes
│   ├── .env              # Variáveis de ambiente (criar)
│   ├── env.example       # Exemplo de variáveis de ambiente
│   ├── README.md         # Documentação do backend
│   └── SETUP.md          # Guia de configuração rápida
├── mobile/               # App mobile em React Native (Expo)
│   ├── App.js            # Componente principal
│   ├── config.js         # Configuração da URL da API
│   ├── package.json      # Dependências
│   ├── app.json          # Configuração do Expo
│   ├── babel.config.js   # Configuração do Babel
│   └── README.md         # Documentação do mobile
├── README.md             # Este arquivo (documentação principal)
├── GUIA_RAPIDO.md        # Guia rápido de início
├── TESTE.md              # Guia de testes
└── ARQUITETURA.md        # Documentação da arquitetura
```

## 📚 Documentação

- **[GUIA_RAPIDO.md](GUIA_RAPIDO.md)** - Guia rápido para começar
- **[TESTE.md](TESTE.md)** - Guia completo de testes
- **[ARQUITETURA.md](ARQUITETURA.md)** - Documentação da arquitetura do sistema
- **[backend/README.md](backend/README.md)** - Documentação do backend
- **[backend/SETUP.md](backend/SETUP.md)** - Configuração rápida do backend
- **[mobile/README.md](mobile/README.md)** - Documentação do mobile

## Pré-requisitos

- Node.js (v14 ou superior)
- npm ou yarn
- Conta no WeatherAPI.com (gratuita em https://www.weatherapi.com)
- Para o mobile: Expo CLI (`npm install -g expo-cli`) ou Expo Go app no celular

## Configuração do Backend

1. Navegue até a pasta do backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Crie um arquivo `.env` na pasta `backend` com o seguinte conteúdo:
```env
WEATHERAPI_KEY=sua_chave_api_aqui
PORT=3000
```

4. Obtenha sua chave da API do WeatherAPI.com:
   - Acesse https://www.weatherapi.com
   - Crie uma conta gratuita
   - Copie sua API Key
   - Cole no arquivo `.env`
   - Ou use a chave fornecida: `ed3143d6ffe5480b87a230758250911`

5. Inicie o servidor:
```bash
npm start
```

Ou para desenvolvimento com auto-reload:
```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3000`

### Testando o Backend

Você pode testar a API diretamente no navegador ou usando curl:

```bash
curl "http://localhost:3000/clima?cidade=Praia%20Grande,BR"
```

Ou acesse: http://localhost:3000/clima?cidade=Praia%20Grande,BR

## Configuração do Mobile App

1. Navegue até a pasta do mobile:
```bash
cd mobile
```

2. Instale as dependências:
```bash
npm install
```

3. **IMPORTANTE**: Configure a URL da API no arquivo `mobile/config.js`:
   - Para emulador Android: use `http://10.0.2.2:3000/clima`
   - Para emulador iOS: use `http://localhost:3000/clima`
   - Para dispositivo físico: use o IP da sua máquina na rede local (ex: `http://192.168.1.100:3000/clima`)
   - Descomente a linha apropriada no arquivo `config.js`

4. Inicie o app:
```bash
npm start
```

Ou use os comandos específicos:
```bash
npm run android    # Para Android
npm run ios        # Para iOS
npm run web        # Para web
```

5. Escaneie o QR code com o app Expo Go (dispositivo físico) ou pressione `a` para Android emulador / `i` para iOS emulador.

## Como Funciona

### Backend (API Intermediária)

- Recebe requisições do app mobile
- Consome a API do WeatherAPI.com para obter dados meteorológicos
- Processa os dados e calcula o risco de alagamento baseado no volume de chuva:
  - **Baixo**: Sem chuva ou volume muito baixo
  - **Moderado**: Chuva entre 0 e 5 mm/h
  - **Alto**: Chuva acima de 5 mm/h
- Retorna um JSON padronizado com os dados processados

### Mobile App

- Interface moderna com tema escuro
- Campo de entrada para nome da cidade
- Botão de busca com indicador de carregamento
- Exibição dos dados meteorológicos:
  - Cidade e país
  - Temperatura
  - Umidade
  - Volume de chuva da última hora
  - Risco de alagamento (com cores indicativas)
- Tratamento de erros com mensagens amigáveis

## Endpoints da API

### GET `/clima`

Retorna dados meteorológicos e risco de alagamento para uma cidade.

**Parâmetros:**
- `cidade` (query string, opcional): Nome da cidade no formato "Cidade,País" (padrão: "Praia Grande,BR")

**Resposta de sucesso (200):**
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

**Respostas de erro:**
- `404`: Cidade não encontrada
- `401`: Chave da API inválida
- `503`: Serviço indisponível (erro de conexão)
- `500`: Erro interno do servidor

### GET `/health`

Endpoint de saúde do servidor.

**Resposta (200):**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Conceitos de Sistemas Distribuídos Demonstrados

1. **Arquitetura em Camadas**: App Mobile → API Intermediária → API Externa (WeatherAPI.com)
2. **Comunicação entre Serviços**: Uso de HTTP/REST para comunicação
3. **Processamento Distribuído**: Dados são processados em diferentes camadas
4. **Tratamento de Erros**: Gestão de falhas em diferentes pontos do sistema
5. **Desacoplamento**: O app mobile não precisa conhecer a API externa diretamente
6. **Normalização de Dados**: A API intermediária unifica o formato de resposta independente da API externa utilizada

## Solução de Problemas

### Backend não inicia
- Verifique se a porta 3000 está disponível
- Confirme que o arquivo `.env` existe e contém a chave da API
- Verifique se as dependências foram instaladas (`npm install`)

### Mobile não consegue conectar ao backend
- Verifique se o backend está rodando
- Confirme que a URL no arquivo `mobile/config.js` está correta para o seu ambiente
- Para dispositivo físico, verifique se o IP da máquina está correto e se ambos estão na mesma rede
- Para descobrir o IP da máquina:
  - Windows: `ipconfig` (procure por IPv4)
  - Mac/Linux: `ifconfig` ou `ip addr`
- Desative o firewall temporariamente para testar
- Certifique-se de que apenas uma URL está descomentada no `config.js`

### Erro 401 (Unauthorized)
- Verifique se a chave da API do WeatherAPI.com está correta
- Confirme que a chave está ativa na sua conta do WeatherAPI.com
- Verifique se a variável de ambiente está nomeada como `WEATHERAPI_KEY` no arquivo `.env`

### Erro 404 (Cidade não encontrada)
- Verifique o formato do nome da cidade (use "Cidade,País")
- Exemplo: "São Paulo,BR", "Rio de Janeiro,BR", "Praia Grande,BR"

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **Axios** - Cliente HTTP
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Gerenciamento de variáveis de ambiente

### Mobile
- **React Native** - Framework mobile
- **Expo** - Plataforma de desenvolvimento
- **Axios** - Cliente HTTP
- **React Hooks** - Gerenciamento de estado

### API Externa
- **WeatherAPI.com** - API meteorológica

## 🚀 Início Rápido

Para começar rapidamente, consulte o **[GUIA_RAPIDO.md](GUIA_RAPIDO.md)**.

### Resumo dos Comandos

**Backend:**
```bash
cd backend
npm install
# Crie o arquivo .env com WEATHERAPI_KEY=ed3143d6ffe5480b87a230758250911
npm start
```

**Mobile:**
```bash
cd mobile
npm install
# Ajuste a URL no config.js se necessário
npm start
```

**Testar Backend:**
```bash
cd backend
npm test
```

## 📋 Checklist de Instalação

- [ ] Node.js instalado (v14+)
- [ ] Backend: dependências instaladas (`npm install`)
- [ ] Backend: arquivo `.env` criado com `WEATHERAPI_KEY`
- [ ] Backend: servidor rodando (`npm start`)
- [ ] Mobile: dependências instaladas (`npm install`)
- [ ] Mobile: URL da API configurada em `config.js`
- [ ] Mobile: app iniciado (`npm start`)
- [ ] Testes executados com sucesso

## 🎯 Funcionalidades

✅ Busca de dados meteorológicos por cidade  
✅ Cálculo automático de risco de alagamento  
✅ Interface moderna com tema escuro  
✅ Indicadores visuais de risco (cores)  
✅ Tratamento de erros amigável  
✅ Indicador de carregamento  
✅ Suporte a múltiplas cidades  
✅ Validação de entrada  
✅ Responsivo e intuitivo  

## 📖 Mais Informações

- **Arquitetura**: Veja [ARQUITETURA.md](ARQUITETURA.md) para detalhes da arquitetura
- **Testes**: Veja [TESTE.md](TESTE.md) para guia completo de testes
- **Configuração**: Veja [GUIA_RAPIDO.md](GUIA_RAPIDO.md) para início rápido

## 👨‍💻 Autor

Projeto desenvolvido para fins acadêmicos - Sistemas Distribuídos

## 📄 Licença

ISC

