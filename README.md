# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Kayke Gabriel M. A. de Carvalho
- Matricula: 12501086

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo                              | O que estava errado                                                                                                                   | Como corrigi                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `App.js`                             | `ListaScreen` chamava `useFavoritos()`, mas o app nao fornecia o `FavoritosProvider`, e a rota usava `ProdutoScreen`, que nao existia | Adicionei `FavoritosProvider` ao redor da navegacao e troquei a rota para `DetalheScreen`        |
| `src/screens/DetalheScreen.js`       | A tela tentava ler `produtoId` em `route.params`, mas a lista navega passando o parametro `id`                                        | Passei a obter `route.params?.id` e nao carregar dados quando o parametro estiver ausente        |
| `src/screens/DetalheScreen.js`       | O `setInterval` nao era cancelado ao sair da tela, mantendo atualizacoes desnecessarias                                               | Guardei o identificador do intervalo e adicionei `clearInterval(intervalo)` na limpeza do efeito |
| `package.json` e `package-lock.json` | O Expo estava em `~58.0.26`, incompatível com a versao esperada pelo SDK instalado                                                    | Atualizei o Expo para `~58.1.0` e sincronizei as dependencias com `npx expo install --fix`       |
| `.gitignore`                         | O diretorio local `.expo/` nao estava ignorado pelo Git                                                                               | Adicionei `.expo/` ao `.gitignore`                                                               |

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase: provadesenvolvimentohi

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
| ------- | -------- | ----- | ------------ |
|         |          |       |              |
