// Gera slides/agrupamento_taco.pptx a partir das tabelas e figuras do notebook (saidas/).
// Uso (na pasta slides/):  node gerar_slides.js
// Requer: npm install (pptxgenjs). O tema é aplicado com o script apply_theme.js da skill de PowerPoint,
// cujo caminho pode ser passado em APPLY_THEME; sem ele, o arquivo sai com as cores padrão do Office no tema
// (as cores usadas nos slides são explícitas, então a aparência não muda).
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");

const RAIZ = path.resolve(__dirname, "..");
const TAB = path.join(RAIZ, "saidas", "tabelas");
const FIG = path.join(RAIZ, "saidas", "figuras");
const SAIDA = path.join(__dirname, "agrupamento_taco.pptx");

// ------------------------------------------------------------------ dados
function lerCSV(nome) {
  const txt = fs.readFileSync(path.join(TAB, nome), "utf8").replace(/^﻿/, "");
  const linhas = [];
  let campo = "", linha = [], aspas = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (aspas) {
      if (c === '"' && txt[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') aspas = false;
      else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === ",") { linha.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && txt[i + 1] === "\n") i++;
      linha.push(campo); campo = "";
      if (linha.some((v) => v !== "")) linhas.push(linha);
      linha = [];
    } else campo += c;
  }
  if (campo !== "" || linha.length) { linha.push(campo); linhas.push(linha); }
  const cab = linhas[0];
  return linhas.slice(1).map((l) => Object.fromEntries(cab.map((h, j) => [h, l[j]])));
}
const num = (v) => Number(v);
const br = (v, d = 1) => num(v).toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });

const parcela = lerCSV("02_parcela_sqt.csv");
const criterios = lerCSV("05_criterios_k.csv");
const estab = lerCSV("05_estabilidade.csv");
const saltos = lerCSV("05_saltos_ward.csv");
const bic = lerCSV("08_bic.csv");
const perfis = lerCSV("09_perfis_medianas_k4.csv");
const resumo = lerCSV("13_resumo_grupos.csv");
const ariTaco = lerCSV("12_ari_taco.csv");
const robust = lerCSV("10_resumo_robustez.csv");
const preparo = lerCSV("06_mesmo_alimento_grupos_diferentes.csv");

// ------------------------------------------------------------------ tema e cores
const THEME = {
  name: "TACO Agrupamentos",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1B1B1B", lt1: "FFFFFF", dk2: "16352B", lt2: "EEF3EF",
    accent1: "008300", accent2: "2A78D6", accent3: "EDA100", accent4: "E34948",
    accent5: "C8553D", accent6: "5B6B63", hlink: "2A78D6", folHlink: "6250D6",
  },
};
const H = THEME.colors;            // hex, para opções que só aceitam hex (gráficos, bordas)
const CINZA = "5B6B63";
const GRUPO = {                    // cor e nome curto de cada grupo (D13), as mesmas das figuras do notebook
  "Aquosos e pouco energéticos": { cor: "008300", texto: "FFFFFF" },
  "Proteicos de origem animal": { cor: "2A78D6", texto: "FFFFFF" },
  "Secos e energéticos": { cor: "EDA100", texto: "1B1B1B" },
  "Secos, ricos em fibra e minerais": { cor: "E34948", texto: "FFFFFF" },
};
const NOMES = Object.keys(GRUPO);

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13,33 × 7,5 pol.
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Agrupando alimentos pela composição nutricional";
pres.subject = "Análise de agrupamentos da Tabela TACO (Cap. 9)";
const C = pres.SchemeColor;

// ------------------------------------------------------------------ layouts
pres.defineSlideMaster({
  title: "CAPA",
  background: { color: H.dk2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.0, w: 11.7, h: 1.6, fontFace: THEME.headFontFace,
      fontSize: 44, bold: true, color: C.background1, valign: "bottom", align: "left", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 3.8, w: 11.7, h: 2.4, fontFace: THEME.bodyFontFace,
      fontSize: 20, color: "D8E6DE", valign: "top", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "CONTEUDO",
  background: { color: H.lt1 },
  margin: [0.4, 0.6, 0.6, 0.6],
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.3, w: 12.1, h: 0.85, fontFace: THEME.headFontFace,
      fontSize: 34, bold: true, color: C.text2, valign: "middle", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "fonte", type: "body", x: 0.6, y: 6.98, w: 11.2, h: 0.36, fontFace: THEME.bodyFontFace,
      fontSize: 11, color: CINZA, valign: "middle", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 12.15, y: 6.98, w: 0.55, h: 0.36, fontFace: THEME.bodyFontFace, fontSize: 11, color: CINZA, align: "right" },
});
pres.defineSlideMaster({
  title: "FECHO",
  background: { color: H.dk2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.3, w: 12.1, h: 0.85, fontFace: THEME.headFontFace,
      fontSize: 34, bold: true, color: C.background1, valign: "middle", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "fonte", type: "body", x: 0.6, y: 6.98, w: 11.2, h: 0.36, fontFace: THEME.bodyFontFace,
      fontSize: 11, color: "B9CCC1", valign: "middle", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 12.15, y: 6.98, w: 0.55, h: 0.36, fontFace: THEME.bodyFontFace, fontSize: 11, color: "B9CCC1", align: "right" },
});

// ------------------------------------------------------------------ ajudantes
let secaoAtual = "";
function novoSlide(layout, secao, titulo, fonte) {
  if (secao !== secaoAtual) { pres.addSection({ title: secao }); secaoAtual = secao; }
  const s = pres.addSlide({ masterName: layout, sectionTitle: secao });
  if (titulo) s.addText(titulo, { placeholder: "title" });
  if (fonte) s.addText(fonte, { placeholder: "fonte" });
  return s;
}
let nObj = 0;
const nome = (p) => `${p}_${++nObj}`;

// cartão: fundo tingido, cantos arredondados, título em negrito e texto
function cartao(s, x, y, w, h, titulo, corpo, opt = {}) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: opt.fundo || H.lt2 },
    line: { color: opt.fundo || H.lt2 }, objectName: nome("cartao") });
  const runs = [];
  if (titulo) runs.push({ text: titulo, options: { bold: true, fontSize: opt.tamTitulo || 17, color: opt.corTitulo || H.dk2,
    breakLine: true, paraSpaceAfter: 6 } });
  (Array.isArray(corpo) ? corpo : [corpo]).forEach((t, i, arr) => {
    const o = typeof t === "string" ? { text: t, options: {} } : t;
    runs.push({ text: o.text, options: { fontSize: opt.tamCorpo || 15, color: opt.corCorpo || H.dk1,
      breakLine: i < arr.length - 1, paraSpaceAfter: 4, ...o.options } });
  });
  s.addText(runs, { x: x + 0.22, y: y + 0.16, w: w - 0.44, h: h - 0.32, valign: "top", margin: 0, isTextBox: true,
    fontFace: THEME.bodyFontFace, objectName: nome("texto_cartao") });
}

