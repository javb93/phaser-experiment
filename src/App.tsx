import "./App.css";
import { PhaserGame } from "./Game";

function App() {
  return (
    <div className="min-h-screen bg-neutral-200 flex flex-col items-center justify-center gap-1 text-white">
      <h1 className="text-blue-300">Hello pong</h1>
      <PhaserGame />
    </div>
  );
}

export default App;
