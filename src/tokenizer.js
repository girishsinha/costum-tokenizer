


import vocab from "./assets/vocab.json"


// Reverse mapping for decoding
const idToChar = Object.fromEntries(
    Object.entries(vocab).map(([char, id]) => [id, char])
);

export const useEncode = (sentence) => {

    const unkId = vocab["<UNK>"];
    return sentence.split("").map(char => vocab[char] ?? unkId);


}


export const useDecode = (tokens) => {

    return tokens.map(id => idToChar[id] ?? "<UNK>").join("");

}