// número grande com rótulo embaixo
function destaque(s, x, y, w, valor, rotulo, opt = {}) {
  s.addText(valor, { x, y, w, h: 0.95, fontFace: THEME.headFontFace, fontSize: opt.tam || 48, bold: true,
    color: opt.cor || H.dk2, margin: 0, valign: "bottom", isTextBox: true, objectName: nome("destaque") });
  s.addText(rotulo, { x, y: y + 1.0, w, h: opt.hRot || 0.8, fontFace: THEME.bodyFontFace, fontSize: 14,
    color: opt.corRot || H.dk1, margin: 0, valign: "top", isTextBox: true, objectName: nome("rotulo") });
}

// círculo numerado (motivo visual)
function bolinha(s, x, y, txt, cor, corTxt = "FFFFFF", d = 0.5) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: cor }, line: { color: cor }, objectName: nome("bolinha") });
  s.addText(txt, { x, y, w: d, h: d, align: "center", valign: "middle", fontSize: 16, bold: true, color: corTxt,
    margin: 0, isTextBox: true, fontFace: THEME.bodyFontFace, objectName: nome("bolinha_txt") });
}

function imagem(s, arq, x, y, w, h, alt) {
  s.addImage({ path: path.join(FIG, arq), x, y, w, h, altText: alt, objectName: nome("figura") });
}

function eixos(extra = {}) {   // aparência comum de todos os gráficos
  return {
    catAxisLabelColor: "333333", valAxisLabelColor: "333333", catAxisLabelFontSize: 12, valAxisLabelFontSize: 12,
    catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt",
    valGridLine: { color: "D9D9D9", size: 0.5 }, catGridLine: { style: "none" },
    titleFontFace: "+mn-lt", titleFontSize: 14, titleColor: "1B1B1B", showTitle: true,
    legendFontFace: "+mn-lt", legendFontSize: 12, dataLabelFontFace: "+mn-lt", dataLabelFontSize: 11,
    catAxisTitleFontFace: "+mn-lt", valAxisTitleFontFace: "+mn-lt", catAxisTitleFontSize: 12, valAxisTitleFontSize: 12,
    catAxisTitleColor: "333333", valAxisTitleColor: "333333",
    ...extra,
  };
}

// ================================================================== 1. CAPA
{
  const s = novoSlide("CAPA", "Abertura");
  s.addText("Agrupando alimentos pela composição nutricional", { placeholder: "title" });
  s.addText([
    { text: "Análise de agrupamentos da Tabela TACO, seguindo o Cap. 9 do livro-texto", options: { breakLine: true } },
    { text: " ", options: { breakLine: true, fontSize: 10 } },
    { text: "[Autores]  ·  [Disciplina]  ·  2026", options: { fontSize: 18, color: "B9CCC1" } },
  ], { placeholder: "body" });
  s.addNotes("Apresentação do grupo. O trabalho aplica as técnicas do Capítulo 9 do livro (análise de agrupamentos) a 573 alimentos da Tabela TACO, para descobrir grupos de composição parecida e comparar com a classificação da própria tabela.");
}

// ================================================================== 2. O PROBLEMA
{
  const s = novoSlide("CONTEUDO", "Abertura", "O problema",
    "Dados: TACO, 4ª ed. revisada e ampliada, NEPA/Unicamp (2011), em Projeto_Alimentos.xlsx · Notebook, seção 1");
  cartao(s, 0.6, 1.45, 6.6, 3.55, "O que o professor pediu", [
    "Encontrar grupos de alimentos com composição nutricional parecida.",
    "Decidir quais variáveis entram e em que escala.",
    "Decidir quantos grupos reter e descrever cada um.",
    { text: "Os grupos encontrados coincidem com a classificação da própria tabela?", options: { bold: true, color: H.accent5 } },
  ], { tamCorpo: 17 });
  cartao(s, 0.6, 5.25, 6.6, 1.35, null, "O Grupo da TACO só entra no fim, como conferência, do mesmo jeito que a espécie dos pinguins no Ex. 9.7 (p. 171).", { tamCorpo: 15, fundo: "DDEBE2" });
  destaque(s, 7.8, 1.35, 4.9, "573", "alimentos (de 597 da TACO), valores por 100 g da parte comestível");
  destaque(s, 7.8, 3.05, 4.9, "15", "variáveis: umidade, energia, macronutrientes, colesterol, fibra, cinzas e 7 minerais");
  destaque(s, 7.8, 4.75, 4.9, "15", "grupos da TACO (de 5 a 114 alimentos): ficam de fora do cálculo");
  s.addNotes("A pergunta tem duas partes: achar grupos pela composição e depois conferir se eles batem com a classificação da TACO. O grupo da TACO não entra no cálculo; ele só é usado no fim, como conferência, do mesmo jeito que o livro usa a espécie dos pinguins no Exemplo 9.7.");
}

// ================================================================== 3. O QUE É
{
  const s = novoSlide("CONTEUDO", "Abertura", "O que é análise de agrupamentos",
    "Livro, Cap. 9: Definição 9.1 e introdução (p. 148)");
  cartao(s, 0.6, 1.45, 12.1, 1.55, "Definição 9.1 (p. 148)",
    "Um agrupamento de x₁, …, xₙ em K grupos é uma partição em K conjuntos não vazios e disjuntos C₁, …, C_K: cada observação pertence a exatamente um grupo.",
    { tamCorpo: 17 });
  cartao(s, 0.6, 3.3, 5.9, 1.9, "Análise discriminante (Cap. 8)", [
    "Cada observação chega com o rótulo da sua população.",
    "O objetivo é aprender a classificar.",
  ]);
  cartao(s, 6.8, 3.3, 5.9, 1.9, "Análise de agrupamentos (Cap. 9)", [
    "Não há rótulo: os grupos são descobertos a partir das próprias variáveis.",
    "Grupos coesos por dentro e diferentes entre si.",
  ], { fundo: "DDEBE2" });
  s.addText("Sem resposta certa para conferir: julgamos os grupos pelo que eles ajudam a entender (p. 148).", {
    x: 0.6, y: 5.6, w: 12.1, h: 0.6, fontSize: 17, italic: true, color: H.dk2, margin: 0, isTextBox: true, objectName: nome("nota") });
  s.addNotes("Diferença central em relação à análise discriminante: lá havia rótulo; aqui o rótulo é justamente o que falta. Por isso não existe um único critério certo, e o livro insiste que a avaliação final é a interpretação dos grupos.");
}

