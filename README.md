# Sistema Solar Interativo

Modelo 3D do Sistema Solar que roda no navegador, com dados planetários ao vivo e posição dos planetas no céu de quem está usando.

![Visão geral do Sistema Solar Interativo](assets/visao-geral.jpg)

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Arquitetura](#arquitetura)
- [Tecnologias](#tecnologias)
- [Estrutura de pastas](#estrutura-de-pastas)
- [API do backend](#api-do-backend)
- [Rodando localmente](#rodando-localmente)
- [Deploy](#deploy)
- [Controles e atalhos](#controles-e-atalhos)
- [Decisões técnicas](#decisões-técnicas)
- [Evolução do projeto](#evolução-do-projeto)
- [Aprendizados](#aprendizados)
- [Créditos](#créditos)

## Sobre o projeto

Comecei este projeto para aprender React e Three.js. A versão 2 é uma repaginação completa: interface própria, modelos 3D mais leves, interação direta com a cena e integração mais profunda com a API Le Système Solaire, mantendo a ideia original de explorar o Sistema Solar de forma visual.

O modelo está **fora de escala**: com distâncias e tamanhos reais, os planetas seriam pontos invisíveis. Os **períodos orbitais, as inclinações dos eixos e as posições de partida são reais**, então cada planeta aparece aproximadamente onde está na data de hoje.

## Funcionalidades

**Exploração 3D**
- Sol, os oito planetas e a Lua, com texturas, anéis e atmosfera
- Clique em um corpo, na cena ou na lista, e a câmera voa até ele e o acompanha na órbita
- Simulação do tempo com data visível, pausa e quatro velocidades (de 1 a 60 dias por segundo)

**Dados**
- Painel com massa, volume, densidade, gravidade, órbita, rotação, temperatura e luas, vindos da API ao vivo
- Valores de referência locais quando a API não responde, sem quebrar a interface
- **No seu céu agora**: com a localização do usuário, mostra se o planeta está acima do horizonte, a altitude e para que direção olhar
- Quantidade atualizada de planetas anões, luas, asteroides e cometas conhecidos

**Interface**
- Menu de funções: zoom, visão geral, pausa, velocidade, órbitas, rótulos e tela cheia
- Atalhos de teclado para todas as funções
- Layout adaptado para celular: lista em faixa no topo e painel como folha inferior

![Saturno selecionado com o painel de informações](assets/planeta-selecionado.jpg)

## Arquitetura

```
┌──────────────────────────┐      ┌───────────────────────────┐      ┌──────────────────────────┐
│ Frontend                 │      │ Backend                   │      │ Le Système Solaire API   │
│ React + React Three Fiber│ ───▶ │ Express (Vercel)          │ ───▶ │ /bodies  /positions      │
│ cena 3D e interface      │ /api │ chave, cache e tradução   │      │ /knowncount              │
└──────────────────────────┘      └───────────────────────────┘      └──────────────────────────┘
```

O frontend nunca fala direto com a API externa. O backend existe para:

- **Proteger a chave** da API, que fica só no servidor
- **Traduzir e formatar** os dados (nomes em português, números no padrão brasileiro, unidades legíveis)
- **Reduzir chamadas** com cache em memória e cabeçalhos de cache para a CDN da Vercel

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Frontend | React 19, Vite, Three.js, React Three Fiber, Drei |
| Backend | Node.js 22, Express, Axios |
| Dados | [Le Système Solaire API](https://api.le-systeme-solaire.net/swagger/) |
| Deploy | Vercel |

## Estrutura de pastas

```
backend/
├── index.js                 # servidor Express e exportação para a Vercel
└── src/
    ├── config/              # variáveis de ambiente (URL e chave da API)
    ├── routes/              # rotas /api
    ├── controllers/         # tratamento das requisições e respostas
    ├── services/            # chamadas à API externa e cache
    └── utils/               # tradução de nomes e formatação dos dados

frontend/
└── src/
    ├── components/
    │   ├── SolarSystem/     # cena 3D: Sol, planetas, Lua, anéis, órbitas, câmera
    │   ├── Sidebar/         # lista de corpos celestes
    │   ├── Toolbar/         # menu de funções
    │   ├── PlanetInfo/      # painel do corpo selecionado
    │   ├── Overview/        # painel de visão geral
    │   └── SkyPosition/     # "no seu céu agora"
    ├── context/             # PlanetContext (seleção e dados) e SceneContext (simulação)
    ├── data/                # fonte única dos corpos celestes
    ├── hooks/               # atalhos de teclado e tela cheia
    ├── services/            # cliente da API
    └── utils/               # formatação e constantes da simulação
```

## API do backend

| Rota | Descrição |
|---|---|
| `GET /api/planet/:nome` | Dados de um corpo. Aceita nomes em português, inglês ou francês (`terra`, `earth`, `terre`), incluindo `sol` e `lua` |
| `GET /api/planets` | Dados dos oito planetas |
| `GET /api/sun` | Dados do Sol |
| `GET /api/sky?lat=&lon=` | Altitude, azimute, ascensão reta e declinação de cada corpo para o observador, no momento atual |
| `GET /api/knowncount` | Quantidade de planetas, planetas anões, luas, asteroides e cometas conhecidos |
| `GET /` | Status do servidor, URL da API em uso e se a chave está configurada |

Exemplo de resposta de `GET /api/planet/terra` (resumida):

```json
{
  "nome": "Terra",
  "tipo": "Planeta",
  "caracteristicasFisicas": { "massa": "5,972 × 10^24 kg", "raioMedio": "6.371 km" },
  "gravidade": { "superficial": "9,81 m/s²", "velocidadeEscape": "11,19 km/s" },
  "orbita": { "distanciaMedia": "149,6 milhões de km", "periodoOrbital": "365,3 dias" },
  "luas": { "quantidade": 1 }
}
```

## Rodando localmente

**Pré-requisitos:** Node.js 22 e uma chave gratuita da API Le Système Solaire ([gere aqui](https://api.le-systeme-solaire.net/generatekey.html)).

```bash
git clone https://github.com/WagnerSantos98/estudo-sistema-solar.git
cd estudo-sistema-solar
```

**Backend**

```bash
cd backend
cp .env.example .env   # preencha API_SYSTEM_SOLAR com a sua chave
npm install
npm run dev            # http://localhost:3000
```

**Frontend** (em outro terminal)

```bash
cd frontend
npm install
npm run dev            # abra o endereço exibido no terminal
```

### Variáveis de ambiente

| Arquivo | Variável | Descrição |
|---|---|---|
| `backend/.env` | `API_SYSTEM_SOLAR` | Chave da API Le Système Solaire (obrigatória) |
| `backend/.env` | `API_BASE_URL` | URL da API (opcional, padrão `https://api.le-systeme-solaire.net/rest`) |
| `backend/.env` | `PORT` | Porta do servidor (opcional, padrão `3000`) |
| `frontend/.env.development` | `VITE_API_URL` | Backend usado no `npm run dev` (local) |
| `frontend/.env.production` | `VITE_API_URL` | Backend usado no `npm run build` (publicado) |

Os arquivos `.env` do backend não são versionados; use o `.env.example` como modelo.

## Deploy

Backend e frontend são publicados como projetos separados na Vercel.

- **Backend:** cadastre `API_SYSTEM_SOLAR` nas variáveis de ambiente do projeto. O arquivo `vercel.json` já direciona todas as rotas para o Express.
- **Frontend:** o build usa automaticamente o `frontend/.env.production`, que aponta para o backend publicado.

Para conferir o backend em produção, acesse a rota `/`: ela deve mostrar `apiKeyConfigured: true` e a URL da API em uso.

## Controles e atalhos

| Ação | Mouse / toque | Teclado |
|---|---|---|
| Girar a câmera | Arrastar | — |
| Zoom | Roda do mouse / pinça | `+` `−` |
| Selecionar um corpo | Clicar na cena ou na lista | `←` `→` |
| Voltar à visão geral | Botão de visão geral | `R` ou `Esc` |
| Pausar / continuar | Botão de pausa | `Espaço` |
| Mudar a velocidade | Botão de velocidade | `[` `]` |
| Órbitas e rótulos | Botões da barra | `O` e `L` |
| Tela cheia | Botão da barra | `F` |
| Lista de atalhos | Botão de teclado | `?` |

## Decisões técnicas

- **Posições reais com órbitas simplificadas.** Cada planeta parte da sua longitude média na época J2000 e avança pelo período orbital real, em órbita circular. É simples de calcular a cada quadro e coloca os planetas no lado certo do Sol para a data atual.
- **Rotação comprimida.** Os períodos de rotação vão de 10 horas (Júpiter) a 243 dias (Vênus). A velocidade visual usa a raiz quadrada da proporção real, então a ordem entre os planetas se mantém e todos continuam perceptíveis.
- **Leveza.** Texturas em WebP 1024 px, uma única geometria de esfera compartilhada por todos os corpos, anéis e brilho do Sol gerados em código (sem imagens extras), uma só fonte de luz e bibliotecas 3D separadas em pacotes próprios para melhor cache.
- **Câmera que acompanha.** Ao selecionar um corpo, a câmera interpola até ele e passa a segui-lo na órbita. O centro da imagem é deslocado para a área livre da tela, para o planeta não ficar escondido atrás do painel.
- **Resiliência.** Cada dado do painel tem um valor de referência local. Se a API falha, o painel continua completo e indica que está usando valores de referência.

## Evolução do projeto

A primeira versão, feita com menos recursos, já tinha a cena 3D, as texturas e o painel de informações. A versão 2 manteve essa base e reconstruiu o resto.

![Primeira versão do projeto](assets/capa.png)

| | Versão 1 | Versão 2 |
|---|---|---|
| Interface | Material UI | CSS próprio por componente e ícones SVG próprios |
| Texturas | JPG 2048 px, cerca de 6,4 MB | WebP 1024 px, cerca de 560 KB |
| Modelos 3D | Uma esfera por planeta | Geometria compartilhada, inclinações reais, anéis procedurais e atmosfera |
| Interação | Seleção pela barra lateral | Clique na cena, câmera que segue o corpo, menu de funções e atalhos |
| Posições | Ângulos fixos | Posição aproximada da data atual |
| Dados | Planetas | Planetas, Sol e Lua, posição no céu e contagem de corpos, com cache |

## Aprendizados

- Integrar Three.js ao React com React Three Fiber, controlando a ordem de atualização dos quadros
- Separar o estado em contextos por responsabilidade: dados e seleção de um lado, simulação e câmera do outro
- Animar câmera, escrever shaders simples e gerar texturas por código
- Otimizar assets e chamadas a APIs externas com cache em memória e na CDN
- Configurar ambientes de desenvolvimento e produção com Vite e Vercel

## Créditos

- [Le Système Solaire](https://api.le-systeme-solaire.net/) pelos dados planetários abertos
- NASA pelas referências científicas
- Comunidades do Three.js e do React Three Fiber pela documentação
