import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { FavoriteProvider } from './context/FavoriteContext.jsx';
import router from './router/index.jsx';
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FavoriteProvider>
      <RouterProvider router={router} />
    </FavoriteProvider>
  </StrictMode>,
)
