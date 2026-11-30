# Roteiro

**Versão:** 1 (26/11/2026). Montado depois das decisões D01–D11 de [decisoes.md](decisoes.md).
**Modelo de condução:** Exemplos 9.6 (estados americanos, p. 166–169) e 9.7 (pinguins, p. 169–172) do livro.
**Fonte de todos os números:** notebook [analise_agrupamentos.ipynb](analise_agrupamentos.ipynb) → `saidas/tabelas` e `saidas/figuras`.

---

## Parte A — Roteiro da análise

### A.1 Etapas concluídas
| # | Etapa | Livro | Notebook | Principal resultado |
|---|---|---|---|---|
| 1 | Mapeamento dos dados | — | seção 1 | 573 alimentos, 15 variáveis, sem faltantes; unidades diferentes, assimetria forte, zeros codificados |
| 2 | Escala e variáveis (D06, D07) | p. 149, p. 33, Fig. 9.7 | seção 2 | Sódio = 93% da SQT sem padronizar; 13 variáveis (sem Energia e Cinzas) |
| 3 | Valores extremos | p. 164–165, 174 | seção 3 | Ward só isola extremos a partir de K = 7 |
| 4 | Todas as distâncias × métodos (D09) | 9.2, 9.3, 9.6, 9.9.2–9.9.3 | seção 4 | 27 combinações; euclidiana + Ward → k-médias; ligações isolam extremos |
| 5 | Número de grupos (D10) | 9.1, 9.5, 9.9.5 | seção 5 | K = 4 principal (R² 43,9%, silhueta 0,36, estabilidade 0,98); K = 8 como detalhe |
| 6 | Forma de preparo (D11) | p. 164 | seção 6 | 22 de 93 alimentos-base mudam de grupo conforme o preparo |
| 7 | Mapa nos 2 primeiros componentes principais | p. 164; 4.6 (p. 39); Ex. 4.6 (p. 46–47) | seção 7 | CP1 + CP2 = 49,1%; grupos encostados, sem nuvens isoladas |
| 9 | Tabela de perfis e nomes curtos (D13) | 9.5 (p. 164); Tab. 9.3 e Fig. 9.9 (p. 168) | seção 9 | médias e medianas na escala original; perfis padronizados; os 4 grupos têm nome pelo perfil |
| 10 | Conferência de robustez | 9.3, 9.5 (p. 164), 9.9.2 (p. 174–175); Ex. 9.6 | seção 10 | Ward → k-médias: 35 alimentos movidos, SQI 4.291 → 4.174, ARI 0,83; k-medoides (Manhattan): ARI 0,79; 89,7% no mesmo grupo nos três métodos; fronteiras água × proteína e óleos |
| 11 | K = 8 como nível de detalhe | Ex. 9.7 (p. 171–172) | seção 11 | 4 grupos de K = 4 quase inteiros + ricos em gordura (16), ricos em cálcio (16), muito salgados (3) e coentro isolado; R² 67,0%, silhueta 0,42 |
| 12 | Comparação com o `Grupo` da TACO | 9.5 (p. 164); Tab. 9.6 (p. 171) | seção 12 | ARI 0,30 (K = 4), 0,34 (K = 8), 0,28 (K = 15); 83,9% no grupo encontrado mais frequente; coincidem as grandes famílias, não os 15 grupos; preparo e origem × composição explicam as divisões |
| 13 | Conclusões | 9.5; Ex. 9.6 | seção 13 | caminho das decisões, resumo dos 4 grupos (medianas e medoides), resposta, qualidade (R² 43,9%, silhueta 0,36, estabilidade 0,98, robustez 89,7%), limitações e continuações do livro |
| 8 | Misturas gaussianas (D12) | 9.4 (p. 160–163); p. 164 | seções 8 e 8.4 | BIC sem mínimo até K = 10; correlações fortes dentro dos grupos, mas assimetria e zeros violam o pressuposto normal; ARI 0,38–0,59 com o k-médias; usada só como conferência |

### A.2 Etapas que faltam (nesta ordem)
| # | Etapa | O que fazer | Livro | Saídas previstas |
|---|---|---|---|---|

Análise concluída (30/11/2026). Próximo: **produzir os slides** (Parte B).

---

## Parte B — Roteiro da apresentação

**Linha narrativa:** problema → o que é agrupar (livro) → dados e preparação → técnicas do livro aplicadas → quantos grupos → quem são os grupos → os grupos coincidem com a TACO? → conclusões.

**Regras para todos os slides**
- Toda fórmula e todo termo com a página do livro no rodapé do slide (ex.: "Teorema 9.1, p. 150").
- Todo número com a origem (tabela ou figura do notebook).
- Interpretações no tom do livro: grupos como "fatias de um contínuo" quando a silhueta indicar estrutura fraca (p. 169).
- Legenda: ✅ = figura/tabela já existe.

