import React from 'react';
import CakeView from './components/CakeView';
import IceCreamView from './components/IceCreamView';

function App() {
  return (
    <div className="shop-container">
      <h1 className="shop-title">Sweet Shop (Redux Toolkit)</h1>
      <CakeView />
      <IceCreamView />
    </div>
  );
}

export default App;

