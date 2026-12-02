# 🎬 vizzu-frontend — App da Biblioteca de Filmes

Frontend em **React Native + Expo** da Atividade 3 (App Fullstack).
Consome a API própria ([vizzu-backend](https://github.com/igorbarbosaws/vizzu-backend)) e implementa o **CRUD completo** da
entidade Filme: cadastrar, listar, editar e excluir.

## 📱 Telas

| Tela | Função |
|---|---|
| **Biblioteca** | Lista os filmes (GET), exclui com confirmação (DELETE), botão + abre o cadastro |
| **Formulário** | Cadastro (POST) ou edição (PUT) — a mesma tela decide pelo parâmetro recebido |

## 🚀 Como rodar

```bash
npm install
npx expo install --fix   # alinha as versões das libs com o SDK do Expo
```

> Se o Expo Go do celular avisar que o projeto usa um SDK incompatível, rode
> `npx expo install expo@latest` e depois `npx expo install --fix`.

1. **Antes de tudo**: ajuste o IP da API em `src/api.js` — use o IP do seu
   computador na rede Wi-Fi (o celular não entende `localhost`!). No Windows,
   descubra com o comando `ipconfig`.
2. Suba o backend (`npm start` na pasta do `vizzu-backend`). Celular e PC precisam estar na **mesma rede Wi-Fi**
3. `npx expo start` e escaneie o QR Code com o Expo Go

## 🛠️ Tecnologias

React Native · Expo · React Navigation (stack) · React Native Paper · fetch (HTTP)

## 🔗 Backend

Repositório da API: https://github.com/igorbarbosaws/vizzu-backend
