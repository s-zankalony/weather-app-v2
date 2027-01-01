import './App.css';
import WeatherCard from './components/WeatherCard';
import Attribution from './components/Attribution';
import logo from './assets/logo.svg';

function App() {
  return (
    <main>
      <header>
        <h1><img src={logo} alt="" />Weather App</h1>
        <small>Current weather</small>
      </header>
      <WeatherCard />
      <footer><Attribution /></footer>
    </main>
  );
}

export default App;
