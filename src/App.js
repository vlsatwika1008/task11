import React, { useState } from "react";
import "./App.css";

function App() {
  const [cpp, setCpp] = useState(0);
  const [bss, setBss] = useState(0);
  const [hps, setHps] = useState(0);
  const [nota, setNota] = useState(0);

  const [voted, setVoted] = useState(false);
  const [choice, setChoice] = useState("");

  const vote = (party) => {
    if (!voted) {
      if (party === "CPP") setCpp(cpp + 1);
      if (party === "BSS") setBss(bss + 1);
      if (party === "HPS") setHps(hps + 1);
      if (party === "NOTA") setNota(nota + 1);

      setChoice(party);
      setVoted(true);
    }
  };

  return (
    <div className="App">
      <h1>Voting App</h1>

      <h2>Choose one:</h2>
      <button onClick={() => vote("CPP")}>CPP Party</button>
      <button onClick={() => vote("BSS")}>BSS Party</button>
      <button onClick={() => vote("HPS")}>HPS Party</button>
      <button className="nota" onClick={() => vote("NOTA")}>NOTA</button>

      {voted && <p>You voted for: {choice}</p>}

      <h2>Results:</h2>
      <p>CPP: {cpp}</p>
      <p>BSS: {bss}</p>
      <p>HPS: {hps}</p>
      <p>NOTA: {nota}</p>
    </div>
  );
}

export default App;

