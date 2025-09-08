import { useState } from "react";

export default function QuantCarrinho() {
    const [quant, setQuant] = useState(1);
    const [valor, setValor] = useState(50);

    const adicionar = () => {
        setQuant(quant + 1);
        setValor(valor + 50)
    }

    const retirar = () => {
        if (quant > 1){
        setQuant(quant - 1);
        setValor(valor - 50)
        }
    }

    return (

        <div classname="botao">
            <button onClick= {adicionar}>Adicionar</button>
            <button onClick= {retirar}>Retirar</button>

      <p>
        O carrinho contem {quant}, no valor de {valor}
      </p>
        </div>

  );
}
