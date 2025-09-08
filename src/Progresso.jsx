import { useState } from "react";

export default function Progresso(){
    const [progresso, setProgresso] = useState(0);

    const adicionar = () => {
        if (progresso < 100){
        setProgresso(progresso + 10);
        }
    }
    const diminuir = () => {
        if (progresso > 0){
        setProgresso(progresso - 10)
        }
    }

    return (
        <div classname="botao">
        <button onClick= {adicionar}>Adicionar</button>
        <button onClick= {diminuir}>Diminuir</button>

      <div
        style={{
          marginTop: "10px",
          height: "30px",
          width: "100%",
          border: "1px solid #000",
          background: "#eee",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progresso}%`,
            background: "green",

          }}
        ></div>
      </div>

        </div>
        
        
    )
}