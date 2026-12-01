import logo from './logo.svg';
import './App.css';
import TopNavBar from './components/topnavbar.js'

function App() {
  return (
    <section className="App">
      <TopNavBar />
      <header className="App-header">
        <p>This is a test change</p>
        <p>This is another test change</p>
      </header>
      <main>
        <p>This is a test change</p>
        <p>This is another test change</p>
      </main>
    </section>
  );
}

export default App;
