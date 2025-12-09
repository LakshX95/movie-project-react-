import "./App.css";
import MovieCard from "./components/MovieCard";

function App() {
  return (
    <>
      <Text display="Hello World!" />
    </>
  );
}

function Text({ display }) {
  return (
    <div>
      <h1>{display}</h1>
    </div>
  );
}

export default App;
