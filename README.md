# CrochetCalc

Aplicativo Mobile (React Native + Expo) para **precificação justa de peças de crochê**, pensado para artesãs e pequenos ateliês. Permite calcular o custo por **múltiplos novelos**, considerar **mão de obra**, **overhead**, **taxas** e **margem**, salvar cotações em **histórico** e **excluir** quando necessário.

## ✨ Funcionalidades

- Cálculo de preço com **vários novelos** (metragem e preço por novelo).
- Parametrização de **horas**, **valor-hora**, **dificuldade**, **overhead %**, **taxas %** e **lucro %**.
- **Histórico** local (AsyncStorage): salvar, listar, **excluir item** e **limpar tudo**.
- Navegação com **Expo Router**: tela principal e histórico (botões no header e dentro das telas).

## 🧱 Stack

- **Expo** (React Native) + **TypeScript**
- **Expo Router** (Stack)
- **AsyncStorage** para persistência local
- ESLint + alias de importação `@/app/` (opcional, recomendado)

## 📦 Estrutura do projeto

```
app/
  _layout.tsx         # Header com atalhos (Histórico / Início)
  index.tsx           # Tela principal (cálculo, adicionar/remover novelos)
  history.tsx         # Histórico (listar, excluir item, limpar tudo)
components/
  LabeledInput.tsx    # Componente de input
  ResultCard.tsx      # Mostra composição de preço e detalhamento dos novelos
lib/
  pricing.ts          # Fórmulas de precificação
  repo.ts             # Persistência (AsyncStorage)
package.json
tsconfig.json
.eslint.config.js
```

## 🧮 Lógica de precificação

- **Materiais** = Σ (custo unitário × quantidade)
- **Fio (múltiplos novelos)**:

  ```
  custo_fio = Σ_i ((metros_usados_i / metros_por_novelo_i) × preço_novelo_i)
  ```

- **Mão de obra** = `horas × valor_hora × fator_dificuldade`
- **Overhead** = `%overhead × (Materiais + Mão de obra)`
- **Taxas** = `%taxas × subtotal` (após overhead)
- **Lucro** = `%lucro × subtotal` (após taxas)
- **Preço sugerido** = arredondado para múltiplos de **R$0,50**

Parâmetros padrão (editáveis): `valor_hora`, `fator_dificuldade (1.0–1.5)`, `%overhead (5–15%)`, `%taxas (0–12%)`, `%lucro (10–40%)`.

## 🚀 Como rodar

### Pré-requisitos

- Node LTS, npm, **Expo CLI** (opcional), app **Expo Go** no Android.

### Passos

No terminal:

```bash
# 1) Clone o repositório
git clone https://github.com/Azhariel/crochet-calc.git

# 2) Acesse o repositório
cd crochet-calc

# 3) Instale as dependências
npm install

# 4) Inicie o projeto
npm run start

# Abra o QR Code com o aplicativo "Expo Go" no Android ou iOS
```

## 🧭 Navegação

- Header em `_layout.tsx` adiciona atalhos: **Histórico** (da tela principal) e **Início** (no histórico).
- Botões extras dentro das telas: **Ver histórico**, **Nova cotação**.

## 🗂️ Histórico: salvar e excluir

- `repo.ts` implementa `addQuote`, `listQuotes`, `removeQuote(id)` e `clearQuotes()`.
- Na tela de histórico é possível **excluir** um item e **limpar** todas as cotações.

## 🛣️ Roadmap (idéias futuras)

- Presets de peças (amigurumi, touca, tapete...).
- Catálogo offline com fotos.
- Duplicar/editar cotação do histórico.
- Exportação CSV/compartilhar orçamento em PDF/WhatsApp.
- Multi-idioma (pt-BR / en).

## 📸 Screenshots

- `docs/home.png` — tela principal com lista de novelos.
- `docs/history.png` — histórico com botões de excluir/limpar.

## 📝 Licença

© CrochetCalc — projeto acadêmico para disciplina **Programação para Dispositivos Móveis em Android**.