// ================================================================== 4. OS DADOS
{
  const s = novoSlide("CONTEUDO", "Dados e preparação", "Os dados: três cuidados antes de agrupar",
    "Notebook, seção 1 · tabelas 01_descritivas.csv e 01_extremos.csv · zeros: aba Instructions da planilha");
  const itens = [
    ["1", "Unidades diferentes", ["%, kcal, g e mg na mesma tabela.", "Desvio padrão do Sódio ≈ 1.497 mg; da Fibra ≈ 5 g."]],
    ["2", "Assimetria e extremos", ["Caldo de galinha em tablete: 22.300 mg de sódio.", "Coentro desidratado: 81,4 mg de ferro.", "Gema de ovo: 1.272 mg de colesterol."]],
    ["3", "Zeros que não são medidas", ["Traços e \"não se aplica\" viraram 0.", "Colesterol = 0 em 333 alimentos (vegetais).", "Minerais dos óleos: não analisados, 0."]],
  ];
  itens.forEach(([n, t, c], i) => {
    const x = 0.6 + i * 4.15;
    cartao(s, x, 1.55, 3.85, 4.0, null, [], {});
    bolinha(s, x + 0.25, 1.8, n, H.dk2, "FFFFFF", 0.6);
    s.addText(t, { x: x + 0.25, y: 2.55, w: 3.4, h: 0.6, fontSize: 19, bold: true, color: H.dk2, margin: 0, isTextBox: true,
      objectName: nome("titulo_item") });
    s.addText(c.map((tx, j) => ({ text: tx, options: { bullet: true, breakLine: j < c.length - 1, paraSpaceAfter: 6 } })), {
      x: x + 0.25, y: 3.2, w: 3.4, h: 2.8, fontSize: 15, color: H.dk1, valign: "top", margin: 0, isTextBox: true,
      objectName: nome("lista_item") });
  });
  s.addText("Sem valores faltantes. Cada cuidado vira uma decisão registrada (escala, variáveis, extremos).", {
    x: 0.6, y: 5.9, w: 12.1, h: 0.45, fontSize: 15, color: H.dk2, italic: true, margin: 0, isTextBox: true, objectName: nome("nota") });
  s.addNotes("Três problemas aparecem no mapeamento. As unidades diferentes pedem padronização. A assimetria e os extremos vão aparecer várias vezes, por exemplo no método de ligação e na tabela de perfis com medianas. E os zeros codificados, que parecem um detalhe, explicam mais adiante por que a mistura gaussiana não funciona.");
}

// ================================================================== 5. ESCALA
{
  const s = novoSlide("CONTEUDO", "Dados e preparação", "Escala: sem padronizar, o sódio decide tudo",
    "Livro: p. 149; padronização p. 33 (Def. 1.8, p. 12); Fig. 9.7 (p. 165) · Notebook, seção 2.1 · 02_parcela_sqt.csv · decisão D06");
  const top = parcela.slice(0, 5);
  const resto = 100 - top.reduce((a, r) => a + num(r["parcela da SQT, escala original (%)"]), 0);
  const nomesVar = { Sodio: "Sódio", Potassio: "Potássio", Energia_kcal: "Energia", Calcio: "Cálcio", Fosforo: "Fósforo" };
  s.addChart(pres.charts.BAR, [{
    name: "Parcela da SQT (%)",
    labels: [...top.map((r) => nomesVar[r[""]] || r[""]), "Outras 10 variáveis"].reverse(),
    values: [...top.map((r) => num(r["parcela da SQT, escala original (%)"])), resto].reverse(),
  }], eixos({
    x: 0.6, y: 1.4, w: 7.4, h: 5.3, barDir: "bar", chartColors: [H.accent5], showLegend: false,
    title: "Parcela de cada variável na SQT, escala original (%)",
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0", dataLabelColor: "1B1B1B",
    valAxisMaxVal: 100, valAxisLabelFormatCode: "0", objectName: "grafico_parcela_sqt",
  }));
  destaque(s, 8.5, 1.4, 4.2, "93%", "da SQT vem do Sódio na escala original: o agrupamento seria um agrupamento pelo sal");
  cartao(s, 8.5, 3.55, 4.2, 2.9, "Padronizar (p. 33)", [
    "z = D⁻¹ (x − x̄): cada variável menos a média, dividida pelo desvio padrão.",
    "Depois, todas pesam igual na distância.",
    "\"Com unidades diferentes, o usual é padronizar\" (p. 149).",
  ]);
  s.addNotes("A soma de quadrados total do Teorema 9.1 é a soma das variâncias. Na escala original, 93% dela é sódio, porque o sódio está em miligramas e varia até 22 mil. Sem padronizar, a distância euclidiana praticamente só olharia o sal. O livro manda padronizar quando as unidades são diferentes, e é o que fizemos.");
}

// ================================================================== 6. VARIÁVEIS
{
  const s = novoSlide("CONTEUDO", "Dados e preparação", "Variáveis: 13 de 15 entram no cálculo",
    "Livro: p. 164 (variáveis de fora do agrupamento) · Notebook, seção 2.2 · 02_ari_conjuntos.csv · decisão D07");
  cartao(s, 0.6, 1.45, 3.85, 2.65, "Energia sai", [
    "Energia ≈ 4·Proteína + 9·Lipídios + 4·Carboidrato.",
    { text: "r = 0,998", options: { bold: true, fontSize: 24, color: H.accent5 } },
    "Repete os macronutrientes.",
  ]);
  cartao(s, 4.75, 1.45, 3.85, 2.65, "Cinzas saem", [
    "Cinzas são o resíduo mineral total.",
    { text: "r = 0,96 com o Sódio", options: { bold: true, fontSize: 24, color: H.accent5 } },
    "Os minerais já entram um a um.",
  ]);
  cartao(s, 8.9, 1.45, 3.8, 2.65, "Muda pouco o resultado", [
    "Partição de Ward com e sem as duas:",
    { text: "ARI 0,80–0,85", options: { bold: true, fontSize: 24, color: H.accent5 } },
    "para K ≥ 4.",
  ]);
  const vars = ["Umidade", "Proteína", "Lipídios", "Colesterol", "Carboidrato", "Fibra", "Cálcio",
    "Magnésio", "Fósforo", "Ferro", "Sódio", "Potássio", "Zinco"];
  s.addText("As 13 variáveis do agrupamento", { x: 0.6, y: 4.35, w: 12.1, h: 0.4, fontSize: 16, bold: true, color: H.dk2,
    margin: 0, isTextBox: true, objectName: nome("subtitulo") });
  vars.forEach((v, i) => {
    const x = 0.6 + (i % 7) * 1.75, y = 4.85 + Math.floor(i / 7) * 0.6;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 1.6, h: 0.45, rectRadius: 0.2, fill: { color: H.dk2 },
      line: { color: H.dk2 }, objectName: nome("chip") });
    s.addText(v, { x, y, w: 1.6, h: 0.45, align: "center", valign: "middle", fontSize: 14, color: "FFFFFF", margin: 0,
      isTextBox: true, objectName: nome("chip_txt") });
  });
  s.addText("Energia e Cinzas voltam na tabela de perfis, só para descrever os grupos (p. 164).", {
    x: 0.6, y: 6.2, w: 12.1, h: 0.45, fontSize: 15, italic: true, color: H.dk2, margin: 0, valign: "middle",
    isTextBox: true, objectName: nome("nota") });
  s.addNotes("Depois de padronizar, cada variável pesa igual. Uma variável que é quase cópia de outras faz a mesma informação contar duas vezes. A energia é praticamente calculada a partir dos macronutrientes, e as cinzas acompanham o sódio. Tiramos as duas e conferimos pelo índice Rand ajustado que a partição quase não muda.");
}

