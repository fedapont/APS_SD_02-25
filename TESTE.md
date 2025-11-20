# Guia de Testes - Monitoramento de Alagamento

## 🧪 Testes do Backend

### Teste 1: Saúde do Servidor
```bash
curl http://localhost:3000/health
```
**Resultado esperado**: `{"status":"ok","timestamp":"..."}`

### Teste 2: Buscar Clima - Cidade Válida
```bash
curl "http://localhost:3000/clima?cidade=Praia%20Grande,BR"
```
**Resultado esperado**: JSON com dados meteorológicos

### Teste 3: Buscar Clima - Cidade Padrão
```bash
curl "http://localhost:3000/clima"
```
**Resultado esperado**: Dados de "Praia Grande,BR" (padrão)

### Teste 4: Cidade Não Encontrada
```bash
curl "http://localhost:3000/clima?cidade=CidadeInexistente123,XX"
```
**Resultado esperado**: Erro 404 com mensagem amigável

### Teste 5: Sem Chave da API
1. Remova temporariamente a chave do `.env`
2. Reinicie o servidor
3. Execute: `curl "http://localhost:3000/clima?cidade=São Paulo,BR"`
**Resultado esperado**: Erro 500 informando que a chave não está configurada

## 🧪 Testes do Mobile App

### Teste 1: Inicialização
- [ ] App inicia sem erros
- [ ] Interface carrega corretamente
- [ ] Campo de cidade está visível com valor padrão "Praia Grande,BR"
- [ ] Botão "Buscar" está habilitado

### Teste 2: Busca Bem-Sucedida
- [ ] Digite "São Paulo,BR"
- [ ] Clique em "Buscar"
- [ ] Indicador de carregamento aparece
- [ ] Dados são exibidos após alguns segundos
- [ ] Temperatura, umidade e chuva são mostrados
- [ ] Risco de alagamento aparece com cor apropriada

### Teste 3: Validação de Entrada
- [ ] Deixe o campo vazio e clique em "Buscar"
- [ ] Mensagem de erro deve aparecer

### Teste 4: Erro de Conexão
- [ ] Pare o backend
- [ ] Tente buscar uma cidade
- [ ] Mensagem de erro de conexão deve aparecer

### Teste 5: Diferentes Cidades
Teste com várias cidades:
- [ ] "Rio de Janeiro,BR"
- [ ] "New York,US"
- [ ] "London,UK"
- [ ] "Tokyo,JP"

### Teste 6: Risco de Alagamento
Verifique se as cores estão corretas:
- [ ] **Verde** para risco baixo (sem chuva ou 0 mm)
- [ ] **Laranja** para risco moderado (0-5 mm)
- [ ] **Vermelho** para risco alto (>5 mm)

## 🔍 Validação de Dados

### Estrutura de Resposta Esperada
```json
{
  "cidade": "string",
  "pais": "string",
  "temperatura": number,
  "umidade": number,
  "chuva_ultima_hora": number,
  "risco_alagamento": "baixo" | "moderado" | "alto",
  "descricao": "string",
  "timestamp": "ISO string"
}
```

### Validações
- [ ] `cidade` é uma string não vazia
- [ ] `pais` é uma string não vazia
- [ ] `temperatura` é um número
- [ ] `umidade` é um número entre 0 e 100
- [ ] `chuva_ultima_hora` é um número >= 0
- [ ] `risco_alagamento` é um dos valores: "baixo", "moderado", "alto"
- [ ] `descricao` é uma string
- [ ] `timestamp` é uma string ISO válida

## 🐛 Testes de Erro

### Backend
- [ ] Erro 404: Cidade não encontrada
- [ ] Erro 401: Chave da API inválida
- [ ] Erro 503: Serviço indisponível (sem internet)
- [ ] Erro 500: Erro interno do servidor

### Mobile
- [ ] Erro de conexão (backend offline)
- [ ] Erro de timeout
- [ ] Erro de dados inválidos
- [ ] Mensagens de erro são amigáveis e claras

## 📊 Casos de Teste Específicos

### Caso 1: Chuva Intensa
- Busque uma cidade com previsão de chuva intensa
- Verifique se o risco aparece como "alto" (vermelho)
- Verifique se o valor de chuva é exibido corretamente

### Caso 2: Dia Ensolarado
- Busque uma cidade com tempo ensolarado
- Verifique se o risco aparece como "baixo" (verde)
- Verifique se a chuva mostra 0.0 mm

### Caso 3: Chuva Moderada
- Busque uma cidade com chuva moderada
- Verifique se o risco aparece como "moderado" (laranja)
- Verifique se o valor está entre 0 e 5 mm

## ✅ Checklist Final

### Backend
- [ ] Servidor inicia corretamente
- [ ] Rota `/health` funciona
- [ ] Rota `/clima` retorna dados válidos
- [ ] Tratamento de erros funciona
- [ ] CORS está habilitado
- [ ] Variáveis de ambiente são carregadas

### Mobile
- [ ] App compila sem erros
- [ ] Interface é exibida corretamente
- [ ] Busca de dados funciona
- [ ] Indicador de carregamento aparece
- [ ] Dados são exibidos corretamente
- [ ] Erros são tratados adequadamente
- [ ] Tema escuro está aplicado
- [ ] Layout é responsivo

### Integração
- [ ] Backend e mobile se comunicam
- [ ] Dados são transferidos corretamente
- [ ] Formato JSON é válido
- [ ] Timeout é tratado adequadamente

## 🎯 Testes de Performance

### Backend
- [ ] Resposta em menos de 2 segundos
- [ ] Suporta múltiplas requisições simultâneas
- [ ] Não há vazamento de memória

### Mobile
- [ ] App inicia rapidamente
- [ ] Interface é responsiva
- [ ] Não há travamentos
- [ ] Uso de memória é adequado

## 📝 Notas de Teste

### Ambiente de Teste
- **Backend**: Node.js v14+
- **Mobile**: Expo SDK 49
- **API Externa**: WeatherAPI.com
- **Sistema Operacional**: Windows/Linux/Mac

### Dados de Teste
- **Cidade padrão**: Praia Grande,BR
- **Cidades de teste**: São Paulo,BR | Rio de Janeiro,BR | New York,US

### Limitações Conhecidas
- Requer conexão com internet
- Depende da API externa (WeatherAPI.com)
- Para dispositivo físico, requer mesma rede Wi-Fi

## 🚀 Executar Todos os Testes

```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Testes do Backend
curl http://localhost:3000/health
curl "http://localhost:3000/clima?cidade=Praia%20Grande,BR"

# Terminal 3 - Mobile
cd mobile
npm start
```

## 📞 Suporte

Em caso de problemas:
1. Verifique os logs do backend
2. Verifique os logs do mobile (console do Expo)
3. Verifique a conexão com a internet
4. Verifique se a chave da API está correta
5. Consulte a documentação em `README.md`


