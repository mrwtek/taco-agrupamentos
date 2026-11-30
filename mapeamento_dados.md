# Mapeamento dos dados — etapa 1

Fonte dos números: `scripts/01_mapeamento_dados.py` → `saidas/tabelas/01_*.csv` (rodado em 26/11/2026).
Este documento **só descreve** o banco. As escolhas de análise ficam em [decisoes.md](decisoes.md).

## 1. O arquivo
| Item | Valor |
|---|---|
| Arquivo | `Projeto_Alimentos.xlsx` — abas `Data` e `Instructions` |
| Origem | TACO, 4ª ed. revisada e ampliada, NEPA/Unicamp (2011), segundo a aba `Instructions` |
| Observações (n) | **573** alimentos (de 597 da TACO; 24 excluídos pelo professor por terem variável não analisada) |
| Colunas | 18: `ID`, `Alimento`, `Grupo` + **15 variáveis quantitativas** (p = 15) |
| Base | valores por 100 g da parte comestível |
| Faltantes | nenhum (0 células vazias); `ID` e `Alimento` sem repetição |

## 2. Variáveis
| Variável | Unidade | Média | DP | Mín | Mediana | Máx | Zeros | Assimetria |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Umidade | % | 59,8 | 30,1 | 0 | 69,1 | 99,6 | 8 | −0,74 |
| Energia_kcal | kcal | 197,6 | 171,9 | 1 | 147 | 884 | 0 | 1,41 |
| Proteina | g | 9,9 | 10,4 | 0 | 5,6 | 36,5 | 27 | 0,87 |
| Lipidios | g | 9,2 | 16,6 | 0 | 2,2 | 100 | 42 | 3,41 |
| Colesterol | mg | 39,4 | 87,9 | 0 | 0 | 1272 | **333** | 6,76 |
| Carboidrato | g | 19,6 | 26,2 | 0 | 7,9 | 99,6 | 155 | 1,44 |
| Fibra | g | 2,5 | 5,1 | 0 | 1,1 | 51,2 | 219 | 4,62 |
| Cinzas | g | 1,6 | 3,8 | 0 | 0,9 | 59,3 | 17 | 12,17 |
| Calcio | mg | 67,2 | 171,1 | 0 | 16 | 1881 | 10 | 5,45 |
| Magnesio | mg | 29,3 | 45,3 | 0 | 17 | 393 | 13 | 4,47 |
| Fosforo | mg | 136,3 | 166,3 | 0 | 82 | 1673 | 15 | 3,21 |
| Ferro | mg | 1,5 | 4,4 | 0 | 0,6 | 81,4 | 35 | 12,80 |
| Sodio | mg | 283,6 | **1496,5** | 0 | 37 | 22300 | 72 | 12,52 |
| Potassio | mg | 257,5 | 261,1 | 0 | 216 | 3223 | 9 | 4,71 |
| Zinco | mg | 1,3 | 1,8 | 0 | 0,6 | 15,2 | 50 | 2,50 |

Variáveis de identificação (não entram no cálculo): `ID`, `Alimento`.
Variável externa: `Grupo` (classificação da TACO, 15 categorias).

## 3. `Grupo` da TACO (variável que fica de fora do agrupamento)
| Grupo | n | | Grupo | n |
|---|---:|---|---|---:|
| Carnes e derivados | 114 | | Produtos açucarados | 20 |
| Verduras, hortaliças e derivados | 99 | | Gorduras e óleos | 14 |
| Frutas e derivados | 95 | | Bebidas (alcoólicas e não alcoólicas) | 13 |
| Cereais e derivados | 63 | | Nozes e sementes | 10 |
| Pescados e frutos do mar | 48 | | Ovos e derivados | 7 |
| Leguminosas e derivados | 30 | | Miscelâneas | 5 |
| Alimentos preparados | 29 | | Outros alimentos industrializados | 5 |
| Leite e derivados | 21 | | | |

Grupos muito desiguais (de 114 a 5). Dois são heterogêneos por definição: *Miscelâneas* (café em pó, capuccino, fermento, gelatina, shoyu) e *Outros alimentos industrializados* (azeitonas, chantilly, leite de coco, maionese).
**Ligação com o livro:** é o papel das "variáveis que ficaram de fora do agrupamento" (p. 164), usadas para descrever e conferir a partição; a comparação pode ser feita por tabela cruzada (como a Tabela 9.6, p. 171) e pelo ARI (p. 164).

## 4. Pontos de atenção encontrados

### 4.1 Unidades diferentes
As variáveis estão em %, kcal, g e mg, com variâncias de ordens muito diferentes (DP do Sódio ≈ 1.497 contra DP da Fibra ≈ 5).
**Livro, p. 149:** "Com unidades diferentes, o usual é padronizar as variáveis antes de calcular as distâncias." Sem padronizar, Sódio, Potássio, Cálcio e Fósforo dominariam a distância euclidiana. → decisão pendente P02.