// ================================================================== 7. DISTÂNCIA E SQ
{
  const s = novoSlide("CONTEUDO", "Técnicas do livro", "Distância e somas de quadrados",
    "Livro: distância euclidiana (p. 148); Teorema 9.1 e R² (p. 150); a SQI não decide K sozinha (p. 151) · Notebook, seção 4");
  cartao(s, 0.6, 1.45, 5.9, 2.15, "Distância euclidiana (p. 148)", [
    { text: "d(xᵢ, xⱼ) = √[ (xᵢ − xⱼ)ᵀ (xᵢ − xⱼ) ]", options: { fontSize: 22, fontFace: "Cambria", color: H.dk2 } },
    "Usada sobre as 13 variáveis padronizadas.",
  ]);
  cartao(s, 0.6, 3.85, 5.9, 2.75, "Proporção explicada", [
    { text: "R² = SQE / SQT = 1 − SQI / SQT", options: { fontSize: 22, fontFace: "Cambria", color: H.dk2 } },
    "Fração da dispersão total explicada pela partição.",
    "Acrescentar grupos nunca aumenta a SQI: ela sozinha não decide quantos grupos usar (p. 151).",
  ]);
  cartao(s, 6.8, 1.45, 5.9, 5.15, "Teorema 9.1 (p. 150)", [
    { text: "SQT = SQI + SQE", options: { fontSize: 30, bold: true, fontFace: "Cambria", color: H.accent5 } },
    { text: "SQT: dispersão total em torno da média geral.", options: {} },
    { text: "SQI: dispersão dentro dos grupos, Σₖ Σᵢ (xᵢ − x̄ₖ)ᵀ(xᵢ − x̄ₖ).", options: {} },
    { text: "SQE: afastamento entre os centroides, Σₖ nₖ (x̄ₖ − x̄)ᵀ(x̄ₖ − x̄).", options: {} },
    { text: "Como a SQT não depende da partição, buscar grupos compactos é o mesmo que buscar grupos afastados.", options: { italic: true } },
  ]);
  s.addNotes("Estas são as ferramentas de base do capítulo. O Teorema 9.1 decompõe a dispersão total em dentro e entre grupos, e o R² mede a fração explicada. Ele vale para qualquer partição, por isso usamos o R² como régua comum para comparar métodos diferentes.");
}

// ================================================================== 8. HIERÁRQUICO
{
  const s = novoSlide("CONTEUDO", "Técnicas do livro", "Hierárquico: a distância entre grupos",
    "Livro: métodos de ligação (p. 151–152); escolha da ligação (p. 156) · Notebook, seção 4 · 04_dendrogramas_euclidiana.png");
  const lig = [
    ["Simples", "mínimo das distâncias entre os pares"],
    ["Completa", "máximo das distâncias entre os pares"],
    ["Média", "média das nᵢnⱼ distâncias cruzadas"],
    ["por centroide", "distância entre as médias dos grupos"],
  ];
  lig.forEach(([t, d], i) => cartao(s, 0.6 + i * 3.06, 1.4, 2.86, 1.45, `Ligação ${t.charAt(0).toLowerCase() + t.slice(1)}`, d, { tamCorpo: 14, tamTitulo: 16 }));
  imagem(s, "04_dendrogramas_euclidiana.png", 0.6, 3.05, 12.1, 2.78, "Dendrogramas das ligações simples, completa, média, por centroide e de Ward na distância euclidiana");
  s.addText("Nos nossos dados, as ligações simples, média e por centroide fundem quase tudo num só grupo e deixam os extremos isolados; o Ward forma grupos de tamanhos parecidos.", {
    x: 0.6, y: 6.0, w: 12.1, h: 0.8, fontSize: 15, color: H.dk2, margin: 0, valign: "top", isTextBox: true, objectName: nome("nota") });
  s.addNotes("O método aglomerativo funde, a cada passo, os dois grupos mais próximos. A pergunta é como medir a distância entre dois grupos, e cada resposta é uma ligação. Nos dendrogramas da nossa amostra dá para ver o encadeamento: com as ligações simples, média e por centroide, os últimos ramos são alimentos extremos isolados.");
}

// ================================================================== 9. WARD
{
  const s = novoSlide("CONTEUDO", "Técnicas do livro", "Método de Ward: funde o que menos aumenta a SQI",
    "Livro: Proposição 9.1, Eq. 9.1 (p. 153); alturas e scipy (p. 156) · Notebook, seção 5.1 · 05_saltos_ward.csv");
  cartao(s, 0.6, 1.45, 5.4, 5.2, "Custo de fusão (Prop. 9.1)", [
    { text: "Δ(Cᵢ, Cⱼ) = nᵢnⱼ / (nᵢ + nⱼ) · (x̄ᵢ − x̄ⱼ)ᵀ(x̄ᵢ − x̄ⱼ)", options: { fontSize: 19, fontFace: "Cambria", color: H.dk2 } },
    "A cada passo, junta os dois grupos cuja união aumenta menos a soma de quadrados dentro dos grupos.",
    "Prefere grupos compactos e de tamanhos parecidos.",
    "As alturas registram os aumentos de SQI e somam a SQT: conferido nos dados, 7.436 = 7.436.",
    { text: "Um salto grande entre fusões seguidas indica onde cortar (p. 163): juntar 4 grupos em 3 custa 10,6% da SQT.", options: { bold: true, color: H.accent5 } },
  ]);
  const ult = saltos.slice(0, 9).reverse();
  s.addChart(pres.charts.BAR, [{
    name: "Δ / SQT (%)", labels: ult.map((r) => r["fusão (grupos antes → depois)"]), values: ult.map((r) => num(r["Δ / SQT (%)"])),
  }], eixos({
    x: 6.3, y: 1.4, w: 6.4, h: 5.3, barDir: "col", chartColors: [H.dk2], showLegend: false,
    title: "Custo das últimas fusões do Ward (% da SQT)", showValue: true, dataLabelPosition: "outEnd",
    dataLabelFormatCode: "0.0", dataLabelColor: "1B1B1B", catAxisTitle: "fusão (grupos antes → depois)", showCatAxisTitle: true,
    valAxisLabelFormatCode: "0", objectName: "grafico_saltos_ward",
  }));
  s.addNotes("O Ward não olha pares de pontos: ele usa o Teorema 9.1 e junta os grupos cuja fusão menos aumenta a SQI. Por isso as alturas do dendrograma são aumentos de SQI e somam a SQT; conferimos isso nos dados. O gráfico mostra o custo das últimas fusões: a passagem de 4 para 3 grupos custa 10,6% da SQT, bem mais que as anteriores. Esse salto vai ser um dos critérios para escolher K.");
}

