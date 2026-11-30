# Estado do trabalho

**Última atualização:** 30/11/2026

## Onde estamos
Etapa 1 (mapeamento) concluída. P01 e P02 decididas (D06: padronizar; D07: 13 variáveis, sem Energia e Cinzas). P03 absorvida pela comparação de todas as distâncias × métodos (seção 4 do notebook); P04 decidida (D09). P05 decidida (D10: K = 4 principal; K = 8 como detalhe). P06 decidida (D11). Mapa dos grupos no plano dos 2 primeiros componentes principais feito (seção 7, estático e interativo). Roteiro definitivo v1 montado (roteiro.md). Etapa 8 (misturas gaussianas) concluída nas seções 8 e 8.4 do notebook; P07 decidida (D12: mistura só como conferência). Etapa 9 (tabela de perfis com médias e medianas, perfis padronizados) concluída na seção 9; nomes curtos decididos (D13) e aplicados no notebook e nas figuras. Etapa 10 (robustez: Ward × k-médias × k-medoides) concluída na seção 10. Etapa 11 (K = 8 como detalhe) concluída na seção 11. Etapa 12 (comparação com a TACO) concluída na seção 12. Etapa 13 (conclusões) concluída na seção 13: **análise completa**. Slides em PowerPoint prontos (`slides/agrupamento_taco.pptx`, 22 slides com anotações), gerados por `slides/gerar_slides.js`. Repositório no GitHub: mrwtek/taco-agrupamentos. Toda a análise está em `analise_agrupamentos.ipynb` (D08).

## Feito
- Estrutura de pastas e documentos (`CLAUDE.md`, `decisoes.md`, `roteiro.md`, `mapeamento_dados.md`, `glossario.md`).
- Capítulo 9 do livro extraído em texto (`referencias/cap09_agrupamentos.txt`) e em imagens por página (`referencias/cap09_paginas/`).
- Mapeamento do banco: `scripts/01_mapeamento_dados.py` → `saidas/tabelas/01_*.csv`, resumido em `mapeamento_dados.md`.
- `scripts/comum.py`, `02_variaveis_escala.py`, `03_extremos.py`, `04_distancias_metodos.py` (versão anterior em .py).
- Notebook `analise_agrupamentos.ipynb` com as seções 1–13 executadas, sem erros (30/11/2026).
- `README.md` e `.gitignore` para versionar o trabalho (30/11/2026); o PDF do livro e o material extraído dele ficam fora do repositório.

## Próximos passos
1. Informar autores e disciplina para a capa.
2. Preencher autores e disciplina na capa (slide 1, em `gerar_slides.js`) e gerar de novo.
3. Ensaiar a apresentação (até 20 minutos); as anotações do apresentador trazem o roteiro de fala.

## Observações
- O `Projeto_Alimentos.xlsx` da raiz fica bloqueado para leitura pelo Python quando está aberto no Excel; os scripts usam a cópia em `dados/`. Se o professor enviar nova versão, recopiar para `dados/`.
- Os slides serão em .pptx (D14).
