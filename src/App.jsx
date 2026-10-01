import '../src/styles/global.css';
import Navbar from './components/Navbar/Navbar';
import Landing from './pages/Landing';
import About from './pages/About';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Landing />
      <About />
    </div>
  );
};

export default App;