// ================================================================== 10. K-MÉDIAS E K-MEDOIDES
{
  const s = novoSlide("CONTEUDO", "Técnicas do livro", "K-médias e k-medoides",
    "Livro: k-médias e Prop. 9.2 (p. 158); partidas e k-médias++ (p. 159); k-medoides (p. 174–175) · Notebook, seções 4 e 10");
  cartao(s, 0.6, 1.45, 5.9, 5.2, "K-médias (p. 158–159)", [
    { text: "min Σₖ Σᵢ∈Cₖ (xᵢ − x̄ₖ)ᵀ(xᵢ − x̄ₖ)", options: { fontSize: 19, fontFace: "Cambria", color: H.dk2 } },
    "Fixa K e minimiza a SQI.",
    "Alterna dois passos até ninguém mudar de grupo: cada alimento vai para o centroide mais próximo; cada centroide vira a média do seu grupo.",
    "Pode parar num mínimo local: partimos dos centroides do Ward e de 20 partidas do k-médias++.",
    "Prop. 9.2: a SQI nunca aumenta de um passo para o outro, e o algoritmo termina.",
    "As fronteiras são regiões de Voronoi: funciona melhor com grupos arredondados e de dispersões parecidas (p. 158–159).",
  ]);
  cartao(s, 6.8, 1.45, 5.9, 5.2, "K-medoides (p. 174–175)", [
    { text: "min Σₖ Σᵢ∈Cₖ d(xᵢ, x_mₖ)", options: { fontSize: 19, fontFace: "Cambria", color: H.dk2 } },
    "O centro de cada grupo é um alimento real (o medoide).",
    "Funciona com qualquer distância, como a de Manhattan, e resiste melhor a valores extremos.",
    "Usado aqui como conferência do k-médias.",
    "Custo: testar trocas de medoides é bem mais caro do que recalcular médias (p. 175).",
    "Cada grupo ganha um exemplo típico: vamos usá-lo para apresentar os grupos.",
  ], { fundo: "DDEBE2" });
  s.addNotes("O k-médias minimiza diretamente a soma de quadrados dentro dos grupos. O livro sugere combinar com o Ward: o dendrograma ajuda a escolher K, e os centroides do Ward servem de partida. O k-medoides troca a média por um alimento real e aceita outras distâncias; ele entra como conferência.");
}

// ================================================================== 11. 27 COMBINAÇÕES
{
  const s = novoSlide("CONTEUDO", "Técnicas do livro", "Comparando 27 combinações de distância e método",
    "Livro: p. 156, 163–165 · Notebook, seção 4 · 04_mapa_criterios.png, 04_metricas.csv · decisão D09");
  imagem(s, "04_mapa_criterios.png", 0.6, 1.35, 8.35, 5.4, "Mapa com o tamanho do maior grupo, o R² e a silhueta das 27 combinações para K de 2 a 8");
  const achados = [
    ["Ligações simples, média e centroide", "deixam 95% ou mais dos alimentos num só grupo e isolam extremos."],
    ["Silhueta alta engana", "0,6 a 0,8 nessas ligações, porque quase todos estão num grupo só (p. 163)."],
    ["Mahalanobis com S total", "encolhe a separação: R² de 29%, contra 42–44% (p. 164)."],
    ["Escolha (D09)", "euclidiana, Ward → k-médias; k-medoides (Manhattan) como conferência."],
  ];
  achados.forEach(([t, d], i) => cartao(s, 9.2, 1.35 + i * 1.37, 3.5, 1.25, t, d, { tamTitulo: 14, tamCorpo: 13.5,
    fundo: i === 3 ? "DDEBE2" : H.lt2 }));
  s.addNotes("Testamos seis distâncias com os métodos em que cada uma vale. O mapa mostra, para K de 2 a 8, o tamanho do maior grupo, o R² e a silhueta. As ligações simples, média e por centroide são as faixas escuras: quase tudo num grupo só. Elas têm silhueta alta, mas isso engana. A Mahalanobis com a covariância total encolhe a separação, como o livro antecipa. Ward, k-médias e k-medoides formam grupos equilibrados e concordam entre si.");
}

// ================================================================== 12. QUANTOS GRUPOS
{
  const s = novoSlide("CONTEUDO", "Quantos grupos", "Quantos grupos? Os critérios apontam K = 4",
    "Livro: saltos e R² × K (p. 163); silhueta, Def. 9.2 (p. 163); Calinski-Harabasz (p. 164); estabilidade (p. 176) · Notebook, seção 5 · 05_criterios_k.csv, 05_estabilidade.csv · D10");
  const Ks = criterios.map((r) => r.K);
  s.addChart(pres.charts.LINE, [
    { name: "Ward", labels: Ks, values: criterios.map((r) => num(r["R² Ward (%)"])) },
    { name: "k-médias", labels: Ks, values: criterios.map((r) => num(r["R² k-médias (%)"])) },
  ], eixos({
    x: 0.6, y: 1.35, w: 6.0, h: 3.5, chartColors: [H.dk2, H.accent5], lineSize: 2, lineDataSymbol: "circle", lineDataSymbolSize: 7,
    showLegend: true, legendPos: "b", title: "R² (%) contra K", catAxisTitle: "K", showCatAxisTitle: true,
    valAxisMinVal: 0, valAxisMaxVal: 80, valAxisLabelFormatCode: "0", objectName: "grafico_r2_k",
  }));
  s.addChart(pres.charts.LINE, [
    { name: "Silhueta média (k-médias)", labels: Ks, values: criterios.map((r) => num(r["silhueta k-médias"])) },
  ], eixos({
    x: 6.75, y: 1.35, w: 5.95, h: 3.5, chartColors: [H.accent5], lineSize: 2, lineDataSymbol: "circle", lineDataSymbolSize: 7,
    showLegend: false, title: "Silhueta média contra K (0,25–0,50 = estrutura fraca)", catAxisTitle: "K", showCatAxisTitle: true,
    valAxisMinVal: 0, valAxisMaxVal: 0.7, valAxisLabelFormatCode: "0.0", objectName: "grafico_silhueta_k",
  }));
  const e4 = estab.find((r) => r.K === "4"), k4 = criterios.find((r) => r.K === "4");
  const cards = [
    ["Salto", "juntar 4 grupos em 3 custa 10,6% da SQT; antes, ~6%."],
    ["Cotovelo do R²", `o 4º grupo ainda soma ${br(k4["ganho de R² Ward (p.p.)"])} p.p.; depois, ~6.`],
    ["Calinski-Harabasz", `máximo local em K = 4 (${br(k4["CH k-médias"], 0)}).`],
    ["Estabilidade", `ARI médio ${br(e4["ARI médio"], 2)} em 30 subamostras de 80%.`],
  ];
  cards.forEach(([t, d], i) => cartao(s, 0.6 + i * 3.06, 5.05, 2.86, 1.75, t, d, { tamTitulo: 15, tamCorpo: 13.5 }));
  s.addNotes("Seguimos os critérios do livro. O R² cresce rápido até 4 grupos e depois o ganho cai. A silhueta tem máximo em K = 2, mas esse corte só separa 23 leguminosas e nozes, e o livro avisa que a silhueta costuma preferir K = 2. De 3 em diante ela fica entre 0,31 e 0,44: estrutura fraca, como nos estados americanos. O salto do Ward, o máximo local do Calinski-Harabasz e a estabilidade apontam para 4. K = 8 é um segundo candidato, que mostramos no apêndice.");
}

