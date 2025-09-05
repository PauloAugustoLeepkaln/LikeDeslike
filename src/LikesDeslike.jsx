import { useState } from "react";

export default function LikesDeslikes() {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);

  return (
    <div className="botao">
      <button onClick={() => setCount(count + 1)}>Likes {count}</button>

      <button onClick={() => setCount2(count2 + 1)}>Deslikes {count2}</button>
    </div>
  );
}
