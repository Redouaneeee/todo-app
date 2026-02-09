import React from 'react';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';
import './App.css';

function App() {
  return (
    <div className="app">
      <header>
        <h1>📋Todo Manager</h1>
      </header>

      <main>
        <AddTask />
        <ListTask />
      </main>

      
    </div>
  );
}

export default App;