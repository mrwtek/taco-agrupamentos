# CLAUDE.md — Trabalho de Análise de Agrupamentos (Multivariada II)

## Objetivo
Conduzir uma **análise de agrupamentos** no banco `Projeto_Alimentos.xlsx` (TACO, 573 alimentos × 15 variáveis nutricionais), seguindo **exclusivamente** o Capítulo 9 do livro do professor, e entregar uma **apresentação em slides** com as técnicas do livro, os resultados e as interpretações.

Enunciado do professor (aba `Instructions` da planilha):
> Aplicar Análise de Agrupamentos para encontrar grupos de alimentos com composição nutricional parecida. Pensar criticamente sobre quais variáveis devem entrar na análise e em que escala, decidir quantos grupos reter e descrever cada grupo. Os grupos encontrados coincidem com a classificação da própria tabela (`Grupo`)?

## Regras de conteúdo (obrigatórias)
1. **Fonte única:** livro *Métodos Estatísticos Multivariados* (PDF na raiz), **Capítulo 9 — Análise de agrupamentos, p. 148–176**. Outros capítulos só quando o próprio Cap. 9 remete a eles (ex.: ACP, Cap. 4, para a projeção dos grupos).
2. **Não inventar termos.** Usar a nomenclatura do livro (SQT, SQI, SQE, R², ligação simples/completa/média/centroide, método de Ward, k-médias, mistura gaussiana, responsabilidade, BIC, silhueta, Calinski-Harabasz, ARI, tabela de perfis etc.). A lista com páginas está em [glossario.md](glossario.md).
3. **Fórmulas e interpretações como no livro**, com a página citada (ex.: "Teorema 9.1, p. 150"). Se algo não estiver no livro, sinalizar explicitamente antes de usar.
4. **Interpretação próxima do texto do professor:** os exemplos 9.6 (USArrests) e 9.7 (pinguins), p. 166–172, são o modelo de condução e de redação.
5. Toda escolha de análise (variáveis, escala, método, K) é registrada em [decisoes.md](decisoes.md) com a justificativa e a página do livro.
6. Idioma: português do Brasil. Números sempre com a fonte (script/tabela que os gerou).

**Numeração de páginas:** usamos o número impresso no rodapé, que coincide com a página do PDF. (O sumário do livro indica o Cap. 9 na p. 146, mas o capítulo começa de fato na p. 148.)

## Estrutura da pasta
```
Projeto_Alimentos.xlsx          original do professor (NÃO alterar)
Métodos Estatísticos ... .pdf   livro do professor (NÃO alterar)
CLAUDE.md                       este arquivo
README.md                       apresentação do repositório (atualizar o "Andamento" a cada etapa)
.gitignore                      deixa de fora o PDF do livro e o material extraído dele
estado.md                       onde estamos e próximos passos
decisoes.md                     decisões tomadas e pendentes (com página do livro)
roteiro.md                      roteiro da análise e da apresentação
mapeamento_dados.md             diagnóstico do banco (etapa 1)
glossario.md                    termos e fórmulas do Cap. 9 com página
requirements.txt                bibliotecas Python
analise_agrupamentos.ipynb      FONTE OFICIAL da análise: dados, códigos, tabelas, figuras e leitura (D08)
dados/Projeto_Alimentos.xlsx    cópia de trabalho lida pelo notebook
referencias/cap09_agrupamentos.txt   texto extraído do Cap. 9 (p. 148–177)
referencias/cap09_paginas/pagNNN.png páginas do Cap. 9 em imagem (fórmulas e figuras)
scripts/                        versão anterior em .py das etapas 1–4, substituída pelo notebook (não editar)
saidas/tabelas/, saidas/figuras/     resultados gravados pelo notebook (prefixo da etapa: 01_, 02_...)
slides/agrupamento_taco.pptx    produto final (PowerPoint, D14)
slides/gerar_slides.js          gerador do .pptx (pptxgenjs); lê saidas/tabelas e saidas/figuras; editar aqui, não no .pptx
```

## Convenções técnicas
- Python 3.12 (`pandas`, `numpy`, `scipy`, `scikit-learn`, `matplotlib`). O livro usa as convenções do **scipy** (alturas do Ward como √(2Δ), p. 156) e do **scikit-learn** (BIC com "menor é melhor", estruturas `spherical/diag/tied/full`, p. 161–162).
- **Todo código novo vai para `analise_agrupamentos.ipynb`**, numa seção por etapa, com células de texto que citam a página do livro e trazem a leitura dos resultados. O notebook é autocontido (funções no início) e roda de cima a baixo a partir da raiz do projeto.
- O notebook lê `dados/Projeto_Alimentos.xlsx` (o original na raiz costuma ficar bloqueado pelo Excel/OneDrive).
- Cada etapa grava suas saídas com o prefixo da etapa (`01_`, `02_`...) em `saidas/`.
- Depois de editar, executar o notebook inteiro e conferir que não há erros (Jupyter: `nbformat`, `nbconvert`, `ipykernel` instalados).
- Sementes aleatórias fixas (k-médias, misturas) para reprodutibilidade.

## Fluxo de trabalho
1. Ler `estado.md` ao iniciar.
2. Antes de cada etapa, conferir no Cap. 9 (texto ou imagem da página) a fórmula/termo usado.
3. Ao terminar uma etapa: atualizar `estado.md`, registrar decisões em `decisoes.md`.
