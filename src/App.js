import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        
        <h1 style={{ color: '#FFD700', marginTop: '20px' }}>
          🚀 PADHIYAR CLUB 🚀
        </h1>

        <p>
          Welcome to <b>PADHIYAR CLUB</b> — The ultimate platform for fun and learning!
        </p>

        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React with PADHIYAR CLUB
        </a>
      </header>
    </div>
  );
}

export default App;
