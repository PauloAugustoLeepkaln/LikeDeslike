import { useState } from "react";

export default function ControleNota() {
  const [nota, setNota] = useState();
  const [name, setName] = useState();

    const resultado = () => {
    return nota >= 7 ? "Aprovado" : "Reprovado";
  };
    


  return (
    <div>
      <h2>Digite a sua nota</h2>
      <input
        style={{ padding: 10 }}
        value={nota}
        onChange={(e) => setNota(e.target.value)}
      ></input>

      <h2>Digite o seu nome</h2>
      <input
        style={{ padding: 10 }}
        value={name}
        onChange={(e) => setName(e.target.value)}
      ></input>

    <p>
        O aluno {name} esta {resultado()}
    </p>
    </div>
  );
}
