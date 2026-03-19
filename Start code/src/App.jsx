import React from 'react';
import Header from './components/Header';
import Game from './components/Game';


function App() {
  return (
    <div className="App">
      <Header gameName="Monster Slayer" />
      <main>
        <Game />
      </main>
    </div>
  );
}

export default App;