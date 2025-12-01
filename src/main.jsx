import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { ThemeContextProvider } from './context/ThemeModeContext.jsx';


createRoot(document.getElementById('root')).render(
  <ThemeContextProvider>
    <App />
  </ThemeContextProvider>,
)
