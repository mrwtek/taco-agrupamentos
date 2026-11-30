# Decisões

Cada decisão traz a justificativa e, quando for de análise, a página do Cap. 9 que a sustenta.
Status: **Decidida** · **Pendente** (a discutir) · **Revista** (substituída; manter o histórico).

## Decididas

| # | Data | Decisão | Justificativa |
|---|---|---|---|
| D01 | 26/11/2026 | Fonte única de teoria: Cap. 9 do livro do professor (p. 148–176). Termos, fórmulas e interpretações seguem o livro, com página citada. | Pedido do usuário; avaliação baseada no material do professor. |
| D02 | 26/11/2026 | Arquivos originais (xlsx e PDF) ficam intocados na raiz; scripts leem a cópia `dados/Projeto_Alimentos.xlsx`. | O original fica bloqueado quando aberto no Excel/OneDrive; preserva o material entregue. |
| D03 | 26/11/2026 | Ferramenta: Python (pandas, scipy, scikit-learn, matplotlib). | O livro descreve as convenções do scipy (altura do Ward, p. 156) e do scikit-learn (BIC e estruturas de covariância, p. 161–162). |
| D04 | 26/11/2026 | `Grupo` (TACO) fica **fora** da construção dos grupos e é usado só depois, para descrever e conferir a partição. `ID` e `Alimento` são só identificação. | Enunciado do professor; livro p. 164 (variáveis de fora do agrupamento) e Exemplo 9.7, Tabela 9.6 (p. 171). |
| D05 | 26/11/2026 | Produto final: apresentação em slides com técnicas do livro, resultados e interpretações. | Pedido do usuário. |
| D06 | 26/11/2026 | **Escala (P02):** padronizar todas as variáveis, D⁻¹(x − x̄), com desvio padrão amostral (n − 1); distância euclidiana sobre as padronizadas. | Na escala original o Sódio é 93,1% da SQT. Livro p. 149, p. 33, Def. 1.8 (p. 12), Figura 9.7 (p. 165). Ver discussão abaixo. |
| D07 | 26/11/2026 | **Variáveis (P01):** 13 variáveis no agrupamento: Umidade, Proteina, Lipidios, Colesterol, Carboidrato, Fibra, Calcio, Magnesio, Fosforo, Ferro, Sodio, Potassio, Zinco. Energia e Cinzas ficam fora do cálculo e entram só na tabela de perfis. | Energia repete os macronutrientes (r = 0,998); Cinzas repete o Sódio (r = 0,96). Retirá-las muda pouco a partição (ARI 0,80–0,85). Livro p. 164 (variáveis de fora). Ver discussão abaixo. |
| D08 | 26/11/2026 | Toda a análise (dados, códigos, tabelas, figuras e leitura) fica no notebook `analise_agrupamentos.ipynb`; os `.py` em `scripts/` ficam como versão anterior. | Pedido do usuário. |
| D09 | 26/11/2026 | **Distância e métodos (P04):** euclidiana sobre as 13 padronizadas; Ward para ler o dendrograma e escolher K; k-médias partindo dos centroides de Ward; k-medoides com Manhattan como conferência de robustez (ARI); mistura gaussiana a testar (Seção 9.4). As demais combinações entram nos slides para justificar o descarte. | Comparação de 27 combinações (notebook, seção 4). Livro p. 156, 159, 163–165; Exemplo 9.6 (p. 166–168). |
| D10 | 26/11/2026 | **Número de grupos (P05):** K = 4 como partição principal (Ward → k-médias); K = 8 apresentado à parte como nível de detalhe. | Saltos do Ward, cotovelo do R², máximo local do CH e estabilidade 0,98 apontam K = 4 e K = 8; K = 4 tem leitura direta e nenhum grupo minúsculo. Livro p. 163–164, 176; Exemplos 9.6 e 9.7. |
| D11 | 26/11/2026 | **Forma de preparo (P06):** manter todas as formas; a forma de preparo (lida do nome) é variável de fora do agrupamento, usada só na descrição dos grupos e na comparação com a TACO. | 22 de 93 alimentos-base mudam de grupo conforme o preparo; o livro não trata do caso e indica usar variáveis de fora para descrever (p. 164). |
| D12 | 30/11/2026 | **Misturas gaussianas (P07):** não substituem o k-médias na partição final; usadas como conferência, como no Ex. 9.6. Na conclusão, registrar a limitação dos zeros codificados (Seções 9.6 e 9.9.3). | BIC sem mínimo até K = 10 (p. 163); há correlações fortes dentro dos grupos (argumento a favor, p. 164), mas o pressuposto normal falha: assimetria mediana 1,0–3,0 e toda classe com uma variável com mais de 50% de zeros, o que degenera as componentes (p. 160–161). Notebook, seções 8 e 8.4. |
| D13 | 30/11/2026 | **Nomes curtos (P08):** Aquosos e pouco energéticos (257) · Proteicos de origem animal (168) · Secos e energéticos (125) · Secos, ricos em fibra e minerais (23). | Nomes pelo perfil, como na Tabela 9.3; cada nome se explica pelas medianas (notebook, seção 9). Dar um nome curto a cada grupo confirma escala, método e K (p. 164). |
| D14 | 30/11/2026 | **Apresentação:** PowerPoint (.pptx) para projetor; até 20 minutos; 20 slides + 2 de apêndice (roteiro, versão v2); sem o código como anexo; autores e disciplina a informar. | Respostas do grupo às questões em aberto do roteiro. |

