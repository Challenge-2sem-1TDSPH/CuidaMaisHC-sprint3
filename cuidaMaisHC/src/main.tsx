import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./globals.css";
import App from './App';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Error from './routes/PagesObrigatorias/Error';
import Home from './routes/PagesObrigatorias/Home';
import Integrantes from './routes/PagesObrigatorias/Integrantes';
import FAQ from './routes/PagesObrigatorias/FAQ';
import Contato from './routes/PagesObrigatorias/Contato';

const router = createBrowserRouter([
  {path:"/", element: <App/>, errorElement: <Error/>, children:[
    {path:"/", element:<Home/>},
    {path:"/integrantes", element: <Integrantes/>},
    {path:"/FAQ", element: <FAQ/>},
    {path:"/contato", element:<Contato/>}
  ]}
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
