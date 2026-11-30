# Análise de agrupamentos da Tabela TACO

Trabalho de análise multivariada: agrupar 573 alimentos da Tabela Brasileira de Composição de Alimentos (TACO) pela composição nutricional e verificar se os grupos encontrados coincidem com a classificação da própria tabela.

> **Status (30/11/2026): análise concluída** (13 etapas; decisões D06–D13; ver [Andamento](#andamento)). Slides prontos em `slides/agrupamento_taco.pptx` (falta preencher autores e disciplina na capa).

## A pergunta

Enunciado do professor (aba `Instructions` da planilha):

> Aplicar Análise de Agrupamentos para encontrar grupos de alimentos com composição nutricional parecida. Pense criticamente sobre quais variáveis devem entrar na análise e em que escala, decida quantos grupos reter e descreva cada grupo. Os grupos encontrados coincidem com a classificação da própria tabela (`Grupo`)?

## Referência teórica

Toda a análise segue o **Capítulo 9 — Análise de agrupamentos (p. 148–176)** do livro-texto da disciplina, *Métodos Estatísticos Multivariados*. Termos, fórmulas e interpretações são os do livro, com a página citada. Os Exemplos 9.6 (estados americanos) e 9.7 (pinguins) são o modelo de condução. O que não está no livro é sinalizado como tal no notebook. O livro **não** é redistribuído neste repositório.

Termos e fórmulas usados, com página: [glossario.md](glossario.md).

## Dados

| Item | Valor |
|---|---|
| Fonte | TACO, 4ª ed. revisada e ampliada, NEPA/Unicamp (2011), segundo a aba `Instructions` |
| Arquivo | `Projeto_Alimentos.xlsx` (abas `Data` e `Instructions`), fornecido pelo professor |
| Observações | 573 dos 597 alimentos da TACO, valores por 100 g da parte comestível |
| Variáveis | 15 quantitativas (umidade, energia, proteína, lipídios, colesterol, carboidrato, fibra, cinzas, cálcio, magnésio, fósforo, ferro, sódio, potássio, zinco) |
| Rótulo externo | `Grupo` da TACO, 15 categorias (de 5 a 114 alimentos); não entra no cálculo dos grupos |
| Faltantes | nenhum; traços e valores "não se aplica" foram codificados como 0 pelo professor |

Diagnóstico completo: [mapeamento_dados.md](mapeamento_dados.md).

## Principais decisões

Cada decisão, com a justificativa e a página do livro, está em [decisoes.md](decisoes.md).

| # | Decisão | Por quê (resumo) | Livro |
|---|---|---|---|
| D06 | Padronizar as variáveis, $D^{-1}(x-\bar x)$ | Na escala original, o Sódio responde por 93,1% da SQT | p. 33, 149; Fig. 9.7 |
| D07 | 13 variáveis no agrupamento; Energia e Cinzas só descrevem os grupos | Energia ≈ 4·P + 9·L + 4·C (r = 0,998); Cinzas × Sódio (r = 0,96); retirá-las muda pouco a partição (ARI 0,80–0,85) | p. 164 |
| D09 | Distância euclidiana; Ward para ler o dendrograma; k-médias partindo dos centroides de Ward; k-medoides (Manhattan) como conferência | Comparação de 27 combinações distância × método: as ligações simples, média e centroide deixam ≥ 95% dos alimentos num só grupo; Mahalanobis encolhe a separação | p. 152–165, 174; Ex. 9.6 |
| D10 | K = 4 como partição principal; K = 8 como nível de detalhe | Saltos do Ward, cotovelo do R², máximo local do Calinski-Harabasz e estabilidade por reamostragem (ARI 0,98) | p. 163–164, 176 |
| D11 | Manter todas as formas de preparo; usá-las só para descrever os grupos | 22 de 93 alimentos mudam de grupo conforme o preparo (cru × cozido × frito) | p. 164 |
| D12 | A mistura gaussiana não substitui o k-médias; serve de conferência, como no Ex. 9.6 | BIC sem mínimo até K = 10; há correlações dentro dos grupos, mas assimetria e zeros codificados violam o pressuposto normal | p. 160–164 |
| D13 | Nomes curtos dos 4 grupos, pelo perfil | Cada nome se explica pelas medianas; confirma escala, método e K | p. 164; Tab. 9.3 |

## Resultados

Partição principal: **k-médias com K = 4** sobre as 13 variáveis padronizadas. R² = 43,9%; silhueta média = 0,36, o que indica estrutura fraca: os grupos são fatias de um contínuo (p. 163, 169).

| Grupo | Alimentos | Perfil (medianas por 100 g) |
|---|---:|---|
| Aquosos e pouco energéticos | 257 | umidade de 86,5% e 51 kcal: frutas, hortaliças, bebidas, preparações cozidas |
| Proteicos de origem animal | 168 | proteína de 21,5 g e colesterol de 84,5 mg, sem carboidrato nem fibra: carnes, pescados, ovos, queijos |
| Secos e energéticos | 125 | umidade de 12,2%, carboidrato de 62,4 g e 369 kcal: cereais, açúcares, panificados, salgados, óleos e gorduras |
| Secos, ricos em fibra e minerais | 23 | fibra de 20,2 g, potássio de 1.132 mg, magnésio de 178 mg: leguminosas cruas, nozes, sementes, alimentos em pó |

- No plano dos dois primeiros componentes principais (49,1% da variância), os grupos ocupam regiões diferentes, mas encostam uns nos outros ([figura](saidas/figuras/07_mapa_grupos_cp.png) · [versão interativa](saidas/figuras/07_mapa_grupos_interativo.html)).
- A partição se mantém quando o método muda: 89,7% dos alimentos ficam no mesmo grupo no Ward, no k-médias e no k-medoides (Manhattan). As discordâncias se concentram em duas fronteiras: alimentos com muita água e muita proteína (peixes crus, preparações mistas) e os óleos e gorduras ([figura](saidas/figuras/10_fronteira.png)).
- Com K = 8, os 4 grupos continuam quase inteiros e aparecem dois grupos com sentido nutricional (ricos em gordura: óleos, manteigas, margarinas e toucinho; ricos em cálcio: queijos e peixes pequenos com espinha) e dois grupos de extremos (caldos em tablete e bacalhau; coentro desidratado) ([figura](saidas/figuras/11_perfis_k8.png)).
- A forma de preparo muda o grupo do alimento: o feijão cru está entre os secos e o cozido entre os aquosos. A TACO classifica pela origem; os grupos encontrados refletem a composição por 100 g.
- **Resposta à pergunta do professor:** os grupos **não** coincidem com os 15 grupos da TACO (ARI = 0,30 com K = 4; 0,28 mesmo forçando 15 grupos), mas coincidem com as grandes famílias: origem animal; aquosos (frutas, verduras, bebidas, cozidos); secos e energéticos (cereais, açúcares, gorduras); grãos e sementes secos. A TACO classifica pela origem, e o agrupamento pela composição por 100 g, que muda com o preparo ([figura](saidas/figuras/12_taco_x_k4.png)).

## Andamento

| Etapa | Seção do notebook | Situação |
|---|---|---|
| 1. Mapeamento dos dados | 1 | concluída |
| 2. Escala e variáveis | 2 | concluída |
| 3. Valores extremos | 3 | concluída |
| 4. Todas as distâncias × métodos | 4 | concluída |
| 5. Número de grupos | 5 | concluída |
| 6. Forma de preparo | 6 | concluída |
| 7. Mapa nos dois primeiros componentes principais | 7 | concluída |
| 8. Misturas gaussianas | 8 | concluída (D12) |
| 9. Tabela de perfis (médias e medianas) e nomes curtos | 9 | concluída (D13) |
| 10. Conferência de robustez (k-medoides) | 10 | concluída |
| 11. K = 8 como nível de detalhe | 11 | concluída |
| 12. Comparação com o `Grupo` da TACO | 12 | concluída |
| 13. Conclusões | 13 | concluída |
| Slides em PowerPoint (20 + 2 de apêndice, até 20 min) | `slides/` | prontos; capa com autores e disciplina a preencher |

Roteiro completo da análise e dos slides: [roteiro.md](roteiro.md). Situação do dia: [estado.md](estado.md).

## Estrutura do repositório

```
analise_agrupamentos.ipynb      análise completa: código, tabelas, figuras e leitura dos resultados (fonte oficial)
Projeto_Alimentos.xlsx          base original do professor (não alterar)
dados/Projeto_Alimentos.xlsx    cópia de trabalho lida pelo notebook
saidas/tabelas/                 tabelas geradas pelo notebook (prefixo = etapa: 01_, 02_, ...)
saidas/figuras/                 figuras geradas pelo notebook
decisoes.md                     decisões tomadas e propostas pendentes, com página do livro
roteiro.md                      roteiro da análise e da apresentação
estado.md                       onde estamos e próximos passos
mapeamento_dados.md             diagnóstico do banco de dados
glossario.md                    termos e fórmulas do Cap. 9, com página
scripts/                        versão anterior em .py das etapas 1–4 (substituída pelo notebook)
slides/agrupamento_taco.pptx    apresentação final (PowerPoint, 22 slides com anotações do apresentador)
slides/gerar_slides.js          gera o .pptx a partir de saidas/ (Node.js + pptxgenjs)
CLAUDE.md                       instruções de trabalho para o assistente de IA usado no projeto
requirements.txt                bibliotecas Python
```

Ficam fora do controle de versão (ver `.gitignore`): o PDF do livro e o texto e as imagens extraídos dele em `referencias/`.

## Como reproduzir

Requer Python 3.12. No PowerShell, a partir da raiz do repositório:

```powershell
python -m pip install -r requirements.txt
```

```powershell
python -m nbconvert --to notebook --execute --inplace analise_agrupamentos.ipynb
```

O segundo comando executa o notebook de cima a baixo (cerca de 1 minuto e meio) e regrava as tabelas e figuras em `saidas/`. As sementes aleatórias são fixas, então os resultados se repetem. Para ler e rodar célula a célula, abra o notebook no VS Code ou no Jupyter.

Para gerar os slides de novo (depois de rodar o notebook), na pasta `slides/`:

```powershell
npm install
```

```powershell
node gerar_slides.js
```

Se o Excel estiver com `Projeto_Alimentos.xlsx` aberto, o Python pode não conseguir ler o arquivo da raiz; por isso o notebook lê a cópia em `dados/`.

## Relação com o trabalho do grupo

Outro integrante do grupo fez uma análise do mesmo banco em [juli4n03/taco-analise-agrupamentos](https://github.com/juli4n03/taco-analise-agrupamentos). As duas análises fizeram escolhas diferentes; segundo o README daquele repositório:

| Ponto | Este repositório | Repositório do grupo |
|---|---|---|
| Variáveis no agrupamento | 13 (sem Energia e Cinzas) | 12 (sem Energia, Cinzas e Umidade) |
| Escala | padronização (Z) | log(1 + x) seguido de padronização |
| Método | Ward → k-médias | Ward → k-médias |
| Número de grupos | K = 4 (K = 8 como detalhe) | K = 5 |
| Mistura gaussiana | aplicada; BIC sem mínimo, não usada na partição | BIC com mínimo em K = 5 |
| Apresentação | slides a produzir | Beamer (33 slides) |

A transformação logarítmica não está no Cap. 9; por isso, aqui, ela não foi usada (regra de seguir o livro). As diferenças de escala e de variáveis explicam boa parte das diferenças nos resultados e podem ser discutidas na apresentação final do grupo.