## Pendentes (levantadas no mapeamento — ver [mapeamento_dados.md](mapeamento_dados.md))

| # | Questão | O que o livro diz | Opções a discutir |
|---|---|---|---|
| ~~P01~~ | **→ D07.** **Quais variáveis entram?** Energia é quase combinação dos macronutrientes (r = 0,998); Umidade + macronutrientes + Cinzas ≈ 100; Cinzas × Sódio r = 0,96. | O Cap. 9 não trata de seleção de variáveis diretamente; o enunciado pede para "pensar criticamente". | Manter as 15 · retirar Energia · retirar Energia e Cinzas · outra combinação justificada. |
| ~~P02~~ | **→ D06.** **Em que escala?** Unidades diferentes (%, kcal, g, mg). | p. 149: com unidades diferentes, padronizar; com mesma unidade e variabilidade relevante, manter a escala original. Fluxograma Figura 9.7 (p. 165). | Padronizar todas (tendência pelo livro) · alternativa a discutir. |
| P03 | **→ absorvida pela comparação de P04 (seção 4 do notebook).** **Como tratar valores extremos** (caldos em tablete, coentro desidratado, gema de ovo)? | p. 165: Manhattan para extremos isolados; p. 164: medianas na tabela de perfis; p. 174–175: k-medoides. | Manter e observar se formam grupos isolados · usar medianas nos perfis · comparar com Manhattan. |
| ~~P04~~ | **→ D09.** **Métodos a aplicar e comparar.** | Seções 9.2 (hierárquico: ligações e Ward), 9.3 (k-médias, Ward como partida), 9.4 (misturas gaussianas + BIC); Exemplos 9.6 e 9.7. | Definir no roteiro. |
| ~~P05~~ | **→ D10.** **Critérios para escolher K.** | p. 163–164: saltos do dendrograma, curva de SQI/R² × K, silhueta média, Calinski-Harabasz, BIC (misturas), interpretabilidade. | Definir no roteiro. |
| ~~P06~~ | **→ D11.** **Forma de preparo** (cru × cozido × frito) do mesmo alimento. | Não tratado no livro. | Apenas comentar na interpretação · outra abordagem (exigiria justificativa fora do livro). |
| ~~P07~~ | **→ D12.** **Misturas gaussianas substituem o k-médias?** (etapa 8) | Seção 9.4: BIC (p. 162–163); degenerescência (p. 161); BIC engana com populações assimétricas (p. 163); Ex. 9.7. | Proposta na discussão abaixo: não substituir; mostrar nos slides como técnica testada e descartada. |
| ~~P08~~ | **→ D13.** **Nomes curtos dos 4 grupos** (etapa 9) | p. 164: dar um nome curto a cada grupo; Tabela 9.3 (nomes pelo perfil). | Proposta: Aquosos e pouco energéticos · Proteicos de origem animal · Secos e energéticos · Secos, ricos em fibra e minerais (notebook, seção 9.2). |

## Discussão de P01 e P02 (26/11/2026) — aprovada (D06, D07)

