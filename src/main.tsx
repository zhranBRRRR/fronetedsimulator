import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './bootstrap.min.css'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Index from "./pages/Index/Index.tsx"
import Dashboard from './pages/Dashboard/Dashboard.tsx'
import Validation from './pages/Validation/Validation.tsx'
import Installment from './pages/Installment/Installment.tsx'
import InstallmentShow from './pages/Installment/InstallmentShow.tsx'

const route = createBrowserRouter([
  { path: "/", element: <Index /> },
  { path: "/dashboard", element: <Dashboard /> },
  { path: "/validation", element: <Validation /> },
  { path: "/installment", element: <Installment /> },
  { path: "/installment/show", element: <InstallmentShow /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={route} />
  </StrictMode>,
)
