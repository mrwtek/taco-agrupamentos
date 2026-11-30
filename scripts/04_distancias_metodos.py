"""Etapa 4 - Comparação de todas as distâncias e métodos do Cap. 9 aplicáveis aos dados.

Dados: 13 variáveis padronizadas (D06, D07). Gower usa os dados na escala original, porque
faz a própria divisão pela amplitude (p. 175).

Distâncias para variáveis quantitativas (Seção 9.6 e 9.9.3):
  Euclidiana (p. 148) · Euclidiana² / dissimilaridade (p. 148) · Manhattan (p. 165)
  Minkowski m = 3 (p. 165; a família tem m = 1 Manhattan e m = 2 euclidiana)
  Mahalanobis com a covariância total S (p. 164 - o livro explica por que NÃO usar; entra para mostrar)
  Gower (p. 175)
  SMC e Jaccard (p. 165-166) não se aplicam: são para variáveis binárias.

Métodos e onde valem (p. 165: fora da euclidiana só as ligações simples, completa e média):
  Ligação simples, completa e média (p. 152) ........ todas as distâncias
  Ligação por centroide (p. 152) e Ward (p. 153) ....... só euclidiana
  K-médias (p. 158), partida de Ward e k-médias++ (p. 159) ... só euclidiana
  K-medoides (p. 174) ................................... todas as distâncias

Critérios, para K = 2..8:
  - tamanhos dos grupos (maior grupo em %, menor grupo, grupos de 1 alimento);
  - R² = SQE/SQT (Teorema 9.1, p. 150) e Calinski-Harabasz (p. 164), na euclidiana padronizada,
    que vale "para qualquer partição" e serve de régua comum;
  - silhueta média (Def. 9.2, p. 163) na própria distância do método e na euclidiana padronizada;
  - inversões no dendrograma (p. 156).

Saídas: saidas/tabelas/04_metricas.csv, 04_ari_entre_metodos_K{4,5,6}.csv,
        saidas/figuras/04_mapa_criterios.png, 04_dendrogramas_euclidiana.png
Uso: python scripts/04_distancias_metodos.py
"""
import numpy as np
import pandas as pd
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from scipy.cluster.hierarchy import dendrogram, fcluster, linkage
from scipy.spatial.distance import pdist, squareform
from sklearn.cluster import KMeans
from sklearn.metrics import adjusted_rand_score, calinski_harabasz_score, silhouette_score

from comum import FIGURAS, TABELAS, VARS, k_medoides, ler_dados, padronizar

KS = range(2, 9)
df = ler_dados()
X = df[VARS]
Z = padronizar(X).values
n = len(Z)

# ---------------------------------------------------------------- distâncias
amplitude = (X.max() - X.min()).values
dist = {
    "Euclidiana": pdist(Z, "euclidean"),
    "Euclidiana²": pdist(Z, "sqeuclidean"),
    "Manhattan": pdist(Z, "cityblock"),
    "Minkowski m=3": pdist(Z, "minkowski", p=3),
    "Mahalanobis (S total)": pdist(Z, "mahalanobis", VI=np.linalg.inv(np.cov(Z, rowvar=False))),
    "Gower": pdist(X.values / amplitude, "cityblock") / len(VARS),
}
Dq = {k: squareform(v) for k, v in dist.items()}

# ---------------------------------------------------------------- partições
part = {}    # (método, distância) -> {K: rótulos}
arv = {}     # árvores hierárquicas, para inversões e dendrogramas
for nome_d, d in dist.items():
    for metodo, chave in (("Ligação simples", "single"), ("Ligação completa", "complete"), ("Ligação média", "average")):
        L = linkage(d, method=chave)
        arv[(metodo, nome_d)] = L
        part[(metodo, nome_d)] = {k: fcluster(L, k, "maxclust") for k in KS}

for metodo, chave in (("Ligação por centroide", "centroid"), ("Ward", "ward")):
    L = linkage(Z, method=chave)  # euclidiana sobre os dados
    arv[(metodo, "Euclidiana")] = L
    part[(metodo, "Euclidiana")] = {k: fcluster(L, k, "maxclust") for k in KS}

# K-médias: melhor SQI entre partida de Ward e k-médias++ com 20 partidas (p. 159)
part[("K-médias", "Euclidiana")] = {}
for k in KS:
    w = part[("Ward", "Euclidiana")][k]
    cent = np.vstack([Z[w == g].mean(axis=0) for g in np.unique(w)])
    km_w = KMeans(k, init=cent, n_init=1, random_state=0).fit(Z)
    km_pp = KMeans(k, init="k-means++", n_init=20, random_state=0).fit(Z)
    part[("K-médias", "Euclidiana")][k] = (km_w if km_w.inertia_ <= km_pp.inertia_ else km_pp).labels_

for nome_d, D in Dq.items():
    part[("K-medoides", nome_d)] = {k: k_medoides(D, k, partidas=5)[0] for k in KS}

