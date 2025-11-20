# 📱 Documentação Visual e Funcionalidades - Monitoramento de Alagamento

## 🎨 Descrição Visual Detalhada da Aplicação

### Tema e Paleta de Cores

A aplicação utiliza um **tema escuro moderno** (Dark Mode) que proporciona uma experiência visual confortável, especialmente em ambientes com pouca luz.

#### Cores Principais
- **Fundo Principal**: `#121212` (Preto profundo)
- **Fundo de Cards**: `#1E1E1E` (Cinza escuro)
- **Bordas e Divisores**: `#333` (Cinza médio-escuro)
- **Texto Principal**: `#FFFFFF` (Branco)
- **Texto Secundário**: `#B0B0B0` (Cinza claro)
- **Texto Placeholder**: `#888` (Cinza médio)
- **Botão Primário**: `#2196F3` (Azul vibrante)
- **Botão Desabilitado**: `#555` (Cinza)

#### Cores de Indicadores de Risco
- **Risco Baixo**: `#4CAF50` (Verde)
- **Risco Moderado**: `#FF9800` (Laranja)
- **Risco Alto**: `#F44336` (Vermelho)
- **Erro**: `#F44336` (Vermelho)

### Layout e Estrutura Visual

#### 1. **Cabeçalho (Header)**
- **Posição**: Topo da tela, centralizado
- **Título Principal**: 
  - Texto: "Monitoramento de Alagamento"
  - Fonte: 28px, negrito, cor branca
  - Espaçamento: 8px abaixo
