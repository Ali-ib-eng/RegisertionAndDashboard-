import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.tsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/myvariables.css';
import './index.css';
import './styles/auth.css';
import './styles/layout.css';
import './styles/page.css';
import './styles/products.css';
import './styles/product-form.css';
import './styles/product-details.css';



/*import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/myvariables.css';
import './index.css'
import './styles/auth.css';
import './styles/layout.css';
import './styles/products.css';
import './styles/product-form.css';*/
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
