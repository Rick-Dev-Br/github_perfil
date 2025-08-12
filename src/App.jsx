import { useState } from "react";
import Perfil from "./components/Perfil";
import Formulario from "./components/Formulario";
import Reposlist from "./components/ReposList";

function App() {
  const [formularioEstaVisivel, setFormularioEstaVisivel] = useState(true);
  const [nomeUsuario, setNomeUsuario] = useState('');
  const [inputValue, setInputValue] = useState(''); // Estado temporário do input

  const handleBuscarUsuario = () => {
    if (inputValue.trim().length > 0) {
      setNomeUsuario(inputValue); // Atualiza o nomeUsuario, disparando a busca
    }
  };

  return (
    <>
      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Digite um usuário do GitHub"
        />
        <button onClick={handleBuscarUsuario}>Buscar</button>
      </div>

      {nomeUsuario.length > 4 && (
        <>
          <Perfil nomeUsuario={nomeUsuario} />
          <Reposlist nomeUsuario={nomeUsuario} />
        </>
      )}
    </>
  );
}

export default App;