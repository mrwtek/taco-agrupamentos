# Estado do trabalho

**Última atualização:** 26/11/2026

## Onde estamos
Etapa 1 (mapeamento) concluída. P01 e P02 decididas (D06: padronizar; D07: 13 variáveis, sem Energia e Cinzas). P03 absorvida pela comparação de todas as distâncias × métodos (seção 4 do notebook); P04 decidida (D09). P05 decidida (D10: K = 4 principal; K = 8 como detalhe). P06 decidida (D11). Mapa dos grupos no plano dos 2 primeiros componentes principais feito (seção 7, estático e interativo). Roteiro definitivo v1 montado (roteiro.md). Etapa 8 (misturas gaussianas) feita na seção 8 do notebook; proposta P07 (não usar a mistura na partição final) aguardando aprovação. Toda a análise está em `analise_agrupamentos.ipynb` (D08).

## Feito
- Estrutura de pastas e documentos (`CLAUDE.md`, `decisoes.md`, `roteiro.md`, `mapeamento_dados.md`, `glossario.md`).
- Capítulo 9 do livro extraído em texto (`referencias/cap09_agrupamentos.txt`) e em imagens por página (`referencias/cap09_paginas/`).
- Mapeamento do banco: `scripts/01_mapeamento_dados.py` → `saidas/tabelas/01_*.csv`, resumido em `mapeamento_dados.md`.
- `scripts/comum.py`, `02_variaveis_escala.py`, `03_extremos.py`, `04_distancias_metodos.py` (versão anterior em .py).
- Notebook `analise_agrupamentos.ipynb` com as seções 1–8 executadas, sem erros (26/11/2026).
- `README.md` e `.gitignore` para versionar o trabalho (30/11/2026); o PDF do livro e o material extraído dele ficam fora do repositório.

## Próximos passos
1. Responder às questões em aberto do roteiro (tempo, formato, autores).
2. Aprovar P07 e seguir no notebook as etapas 9–13 do roteiro (perfis e nomes, robustez, K = 8, comparação com a TACO, conclusões).
3. Produzir os slides (roteiro, Parte B: 25 slides previstos).

## Observações
- O `Projeto_Alimentos.xlsx` da raiz fica bloqueado para leitura pelo Python quando está aberto no Excel; os scripts usam a cópia em `dados/`. Se o professor enviar nova versão, recopiar para `dados/`.
- Biblioteca `python-pptx` não está instalada (só será necessária se os slides forem gerados em .pptx).
