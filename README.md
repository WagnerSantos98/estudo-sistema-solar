# Sistema Solar Interativo

Um projeto de estudos que simula o Sistema Solar em 3D, desenvolvido para aprender e praticar React e Three.js — e que segue evoluindo junto com quem o escreveu.

![Capa do projeto](assets/capa.png)

## O que o projeto faz

- Visualização 3D do Sol, dos oito planetas e da Lua
- Planetas na posição aproximada da **data de hoje**, com períodos orbitais e inclinações axiais reais
- Clique em um planeta (na cena ou na lista) para a câmera voar até ele e acompanhá-lo na órbita
- Painel com dados **ao vivo** da API Le Système Solaire, com valores de referência locais caso ela não responda
- **No seu céu agora**: com a sua localização, mostra se o planeta está acima do horizonte e para onde olhar
- Contagem atualizada de corpos conhecidos (luas, asteroides, cometas)
- Menu de funções: zoom, visão geral, pausar, velocidade da simulação, órbitas, rótulos e tela cheia
- Atalhos de teclado e layout adaptado para celular

## Evolução

| | Versão 1 | Versão 2 |
|---|---|---|
| Interface | Material UI | CSS próprio por componente, ícones SVG próprios |
| Texturas | JPG 2048 px (~6,4 MB) | WebP 1024 px (~560 KB) |
| Modelos 3D | Uma esfera 64×64 por planeta | Geometria única compartilhada, inclinações reais, anéis com textura procedural, atmosfera com shader |
| Interação | Seleção só pela barra lateral | Clique na cena, câmera que segue o corpo, atalhos |
| Dados | Endpoint de planetas | Planetas, Sol e Lua + posições no céu + contagem de corpos, com cache |

## Tecnologias

- **Frontend:** React 19, Vite, Three.js, React Three Fiber, Drei
- **Backend:** Node.js, Express, Axios
- **Dados:** [Le Système Solaire API](https://api.le-systeme-solaire.net/swagger/)

## Estrutura

```
backend/
  index.js
  src/
    config/        # variáveis de ambiente (URL e chave da API)
    controllers/   # tratamento das requisições
    routes/        # definição das rotas /api
    services/      # chamadas à API externa + cache em memória
    utils/         # tradução de nomes e formatação dos dados
frontend/
  src/
    components/    # SolarSystem (cena 3D), Sidebar, Toolbar, PlanetInfo, Overview...
    context/       # PlanetContext (seleção e dados) e SceneContext (simulação e câmera)
    data/          # fonte única dos corpos celestes
    hooks/         # atalhos de teclado, tela cheia
    services/      # cliente da API
    utils/         # formatação e constantes da simulação
```

## Rotas da API (backend)

| Rota | Descrição |
|---|---|
| `GET /api/planet/:nome` | Dados de um corpo (`terra`, `marte`, `sol`, `lua`... em português, inglês ou francês) |
| `GET /api/planets` | Dados dos oito planetas |
| `GET /api/sun` | Dados do Sol |
| `GET /api/sky?lat=&lon=` | Altitude e azimute de cada corpo para o observador, agora |
| `GET /api/knowncount` | Quantidade de planetas, luas, asteroides e cometas conhecidos |

## Como rodar o projeto

1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/sistema-solar.git
cd sistema-solar
```

2. Backend — a API Le Système Solaire exige uma chave gratuita ([gere aqui](https://api.le-systeme-solaire.net/generatekey.html))

```bash
cd backend
cp .env.example .env   # preencha API_SYSTEM_SOLAR
npm install
npm run dev
```

3. Frontend (em outro terminal)

```bash
cd frontend
npm install
npm run dev
```

O `npm run dev` usa o backend local (`.env.development`) e o `npm run build` usa o backend publicado (`.env.production`).

## Como usar

- Arraste para girar a câmera e use a roda do mouse (ou pinça) para o zoom
- Clique em um planeta ou na lista para ver as informações
- `Espaço` pausa, `R` volta à visão geral, `←` `→` navegam entre os corpos e `?` lista todos os atalhos

## Aprendizados

- Manipulação de objetos 3D com Three.js e integração com React
- Gerenciamento de estado com Context API (separando dados de UI e estado da cena)
- Animação de câmera, shaders simples e texturas procedurais
- Otimização de assets e de chamadas a APIs externas (cache em memória e na CDN)

## Agradecimentos

- Le Système Solaire pelos dados planetários abertos
- NASA pelas referências científicas
- Comunidade Three.js e React Three Fiber pela documentação
