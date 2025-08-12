import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useEncode, useDecode } from "./tokenizer";
import Inputboxes from "./components/Inputboxes";

function App() {
  // console.log(useEncode("girish"));
  const [count, setCount] = useState(0);

  return (
    <main className="flex items-center flex-col h-screen gap-30 w-screen">
      <h1 className="text-center m-6"> CUSTOM TOKENIZER In JS</h1>
      <Inputboxes />
    </main>
  );
}

export default App;
