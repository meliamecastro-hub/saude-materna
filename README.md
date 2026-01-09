# Saúde Materna - Plataforma Mobile

Aplicação React Native desenvolvida para a disciplina **Opcional III** do Instituto Superior Politécnico do Bié, com foco em saúde materna e alinhada aos **ODS 3 (Saúde e Bem-Estar) e ODS 5 (Igualdade de Género)**.

## 📱 Sobre o Projeto

Plataforma mobile educativa desenvolvida para apoiar mulheres grávidas e mães recentes na Província do Bié, oferecendo informações essenciais sobre cuidados pré-natais, centros de saúde locais e orientações validadas por profissionais.

### Funcionalidades Principais

- ✅ **Conteúdos Educativos**: Artigos informativos sobre cuidados pré-natais, nutrição, exercícios e saúde mental
- ✅ **Lista de Centros de Saúde**: Localização e contactos de centros especializados na Província do Bié
- ✅ **Pesquisa Inteligente**: Busca rápida por artigos e centros de saúde
- ✅ **Interface Moderna**: Design limpo e intuitivo com ícones profissionais

## 🚀 Instalação e Execução

### Pré-requisitos

- Node.js v20+ (recomendado v22)
- npm v10+
- Expo Go app (para testar no dispositivo móvel)

### Instalação

```bash
# Instalar dependências
npm install
```

### Executar

```bash
# Iniciar o servidor Expo
npm start

# Ou especificar a plataforma
npm run android    # Android
npm run ios        # iOS
npm run web        # Web (navegador)
```

**Atalhos no terminal Expo:**
- Pressione `a` para Android
- Pressione `i` para iOS
- Pressione `w` para Web
- Pressione `r` para recarregar

## 📁 Estrutura do Projeto

```
saude-materna/
├── src/
│   ├── components/
│   │   ├── InfoCard.js          # Card para artigos educativos
│   │   └── CentroItem.js        # Item para lista de centros
│   ├── screens/
│   │   ├── HomeScreen.js        # Ecrã principal com navegação
│   │   ├── EducativoScreen.js   # Lista de conteúdos educativos
│   │   └── CentrosScreen.js     # Lista de centros de saúde
│   ├── data/
│   │   └── mockData.json        # Dados mockados (artigos e centros)
│   └── navigation/
│       └── RootNavigator.js     # Configuração de navegação
├── assets/                       # Imagens e recursos
├── App.js                        # Ponto de entrada principal
├── app.json                      # Configuração Expo
├── package.json                  # Dependências do projeto
├── babel.config.js              # Configuração Babel
└── metro.config.js              # Configuração Metro Bundler
```

## 🎨 Componentes e Ecrãs

### HomeScreen
- Hero section com imagem e descrição
- Ações rápidas para navegação
- Grid de dicas do dia (hidratação, nutrição, descanso, movimento)
- Seção informativa sobre o app
- Footer com informações

### EducativoScreen
- **SectionList** agrupada por categoria
- Campo de pesquisa em tempo real
- Cards informativos (InfoCard) para cada artigo
- Footer com estatísticas

### CentrosScreen
- **FlatList** de centros de saúde
- Campo de pesquisa (nome, localização, serviços)
- Cards detalhados (CentroItem) com contacto clicável
- Footer com contador de resultados

## 🎯 Dados Mockados

### Artigos Educativos (6)
- Cuidados Pré-natais Essenciais
- Nutrição Adequada na Gravidez
- Exercício Físico Seguro
- Sinais de Alerta na Gravidez
- Preparação para o Parto
- Saúde Mental na Maternidade

### Centros de Saúde (5)
Todos localizados na **Província do Bié**:
- Hospital Central de Kuito
- Centro de Saúde Maternal Bié
- Clínica Materna do Bié
- Hospital Provincial Materno-Infantil
- Centro de Saúde Primário de Chinguar

## 🛠️ Tecnologias Utilizadas

- **React Native** ^0.73.0
- **Expo** ^50.0.0
- **React Navigation** ^6.1.9 (Stack Navigator)
- **@expo/vector-icons** ^14.1.0 (FontAwesome5, MaterialIcons)

## 📋 Requisitos Técnicos Atendidos

### 2ª Prova Parcelar ✅
- ✅ Mínimo 2 ecrãs funcionais (3 implementados)
- ✅ FlatList/SectionList implementadas
- ✅ useState para pesquisa dinâmica
- ✅ Layout responsivo com Flexbox
- ✅ Mock Data em JSON local
- ✅ React Navigation (Stack Navigator)
- ✅ Componentes reutilizáveis

### Projeto Final ✅
- ✅ Estrutura organizada de pastas
- ✅ Camada de dados (mockData.json)
- ✅ Design system básico
- ✅ UI consistente e acessível
- ✅ Documentação completa

## 🎨 Design System

### Paleta de Cores
- **Verde Principal** (#2E7D32): Tema de saúde
- **Verde Escuro** (#1B5E20): Títulos e destaques
- **Verde Claro** (#E8F5E9): Fundos suaves
- **Branco** (#FFFFFF): Cards e componentes
- **Texto Escuro** (#2C3E50): Textos principais
- **Azul** (#3498DB): Informações e ações

### Tipografia
- **Títulos**: fontWeight 800 (bold)
- **Subtítulos**: fontWeight 700
- **Textos**: fontWeight 700
- Fontes do sistema (San Francisco, Roboto)

## 📊 Estatísticas

- **Componentes Reutilizáveis**: 2 (InfoCard, CentroItem)
- **Ecrãs**: 3 (Home, Educativo, Centros)
- **Artigos Educativos**: 6
- **Centros de Saúde**: 5
- **Total de Linhas de Código**: ~1200+

## 🏆 Alinhamento aos ODS

### ODS 3 - Saúde e Bem-Estar
- Apoio durante a gravidez com informações essenciais
- Promoção de cuidados pré-natais adequados
- Acesso facilitado a centros de saúde locais

### ODS 5 - Igualdade de Género
- Empoderamento das mulheres grávidas
- Acesso à informação de saúde materna
- Suporte durante todas as etapas da gravidez

## ⚠️ Aviso Legal

Este aplicativo fornece informações educacionais sobre saúde materna. **Sempre consulte um profissional de saúde qualificado para diagnóstico e tratamento.**

## 📝 Notas de Desenvolvimento

### Implementado ✅
- Estrutura base com 3 ecrãs funcionais
- FlatList e SectionList com pesquisa
- Navegação completa entre ecrãs
- Componentes reutilizáveis
- Design moderno com ícones profissionais
- Layout responsivo e acessível

### Próximas Melhorias
- Calendário gestacional informativo
- Sistema de alertas de cuidados básicos
- Persistência de dados com AsyncStorage
- Detalhes expandidos de artigos

## 👨‍💻 Desenvolvido Para

**Instituto Superior Politécnico do Bié**  
**Disciplina**: Opcional III  
**Curso**: Engenharia Informática  
**Versão**: 2.0.0  
**Data**: Janeiro 2026

---

**Desenvolvido com ❤️ para apoiar a saúde materna na Província do Bié**