### Bloco 1 — Abertura (3 slides)
| # | Título | Conteúdo | Base |
|---|---|---|---|
| 1 | Agrupando alimentos pela composição nutricional | Título, disciplina, autores, data | — |
| 2 | O problema | Enunciado do professor; TACO 4ª ed., 573 alimentos, 15 variáveis por 100 g; a pergunta final: os grupos coincidem com os 15 grupos da TACO? | aba `Instructions` |
| 3 | O que é análise de agrupamentos | Def. 9.1 (partição em K grupos disjuntos); sem rótulo, diferente da análise discriminante; "julgamos os grupos pelo que eles ajudam a entender" | p. 148 |

### Bloco 2 — Dados e preparação (3 slides)
| # | Título | Conteúdo | Base |
|---|---|---|---|
| 4 | Os dados | Variáveis e unidades; assimetria forte; extremos (caldos em tablete, coentro desidratado, gema); zeros de traço e "não se aplica" | ✅ `01_descritivas.csv`, `01_extremos.csv` |
| 5 | Escala: padronizar | Na escala original o Sódio é 93% da SQT; padronização $D^{-1}(x-\bar x)$; depois, cada variável pesa 1/p | p. 149, p. 33, Fig. 9.7 · ✅ `02_parcela_sqt.csv` |
| 6 | Quais variáveis entram | Energia ≈ 4P + 9L + 4C (r = 0,998); Cinzas × Sódio (r = 0,96); 13 variáveis; retirar as duas muda pouco (ARI 0,80–0,85) | p. 164 · ✅ `02_ari_conjuntos.csv` |

### Bloco 3 — As técnicas do livro (6 slides)
| # | Título | Conteúdo | Base |
|---|---|---|---|
| 7 | Distância e somas de quadrados | Distância euclidiana; SQT = SQI + SQE; R² = SQE/SQT | p. 148–150, Teorema 9.1 |
| 8 | Agrupamento hierárquico e métodos de ligação | Fórmulas das ligações simples, completa, média e por centroide; dendrograma; os 5 dendrogramas na euclidiana | p. 151–152 · ✅ `04_dendrogramas_euclidiana.png` |
| 9 | Método de Ward | Custo de fusão Δ (Prop. 9.1); as alturas somam a SQT (conferido: 7.436); altura √(2Δ) no scipy | p. 153–156 · ✅ `05_saltos_ward.csv` |
| 10 | K-médias | Minimiza a SQI; atribuição e atualização; mínimo local; partida de Ward e k-médias++ | p. 158–159 |
| 11 | Outras distâncias e k-medoides | Manhattan, Minkowski, Mahalanobis (por que não usar sem rótulos), Gower; SMC/Jaccard não se aplicam; onde cada método vale | p. 164–166, 174–175 |
| 12 | Comparando as 27 combinações | Mapa de critérios; ligações deixam ≥ 95% num grupo; silhueta alta engana; centroide com 44 inversões; Mahalanobis encolhe a separação; escolha: euclidiana + Ward → k-médias | p. 156, 163–165 · ✅ `04_mapa_criterios.png` |

### Bloco 4 — Quantos grupos (3 slides)
| # | Título | Conteúdo | Base |
|---|---|---|---|
| 13 | Critérios do livro para K | Saltos, curva de R², silhueta (Def. 9.2 e faixas de Kaufman e Rousseeuw), Calinski-Harabasz, estabilidade por reamostragem | p. 163–164, 176 |
| 14 | O dendrograma de Ward | Cortes em 4 e 8 grupos; fusão 4 → 3 custa 10,6% da SQT | ✅ `05_dendrograma_ward.png`, `05_saltos_ward.csv` |
| 15 | Os critérios apontam K = 4 | Curvas de R², silhueta, CH e estabilidade; K = 2 só separa leguminosas e nozes; escolha de K = 4 (e K = 8 como detalhe) | ✅ `05_criterios_k.png`, `05_criterios_k.csv` |