Evidências: `scripts/02_variaveis_escala.py` → `saidas/tabelas/02_*.csv`.

### P02 — Escala
- **Escala original:** o Sódio responde por **93,1% da SQT** (Teorema 9.1, p. 150); Potássio 2,8%; Energia 1,2%; Cálcio 1,2%; Fósforo 1,2%; as outras 10 variáveis somam menos de 0,5%. Sem padronizar, o agrupamento seria praticamente um agrupamento pelo sódio.
- **Padronizadas:** cada variável passa a responder por 1/p da SQT (6,67% com 15 variáveis).
- **Livro:** p. 149 ("Com unidades diferentes, o usual é padronizar"), p. 33 (padronização D⁻¹(x − x̄), "quando as variáveis têm unidades distintas ou ordens de grandeza incomparáveis") e Figura 9.7 (p. 165: unidades diferentes → euclidiana após padronização).
- **Recomendação:** padronizar todas as variáveis, com o desvio padrão amostral (n − 1), como na Def. 1.8 (p. 12).
- **Observação para P03:** padronizar não elimina os extremos. Os maiores valores padronizados são Ferro 18,2 (coentro desidratado), Cinzas 15,1 e Sódio 14,7 (caldo de galinha em tablete), Colesterol 14,0 (gema de ovo). Com K = 8, o Ward já produz grupos de 2 e de 1 alimento.

### P01 — Variáveis
O Cap. 9 não traz regra de seleção de variáveis. O critério usado aqui é o da própria distância: depois de padronizar, cada variável pesa igual, e uma variável quase repetida faz a mesma informação contar duas vezes.

Sensibilidade (Ward, variáveis padronizadas, ARI contra o conjunto com as 15, p. 164):

| Conjunto | K = 4 | K = 6 | K = 8 |
|---|---:|---:|---:|
| B: sem Energia | 0,55 | 0,75 | 0,82 |
| C: sem Energia e Cinzas | 0,85 | 0,80 | 0,85 |
| D: C sem Carboidrato | 0,84 | 0,77 | 0,84 |
| E: C sem Umidade | 0,50 | 0,55 | 0,87 |

Leitura: retirar Energia e Cinzas muda pouco a partição (ARI 0,80–0,85 com K ≥ 4). Retirar a Umidade muda bastante com K de 4 a 6 (ARI 0,50–0,55): ela traz informação própria (teor de água e forma de preparo).

- **Recomendação: conjunto C, com 13 variáveis.**
  - Retirar **Energia**: correlação de 0,998 com 4·Proteína + 9·Lipídios + 4·Carboidrato, ou seja, repete os macronutrientes.
  - Retirar **Cinzas**: é o resíduo mineral total, tem r = 0,96 com o Sódio, e os minerais já entram um a um.
  - Manter **Umidade** e **Carboidrato**: são interpretáveis, e retirar a Umidade muda a partição. Fica registrado que Umidade + Proteína + Lipídios + Carboidrato ainda somam quase 100 − Cinzas. Retirar também o Carboidrato altera pouco (ARI 0,83–0,86 contra C), e o livro não dá regra para esse caso.
  - Manter **Colesterol** e **Fibra** apesar dos zeros: o "não se aplica" codificado como 0 também separa origem animal de vegetal.
  - **Energia e Cinzas continuam na tabela de perfis** como variáveis descritivas, no papel das "variáveis que ficaram de fora do agrupamento" (p. 164).
- **Para os slides:** a comparação dos conjuntos pelo ARI pode virar um slide de "robustez da escolha de variáveis".

## Discussão de P03 (26/11/2026) — absorvida por P04 (o usuário pediu a comparação de todas as distâncias)

Evidências: `scripts/03_extremos.py` → `saidas/tabelas/03_*.csv`. Tudo com as 13 variáveis padronizadas (D06, D07).

### O que acontece com os extremos em cada método
Tamanhos dos grupos (alimentos por grupo):