### 4.2 Variáveis quase determinadas por outras
- **Composição centesimal:** Umidade + Proteína + Lipídios + Carboidrato + Cinzas ≈ 100 g (média 100,01; mín 96,4; máx 103,4). O Carboidrato é calculado pela própria tabela "por diferença" (aba `Instructions`).
- **Energia:** correlação de 0,998 com 4·Proteína + 9·Lipídios + 4·Carboidrato, ou seja, é praticamente uma soma ponderada dos macronutrientes.
- **Cinzas × Sódio:** r = 0,96 (o resíduo mineral é dominado pelo sal nos alimentos salgados).

Consequência: manter todas faz com que a mesma informação pese mais de uma vez na distância. O enunciado pede justamente para "pensar criticamente sobre quais variáveis devem entrar". → decisão pendente P01.

### 4.3 Outras correlações fortes (|r| ≥ 0,6)
| Par | r |
|---|---:|
| Umidade × Energia | −0,90 |
| Energia × Lipídios | 0,81 |
| Magnésio × Potássio | 0,73 |
| Umidade × Carboidrato | −0,71 |
| Fibra × Magnésio | 0,67 |
| Cálcio × Fósforo | 0,67 |
| Proteína × Fósforo | 0,66 |
| Fibra × Potássio | 0,64 |
| Proteína × Zinco | 0,64 |

Matriz completa: `saidas/tabelas/01_correlacoes.csv`. Lembrete do livro (p. 164–165): **não** usamos a distância de Mahalanobis para "descontar" correlações sem rótulos; quando as correlações dentro dos grupos importam, o caminho é a mistura gaussiana.

### 4.4 Assimetria e valores extremos
Quase todas as variáveis têm assimetria positiva forte (Ferro 12,8; Sódio 12,5; Cinzas 12,2). Maiores valores:
| Variável | Alimentos com maiores valores |
|---|---|
| Sódio / Cinzas | Caldo de galinha em tablete (22.300 mg / 59,3 g), Caldo de carne em tablete, Bacalhau salgado cru |
| Ferro / Potássio / Magnésio | Coentro, folhas desidratadas (81,4 mg / 3.223 mg / 393 mg) |
| Colesterol | Gema de ovo cozida (1.272 mg), Fígado bovino grelhado, Ovo de codorna cru |
| Cálcio / Fósforo | Lambari frito, Leite em pó desnatado e integral |
| Fibra | Café em pó torrado (51,2 g), Coentro desidratado, Feijão roxo cru |
| Zinco | Mingau tradicional em pó, Fermento biológico, Cereal matinal |

**Livro:** valores extremos isolados → distância de Manhattan como alternativa (p. 165) e k-medoides (p. 174–175); na tabela de perfis, medianas em vez de médias "em variáveis muito assimétricas" (p. 164). Mesmo padronizadas, essas observações podem formar grupos de um só elemento. → decisão pendente P03.

### 4.5 Zeros que não são medidas
Pela aba `Instructions`, foram codificados como 0: quantidades só em **traço**, valores **não aplicáveis** (colesterol em vegetais, fibra em carnes, água e proteína em óleos) e **cinzas e minerais dos 8 óleos e azeites** (não analisados). Por isso Colesterol tem 333 zeros, Fibra 219 e Carboidrato 155. Os óleos ficam com perfil "100 g de lipídio e nada mais".

### 4.6 Fibra maior que Carboidrato
Em 7 alimentos a Fibra passa do Carboidrato (alface crespa, cebolinha, jurubeba, abacate, pequi, caldo de galinha em tablete, tremoço em conserva), o que o próprio professor explica: o carboidrato é calculado por diferença e a fibra é medida à parte. Não é erro de digitação.

### 4.7 Mesmo alimento em formas diferentes
Muitos alimentos aparecem em mais de uma forma de preparo (223 descrições com "cru", 62 "cozido", 22 "frito", 21 "grelhado", 20 "assado"). Ex.: Arroz integral cru (Umidade 12,2%; 360 kcal) × cozido (70,1%; 124 kcal). Como a água dilui todos os outros nutrientes, a forma de preparo pode pesar tanto quanto o tipo de alimento nos grupos. Isso é um ponto a observar na interpretação (o livro não trata desse caso; não decidir nada sem discutir).

### 4.8 Tamanho da amostra
n = 573 → a matriz D tem n(n−1)/2 = 163.878 entradas (sem problema de memória, cf. p. 156), mas um dendrograma com 573 folhas não permite ler os nomes como no Exemplo 9.6 (50 estados). Será preciso truncar o dendrograma ou mostrar só os ramos superiores.
