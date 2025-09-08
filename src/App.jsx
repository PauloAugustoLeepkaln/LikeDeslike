import "./App.css";
import LikesDeslikes from "./LikesDeslike";
import ControleNota from "./ControleNota";
import Votacao from "./Votacao";
import QuantCarrinho from "./QuantCarrinho";
import ConversorTemperatura from "./ConversorTemperatura"
import Progresso from "./Progresso";

function App() {
  return (
    <>
      <LikesDeslikes />
      <p>---------------------------------------</p>
      <ControleNota />
      <p>---------------------------------------</p>
      <Votacao />
      <p>---------------------------------------</p>
      <QuantCarrinho />
      <p>---------------------------------------</p>
      <ConversorTemperatura />
      <p>---------------------------------------</p>
      <Progresso />
    </>
  );
}

export default App;