// ================================================================== 13. DENDROGRAMA
{
  const s = novoSlide("CONTEUDO", "Quantos grupos", "O dendrograma de Ward com o corte em 4 grupos",
    "Livro: dendrograma (p. 151); saltos (p. 163) · Notebook, seção 5.1 · 05_dendrograma_ward.png");
  imagem(s, "05_dendrograma_ward.png", 0.6, 1.35, 12.1, 4.65, "Dendrograma de Ward dos 573 alimentos com cortes em 4 e em 8 grupos");
  s.addText([
    { text: "Cortar acima de um salto evita juntar grupos que já estavam separados (p. 163). ", options: {} },
    { text: "Corte tracejado: 4 grupos (principal). Pontilhado: 8 grupos (detalhe, no apêndice).", options: { italic: true } },
  ], { x: 0.6, y: 6.15, w: 12.1, h: 0.7, fontSize: 15, color: H.dk2, margin: 0, valign: "top", isTextBox: true, objectName: nome("nota") });
  s.addNotes("Com 573 alimentos não dá para ler os nomes nas folhas; mostramos os 40 últimos ramos, com o número de alimentos entre parênteses. As cores são os quatro grupos do corte principal.");
}

// ================================================================== 14. PERFIS
{
  const s = novoSlide("CONTEUDO", "Os grupos", "Quem são os quatro grupos",
    "Livro: tabela de perfis com medianas (p. 164; Tab. 9.3); nomes curtos (p. 164) · Notebook, seções 9 e 10.2 · 09_perfis_medianas_k4.csv, 13_resumo_grupos.csv · D13");
  const cab = ["Grupo (n)", "Umidade %", "Proteína g", "Lipídios g", "Carboidr. g", "Fibra g", "kcal", "Alimento típico"];
  const estiloCab = { bold: true, color: "FFFFFF", fill: { color: H.dk2 }, fontSize: 14, align: "center", valign: "middle" };
  const linhas = [cab.map((t) => ({ text: t, options: estiloCab }))];
  perfis.forEach((r, i) => {
    const nomeG = r[""];
    const g = GRUPO[nomeG];
    const tipico = (resumo.find((q) => q.grupo === nomeG) || {})["alimento típico (medoide)"] || "—";
    const base = { fontSize: 14, valign: "middle", fill: { color: i % 2 ? H.lt1 : H.lt2 } };
    linhas.push([
      { text: [{ text: "● ", options: { color: g ? g.cor : "999999", fontSize: 18 } }, { text: `${nomeG === "Geral" ? "Geral" : nomeG} (${r.n})`, options: { bold: true } }], options: base },
      ...["Umidade", "Proteina", "Lipidios", "Carboidrato", "Fibra", "Energia_kcal"].map((v) => ({ text: br(r[v]), options: { ...base, align: "center" } })),
      { text: nomeG === "Geral" ? "" : tipico, options: { ...base, italic: true } },
    ]);
  });
  s.addTable(linhas, { x: 0.6, y: 1.3, w: 12.1, colW: [3.75, 1.0, 1.0, 1.0, 1.05, 0.9, 0.9, 2.5], rowH: 0.4,
    border: { type: "solid", pt: 0.5, color: "D0D8D3" }, fontFace: THEME.bodyFontFace, color: H.dk1, objectName: "tabela_perfis" });
  imagem(s, "09_perfis_padronizados.png", 0.6, 4.0, 6.5, 2.9, "Perfis padronizados médios dos quatro grupos");
  cartao(s, 7.35, 4.0, 5.35, 2.85, "Como ler", [
    "Medianas por 100 g: a variável é muito assimétrica, e a mediana descreve melhor o alimento típico (p. 164).",
    "O gráfico mostra as médias padronizadas: a Umidade separa aquosos de secos; Carboidrato, Fibra e minerais separam os dois grupos de secos.",
  ], { tamCorpo: 14 });
  s.addNotes("A tabela de perfis do livro, com medianas porque as variáveis são muito assimétricas. Os nomes saem do perfil: aquosos e pouco energéticos, com 86% de água e 51 quilocalorias; proteicos de origem animal; secos e energéticos, que reúnem cereais, açúcares e gorduras; e secos ricos em fibra e minerais, as leguminosas cruas, nozes e sementes. O alimento típico é o medoide do k-medoides: figo, pernil de porco, farinha de trigo e feijão-rosinha.");
}

// ================================================================== 15. MAPA
{
  const s = novoSlide("CONTEUDO", "Os grupos", "O mapa dos grupos: fatias de um contínuo",
    "Livro: projeção nos 2 primeiros CPs (p. 164; Fig. 9.10); escores, Def. 4.3 (p. 39); círculo de correlações (p. 46–47) · Notebook, seção 7");
  imagem(s, "07_mapa_grupos_cp.png", 0.6, 1.3, 8.05, 5.57, "Os 573 alimentos no plano dos dois primeiros componentes principais, coloridos pelos quatro grupos");
  imagem(s, "07_circulo_correlacoes.png", 9.1, 1.3, 3.0, 3.0, "Círculo de correlações das 13 variáveis");
  cartao(s, 8.9, 4.45, 3.8, 2.4, null, [
    "CP1: secos e concentrados (direita) × aquosos.",
    "CP2: perfil animal (acima) × vegetal.",
    "Sem espaços vazios entre os grupos; o plano guarda 49% da variância.",
  ], { tamCorpo: 14 });
  s.addNotes("A projeção nos dois primeiros componentes principais dá o mapa de conjunto. O primeiro eixo separa secos de aquosos, o segundo separa perfil animal de vegetal. Os grupos ocupam regiões diferentes, mas encostam uns nos outros: é um contínuo cortado em fatias úteis, coerente com a silhueta de 0,36. O livro lembra que a ACP não sabe dos grupos, e este plano guarda só 49% da variância.");
}

