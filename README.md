# System Design — Sistema de Gestão de Pagamentos e Gastos

Blueprint interativo da arquitetura do sistema (Monólito Modular com Angular SPA, Spring Boot 3 e PostgreSQL).

## Estrutura do Projeto

```text
pem-lvs-systemdesign/
├── index.html                        # Entry point da documentação interativa
├── README.md                         # Documentação da estrutura e execução
├── .editorconfig                     # Padronização de formatação
├── .gitignore                        # Regras de arquivos ignorados no Git
└── src/
    ├── config/
    │   └── tailwind.config.js        # Tema, paleta de cores e tipografia Tailwind
    ├── styles/
    │   └── main.css                  # Estilos globais, scrollbar, animações e padrões
    ├── data/
    │   ├── flows.data.js             # Definição dos 6 fluxos de interação E2E
    │   └── sequences.data.js         # Definição dos diagramas de sequência do backend
    └── js/
        ├── main.js                   # Ponto de entrada e inicialização dos módulos
        ├── utils/
        │   └── dom.js                # Utilitários compartilhados de manipulação de DOM
        └── modules/
            ├── navigation.js         # Menu mobile, scroll suave e scroll spy
            ├── flow-simulator.js     # Renderização e simulação passo a passo dos fluxos
            └── sequence-diagram.js   # Renderização dinâmica dos diagramas de sequência
```

## Como Executar

O projeto não exige etapa de build e pode ser executado de duas formas:

1. **Abertura direta:** abra o arquivo `index.html` diretamente no navegador.
2. **Servidor local:** sirva a raiz do repositório com qualquer servidor estático (ex.: extensão *Live Server* no VS Code).
