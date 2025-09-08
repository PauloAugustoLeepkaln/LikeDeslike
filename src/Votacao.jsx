import { useState } from "react";

export default function Votacao(){
    const [opcaoA, setVoto] = useState(0);
    const [opcaoB, setVoto2] = useState(0);
    const [opcaoC, setVoto3] = useState(0);

    return (
    <div className="botao">
      <button onClick={() => setVoto(opcaoA + 1)}>Gremio</button>
      <button onClick={() => setVoto2(opcaoB + 1)}>Flamengo</button>
      <button onClick={() => setVoto3(opcaoC + 1)}>São Paulo</button>

      <p>
        O placar é {opcaoA} x {opcaoB} x {opcaoC}
      </p>
    </div>
  );
}