### Bloco 5 — Quem são os grupos (6 slides)
| # | Título | Conteúdo | Base |
|---|---|---|---|
| 16 | Tabela de perfis | n, médias e medianas na escala original, média geral; nomes curtos | p. 164, Tab. 9.3 · ✅ `09_perfis_medias_k4.csv`, `09_perfis_medianas_k4.csv` |
| 17 | O que diferencia os grupos | Médias padronizadas por grupo | p. 164, Fig. 9.9 · ✅ `09_perfis_padronizados.png` |
| 18 | O mapa dos grupos | Círculo de correlações + alimentos no plano CP1 × CP2 num gráfico único (cor + formato + legenda por grupo); sem nuvens isoladas, plano com 49% | p. 164, Fig. 9.10 · ✅ `07_circulo_correlacoes.png`, `07_mapa_grupos_cp.png` |
| 19 | Os grupos se mantêm? | Ward × k-médias × k-medoides (ARI); estabilidade 0,98 | p. 164, 174–176 · ✅ `10_resumo_robustez.csv`, `10_fronteira.png`, `10_medoides.csv` |
| 20 | Misturas gaussianas | Modelo (Eq. 9.2), responsabilidade (Eq. 9.3), estruturas (Tab. 9.1); BIC sem mínimo; a favor: correlações dentro dos grupos (p. 164); contra: assimetria e zeros degeneram as componentes (p. 161); papel de conferência, como no Ex. 9.6 | p. 160–164 · ✅ `08_bic.png`, `08_bic.csv`, `08_gmm_k4_vs_kmedias.csv`, `08_diagnostico_grupos.csv`, `08_correlacoes_dentro_grupos.csv` |
| 21 | Um nível a mais: K = 8 | Óleos e gorduras; ricos em cálcio; extremos (coentro, muito salgados) | Ex. 9.7 · ✅ `11_perfis_k8.png`, `11_perfis_medianas_k8.csv` |

### Bloco 6 — A pergunta do professor (3 slides)
| # | Título | Conteúdo | Base |
|---|---|---|---|
| 22 | O preparo muda o grupo | Mesmo alimento cru × cozido × frito em grupos diferentes (feijão, arroz, peixes, batata) | p. 164 · ✅ `06_mesmo_alimento_grupos_diferentes.csv`, `06_preparo_x_grupos_k4.csv` |
| 23 | Os grupos coincidem com a TACO? | Tabela cruzada TACO × grupos; ARI; onde coincide e onde não | p. 164, Tab. 9.6 · ✅ `12_taco_x_k4.png`, `12_taco_x_k4.csv`, `12_ari_taco.csv` |
| 24 | Conclusões | Resposta; a TACO classifica pela origem, os grupos pela composição por 100 g; estrutura fraca (fatias de um contínuo); limitações | ✅ notebook, seção 13; `13_resumo_grupos.csv` |

### Fechamento (1 slide)
| # | Título | Conteúdo |
|---|---|---|
| 25 | Referências | Livro do professor (Cap. 9); TACO 4ª ed. (NEPA/Unicamp, 2011) |

**Total previsto:** 25 slides. Se o tempo de apresentação for curto, os slides 7, 10 e 11 podem virar um só ("As técnicas do livro"), e os slides 19 e 21 podem ir para o apêndice.

---

## Formato definido (30/11/2026, D14)
- **Tempo:** até 20 minutos (não foi fixado pelo professor; limite do grupo).
- **Formato:** PowerPoint (.pptx), para projetor.
- **Código:** não vai como anexo.
- **Autores e disciplina:** a informar (slide 1 fica com espaço reservado até lá).

## Versão para 20 minutos (v2): 20 slides + 2 de apêndice — produzida em `slides/agrupamento_taco.pptx` (30/11/2026)
Cerca de 1 minuto por slide. Em relação à lista acima: os slides 10 e 11 viram um só, 13 e 15 viram um só, 16 e 17 viram um só, e 19 e 21 vão para o apêndice (com uma linha cada nas conclusões).

| # | Título | Origem (lista acima) |
|---|---|---|
| 1 | Agrupando alimentos pela composição nutricional | 1 |
| 2 | O problema | 2 |
| 3 | O que é análise de agrupamentos | 3 |
| 4 | Os dados | 4 |
| 5 | Escala: padronizar | 5 |
| 6 | Quais variáveis entram | 6 |
| 7 | Distância e somas de quadrados | 7 |
| 8 | Agrupamento hierárquico e métodos de ligação | 8 |
| 9 | Método de Ward | 9 |
| 10 | K-médias e k-medoides | 10 + 11 |
| 11 | Comparando as 27 combinações | 12 |
| 12 | Quantos grupos: os critérios do livro | 13 + 15 |
| 13 | O dendrograma de Ward | 14 |
| 14 | Quem são os grupos: perfis | 16 + 17 |
| 15 | O mapa dos grupos | 18 |
| 16 | Misturas gaussianas | 20 |
| 17 | O preparo muda o grupo | 22 |
| 18 | Os grupos coincidem com a TACO? | 23 |
| 19 | Conclusões | 24 (+ uma linha de 19 e 21) |
| 20 | Referências | 25 |
| A1 | Apêndice: os grupos se mantêm? (robustez) | 19 |
| A2 | Apêndice: um nível a mais, K = 8 | 21 |
