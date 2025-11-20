# 🚀 INÍCIO AQUI - Monitoramento de Alagamento

## 👋 Bem-vindo!

Este é o projeto de **Monitoramento de Áreas de Alagamento** - um sistema distribuído acadêmico que demonstra conceitos de sistemas distribuídos através de um app mobile e uma API intermediária.

## ⚡ Início Rápido (5 minutos)

### 1. Backend (2 minutos)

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

✅ Servidor rodando em `http://localhost:3000`

### 2. Mobile (3 minutos)

```bash
cd mobile
npm install
```

A URL da API já está configurada para emulador Android. Se necessário, ajuste em `mobile/config.js`.

Inicie o app:
```bash
npm start
```

✅ App iniciado! Escaneie o QR code ou pressione `a` para Android / `i` para iOS.

## 🧪 Testar

### Testar Backend
```bash
cd backend
npm test
```

Ou acesse no navegador:
```
http://localhost:3000/clima?cidade=Praia%20Grande,BR
```

### Testar Mobile
1. Abra o app
2. Digite "São Paulo,BR"
3. Clique em "Buscar"
4. Veja os dados meteorológicos e o risco de alagamento!

## 📚 Documentação Completa

- **[README.md](README.md)** - Documentação principal completa
- **[GUIA_RAPIDO.md](GUIA_RAPIDO.md)** - Guia rápido detalhado
- **[TESTE.md](TESTE.md)** - Guia completo de testes
- **[ARQUITETURA.md](ARQUITETURA.md)** - Documentação da arquitetura
- **[PROJETO_COMPLETO.md](PROJETO_COMPLETO.md)** - Status completo do projeto

## 🎯 O que este projeto faz?

1. **Mobile App** permite buscar dados meteorológicos de qualquer cidade
2. **API Backend** processa a requisição e busca dados na WeatherAPI.com
3. **Sistema calcula** o risco de alagamento baseado no volume de chuva
4. **Interface exibe** os dados com indicadores visuais coloridos:
   - 🟢 Verde = Risco Baixo
   - 🟠 Laranja = Risco Moderado
   - 🔴 Vermelho = Risco Alto

## 🔧 Requisitos

- Node.js v14+
- npm ou yarn
- Conta no WeatherAPI.com (chave já fornecida)
- Expo Go app (para dispositivo físico) ou emulador

## ❓ Problemas?

Consulte a seção **Solução de Problemas** no [README.md](README.md) ou [GUIA_RAPIDO.md](GUIA_RAPIDO.md).

## ✅ Checklist Rápido

- [ ] Node.js instalado
- [ ] Backend: `npm install` executado
- [ ] Backend: arquivo `.env` criado
- [ ] Backend: servidor rodando (`npm start`)
- [ ] Mobile: `npm install` executado
- [ ] Mobile: app iniciado (`npm start`)
- [ ] Teste: backend responde em `/health`
- [ ] Teste: mobile busca dados com sucesso

## 🎓 Conceitos Demonstrados

- ✅ Arquitetura em camadas
- ✅ Comunicação entre serviços (HTTP/REST)
- ✅ Processamento distribuído
- ✅ Desacoplamento de serviços
- ✅ Normalização de dados
- ✅ Tratamento de erros distribuídos

## 🎉 Pronto!

Agora você pode:
- ✅ Usar o app para buscar dados meteorológicos
- ✅ Ver o risco de alagamento de qualquer cidade
- ✅ Estudar a arquitetura do sistema
- ✅ Modificar e expandir o projeto

---

**Dúvidas?** Consulte a documentação completa em [README.md](README.md)

**Problemas?** Veja a seção de solução de problemas em [GUIA_RAPIDO.md](GUIA_RAPIDO.md)

**Testes?** Veja o guia completo em [TESTE.md](TESTE.md)

**Arquitetura?** Veja os detalhes em [ARQUITETURA.md](ARQUITETURA.md)

---

🚀 **Boa sorte com o projeto!**


