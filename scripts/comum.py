"""Funções e constantes compartilhadas pelos scripts (decisões D02, D06, D07)."""
from pathlib import Path

import numpy as np
import pandas as pd

RAIZ = Path(__file__).resolve().parents[1]
ARQ = RAIZ / "dados" / "Projeto_Alimentos.xlsx"  # cópia de trabalho (D02)
TABELAS = RAIZ / "saidas" / "tabelas"
FIGURAS = RAIZ / "saidas" / "figuras"
TABELAS.mkdir(parents=True, exist_ok=True)
FIGURAS.mkdir(parents=True, exist_ok=True)

# D07: 13 variáveis no agrupamento; Energia e Cinzas só descrevem os grupos
VARS = ["Umidade", "Proteina", "Lipidios", "Colesterol", "Carboidrato", "Fibra",
        "Calcio", "Magnesio", "Fosforo", "Ferro", "Sodio", "Potassio", "Zinco"]
VARS_DESCRITIVAS = ["Energia_kcal", "Cinzas"]


def ler_dados() -> pd.DataFrame:
    return pd.read_excel(ARQ, sheet_name="Data")


def padronizar(x: pd.DataFrame) -> pd.DataFrame:
    """D06: D^-1 (x - média), desvio padrão amostral (n - 1) — livro p. 33 e Def. 1.8."""
    return (x - x.mean()) / x.std(ddof=1)


def k_medoides(D: np.ndarray, K: int, partidas: int = 10, semente: int = 42):
    """K-medoides (PAM, livro p. 174): minimiza a soma das dissimilaridades d(x_i, x_mk).

    Partidas aleatórias, seguidas de trocas (swap) medoide <-> não medoide enquanto o custo cair.
    Devolve (rótulos 0..K-1, índices dos medoides, custo).
    """
    rng = np.random.default_rng(semente)
    n = D.shape[0]
    melhor = (None, None, np.inf)
    for _ in range(partidas):
        med = list(rng.choice(n, K, replace=False))
        custo = D[:, med].min(axis=1).sum()
        while True:
            melhor_troca = (custo, None, None)
            for j in range(K):
                outros = [m for t, m in enumerate(med) if t != j]
                dmin_sem_j = D[:, outros].min(axis=1)
                custos = np.minimum(dmin_sem_j[:, None], D).sum(axis=0)  # custo trocando med[j] por cada h
                custos[med] = np.inf
                h = int(custos.argmin())
                if custos[h] < melhor_troca[0] - 1e-9:
                    melhor_troca = (custos[h], j, h)
            if melhor_troca[1] is None:
                break
            custo, j, h = melhor_troca
            med[j] = h
        if custo < melhor[2]:
            melhor = (D[:, med].argmin(axis=1), np.array(med), custo)
    return melhor
