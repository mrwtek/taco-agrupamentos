"""Etapa 1 - Mapeamento dos dados (Projeto_Alimentos.xlsx, aba Data).

Só descreve o banco; não toma decisão de análise.
Saídas em saidas/tabelas/:
  01_descritivas.csv   - medidas descritivas, CV, nº de zeros e assimetria por variável
  01_correlacoes.csv   - matriz de correlações de Pearson das 15 variáveis numéricas
  01_grupos_taco.csv   - contagem de alimentos por Grupo da TACO
  01_extremos.csv      - 3 maiores valores de cada variável

Uso (a partir da raiz do projeto):
  python scripts/01_mapeamento_dados.py
"""
from pathlib import Path
import shutil
import tempfile

import numpy as np
import pandas as pd

RAIZ = Path(__file__).resolve().parents[1]
ARQ = RAIZ / "dados" / "Projeto_Alimentos.xlsx"  # cópia de trabalho; o original na raiz fica intocado
SAIDA = RAIZ / "saidas" / "tabelas"
SAIDA.mkdir(parents=True, exist_ok=True)


def ler_dados() -> pd.DataFrame:
    """Lê a aba Data. Se o arquivo estiver bloqueado (aberto no Excel/OneDrive), lê uma cópia temporária."""
    try:
        return pd.read_excel(ARQ, sheet_name="Data")
    except PermissionError:
        tmp = Path(tempfile.gettempdir()) / "alimentos_copia.xlsx"
        shutil.copy(ARQ, tmp)
        return pd.read_excel(tmp, sheet_name="Data")


df = ler_dados()
num = df.columns[3:]  # Umidade ... Zinco

desc = df[num].describe().T
desc["cv"] = desc["std"] / desc["mean"]
desc["zeros"] = (df[num] == 0).sum()
desc["assimetria"] = df[num].skew()
desc.round(3).to_csv(SAIDA / "01_descritivas.csv", encoding="utf-8-sig")

df[num].corr().round(3).to_csv(SAIDA / "01_correlacoes.csv", encoding="utf-8-sig")

df["Grupo"].value_counts().rename("n").to_csv(SAIDA / "01_grupos_taco.csv", encoding="utf-8-sig")

ext = []
for v in num:
    for _, r in df.nlargest(3, v).iterrows():
        ext.append({"variavel": v, "alimento": r["Alimento"], "grupo": r["Grupo"], "valor": r[v]})
pd.DataFrame(ext).to_csv(SAIDA / "01_extremos.csv", index=False, encoding="utf-8-sig")

# Checagens de consistência citadas no mapeamento
soma = df[["Umidade", "Proteina", "Lipidios", "Carboidrato", "Cinzas"]].sum(axis=1)
energia_calc = 4 * df.Proteina + 9 * df.Lipidios + 4 * df.Carboidrato
print(f"Dimensão: {df.shape} | nulos: {df.isna().sum().sum()}")
print(f"Soma Umidade+Proteína+Lipídios+Carboidrato+Cinzas: média {soma.mean():.2f}, mín {soma.min():.1f}, máx {soma.max():.1f}")
print(f"corr(Energia, 4P + 9L + 4C) = {np.corrcoef(df.Energia_kcal, energia_calc)[0, 1]:.4f}")
print(f"Fibra > Carboidrato: {(df.Fibra > df.Carboidrato).sum()} alimentos")
print("Tabelas salvas em", SAIDA)
