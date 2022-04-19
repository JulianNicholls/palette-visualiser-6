import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import { ColourProvider } from './context';

import 'normalize.css/normalize.css';
import './styles/styles.scss';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <React.StrictMode>
    <ColourProvider>
      <App />
    </ColourProvider>
  </React.StrictMode>
);
