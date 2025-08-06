import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ModuleRegistry } from 'ag-grid-community'; 
import { AllCommunityModule } from 'ag-grid-community';
import App from './App.tsx'
import 'antd/dist/reset.css';

ModuleRegistry.registerModules([AllCommunityModule]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
