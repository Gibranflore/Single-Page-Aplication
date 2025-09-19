import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { SinglePage } from './SinglePageApp'

import './index.css'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SinglePage/>
  </StrictMode>,
)
