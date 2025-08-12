import React, { useState } from "react";
import { useDecode, useEncode } from "../tokenizer";

export default function Inputboxes() {
  const [string, setString] = useState("");
  const [encodedString, setEncodedString] = useState("");
  const [token, setToken] = useState("");
  const [originalString, setOriginalString] = useState("");

  const handleChange = (text) => {
    setString(text);
    setEncodedString(useEncode(text));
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
    <div className="flex flex-col items-start gap-8 justify-center sm:w-1/2 ">
      <div className="flex gap-4 w-full">
        <div className="flex flex-col space-y-2 w-1/2">
          <textarea
            type="text"
            value={string}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="write your text here"
            className="bg-[#19181D] text-white px-3 py-2 w-full rounded-lg border-2 border-[#252429]"
          />
          <button
            onClick={() => copyToClipboard(string)}
            className="bg-blue-600 hover:bg-blue-700 px-3 py-2  w-20 rounded-lg"
          >
            Copy
          </button>
        </div>

        <div className="flex flex-col space-y-2  w-1/2">
          <textarea
            type="text"
            value={encodedString}
            placeholder="Encoded tokens"
            className="bg-[#19181D] text-white px-3 py-2 rounded-lg border-2 border-[#252429]"
          />
          <div className="flex">
            <button
              onClick={() => copyToClipboard(encodedString)}
              className="bg-blue-600 hover:bg-blue-700 px-3 py-2 w-20 rounded-lg"
            >
              Copy
            </button>
            <p className=" px-3 py-2 w-20 rounded-lg">{encodedString.length}</p>
          </div>
        </div>
      </div>
      <div className="flex gap-4 w-full ">
        <div className="flex flex-col space-y-2  w-1/2">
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
              className="bg-[#19181D] hover:bg-blue-700 px-3 py-2 mx-4 text-center rounded-lg"
            >
              Decode
            </button>
          </div>
        </div>

        <div className="flex flex-col w-1/2">
          {originalString && (
            <p className="bg-[#19181D] text-white px-3 py-2 rounded-lg border-2 border-[#252429]">
              {originalString}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
