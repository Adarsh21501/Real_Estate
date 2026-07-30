import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import AllRoutes from './routes/AllRoutes';
import { BrowserRouter } from 'react-router-dom';

const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <BrowserRouter>
      <AllRoutes />
    </BrowserRouter>
  </StrictMode>
);