| Método | K = 2 | K = 4 | K = 6 |
|---|---|---|---|
| Ward, euclidiana (p. 153) | 550 · 23 | 245 · 182 · 123 · 23 | 245 · 162 · 105 · 23 · 20 · 18 |
| Ligação média, euclidiana (p. 152) | 572 · **1** | 568 · 3 · **1** · **1** | 563 · 3 · 3 · 2 · **1** · **1** |
| Ligação média, Manhattan (p. 152, 165) | 572 · **1** | 568 · 3 · **1** · **1** | 543 · 22 · 3 · 3 · **1** · **1** |
| Ligação completa, Manhattan | 572 · **1** | 542 · 19 · 11 · **1** | 370 · 172 · 15 · 11 · 4 · **1** |
| K-medoides, Manhattan (p. 174) | 337 · 236 | 266 · 186 · 97 · 24 | 252 · 140 · 97 · 45 · 24 · 15 |

- **Ligações média e completa:** com qualquer das duas distâncias, os primeiros cortes só isolam extremos (coentro desidratado, mingau em pó, lambari frito, leite em pó) e deixam um bloco com mais de 540 alimentos. Para segmentar estes dados, elas não servem. É o encadeamento/sensibilidade discutido na Seção 9.2.3 (p. 156).
- **Ward:** **não** isola extremos até K = 6; o menor grupo tem 18 alimentos. Os primeiros grupos de 1 ou 2 alimentos só aparecem em K = 7 (caldos de carne e de galinha em tablete) e K = 8 (coentro desidratado). Em K = 2, o grupo de 23 já é interpretável: leguminosas cruas (15), nozes e sementes (6), mais coentro desidratado e café em pó.
- **K-medoides com Manhattan** (alternativa do livro para extremos, p. 165 e 174–175): grupos equilibrados e **ARI = 0,81 com o Ward em K = 4 e K = 5** (0,79 em K = 6). O método robusto chega a uma partição parecida, ou seja, o Ward não está sendo puxado pelos extremos nessa faixa de K.

### Recomendação
1. **Manter os 573 alimentos.** O livro não propõe retirar observações; os extremos são alimentos reais (caldos, temperos desidratados, leite em pó) e, nos cortes que interessam (K ≤ 6), ficam dentro de grupos maiores.
2. **Método principal: euclidiana sobre as padronizadas** (Ward e depois k-médias, conforme P04).
3. **K-medoides com Manhattan como conferência de robustez**, comparado pelo ARI (p. 164).
4. **Tabela de perfis com medianas ao lado das médias** (p. 164), porque as variáveis são muito assimétricas.
5. **Citar os alimentos extremos pelo nome** na interpretação, e registrar em que K eles se isolam no Ward.
6. **Ligações média e completa** (e a simples, ainda não rodada) aparecem na apresentação só para mostrar por que não servem aqui (isolam extremos), como na discussão da Seção 9.2.3.
7. **Atenção para a etapa das misturas gaussianas (P04):** uma componente pode se concentrar em poucos alimentos extremos (p. 161). Verificar quando chegarmos lá.

## Discussão de P04 (26/11/2026) — todas as distâncias × métodos, aprovada (D09)

Pedido do usuário: calcular todas as distâncias do livro, comparar e escolher, mostrando as diferenças.
Evidências: notebook `analise_agrupamentos.ipynb`, seção 4 → `saidas/tabelas/04_*.csv`, `saidas/figuras/04_mapa_criterios.png` e `04_dendrogramas_euclidiana.png`.

**Grade (27 combinações, K = 2 a 8):** distâncias euclidiana, euclidiana², Manhattan, Minkowski m = 3, Mahalanobis com S total e Gower (SMC e Jaccard não se aplicam: variáveis binárias) × ligações simples, completa e média (todas as distâncias), ligação por centroide, Ward e k-médias (só euclidiana, p. 165) e k-medoides (todas). Critérios: tamanhos dos grupos; R² e Calinski-Harabasz na euclidiana padronizada como régua comum (Teorema 9.1 vale para qualquer partição); silhueta na própria distância e na régua comum; inversões; ARI entre métodos.