# ---------------------------------------------------------------- critérios
D_euc = Dq["Euclidiana"]
SQT = ((Z - Z.mean(axis=0)) ** 2).sum()
linhas = []
for (metodo, nome_d), dd in part.items():
    L = arv.get((metodo, nome_d))
    inversoes = int((np.diff(L[:, 2]) < -1e-12).sum()) if L is not None else 0
    for k, r in dd.items():
        _, r = np.unique(r, return_inverse=True)
        cont = np.bincount(r)
        SQI = sum(((Z[r == g] - Z[r == g].mean(axis=0)) ** 2).sum() for g in range(len(cont)))
        linhas.append({
            "metodo": metodo, "distancia": nome_d, "K": k,
            "tamanhos": " · ".join(map(str, sorted(cont, reverse=True))),
            "maior_grupo_%": 100 * cont.max() / n,
            "menor_grupo": cont.min(),
            "grupos_de_1": int((cont == 1).sum()),
            "R2_%": 100 * (1 - SQI / SQT),
            "CH": calinski_harabasz_score(Z, r),
            "silhueta_propria": silhouette_score(Dq[nome_d], r, metric="precomputed"),
            "silhueta_euclidiana": silhouette_score(D_euc, r, metric="precomputed"),
            "inversoes": inversoes,
        })
met = pd.DataFrame(linhas)
met.round(3).to_csv(TABELAS / "04_metricas.csv", index=False, encoding="utf-8-sig")

# ARI entre todas as combinações (p. 164), para K = 4, 5, 6
rot = {f"{m} | {d}": v for (m, d), v in part.items()}
for k in (4, 5, 6):
    nomes = list(rot)
    A = pd.DataFrame([[adjusted_rand_score(rot[a][k], rot[b][k]) for b in nomes] for a in nomes],
                     index=nomes, columns=nomes)
    A.round(2).to_csv(TABELAS / f"04_ari_entre_metodos_K{k}.csv", encoding="utf-8-sig")

# ---------------------------------------------------------------- figuras
ordem = ([("Ward", "Euclidiana"), ("K-médias", "Euclidiana"), ("Ligação por centroide", "Euclidiana")]
         + [(m, d) for m in ("Ligação simples", "Ligação completa", "Ligação média") for d in dist]
         + [("K-medoides", d) for d in dist])
rotulos = [f"{m} · {d}" for m, d in ordem]
paineis = [("maior_grupo_%", "Maior grupo (% dos alimentos)", "Greys", "{:.0f}"),
           ("R2_%", "R² (%) — euclidiana padronizada", "Blues", "{:.0f}"),
           ("silhueta_euclidiana", "Silhueta média — euclidiana padronizada", "Blues", "{:.2f}")]
fig, axs = plt.subplots(1, 3, figsize=(17, 11), sharey=True)
for ax, (col, titulo, cmap, fmt) in zip(axs, paineis):
    M = np.array([[met.query("metodo == @m and distancia == @d and K == @k")[col].item() for k in KS]
                  for m, d in ordem])
    ax.imshow(M, cmap=cmap, aspect="auto")
    for i in range(M.shape[0]):
        for j in range(M.shape[1]):
            v = M[i, j]
            claro = (v - np.nanmin(M)) / (np.nanmax(M) - np.nanmin(M)) > 0.6
            ax.text(j, i, fmt.format(v), ha="center", va="center", fontsize=8,
                    color="white" if claro else "#0b0b0b")
    ax.set_xticks(range(len(KS)), [f"K={k}" for k in KS], fontsize=9)
    ax.set_title(titulo, fontsize=11, loc="left")
    ax.tick_params(length=0)
    for s in ax.spines.values():
        s.set_visible(False)
    for y in (2.5, 8.5, 14.5, 20.5):  # separa blocos de métodos
        ax.axhline(y, color="white", lw=3)
axs[0].set_yticks(range(len(rotulos)), rotulos, fontsize=9)
fig.suptitle("Todas as combinações distância × método do Cap. 9 (13 variáveis padronizadas, n = 573)",
             fontsize=13, x=0.01, ha="left")
fig.tight_layout()
fig.savefig(FIGURAS / "04_mapa_criterios.png", dpi=150)
plt.close(fig)

# Dendrogramas na euclidiana: as cinco regras de ligação, truncados nas 30 últimas fusões
metodos_euc = ["Ligação simples", "Ligação completa", "Ligação média", "Ligação por centroide", "Ward"]
fig, axs = plt.subplots(1, 5, figsize=(20, 4.6))
for ax, m in zip(axs, metodos_euc):
    dendrogram(arv[(m, "Euclidiana")], truncate_mode="lastp", p=30, ax=ax, no_labels=True,
               color_threshold=0, above_threshold_color="#2a78d6")
    ax.set_title(m, fontsize=11, loc="left")
    ax.tick_params(labelsize=8)
    for s in ("top", "right"):
        ax.spines[s].set_visible(False)
axs[0].set_ylabel("Altura da fusão")
fig.suptitle("Dendrogramas na distância euclidiana (30 últimas fusões)", fontsize=13, x=0.01, ha="left")
fig.tight_layout()
fig.savefig(FIGURAS / "04_dendrogramas_euclidiana.png", dpi=150)
plt.close(fig)

# ---------------------------------------------------------------- resumo no console
pd.set_option("display.width", 250); pd.set_option("display.max_rows", 300)
cols = ["metodo", "distancia", "tamanhos", "R2_%", "CH", "silhueta_propria", "silhueta_euclidiana", "inversoes"]
for k in (3, 4, 5, 6):
    print(f"\n===== K = {k}")
    print(met.query("K == @k")[cols].round(2).to_string(index=False))
