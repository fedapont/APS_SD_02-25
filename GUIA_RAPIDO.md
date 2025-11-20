# Guia Rápido - Monitoramento de Alagamento

## 🚀 Início Rápido

### 1. Configurar o Backend

```bash
cd backend
npm install
```

Crie o arquivo `.env`:
```env
WEATHERAPI_KEY=ed3143d6ffe5480b87a230758250911
PORT=3000
```

Inicie o servidor:
```bash
npm start
```

O servidor estará rodando em: `http://localhost:3000`

### 2. Configurar o Mobile App

```bash
cd mobile
npm install
```

Configure a URL da API no arquivo `mobile/config.js`:
- **Emulador Android**: `http://10.0.2.2:3000/clima` (já configurado)
- **Emulador iOS**: `http://localhost:3000/clima`
- **Dispositivo físico**: `http://SEU_IP:3000/clima`

Inicie o app:
```bash
npm start
```

## 🧪 Testar a API

### Teste via Navegador
Abra no navegador:
```
http://localhost:3000/clima?cidade=Praia%20Grande,BR
```

### Teste via cURL
```bash
curl "http://localhost:3000/clima?cidade=Praia%20Grande,BR"
```

### Teste via Postman/Insomnia
- **Método**: GET
- **URL**: `http://localhost:3000/clima?cidade=Praia Grande,BR`
- **Headers**: Nenhum necessário

## 📱 Testar o App Mobile

1. Certifique-se de que o backend está rodando
2. Inicie o app mobile: `npm start` (na pasta mobile)
3. Escaneie o QR code com o Expo Go (dispositivo físico)
4. Ou pressione `a` para Android / `i` para iOS (emulador)
5. Digite uma cidade (ex: "São Paulo,BR") e clique em "Buscar"

## ✅ Verificação de Funcionamento

### Backend está funcionando se:
- ✅ Servidor inicia sem erros
- ✅ Acesso a `http://localhost:3000/health` retorna `{"status":"ok"}`
- ✅ Acesso a `/clima?cidade=Praia Grande,BR` retorna dados JSON

### Mobile está funcionando se:
- ✅ App inicia sem erros
- ✅ Botão "Buscar" está habilitado
- ✅ Dados são exibidos após buscar uma cidade
- ✅ Indicador de risco aparece com cores (verde/laranja/vermelho)

## 🔧 Solução de Problemas Comuns

### Backend não inicia
- Verifique se a porta 3000 está livre
- Confirme que o arquivo `.env` existe e contém `WEATHERAPI_KEY`
- Execute `npm install` novamente

### Mobile não conecta ao backend
- Verifique se o backend está rodando
- Confirme a URL no `mobile/config.js`
- Para dispositivo físico: verifique se o IP está correto
- Desative o firewall temporariamente

### Erro 401 (Unauthorized)
- Verifique se a chave da API está correta no `.env`
- Confirme que a variável se chama `WEATHERAPI_KEY`

### Cidade não encontrada
- Use o formato: "Cidade,País" (ex: "São Paulo,BR")
- Verifique a ortografia do nome da cidade

## 📊 Estrutura do Projeto

```
.
├── backend/           # API intermediária
│   ├── server.js      # Servidor Express
│   ├── package.json   # Dependências
│   ├── .env           # Variáveis de ambiente (criar)
│   └── README.md      # Documentação do backend
├── mobile/            # App React Native
│   ├── App.js         # Componente principal
│   ├── config.js      # Configuração da URL da API
│   ├── package.json   # Dependências
│   └── README.md      # Documentação do mobile
└── README.md          # Documentação principal
```

## 🎯 Próximos Passos

1. ✅ Configurar backend
2. ✅ Configurar mobile
3. ✅ Testar integração
4. ✅ Verificar funcionamento
5. 🎉 Projeto pronto!

## 📚 Documentação Adicional

- **Backend**: Veja `backend/README.md`
- **Mobile**: Veja `mobile/README.md`
- **Principal**: Veja `README.md`

## 🔗 Links Úteis

- **WeatherAPI.com**: https://www.weatherapi.com
- **Documentação da API**: https://www.weatherapi.com/docs/
- **Expo**: https://expo.dev
- **React Native**: https://reactnative.dev


