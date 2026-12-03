import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  return (
    <div style={{ fontFamily: 'Arial', textAlign: 'center', padding: '40px' }}>
      <h1>TURAN BUS</h1>
      <h2>Добро пожаловать!</h2>
      <p>Ваш надёжный пассажирский сервис</p>
      <p>Алматы — Сарыагаш</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