**Resultados principais:**
1. Ligações simples, média e centroide (todas as distâncias) e completa (quase todas): ≥ 95% dos alimentos num só grupo e extremos isolados. Descartadas para segmentar (Seção 9.2.3, p. 156).
2. A silhueta dessas ligações é alta (0,6–0,8) e engana: o livro diz que ela não deve ser regra automática (p. 163).
3. d e d²: mesma partição nas ligações simples e completa (ARI = 1, p. 152); a silhueta na própria distância muda só pela escala (0,72 → 0,89).
4. Ligação por centroide: 44 inversões (p. 156).
5. Mahalanobis com S total: R² cai para 29% (K = 4, k-medoides), contra 42–44% nas outras, como antecipa a p. 164.
6. Gower ≈ Manhattan dividida pela amplitude (ARI 0,96 entre os k-medoides).
7. Ward, k-médias e k-medoides (euclidiana, d², Manhattan, Minkowski): grupos equilibrados, R² 42–44% em K = 4, silhueta 0,34–0,36 (estrutura fraca, p. 163), ARI 0,79–0,89 entre si.
8. K-médias: maior R² e CH em todo K (minimiza a SQI); a partir de K = 5 separa 3 alimentos muito salgados (bacalhau salgado e caldos em tablete).

**Proposta:** euclidiana sobre as padronizadas; Ward para ler o dendrograma e escolher K; k-médias partindo dos centroides de Ward (caminho do Exemplo 9.6, p. 166–168); k-medoides com Manhattan como conferência de robustez; as demais combinações aparecem nos slides para justificar o descarte. Mistura gaussiana (Seção 9.4) ainda será testada.

## Discussão de P05 (26/11/2026) — número de grupos, aprovada (D10)

Evidências: notebook, seção 5 → `saidas/tabelas/05_*.csv`, `saidas/figuras/05_dendrograma_ward.png` e `05_criterios_k.png`. Procedimento de D09 (Ward → k-médias).

| Critério (livro) | K = 4 | K = 8 | Observação |
|---|---|---|---|
| Saltos do Ward (p. 163) | fusão 4 → 3 custa 10,6% da SQT, contra 6,3% da 5 → 4 | fusão 8 → 7 custa 5,3%, contra 3,1% da 9 → 8 | dois saltos |
| R² (p. 163) | 42,3% Ward / 43,9% k-médias; o 4º grupo ainda soma 10,6 p.p., depois o ganho cai para ~6 | 65,6% / 67,0%; depois de 8 o ganho cai para ~3 | mesmo raciocínio do Ex. 9.6 |
| Silhueta (p. 163) | 0,34 / 0,36 | 0,41 / 0,42 | máximo em K = 2 (0,58), que só separa 23 leguminosas e nozes; de K = 3 em diante, estrutura fraca (0,25–0,50) |
| Calinski-Harabasz (p. 164) | máximo local (139 / 148) | volta a subir e estabiliza (~155–164) | sem máximo global claro |
| Estabilidade, 30 subamostras de 80% (p. 176) | ARI médio 0,98 (mín. 0,95) | 0,98 (mín. 0,95) | K = 2 instável (0,69; mín. 0,08) |
| Interpretação (p. 164) | 4 grupos com nome direto: secos ricos em fibra e minerais (23) · ricos em proteína (168) · aquosos (257) · secos ricos em carboidrato (125) | acrescenta óleos e gorduras (16) e ricos em cálcio — queijos e peixes pequenos (16); 2 grupos são só extremos: coentro desidratado (1) e muito salgados (3) | |

**Recomendação:** **K = 4 como partição principal**, porque todos os critérios do livro apontam para ela e ela não tem grupos minúsculos, como no Exemplo 9.6 (p. 167). **K = 8 como nível de detalhe**, mostrado à parte, como o quarto grupo dos pinguins no Exemplo 9.7 (p. 171–172): acrescenta óleos/gorduras e ricos em cálcio, mas também isola extremos. Observação para a pergunta do professor: a TACO tem 15 grupos; nenhum dos dois K vai reproduzi-los um a um, e a tabela cruzada vai mostrar como eles se distribuem.

## Discussão de P06 (26/11/2026) — forma de preparo, aprovada (D11)

Evidências: notebook, seção 6 → `saidas/tabelas/06_*.csv`. A forma de preparo foi lida do nome do alimento (frito → assado/grelhado/torrado → cozido/refogado → cru → não indicada) e **não** entra no cálculo.

