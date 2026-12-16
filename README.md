# nepher-frontend
Repositório dedicado a interface dos aplicativos para os dois tipos de perfil: clientes e profissionais.

Feito com React Native, TypeScript e Expo (SDK 58).

## Rodar

```bash
npm install
npm start
```

Leia o QR code com o Expo Go, ou pressione `a` (Android), `i` (iOS) ou `w` (navegador).
O Expo Go precisa ser compatível com o SDK 58.

Antes de enviar código: `npm run typecheck` e `npm run lint`.

## Conectar ao backend

Sem configuração, o app usa os dados de exemplo de `src/services/home/mock.ts`.
Para usar o backend:

1. Copie `.env.example` para `.env` e preencha `EXPO_PUBLIC_API_URL`.
2. Reinicie o `npm start`.
3. Ajuste as rotas em `src/services/home/http.ts`, que são provisórias.

| Rota provisória | Retorno (tipos em `src/types/home.ts`) |
| --- | --- |
| `GET /me/location` | `UserLocation` |
| `GET /me/appointments/next` | `Appointment`, `null` ou 204 |
| `GET /categories` | `Category[]` |
| `GET /professionals/nearby` | `NearbyProfessional[]` |

`/professionals/nearby` aceita `search`, `category`, `maxDistanceMeters` e `homeVisit`, todos opcionais.
Datas são ISO 8601 com fuso, e valores são em centavos.

Quando houver login, chame `setAuthToken(token)` (`src/lib/api-client.ts`) e as requisições passam a levar `Authorization: Bearer`.
O token fica só em memória; guarde-o com `expo-secure-store`.

## Estrutura

```
src/
  app/            rotas (Expo Router); (cliente) reúne as abas do perfil cliente
  components/     home/ (tela de início), icons/ e ui/ (reutilizáveis)
  constants/      cores e fontes
  hooks/          consultas com TanStack Query
  lib/            cliente HTTP, ambiente e formatação
  services/       contrato, versão HTTP e versão de exemplo
  types/          tipos do domínio
```
