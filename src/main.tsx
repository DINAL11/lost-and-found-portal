import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider, CssBaseline } from '@mui/material'
import './index.css'
import App from './App.tsx'
import { CookiesProvider } from 'react-cookie'
import { appTheme } from './theme/appTheme'
import { SpaceProvider } from './context/SpaceContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CookiesProvider>
      <ThemeProvider theme={appTheme}>
        <CssBaseline />
        <SpaceProvider>
          <App />
        </SpaceProvider>
      </ThemeProvider>
    </CookiesProvider>
  </StrictMode>,
)