- **Medianas por forma:** crus têm umidade de 78% e 0,5 g de lipídios; cozidos, 75% e 1,0 g; assados/grelhados/torrados, 55% e 11,6 g; fritos, 46% e 18,6 g.
- **Fritos e assados/grelhados nunca caem no grupo dos aquosos (K = 4);** 66 dos 68 cozidos estão nos aquosos ou nos ricos em proteína.
- **Mesmo alimento em formas diferentes:** 93 alimentos-base aparecem em 2 ou mais formas; em **22** deles as formas caem em grupos diferentes:
  - feijões, lentilha e arroz crus estão nos grupos secos; cozidos, vão para os aquosos;
  - peixes e camarão crus estão nos aquosos; cozidos, assados ou fritos, vão para os ricos em proteína;
  - batata e mandioca fritas vão para os secos ricos em carboidrato.
- **O livro não trata do caso;** o recurso que ele dá é usar informações de fora do agrupamento para descrever e conferir os grupos (p. 164).

**Proposta:** manter todas as formas, porque cada uma é um alimento distinto da TACO e retirar alguma mudaria os dados sem apoio no livro. Usar a forma de preparo como variável de fora do agrupamento na descrição dos grupos e na resposta ao professor: a TACO classifica pela origem do alimento; os grupos encontrados refletem a composição por 100 g e, portanto, também o preparo.

## Discussão de P07 (26/11/2026 e 30/11/2026) — misturas gaussianas, aprovada (D12)

Evidências: notebook, seção 8 → `saidas/tabelas/08_*.csv`, `saidas/figuras/08_bic.png`.

- **BIC sem mínimo:** nas 4 estruturas da Tabela 9.1, ajustadas para K = 1 a 10 (10 partidas, início pelo k-médias), o BIC continua caindo até K = 10. Na estrutura livre chega a valores negativos e, a partir de K = 6, tem mais parâmetros que alimentos (629 contra 573).
- **O mecanismo são os zeros codificados:** com covariância livre e K = 2, uma componente reúne 258 dos 259 alimentos com Colesterol = 0, e a variância do Colesterol nela é cerca de 0,000003. É a degenerescência da p. 161, provocada pela codificação de "não se aplica" como 0.
- **Assimetria:** o livro avisa que o BIC "engana" com populações assimétricas ou de caudas pesadas (p. 163).
- **A constante somada à diagonal muda a resposta:** com 10⁻⁶ (padrão) o menor BIC fica em K = 10; com 10⁻³ a 10⁻¹, fica entre 5 e 10, conforme a estrutura. O resultado depende do ajuste técnico, não dos dados. O valor da constante não está no livro.
- **K = 4 contra o k-médias:** ARI entre 0,38 e 0,59, conforme a estrutura (a esférica é a mais próxima). Mais de 540 alimentos têm máx τ > 0,95: uma "certeza" que vem das componentes degeneradas.

**Proposta:** a mistura gaussiana **não** substitui o k-médias (D10 continua valendo). Ela entra nos slides como técnica do livro aplicada, com o BIC e a explicação do descarte. Contraste com o Ex. 9.7: nos pinguins, as medidas são contínuas e os grupos são nuvens alongadas, e a mistura ganha; aqui, não.

**Complemento (30/11/2026), notebook seção 8.4** → `saidas/tabelas/08_diagnostico_grupos.csv`, `08_correlacoes_dentro_grupos.csv`:
- **A favor (p. 164):** há correlações fortes dentro dos grupos, várias ausentes na amostra toda: Lipídios × Carboidrato = −0,84 nos secos ricos em carboidrato (−0,13 na amostra); Umidade × Lipídios = −0,81 nos ricos em proteína (−0,50 na amostra).
- **Contra (p. 160–161):** a assimetria mediana dentro dos grupos fica entre 1,0 e 3,0 (máximo 8,5 no Sódio). Todo grupo tem uma variável com mais de 50% de zeros: Colesterol em 91%, 85% e 73% dos alimentos de três grupos; Fibra em 94% e Carboidrato em 79% dos ricos em proteína. A degenerescência é estrutural.
- **Causa de fundo:** o zero de "não se aplica" funciona como informação binária disfarçada (Seção 9.6, p. 165–166); os dados se comportam como dados mistos (Seção 9.9.3, p. 175). É uma limitação a registrar na conclusão.
- **Repositório do grupo:** o mínimo do BIC em K = 5, lá, vem depois de log(1 + x), que reduz a assimetria. Isso é coerente com a p. 163, mas a transformação não está no Cap. 9.
