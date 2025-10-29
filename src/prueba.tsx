import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  const alerta = () => {
    alert('¡Hola!');
  };

  const incrementar = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={() => {
        alerta();
        incrementar();
      }}>
        Decir Hola e Incrementar
      </button>
    </div>
  );
}

export default App;