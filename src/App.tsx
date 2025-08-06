import { useState } from 'react';
import { Cachorro } from './models/Cachorro';
import { Rato } from './models/Rato';
import './App.css';

function App() {
  const [tipoAnimal, setTipoAnimal] = useState('');
  const [nomeAnimal, setNomeAnimal] = useState('');
  const [animal, setAnimal] = useState<null | Cachorro | Rato>(null);
  const [mensagem, setMensagem] = useState('');

  function atualizarAnimal() {
    const tipo = tipoAnimal.trim().toLowerCase();

    if (tipo === 'cachorro') {
      setAnimal(new Cachorro(nomeAnimal));
      setMensagem('');
    } else if (tipo === 'rato') {
      setAnimal(new Rato(nomeAnimal));
      setMensagem('');
    } else {
      setAnimal(null);
      setMensagem('Tipo de animal não reconhecido. Use "Cachorro" ou "Rato".');
    }
  }

  function lidarComAcao(acao: 'som' | 'correr' | 'comer') {
    if (!animal) {
      setMensagem('Crie um animal primeiro!');
      return;
    }

    if (acao === 'som') {
      setMensagem(animal.emitirSom());
    } else if (acao === 'correr') {
      setMensagem(animal.correr());
    } else if (acao === 'comer') {
      if (animal instanceof Rato) {
        setMensagem(animal.comerSemente());
      } else {
        setMensagem('Este animal não sabe comer semente.');
      }
    }
  }

  return (
    <div className="container">
      <h1>Meus Animais</h1>

      <input
        type="text"
        placeholder="Tipo do animal (Cachorro ou Rato)"
        value={tipoAnimal}
        onChange={(e) => setTipoAnimal(e.target.value)}
      />
      <input
        type="text"
        placeholder="Nome do animal"
        value={nomeAnimal}
        onChange={(e) => setNomeAnimal(e.target.value)}
      />
      <button onClick={atualizarAnimal}>Criar Animal</button>

      {animal && (
        <div className="animal-card">
          <div className="animal-name">{animal.getNome()}</div>

          <div className="button-group">
            <button onClick={() => lidarComAcao('som')}>🔊 Emitir Som</button>
            <button onClick={() => lidarComAcao('correr')}>🏃‍♂️ Correr</button>
            {animal instanceof Rato && (
              <button onClick={() => lidarComAcao('comer')}>🌰 Comer Semente</button>
            )}
          </div>

          {mensagem && <div className="animal-action">{mensagem}</div>}
        </div>
      )}

      {!animal && mensagem && <p style={{ color: 'red' }}>{mensagem}</p>}
    </div>
  );
}

export default App;
