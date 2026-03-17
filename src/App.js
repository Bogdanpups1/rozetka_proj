import React from "react";
import "./App.css";
import { CardList } from "./components/Card";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <CardList />
      </header>
    </div>
  );
}

export default App;