// ================================================================== 16. MISTURAS
{
  const s = novoSlide("CONTEUDO", "Os grupos", "Misturas gaussianas: aplicadas, mas não servem aqui",
    "Livro: Eq. 9.2 e 9.3 (p. 160–161); Tab. 9.1 e BIC (p. 162–163); degenerescência (p. 161); p. 164 · Notebook, seções 8 e 8.4 · 08_bic.csv · D12");
  const estrut = ["Esférica", "Diagonal", "Comum", "Livre"];
  const Kb = [...new Set(bic.map((r) => r.K))];
  s.addChart(pres.charts.LINE, estrut.map((e) => ({ name: e, labels: Kb, values: Kb.map((k) => num(bic.find((r) => r.estrutura === e && r.K === k).BIC)) })),
    eixos({
      x: 0.6, y: 1.35, w: 6.6, h: 5.45, chartColors: [H.dk2, H.accent5, "8A8984", H.accent2], lineSize: 2,
      lineDataSymbol: "circle", lineDataSymbolSize: 6, showLegend: true, legendPos: "b",
      title: "BIC (menor é melhor): nenhuma estrutura tem mínimo até K = 10", catAxisTitle: "K", showCatAxisTitle: true,
      valAxisLabelFormatCode: "#,##0", objectName: "grafico_bic",
    }));
  cartao(s, 7.5, 1.35, 5.2, 1.55, "O modelo (p. 160)", "Cada grupo seria uma normal multivariada; o EM estima as probabilidades de cada alimento pertencer a cada grupo.", { tamCorpo: 14, tamTitulo: 15 });
  cartao(s, 7.5, 3.05, 5.2, 1.65, "A favor (p. 164)", "Há correlações fortes dentro dos grupos (Lipídios × Carboidrato = −0,84 nos secos e energéticos).", { tamCorpo: 14, tamTitulo: 15 });
  cartao(s, 7.5, 4.85, 5.2, 1.95, "Contra (p. 160–161, 163)", "Assimetria forte e zeros: todo grupo tem uma variável com mais de 50% de zeros, e as componentes degeneram. Fica só como conferência.", { tamCorpo: 14, tamTitulo: 15, fundo: "DDEBE2" });
  s.addNotes("A mistura gaussiana supõe que cada grupo é uma normal. Ela teria um argumento a favor: há correlações fortes dentro dos grupos, a situação em que o livro recomenda a mistura. Mas o BIC não para de cair até K = 10, que é o caso em que o livro avisa que ele engana, com populações assimétricas. E os zeros codificados degeneram as componentes: com K = 2, uma componente junta todos os alimentos com colesterol zero. Por isso ela ficou só como conferência, como no exemplo dos estados americanos.");
}

// ================================================================== 17. PREPARO
{
  const s = novoSlide("CONTEUDO", "Os grupos e a TACO", "O preparo muda o grupo do alimento",
    "Livro: variáveis de fora do agrupamento (p. 164) · Notebook, seção 6 · 06_mesmo_alimento_grupos_diferentes.csv · decisão D11");
  const pega = (alim) => preparo.find((r) => r.Alimento === alim);
  const ex = ["Feijão, carioca, cru", "Feijão, carioca, cozido", "Arroz, integral, cru", "Arroz, integral, cozido",
    "Pescada, filé, cru", "Pescada, filé, frito", "Batata, inglesa, crua", "Batata, inglesa, frita"].map(pega).filter(Boolean);
  const estiloCab = { bold: true, color: "FFFFFF", fill: { color: H.dk2 }, fontSize: 14, valign: "middle" };
  const linhas = [["Alimento", "Umidade (%)", "Lipídios (g)", "Grupo encontrado"].map((t) => ({ text: t, options: estiloCab }))];
  ex.forEach((r, i) => {
    const g = GRUPO[r["grupo K=4"]];
    const base = { fontSize: 14, valign: "middle", fill: { color: Math.floor(i / 2) % 2 ? H.lt1 : H.lt2 } };
    linhas.push([
      { text: r.Alimento, options: base },
      { text: br(r.Umidade), options: { ...base, align: "center" } },
      { text: br(r.Lipidios), options: { ...base, align: "center" } },
      { text: [{ text: "● ", options: { color: g.cor, fontSize: 18 } }, { text: r["grupo K=4"], options: {} }], options: base },
    ]);
  });
  s.addTable(linhas, { x: 0.6, y: 1.35, w: 8.5, colW: [2.65, 1.2, 1.2, 3.45], rowH: 0.5, border: { type: "solid", pt: 0.5, color: "D0D8D3" },
    fontFace: THEME.bodyFontFace, color: H.dk1, objectName: "tabela_preparo" });
  destaque(s, 9.4, 1.35, 3.3, "22 de 93", "alimentos que aparecem em mais de uma forma mudam de grupo conforme o preparo", { tam: 40, hRot: 1.0 });
  cartao(s, 9.4, 3.65, 3.3, 2.6, "Por quê", [
    "Os valores são por 100 g.",
    "Cozinhar em água dilui tudo; fritar e assar tiram água e concentram (fritar ainda acrescenta gordura).",
  ], { tamCorpo: 14 });
  s.addNotes("Muitos alimentos aparecem em mais de uma forma. Como tudo é por 100 gramas, o preparo muda a composição: o feijão cru tem 14% de água e está entre os secos; cozido, tem 80% e vai para os aquosos. A pescada crua está entre os aquosos e frita vai para os proteicos. Mantivemos todas as formas e usamos o preparo para explicar os grupos.");
}

// ================================================================== 18. TACO
{
  const s = novoSlide("CONTEUDO", "Os grupos e a TACO", "Os grupos coincidem com a classificação da TACO?",
    "Livro: ARI (p. 164); conferência com o rótulo, Ex. 9.7 e Tab. 9.6 (p. 171) · Notebook, seção 12 · 12_taco_x_k4.png, 12_ari_taco.csv");
  imagem(s, "12_taco_x_k4.png", 0.6, 1.3, 7.6, 5.53, "Tabela cruzada entre os 15 grupos da TACO e os 4 grupos encontrados");
  const ari = (k) => br(ariTaco.find((r) => r["partição"].startsWith(k))["ARI com o Grupo da TACO"], 2);
  destaque(s, 8.6, 1.25, 4.1, ari("K = 4"), "ARI com a TACO (K = 4); 1 = iguais, 0 = acaso", { tam: 44, hRot: 0.5 });
  s.addText(`K = 8: ${ari("K = 8")}   ·   K = 15: ${ari("K = 15")}`, { x: 8.6, y: 2.85, w: 4.1, h: 0.4, fontSize: 15, color: H.dk1,
    margin: 0, isTextBox: true, objectName: nome("nota") });
  cartao(s, 8.6, 3.45, 4.1, 3.0, "Resposta", [
    { text: "Não coincidem com os 15 grupos, mas sim com as grandes famílias.", options: { bold: true } },
    "Inteiros: Gorduras e óleos, Bebidas, Açucarados, Carnes, Frutas.",
    "Divididos: Leguminosas (cru × cozido) e Leite (fluido, queijo, pó).",
  ], { tamCorpo: 14, fundo: "DDEBE2" });
  s.addNotes("O ARI de 0,30 está bem acima do acaso, mas longe de partições iguais. Mesmo com 15 grupos ele não passa de 0,28: a composição não reproduz a classificação da tabela. Os grupos homogêneos da TACO ficam inteiros, como gorduras e óleos, bebidas e carnes. Os que misturam composições se dividem, como leguminosas cruas e cozidas e os derivados do leite. A TACO classifica pela origem; o agrupamento, pela composição.");
}

