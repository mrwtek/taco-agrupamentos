"""Etapa 2 - Evidências para as decisões P01 (variáveis) e P02 (escala).

Não é a análise final: só mede consequências das escolhas, com ferramentas do Cap. 9.
  (a) Parcela de cada variável na SQT (Teorema 9.1, p. 150) na escala original e após padronização
      (padronização do livro: D^-1 (x - x̄), com desvio padrão amostral, p. 33 e Def. 1.8 p. 12).
  (b) Maior valor padronizado de cada variável (quão longe ficam os extremos depois de padronizar).
  (c) Sensibilidade da partição ao conjunto de variáveis: método de Ward (p. 153) com variáveis
      padronizadas, cortes K = 3..10, e ARI (p. 164) entre cada conjunto e o conjunto completo.

Saídas em saidas/tabelas/:
  02_parcela_sqt.csv, 02_max_padronizado.csv, 02_ari_conjuntos.csv

Uso: python scripts/02_variaveis_escala.py
"""
from pathlib import Path

import numpy as np
import pandas as pd
from scipy.cluster.hierarchy import fcluster, linkage
from sklearn.metrics import adjusted_rand_score

RAIZ = Path(__file__).resolve().parents[1]
ARQ = RAIZ / "dados" / "Projeto_Alimentos.xlsx"
SAIDA = RAIZ / "saidas" / "tabelas"
SAIDA.mkdir(parents=True, exist_ok=True)

df = pd.read_excel(ARQ, sheet_name="Data")
num = list(df.columns[3:])


def padronizar(x: pd.DataFrame) -> pd.DataFrame:
    """D^-1 (x - média), com desvio padrão amostral (n - 1), como no livro."""
    return (x - x.mean()) / x.std(ddof=1)


# (a) Parcela de cada variável na SQT: SQT = soma das variáveis de Σ_i (x_il - x̄_l)^2
desvios2 = ((df[num] - df[num].mean()) ** 2).sum()
z = padronizar(df[num])
desvios2_z = (z**2).sum()
parcela = pd.DataFrame({
    "parcela_SQT_original_%": 100 * desvios2 / desvios2.sum(),
    "parcela_SQT_padronizada_%": 100 * desvios2_z / desvios2_z.sum(),
}).sort_values("parcela_SQT_original_%", ascending=False)
parcela.round(2).to_csv(SAIDA / "02_parcela_sqt.csv", encoding="utf-8-sig")

# (b) Maior valor padronizado por variável e o alimento correspondente
mx = pd.DataFrame({
    "max_z": z.max(),
    "alimento": [df.loc[z[v].idxmax(), "Alimento"] for v in num],
}).sort_values("max_z", ascending=False)
mx.round(2).to_csv(SAIDA / "02_max_padronizado.csv", encoding="utf-8-sig")

# (c) Sensibilidade ao conjunto de variáveis
conjuntos = {
    "A_todas_15": num,
    "B_sem_Energia": [v for v in num if v != "Energia_kcal"],
    "C_sem_Energia_Cinzas": [v for v in num if v not in ("Energia_kcal", "Cinzas")],
    "D_sem_Energia_Cinzas_Carboidrato": [v for v in num if v not in ("Energia_kcal", "Cinzas", "Carboidrato")],
    "E_sem_Energia_Cinzas_Umidade": [v for v in num if v not in ("Energia_kcal", "Cinzas", "Umidade")],
}
Ks = range(3, 11)
particoes = {}
for nome, vars_ in conjuntos.items():
    Z = linkage(padronizar(df[vars_]).values, method="ward")
    particoes[nome] = {k: fcluster(Z, k, criterion="maxclust") for k in Ks}

linhas = []
for nome in conjuntos:
    for ref in ("A_todas_15", "C_sem_Energia_Cinzas"):
        if nome == ref:
            continue
        linhas.append({"conjunto": nome, "comparado_com": ref,
                       **{f"K={k}": adjusted_rand_score(particoes[ref][k], particoes[nome][k]) for k in Ks}})
ari = pd.DataFrame(linhas)
ari.round(2).to_csv(SAIDA / "02_ari_conjuntos.csv", index=False, encoding="utf-8-sig")

pd.set_option("display.width", 200)
print("(a) Parcela de cada variável na SQT (%)\n", parcela.round(2), "\n")
print("(b) Maior valor padronizado\n", mx.round(2), "\n")
print("(c) ARI entre partições de Ward (variáveis padronizadas)\n", ari.round(2).to_string(index=False))
# tamanhos dos grupos para leitura de grupos unitários
for nome in ("A_todas_15", "C_sem_Energia_Cinzas"):
    for k in (4, 6, 8):
        print(nome, f"K={k}", sorted(np.bincount(particoes[nome][k])[1:], reverse=True))
