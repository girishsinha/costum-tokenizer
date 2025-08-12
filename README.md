# Custom Tokenizer In JS

A **character-based tokenizer** built in JavaScript that converts text into tokens using a predefined vocabulary.  
The vocabulary is stored in [`src/assets/vocab.json`](./src/assets/vocab.json), and the project also includes a **custom React hook** for easy integration into React applications.

---

## 📸 Screenshot

![Project Screenshot](./src/assets/demo.png)

---

## 🚀 Features

- Character-based tokenization.
- Uses a custom vocabulary from `vocab.json`.
- Converts text into tokens based on the predefined vocabulary.
- Includes a **React hook** for easy usage in React components.
- Built with **Vite** for fast development.

---

## 🛠 Installation

Make sure you have **Node.js** and **npm** installed.

```bash
# Clone the repository
git clone https://github.com/girishsinha/costum-tokenizer.git

# Navigate into the project folder
cd custom-tokenizer

# Install dependencies
npm install

# run in local
npm run dev
```

## 📜 How It Works

Loads vocab.json from the assets folder.

Splits input text into characters.

Matches each character to its corresponding token in the vocabulary.

Returns an array of tokens.

## 📦 React Hook

The project includes a hook for easy usage in React:

```javascript
import vocab from "./assets/vocab.json";

// Reverse mapping for decoding
const idToChar = Object.fromEntries(
  Object.entries(vocab).map(([char, id]) => [id, char])
);

export const useEncode = (sentence) => {
  const unkId = vocab["<UNK>"];
  return sentence.split("").map((char) => vocab[char] ?? unkId);
};

export const useDecode = (tokens) => {
  return tokens.map((id) => idToChar[id] ?? "<UNK>").join("");
};
```
