# Glossário do Capítulo 9 — termos e fórmulas com página

Referência obrigatória para a redação dos slides: usar estes termos, nesta forma.
Páginas = número impresso no rodapé do livro (= página do PDF). Imagens em `referencias/cap09_paginas/pagNNN.png`.

## Conceitos de base
| Termo | Definição / fórmula (como no livro) | Página |
|---|---|---|
| Análise de agrupamentos | Técnica exploratória para dividir as observações em grupos, parecidas dentro e diferentes entre grupos; não há rótulo. | 148 |
| Agrupamento (Def. 9.1) | Partição de x₁,…,xₙ em K conjuntos não vazios e disjuntos C₁,…,C_K; cada observação pertence a exatamente um grupo. | 148 |
| Distância euclidiana | d(xᵢ,xⱼ) = √[(xᵢ−xⱼ)ᵀ(xᵢ−xⱼ)] = √Σₗ(xᵢₗ−xⱼₗ)² | 148 |
| Dissimilaridade (d²) | Quadrado da distância euclidiana; não obedece à desigualdade triangular, mas se liga às somas de quadrados. | 148 |
| Padronização | Com unidades diferentes, padronizar antes de calcular distâncias; com a mesma unidade e variabilidade informativa, manter a escala original. | 149 |
| Matriz de distâncias D | Matriz n×n, simétrica, zeros na diagonal. | 149 |
| Centroide | x̄ₖ = (1/nₖ) Σ_{i∈Cₖ} xᵢ | 149 |

## Partições e somas de quadrados (9.1)
| Termo | Fórmula | Página |
|---|---|---|
| SQT | Σᵢ (xᵢ−x̄)ᵀ(xᵢ−x̄) | 150 |
| SQI (dentro dos grupos) | Σₖ Σ_{i∈Cₖ} (xᵢ−x̄ₖ)ᵀ(xᵢ−x̄ₖ) | 150 |
| SQE (entre os grupos) | Σₖ nₖ (x̄ₖ−x̄)ᵀ(x̄ₖ−x̄) | 150 |
| Teorema 9.1 | SQT = SQI + SQE, para qualquer partição | 150 |
| R² | SQE/SQT = 1 − SQI/SQT: fração da dispersão total explicada pela partição | 150 |
| Observação | Acrescentar grupos nunca aumenta a SQI; ela sozinha não decide K. | 151 |

## Agrupamento hierárquico (9.2)
| Termo | Definição | Página |
|---|---|---|
| Aglomerativo / divisivo | Aglomerativo funde os dois grupos mais próximos a cada passo; divisivo parte um grupo em dois (não usado: 2ⁿ⁻¹−1 divisões). | 151 |
| Dendrograma | Árvore das fusões; cada fusão na altura em que aconteceu; cortar numa altura que atravesse K ramos dá K grupos. | 151 |
| Ligação simples | d(Cᵢ,Cⱼ) = mín d(x,y) | 152 |
| Ligação completa | d(Cᵢ,Cⱼ) = máx d(x,y) | 152 |
| Ligação média | d(Cᵢ,Cⱼ) = (1/nᵢnⱼ) ΣΣ d(x,y) | 152 |
| Ligação por centroide | d(Cᵢ,Cⱼ) = d(x̄ᵢ,x̄ⱼ) | 152 |
| Método de Ward (Prop. 9.1) | Funde os dois grupos cuja união aumenta menos a SQI: Δ(Cᵢ,Cⱼ) = [nᵢnⱼ/(nᵢ+nⱼ)] (x̄ᵢ−x̄ⱼ)ᵀ(x̄ᵢ−x̄ⱼ) (Eq. 9.1) | 153 |
| Alturas de Ward | Registram os aumentos de SQI (somam SQT); o scipy desenha √(2Δ). | 156 |
| Escolha da ligação | Ward e completa preferem grupos compactos e arredondados; simples recupera formas alongadas mas encadeia. | 156 |
| Inversão | Fusão em altura menor que a anterior (ligação por centroide). | 156 |