- **Subtítulo**:
  - Texto: "Sistema de Alertas Meteorológicos"
  - Fonte: 16px, cor cinza claro (#B0B0B0)
  - Posicionado logo abaixo do título
- **Espaçamento**: 40px do topo, 30px de margem inferior

#### 2. **Container de Entrada (Input Container)**
- **Campo de Texto**:
  - Fundo: Cinza escuro (#1E1E1E)
  - Borda: 1px, cor cinza (#333), cantos arredondados (10px)
  - Padding: 15px interno
  - Fonte: 16px, cor branca
  - Placeholder: "Digite a cidade (ex: Praia Grande,BR)" em cinza (#888)
  - Margem inferior: 15px

- **Botão de Busca**:
  - Fundo: Azul (#2196F3) quando ativo
  - Fundo: Cinza (#555) quando desabilitado
  - Padding: 15px
  - Altura mínima: 50px
  - Cantos arredondados: 10px
  - Texto: "Buscar" em branco, 18px, negrito
  - Centralizado horizontal e verticalmente
  - Quando carregando: Exibe um indicador de atividade (spinner) branco no lugar do texto

#### 3. **Container de Erro**
- **Aparência**: 
  - Fundo vermelho (#F44336)
  - Padding: 15px
  - Cantos arredondados: 10px
  - Margem inferior: 20px
- **Texto de Erro**:
  - Cor: Branco
  - Tamanho: 14px
  - Alinhamento: Centralizado

#### 4. **Card de Informações Meteorológicas**
Aparência quando os dados são retornados com sucesso:

- **Container Principal**:
  - Fundo: Cinza escuro (#1E1E1E)
  - Borda: 1px, cor cinza (#333)
  - Cantos arredondados: 15px
  - Padding: 20px
  - Margem superior: 10px
  - Sombra visual através do contraste com o fundo

- **Cabeçalho do Card**:
  - **Título da Cidade**: 
    - Fonte: 24px, negrito, cor branca
    - Formato: "Nome da Cidade, País"
    - Margem inferior: 5px
  - **Descrição do Clima**:
    - Fonte: 14px, cor cinza claro (#B0B0B0)
    - Texto capitalizado (primeira letra maiúscula)
    - Exemplo: "Chuva leve", "Parcialmente nublado"
  - **Separador**: Linha divisória de 1px na cor #333, 15px de padding inferior

- **Grid de Informações**:
  - Layout: Flexbox horizontal, espaçamento uniforme
  - Quebra de linha: Responsivo (wrap)
  - Três itens principais:
    
    **a) Temperatura**
    - Label: "Temperatura" em cinza claro, 12px
    - Valor: Temperatura em azul (#2196F3), 24px, negrito
    - Formato: "XX°C"
    
    **b) Umidade**
    - Label: "Umidade" em cinza claro, 12px
    - Valor: Porcentagem em azul (#2196F3), 24px, negrito
    - Formato: "XX%"
    
    **c) Chuva (1h)**
    - Label: "Chuva (1h)" em cinza claro, 12px
    - Valor: Volume em azul (#2196F3), 24px, negrito
    - Formato: "X.X mm"
  - Cada item: Centralizado, largura mínima de 30%, margem inferior de 15px

- **Indicador de Risco de Alagamento**:
  - **Container**: Centralizado, margem superior de 10px
  - **Label**: "Risco de Alagamento" em cinza claro, 14px, margem inferior de 10px
  - **Badge de Risco**:
    - Padding horizontal: 30px
    - Padding vertical: 12px
    - Largura mínima: 150px
    - Cantos arredondados: 20px (formato pill/oval)
    - Cor de fundo: Dinâmica baseada no nível de risco
      - Verde para "BAIXO"
      - Laranja para "MODERADO"
      - Vermelho para "ALTO"
    - **Texto do Badge**:
      - Cor: Branco
      - Fonte: 18px, negrito
      - Espaçamento entre letras: 1px (letter-spacing)
      - Texto em maiúsculas: "BAIXO", "MODERADO", "ALTO"
      - Centralizado

#### 5. **StatusBar**
- Estilo: Claro (light) para contraste com o fundo escuro
- Visível no topo da tela

#### 6. **ScrollView**
- Comportamento: Permite rolagem vertical quando o conteúdo excede a altura da tela
- Indicador de rolagem: Oculto (showsVerticalScrollIndicator: false)
- Padding geral: 20px

### Animações e Transições

1. **Indicador de Carregamento**:
   - Spinner animado (ActivityIndicator) aparece no botão durante a busca
   - Cor: Branco
   - Tamanho: Padrão do React Native

2. **Transições de Estado**:
   - Aparição suave do card quando os dados são carregados
   - Mudança de cor no botão quando desabilitado

### Responsividade

- **Layout Adaptativo**: 
  - Grid de informações se ajusta automaticamente
  - Itens quebram linha em telas menores
  - Largura mínima de 30% para cada item de informação
- **Espaçamentos**: Consistentes e proporcionais
- **SafeAreaView**: Garante que o conteúdo não fique sobreposto por barras do sistema

---

## ⚙️ Funcionalidades Detalhadas

### 1. **Busca de Dados Meteorológicos**

#### Funcionalidade Principal
- **Entrada**: Campo de texto para inserir o nome da cidade
- **Formato Aceito**: "Nome da Cidade,País" ou "Nome da Cidade, Código do País"
- **Exemplos Válidos**:
  - "Praia Grande,BR"
  - "São Paulo,BR"
  - "Rio de Janeiro,BR"
  - "New York,US"
  - "London,UK"

#### Processamento
1. **Validação de Entrada**:
   - Verifica se o campo não está vazio
   - Remove espaços extras (trim)
   - Exibe mensagem de erro se vazio: "Por favor, digite o nome da cidade"

2. **Requisição HTTP**:
   - Método: GET
   - Endpoint: `/clima?cidade=NomeDaCidade`
   - Envia o nome da cidade codificado na URL

3. **Estados Durante a Busca**:
   - **Inicial**: Botão habilitado, campo editável
   - **Carregando**: Botão desabilitado (cinza), campo bloqueado, spinner no botão
   - **Sucesso**: Dados exibidos no card
   - **Erro**: Mensagem de erro exibida acima do card (se existir)

### 2. **Exibição de Dados Meteorológicos**

#### Dados Exibidos

**a) Localização**
- Nome da cidade
- País
- Exibido no cabeçalho do card

**b) Condições Meteorológicas**
- **Temperatura**: 
  - Valor em graus Celsius
  - Formatado com símbolo "°C"
  - Arredondado para número inteiro
- **Umidade Relativa**: 
  - Valor em porcentagem
  - Formatado com símbolo "%"
  - Valor exato da API
- **Chuva da Última Hora**: 
  - Volume em milímetros
  - Formatado com uma casa decimal
  - Exibe "0.0 mm" se não houver chuva
  - Valor chave para cálculo de risco

**c) Descrição do Clima**
- Texto descritivo das condições atuais
- Exemplos: "Chuva leve", "Parcialmente nublado", "Ensolarado"
- Texto capitalizado (primeira letra maiúscula)

### 3. **Cálculo e Exibição de Risco de Alagamento**

#### Algoritmo de Cálculo
O risco é calculado automaticamente no backend baseado no volume de chuva da última hora:

- **Risco BAIXO**:
  - Condição: Sem chuva ou volume = 0 mm
  - Cor: Verde (#4CAF50)
  - Indicador: Badge verde com texto "BAIXO"

- **Risco MODERADO**:
  - Condição: Chuva entre 0 e 5 mm/h
  - Cor: Laranja (#FF9800)
  - Indicador: Badge laranja com texto "MODERADO"

- **Risco ALTO**:
  - Condição: Chuva acima de 5 mm/h
  - Cor: Vermelho (#F44336)
  - Indicador: Badge vermelho com texto "ALTO"

#### Exibição Visual
- Badge colorido com formato pill (oval)
- Texto em maiúsculas, branco, negrito
- Posicionado centralmente abaixo das informações meteorológicas
- Destaque visual imediato através da cor

### 4. **Tratamento de Erros**

#### Tipos de Erros Tratados

**a) Erro de Validação**
- **Situação**: Campo de cidade vazio
- **Mensagem**: "Por favor, digite o nome da cidade"
- **Ação**: Não realiza requisição

**b) Erro de Cidade Não Encontrada (404)**
- **Situação**: API não encontra a cidade especificada
- **Mensagem**: Recebida do servidor (formatada)
- **Visual**: Container vermelho com mensagem de erro

**c) Erro de Conexão**
- **Situação**: Não é possível conectar ao backend
- **Mensagem**: "Não foi possível conectar ao servidor. Verifique se o backend está rodando e a URL está correta."
- **Visual**: Container vermelho com mensagem detalhada

**d) Erro de API Externa (401, 500, etc.)**
- **Situação**: Problemas com a API do WeatherAPI.com
- **Mensagem**: Recebida do servidor ou genérica
- **Visual**: Container vermelho com mensagem de erro

**e) Erro de Dados Inválidos**
- **Situação**: Servidor retorna dados em formato incorreto
- **Mensagem**: "Dados inválidos recebidos do servidor"
- **Visual**: Container vermelho

**f) Erro Inesperado**
- **Situação**: Erro não categorizado
- **Mensagem**: "Erro inesperado ao buscar dados do clima"
- **Visual**: Container vermelho

#### Comportamento dos Erros
- Mensagem exibida em container vermelho acima do card
- Erro limpo automaticamente ao iniciar nova busca
- Estado de erro persistente até nova busca ou sucesso

### 5. **Estados da Interface**

#### Estado Inicial
- Campo de cidade pré-preenchido: "Praia Grande,BR"
- Botão habilitado
- Sem dados exibidos
- Sem erros visíveis

#### Estado de Carregamento
- Campo de entrada desabilitado (não editável)
- Botão desabilitado (cor cinza)
- Spinner animado no lugar do texto "Buscar"
- Mensagens de erro anteriores limpas
- Dados anteriores ocultos

#### Estado de Sucesso
- Campo de entrada habilitado novamente
- Botão habilitado
- Card de informações exibido com dados
- Indicador de risco colorido visível
- Sem mensagens de erro

#### Estado de Erro
- Campo de entrada habilitado
- Botão habilitado
- Container de erro visível com mensagem
- Card de dados não exibido
- Possibilidade de nova busca

### 6. **Validação e Formatação de Dados**

#### Validação no Frontend
- Verifica se o campo de cidade não está vazio
- Remove espaços em branco extras (trim)
- Valida se os dados recebidos contêm o campo obrigatório "cidade"

#### Formatação de Exibição
- **Temperatura**: Arredondada para inteiro, adiciona "°C"
- **Umidade**: Valor direto, adiciona "%"
- **Chuva**: Formatação com uma casa decimal, adiciona " mm"
- **Descrição**: Primeira letra capitalizada
- **Risco**: Texto em maiúsculas

### 7. **Integração com Backend**

#### Configuração
- URL da API configurável em `config.js`
- Suporte para diferentes ambientes:
  - Emulador Android: `http://10.0.2.2:3000/clima`
  - Emulador iOS: `http://localhost:3000/clima`
  - Dispositivo físico: `http://[IP_LOCAL]:3000/clima`

#### Comunicação
- Protocolo: HTTP/REST
- Método: GET
- Formato de resposta: JSON
- Tratamento de timeout e erros de rede

### 8. **Acessibilidade**

#### Elementos de Interface
- Textos com tamanhos legíveis (mínimo 12px)
- Contraste adequado entre texto e fundo
- Áreas de toque com tamanho mínimo (50px de altura no botão)
- Estados visuais claros (habilitado/desabilitado)

#### Feedback Visual
- Indicadores de carregamento
- Mensagens de erro claras
- Cores significativas (risco)
- Transições suaves

### 9. **Performance e Otimização**

#### Características
- Renderização condicional (card só aparece quando há dados)
- Limpeza de estados entre buscas
- Uso eficiente de hooks do React
- ScrollView para conteúdo extenso
- SafeAreaView para evitar sobreposições

#### Gerenciamento de Estado
- Estados locais com `useState`:
  - `cidade`: Nome da cidade digitada
  - `dados`: Dados meteorológicos recebidos
  - `loading`: Estado de carregamento
  - `erro`: Mensagem de erro atual

---

## 📊 Fluxo de Interação do Usuário

### Fluxo Principal (Sucesso)

1. **Inicialização**
   - App carrega com campo pré-preenchido
   - Usuário visualiza interface limpa

2. **Entrada de Dados**
   - Usuário pode modificar o nome da cidade
   - Ou usar o valor padrão

3. **Busca**
   - Usuário toca no botão "Buscar"
   - Interface muda para estado de carregamento
   - Spinner aparece no botão

4. **Processamento**
   - Backend consulta API externa
   - Dados são processados
   - Risco é calculado

5. **Exibição**
   - Card aparece com informações
   - Indicador de risco colorido visível
   - Dados formatados e organizados

6. **Nova Busca**
   - Usuário pode buscar outra cidade
   - Processo se repete

### Fluxo de Erro

1. **Detecção de Erro**
   - Sistema identifica problema
   - Tipo de erro é categorizado

2. **Exibição de Erro**
   - Container vermelho aparece
   - Mensagem específica é exibida
   - Card de dados não é mostrado

3. **Recuperação**
   - Usuário pode corrigir e tentar novamente
   - Estado de erro é limpo na nova busca

---

## 🎯 Resumo das Funcionalidades

### ✅ Funcionalidades Implementadas

1. ✅ **Busca por Cidade**: Entrada e busca de dados meteorológicos
2. ✅ **Exibição de Dados**: Mostra temperatura, umidade, chuva e descrição
3. ✅ **Cálculo de Risco**: Determina automaticamente o risco de alagamento
4. ✅ **Indicador Visual**: Badge colorido para risco
5. ✅ **Tema Escuro**: Interface moderna e confortável
6. ✅ **Tratamento de Erros**: Mensagens amigáveis para diferentes situações
7. ✅ **Validação**: Verifica entrada antes de enviar
8. ✅ **Feedback Visual**: Indicadores de carregamento e estados
9. ✅ **Layout Responsivo**: Adapta-se a diferentes tamanhos de tela
10. ✅ **Integração Backend**: Comunicação com API intermediária

### 🎨 Características Visuais

1. ✅ **Design Moderno**: Tema escuro profissional
2. ✅ **Cores Significativas**: Sistema de cores para riscos
3. ✅ **Tipografia Clara**: Hierarquia visual bem definida
4. ✅ **Espaçamento Consistente**: Layout organizado e limpo
5. ✅ **Componentes Visuais**: Cards, badges, containers
6. ✅ **Animações Sutis**: Transições suaves
7. ✅ **Acessibilidade**: Boa legibilidade e contraste

---

## 📱 Compatibilidade

- **Plataformas**: iOS e Android (através do React Native e Expo)
- **Tamanhos de Tela**: Responsivo a diferentes resoluções
- **Orientações**: Suporta retrato (otimizado para retrato)

---

**Versão do Documento**: 1.0.0  
**Última Atualização**: 2024  
**Aplicação**: Monitoramento de Alagamento - Sistema de Alertas Meteorológicos

