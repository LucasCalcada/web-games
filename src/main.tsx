import React from 'react'
import { createRoot } from 'react-dom/client'
import { AppRouter } from './router'
import './i18n'
import './style.css'

const root = document.getElementById('root')

if (!root) {
  throw new Error('Elemento raiz não encontrado')
}

createRoot(root).render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>,
)
