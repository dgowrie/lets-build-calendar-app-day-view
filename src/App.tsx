import React from 'react';
import Counter from './components/Counter/Counter';

const App: React.FC = () => {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      <h1>Interview React + TypeScript Starter</h1>
      <p>
        This environment is ready for live-coding with React, TypeScript, ESLint,
        Prettier, and React Testing Library.
      </p>
      <Counter initialCount={0} />
    </main>
  );
};

export default App;