// ================================================================== 19. CONCLUSÕES
{
  const s = novoSlide("FECHO", "Conclusão", "Conclusões",
    "Notebook, seção 13 · apêndice: robustez (seção 10) e K = 8 (seção 11)");
  const itens = [
    ["1", "Quatro grupos pela composição", "Aquosos e pouco energéticos (257), proteicos de origem animal (168), secos e energéticos (125), secos ricos em fibra e minerais (23)."],
    ["2", "Não reproduzem a TACO", "ARI = 0,30: coincidem com as grandes famílias. A TACO usa a origem; o agrupamento, a composição por 100 g, que muda com o preparo."],
    ["3", "Fatias de um contínuo", "R² = 43,9%, silhueta = 0,36 (estrutura fraca), mas estáveis (ARI 0,98) e robustos: 89,7% iguais em Ward, k-médias e k-medoides."],
    ["4", "Limitações", "Zeros codificados (informação binária disfarçada), assimetria e alimentos repetidos em várias formas de preparo."],
  ];
  const corBol = [GRUPO[NOMES[0]].cor, GRUPO[NOMES[1]].cor, GRUPO[NOMES[2]].cor, GRUPO[NOMES[3]].cor];
  itens.forEach(([n, t, d], i) => {
    const x = 0.6 + (i % 2) * 6.15, y = 1.5 + Math.floor(i / 2) * 2.65;
    bolinha(s, x, y + 0.05, n, corBol[i], i === 2 ? "1B1B1B" : "FFFFFF", 0.6);
    s.addText([
      { text: t, options: { bold: true, fontSize: 19, color: "FFFFFF", breakLine: true, paraSpaceAfter: 6 } },
      { text: d, options: { fontSize: 15, color: "D8E6DE" } },
    ], { x: x + 0.8, y, w: 5.1, h: 2.3, valign: "top", margin: 0, isTextBox: true, fontFace: THEME.bodyFontFace, objectName: nome("conclusao") });
  });
  s.addNotes("Fechando: quatro grupos que se explicam pela composição; eles não reproduzem os 15 grupos da TACO, mas coincidem com as grandes famílias, e a diferença se explica pela origem versus composição e pelo preparo. A estrutura é fraca, um contínuo, mas a partição é estável e não depende do método. Como limitação principal, os zeros codificados. No apêndice estão a conferência de robustez e o nível de detalhe com 8 grupos.");
}

// ================================================================== 20. REFERÊNCIAS
{
  const s = novoSlide("CONTEUDO", "Conclusão", "Referências", "Repositório do trabalho: github.com/mrwtek/taco-agrupamentos");
  cartao(s, 0.6, 1.45, 12.1, 1.6, "Livro-texto da disciplina",
    "Métodos Estatísticos Multivariados. Capítulo 9: Análise de agrupamentos (p. 148–176); Capítulo 4 para a projeção nos componentes principais.", { tamCorpo: 16 });
  cartao(s, 0.6, 3.3, 12.1, 1.6, "Dados",
    "NEPA/Unicamp. Tabela Brasileira de Composição de Alimentos (TACO), 4ª ed. revisada e ampliada. Campinas, 2011. Base de trabalho: Projeto_Alimentos.xlsx (573 alimentos).", { tamCorpo: 16 });
  cartao(s, 0.6, 5.15, 12.1, 1.5, "Análise",
    "Notebook analise_agrupamentos.ipynb (Python: pandas, scipy, scikit-learn), com todas as tabelas e figuras usadas nesta apresentação.", { tamCorpo: 16 });
  s.addNotes("Referências do trabalho.");
}

// ================================================================== A1. ROBUSTEZ
{
  const s = novoSlide("CONTEUDO", "Apêndice", "Apêndice: os grupos se mantêm?",
    "Livro: p. 164; Ex. 9.6 (p. 168); k-medoides (p. 174–175); estabilidade (p. 176) · Notebook, seção 10 · 10_resumo_robustez.csv, 10_fronteira.png");
  imagem(s, "10_fronteira.png", 0.6, 1.3, 8.6, 5.3, "Alimentos de fronteira marcados com círculos pretos no plano dos componentes principais");
  destaque(s, 9.5, 1.25, 3.2, "89,7%", "dos alimentos no mesmo grupo no Ward, no k-médias e no k-medoides", { tam: 44, hRot: 0.8 });
  const w = robust.find((r) => r["comparação"].startsWith("Ward")), m = robust.find((r) => r["comparação"].startsWith("k-medoides"));
  cartao(s, 9.5, 3.2, 3.2, 2.75, "Comparações", [
    `Ward × k-médias: ARI ${br(w.ARI, 2)}; ${w["alimentos em grupos diferentes"]} alimentos mudam.`,
    `k-medoides × k-médias: ARI ${br(m.ARI, 2)}.`,
    "Fronteiras: água × proteína (peixes crus) e óleos e gorduras.",
  ], { tamCorpo: 14 });
  s.addNotes("Como no Exemplo 9.6, o k-médias ajusta poucas fronteiras do Ward: 35 alimentos, com a SQI caindo de 4.291 para 4.174. O k-medoides concorda em 92%. As discordâncias ficam em duas fronteiras: alimentos com muita água e muita proteína, como peixes crus, e os óleos, que diferem dos outros quase só nos lipídios.");
}

// ================================================================== A2. K = 8
{
  const s = novoSlide("CONTEUDO", "Apêndice", "Apêndice: um nível a mais de detalhe, K = 8",
    "Livro: Ex. 9.7 (p. 171–172) · Notebook, seção 11 · 11_perfis_k8.png, 11_perfis_medianas_k8.csv");
  imagem(s, "11_perfis_k8.png", 0.95, 1.3, 11.4, 4.91, "Perfis padronizados médios dos oito grupos");
  s.addText("Os 4 grupos continuam quase inteiros; surgem ricos em gordura (óleos, manteigas, toucinho) e ricos em cálcio (queijos, peixes com espinha), além de dois grupos de extremos. R² 67,0% e silhueta 0,42.", {
    x: 0.6, y: 6.3, w: 12.1, h: 0.6, fontSize: 14, color: H.dk2, margin: 0, valign: "top", isTextBox: true, objectName: nome("nota") });
  s.addNotes("Como o quarto grupo dos pinguins, K = 8 mostra um padrão real: os óleos e gorduras e os alimentos ricos em cálcio formam grupos próprios. Mas dois dos novos grupos são só valores extremos, com 1 e 3 alimentos. Se isso interessa depende do nível de detalhe, por isso K = 4 segue como partição principal.");
}

// ------------------------------------------------------------------ gravação
(async () => {
  await pres.writeFile({ fileName: SAIDA });
  const aplicar = process.env.APPLY_THEME;
  if (aplicar && fs.existsSync(aplicar)) {
    const { applyTheme } = require(aplicar);
    await applyTheme(SAIDA, THEME);
    console.log("tema aplicado");
  }
  // remove as entradas de pasta do zip (atrapalham a abertura e a coedição pelo OneDrive)
  const JSZip = require(require.resolve("jszip", { paths: [require.resolve("pptxgenjs")] }));
  const zip = await JSZip.loadAsync(fs.readFileSync(SAIDA));
  Object.keys(zip.files).filter((k) => zip.files[k].dir).forEach((k) => zip.remove(k));
  fs.writeFileSync(SAIDA, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("gravado:", SAIDA);
})();
