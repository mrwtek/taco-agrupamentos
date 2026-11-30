"""Etapa 3 - Evidências para a decisão P03 (valores extremos).

Com as 13 variáveis padronizadas (D06, D07):
  (a) Método de Ward com distância euclidiana (p. 153): tamanhos dos grupos para K = 2..12
      e quais alimentos formam grupos pequenos (até 5 alimentos).
  (b) Alternativas que o livro indica para extremos isolados:
      - distância de Manhattan (p. 165) com ligação média e completa (p. 152);
        Ward e k-médias não se aplicam fora da euclidiana (p. 165);
      - k-medoides com Manhattan (p. 174-175).
  (c) Concordância (ARI, p. 164) entre essas partições e a de Ward euclidiana.

Saídas: saidas/tabelas/03_tamanhos.csv, 03_grupos_pequenos_ward.csv, 03_ari_extremos.csv
Uso: python scripts/03_extremos.py
"""
import numpy as np
import pandas as pd
from scipy.cluster.hierarchy import fcluster, linkage
from scipy.spatial.distance import pdist, squareform
from sklearn.metrics import adjusted_rand_score

from comum import TABELAS, VARS, k_medoides, ler_dados, padronizar

df = ler_dados()
Z = padronizar(df[VARS]).values
Ks = range(2, 13)

d_euc = pdist(Z, "euclidean")
d_man = pdist(Z, "cityblock")
arvores = {
    "Ward (euclidiana)": linkage(Z, method="ward"),
    "Média (Manhattan)": linkage(d_man, method="average"),
    "Completa (Manhattan)": linkage(d_man, method="complete"),
    "Média (euclidiana)": linkage(d_euc, method="average"),
}
part = {nome: {k: fcluster(L, k, criterion="maxclust") for k in Ks} for nome, L in arvores.items()}

D_man = squareform(d_man)
part["K-medoides (Manhattan)"] = {}
medoides = {}
for k in range(2, 9):
    rot, med, _ = k_medoides(D_man, k)
    part["K-medoides (Manhattan)"][k] = rot
    medoides[k] = df.loc[med, "Alimento"].tolist()


def tamanhos(r):
    return sorted(np.bincount(r)[np.bincount(r) > 0].tolist(), reverse=True)


# (a)/(b) tamanhos
linhas = [{"metodo": m, "K": k, "tamanhos": tamanhos(r)} for m, d in part.items() for k, r in d.items()]
tam = pd.DataFrame(linhas)
tam.to_csv(TABELAS / "03_tamanhos.csv", index=False, encoding="utf-8-sig")

# grupos pequenos no Ward: primeira vez que cada alimento aparece num grupo com <= 5 alimentos
peq = {}
for k in Ks:
    r = part["Ward (euclidiana)"][k]
    cont = np.bincount(r)
    for g in np.where((cont > 0) & (cont <= 5))[0]:
        for i in np.where(r == g)[0]:
            peq.setdefault(i, (k, cont[g]))
gp = pd.DataFrame([{"alimento": df.loc[i, "Alimento"], "grupo_TACO": df.loc[i, "Grupo"],
                    "K_em_que_se_isola": k, "tamanho_do_grupo": n} for i, (k, n) in peq.items()])
gp = gp.sort_values(["K_em_que_se_isola", "tamanho_do_grupo"])
gp.to_csv(TABELAS / "03_grupos_pequenos_ward.csv", index=False, encoding="utf-8-sig")

# (c) ARI contra Ward euclidiana
ref = part["Ward (euclidiana)"]
ari = pd.DataFrame([{"metodo": m, **{f"K={k}": adjusted_rand_score(ref[k], d[k]) for k in range(2, 9)}}
                    for m, d in part.items() if m != "Ward (euclidiana)"])
ari.round(2).to_csv(TABELAS / "03_ari_extremos.csv", index=False, encoding="utf-8-sig")

pd.set_option("display.width", 250); pd.set_option("display.max_colwidth", 80)
for m in part:
    print(m)
    for k in (2, 3, 4, 5, 6, 8, 10):
        if k in part[m]:
            print(f"   K={k:<2} {tamanhos(part[m][k])}")
print("\nAlimentos que se isolam em grupos de até 5 no Ward (K <= 12):")
print(gp.to_string(index=False))
print("\nARI contra Ward euclidiana:\n", ari.round(2).to_string(index=False))
print("\nMedoides (Manhattan) K=4:", medoides[4])
print("Medoides (Manhattan) K=6:", medoides[6])
