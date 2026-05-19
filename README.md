# Mobile – Aplicação Mobile React Native

## Introdução

Este projeto consiste no desenvolvimento da aplicação mobile para uma plataforma de blogging educacional, permitindo que professores criem e gerenciem conteúdos e usuários, enquanto alunos podem visualizar e pesquisar postagens.

A aplicação foi desenvolvida utilizando React Native com Expo e TypeScript, integrada à mesma API REST utilizada anteriormente na versão web.

O objetivo do projeto foi consolidar conhecimentos em desenvolvimento mobile com React Native, componentização, gerenciamento de estado, autenticação JWT, integração com APIs REST e organização escalável de código.

Além da migração da aplicação web para mobile, novas funcionalidades administrativas e melhorias de experiência também foram adicionadas.

## Integração com o Backend

Esta aplicação consome a API desenvolvida no projeto backend:
https://github.com/mxtheus/fiap-tech-challenge-2

A API é responsável por:
- Autenticação e autorização
- Persistência de dados
- Gerenciamento de usuários
- Gerenciamento de posts
- Controle de permissões por perfil

## Visão Geral da Aplicação

A aplicação permite:
- Registro e autenticação de usuários
- Diferenciação de perfis (**Professor** e **Aluno**)
- Visualização de posts
- Busca de posts por palavra-chave
- Visualização completa de posts
- Alteração de senha
- Criação, edição e exclusão de posts (Professor)
- Controle de status de posts (rascunho/publicado)
- Gerenciamento completo de usuários (Professor)
- Busca e filtros de usuários
- Bloqueio e desbloqueio de usuários
- Área administrativa para gerenciamento de conteúdo

## Arquitetura da Aplicação

O projeto segue uma arquitetura modular baseada em separação de responsabilidades, facilitando manutenção, reutilização de código e escalabilidade da aplicação.

A estrutura foi organizada da seguinte forma:
- **components**: componentes reutilizáveis da interface, separados entre componentes gerais de UI, componentes relacionados a posts e componentes relacionados a usuários
- **screens**: telas principais da aplicação, responsáveis pelo fluxo de navegação e composição da interface
- **services**: camada de comunicação com a API REST, centralizando autenticação, usuários, posts e configuração do cliente HTTP
- **context**: gerenciamento de estado global da autenticação através do `AuthContext`
- **hooks**: hooks customizados responsáveis por encapsular lógica reutilizável, como listagem, busca, paginação e gerenciamento de estado de posts e usuários
- **styles**: definição do tema global da aplicação, incluindo cores, espaçamentos, bordas e estilos reutilizáveis
- **types**: tipagens compartilhadas da aplicação
- **utils**: utilitários auxiliares utilizados em diferentes partes do sistema

## Autenticação

A autenticação da aplicação é baseada em JWT (JSON Web Token).
- O token é armazenado utilizando AsyncStorage
- O usuário é reconstruído a partir do token salvo
- O estado global de autenticação é controlado pelo AuthContext
- Em caso de erro **401 (Unauthorized)**:
  1. O usuário é automaticamente deslogado
  2. Os dados são removidos do AsyncStorage
  3. O usuário é redirecionado para a tela de login

## Interface e UX

A interface foi construída com foco em reutilização, simplicidade e experiência mobile:
- Tema global centralizado
- Componentes reutilizáveis
- Layout mobile-first
- Debounce em buscas
- Modais de confirmação
- Infinite scroll para listagens
- Componentização de listas, filtros e cards
- Navegação fluida entre telas

## Hooks Customizados

O projeto utiliza hooks customizados para separar lógica de negócio das telas.

**usePosts**
- Busca de posts
- Paginação
- Infinite scroll
- Controle de loading
- Busca com debounce

**useUsers**
- Listagem de usuários
- Filtros
- Paginação
- Controle de estado
- Bloqueio e ativação de usuários

## Funcionalidades Principais

### Autenticação e Conta
- Registro de usuários
- Login via JWT
- Logout automático
- Alteração de senha

### Consumo de Conteúdo
- Listagem de posts
- Busca de posts
- Visualização completa de posts
- Infinite scroll

### Gerenciamento de Conteúdo (Professor)
- Criação de posts
- Edição de posts
- Exclusão de posts
- Controle de status

### Gerenciamento de Usuários (Professor)
- Criação de usuários
- Edição completa de usuários
- Busca de usuários
- Filtros por perfil
- Filtros por status
- Bloqueio de usuários
- Reativação de usuários

## Como Executar o Projeto

### Pré-requisitos
- Node.js
- Emulador Android (Android Studio)
- Expo CLI

### Configuração de Ambiente

Antes de executar o projeto, é necessário criar um arquivo `.env` com base no arquivo de exemplo `.env.example`.

A aplicação utiliza apenas uma variável de ambiente para apontar para o back-end.
Exemplo:
```env
EXPO_PUBLIC_API_URL=http://192.168.0.10:3000
```

### Instalação e Execução

```bash
npm install
```

Com o emulador Android aberto:
```bash
npm run android
```

## Processo de Desenvolvimento

O desenvolvimento deste projeto começou com a migração da aplicação web em React para React Native.

Após a migração inicial, novas funcionalidades foram adicionadas e refinadas, incluindo:
- Gerenciamento completo de usuários
- Alteração de senha
- Melhorias visuais
- Reorganização da arquitetura
- Componentização
- Criação de hooks customizados

Como esta foi a primeira experiência prática com React Native, os principais desafios envolveram:
- Configuração do ambiente Android
- Execução do emulador
- Gerenciamento simultâneo de Docker, Android Studio e VSCode
- Adaptação de componentes React para React Native
- Diferenças entre navegador e ambiente mobile

Apesar disso, a experiência foi facilitada pela similaridade entre React e React Native.

O resultado final é uma aplicação mobile funcional, organizada e escalável, alinhada com boas práticas de desenvolvimento mobile utilizando React Native.

A aplicação evoluiu significativamente em relação à versão web original, principalmente na área administrativa e no gerenciamento de usuários.