## K-médias (9.3)
| Termo | Definição | Página |
|---|---|---|
| K-médias | Fixa K e minimiza a SQI; alterna atribuição (centroide mais próximo) e atualização (média do grupo). | 158 |
| Convergência (Prop. 9.2) | A função objetivo nunca aumenta; termina em número finito de passos; pode parar em mínimo local. | 158 |
| Regiões de Voronoi | Regiões convexas de pontos mais próximos de cada centroide; fronteira = mediatriz. | 158 |
| Várias partidas / k-médias++ | Rodar de várias partidas e ficar com a menor SQI; k-médias++ espalha as sementes. | 159 |
| Ward + k-médias | Dendrograma ajuda a escolher K; centroides de Ward como partida do k-médias. | 159 |
| Limitações | Grupos de dispersões desiguais, elípticos inclinados ou não convexos (Fig. 9.5). | 159–160 |

## Misturas gaussianas (9.4)
| Termo | Fórmula / definição | Página |
|---|---|---|
| Mistura gaussiana | f(x) = Σₖ πₖ φ(x; μₖ, Σₖ) (Eq. 9.2) | 160 |
| Log-verossimilhança | ℓ(θ) = Σᵢ ln Σₖ πₖ φ(xᵢ; μₖ, Σₖ) | 160 |
| Responsabilidade | τᵢₖ = P(Zᵢ=k │ xᵢ) = πₖφ(xᵢ;μₖ,Σₖ) / Σₗ πₗφ(xᵢ;μₗ,Σₗ) (Eq. 9.3) | 161 |
| Algoritmo EM | Passo E (responsabilidades) e passo M (π̂ₖ = nₖ/n, μ̂ₖ, Σ̂ₖ ponderados). | 160–161 |
| Estruturas de covariância (Tab. 9.1) | Esférica (σₖ²I), Diagonal, Comum (*tied*), Livre (*full*), com nº de parâmetros m. | 162 |
| BIC | BIC = −2ℓ_max + m ln n (convenção scikit-learn: menor é melhor) | 162–163 |
| Observações incertas | maxₖ τᵢₖ < 0,8 destacadas nas figuras. | 162, 171 |

## Número de grupos e interpretação (9.5)
| Termo | Definição | Página |
|---|---|---|
| Saltos do dendrograma | Fusão bem mais alta que as anteriores sugere onde cortar. | 163 |
| Gráfico de SQI ou R² contra K | Papel do gráfico do cotovelo da ACP. | 163 |
| Silhueta (Def. 9.2) | s(i) = [b(i) − a(i)] / máx{a(i), b(i)}; entre −1 e 1. Kaufman e Rousseeuw: média < 0,25 = ausência de estrutura; 0,25–0,50 = estrutura fraca. | 163 |
| Calinski-Harabasz (pseudo-F) | CH(K) = [SQE/(K−1)] / [SQI/(n−K)]; escolher o maior. | 164 |
| ARI (índice Rand ajustado) | Concordância entre duas partições descontado o acaso; 1 = idênticas, ≈ 0 = acaso. | 164 |
| Tabela de perfis | Tamanho e médias (ou medianas, se muito assimétricas) de cada grupo na escala original, ao lado da média geral. | 164 |
| Médias padronizadas por grupo | Gráfico que mostra o que diferencia os perfis. | 164 |
| Projeção nos 2 primeiros CPs | Mapa de conjunto (Cap. 4); a ACP não sabe dos grupos. | 164 |
| Variáveis fora do agrupamento | Ajudam a descrever os grupos e conferir a partição. | 164 |
| Nome curto | Conferência final: dar um nome curto a cada grupo. | 164 |

## Outras distâncias (9.6)
| Termo | Fórmula | Página |
|---|---|---|
| Mahalanobis (por que não) | Sem rótulos só há a covariância total S, que encolhe as direções de separação. | 164 |
| Manhattan | d₁ = Σₗ │xᵢₗ − xⱼₗ│; para extremos isolados | 165 |
| Minkowski | (Σₗ │xᵢₗ − xⱼₗ│ᵐ)^(1/m) | 165 |
| SMC / Jaccard | (a+d)/(a+b+c+d) e a/(a+b+c) — variáveis binárias | 165–166 |
| Restrição | Fora da euclidiana, k-médias, Ward e centroide deixam de fazer sentido; simples, completa e média continuam. | 165 |

## Tópicos avançados (9.9) — uso opcional
Lance-Williams (p. 174) · K-medoides/PAM (p. 174–175) · Gower e FAMD (p. 175) · DBSCAN (p. 175–176) · Estabilidade por reamostragem com ARI e estatística Gap (p. 176).
