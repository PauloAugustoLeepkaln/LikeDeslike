import { useState } from "react";

export default function ConversorTemperatura(){
    const [celcius, setCelcius] = useState(0);
    const [fahrenheit, setFahrenheit] = useState(0)

    const converter = () => {
        setFahrenheit((parseFloat(celcius) * 9/5) + 32)
    }

    return(
    <div>
    <input
        onChange={(e) => setCelcius(e.target.value)}
      ></input>
            <button onClick= {converter}>Converter</button>
        <p>
            A temperatura em fahrenheint é {fahrenheit}
        </p>
    </div> //codigo feio da desgraça
    )
}