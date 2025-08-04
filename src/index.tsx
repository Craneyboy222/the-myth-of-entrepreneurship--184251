import React from 'react';
import ReactDOM from 'react-dom/client';

const App: React.FC = () => {
  return (
    <div>
      <h1>Startup App</h1>
      <p>Real application with enterprise features</p>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(<App />);