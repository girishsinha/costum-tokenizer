import React, { useState } from "react";
import { useDecode, useEncode } from "../tokenizer";

export default function Inputboxes() {
  const [string, setString] = useState("");
  const [decodedString, setDecodedString] = useState("");
  const [token, setToken] = useState("");
  const [originalString, setOriginalString] = useState("");

  const handleChange = (text) => {
    setString(text);
    setDecodedString(useEncode(text));
  };
  const handleDecoding = (text) => {
    setToken(text);
  };
  const Decode = () => {
    console.log(token.split(",").map(Number));

    setOriginalString(useDecode(token.split(",").map(Number)));
  };
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="flex items-center justify-center p-6">
      <div className="grid grid-cols-4 gap-4 w-full max-w-3xl">
        {/* Left input */}
        <div className="flex flex-col space-y-2 col-span-2">
          <textarea
            type="text"
            value={string}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="write your text here"
            className="bg-[#19181D] text-white px-3 py-2 rounded-lg border-2 border-[#252429]"
          />
          <button
            onClick={() => copyToClipboard(string)}
            className="bg-blue-600 hover:bg-blue-700 px-3 py-2 w-20 rounded-lg"
          >
            Copy
          </button>
        </div>

        {/* Right column with two inputs stacked */}
        <div className="col-span-2 grid grid-rows-2 gap-4">
          {/* Top right */}
          <div className="flex flex-col space-y-2">
            <textarea
              type="text"
              value={decodedString}
              placeholder="Encoded tokens"
              className="bg-[#19181D] text-white px-3 py-2 rounded-lg border-2 border-[#252429]"
            />
            <button
              onClick={() => copyToClipboard(decodedString)}
              className="bg-blue-600 hover:bg-blue-700 px-3 py-2 w-20 rounded-lg"
            >
              Copy
            </button>
          </div>
          <div className="flex flex-col space-y-2 bg-amber-200">
            <p className="px-3 py-2 rounded-lg border-2 border-[#252429]">
              {originalString}
            </p>
          </div>
        </div>
        {/* Bottom right */}
        <div className="flex flex-col space-y-2 col-span-2">
          <textarea
            type="number"
            value={token}
            onChange={(e) => handleDecoding(e.target.value)}
            placeholder="Decode your tokens here"
            className="bg-[#19181D] text-white px-3 py-2 rounded-lg border-2 border-[#252429]"
          />
          <div>
            <button
              onClick={() => copyToClipboard(token)}
              className="bg-[#19181D] hover:bg-blue-700 px-3 py-2 w-20 rounded-lg"
            >
              Copy
            </button>
            <button
              onClick={() => Decode()}
              className="bg-[#19181D] hover:bg-blue-700 px-3 py-2 mx-4 w-20 text-center rounded-lg"
            >
              Decode
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
