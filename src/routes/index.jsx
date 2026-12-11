import { createBrowserRouter } from 'react-router-dom'; // ✅ CORRETO

import { Cadrastro } from '../containers/Cadrastro';
import { Cart } from '../containers/Cart';
import { Home } from '../containers/Home';
import { Login } from '../containers/Login';
import { Menu } from '../containers/Menu';

export const router = createBrowserRouter([
  {
    path: '/Home',
    element: <Home />,
  },
  {
    path: '/Menu',
    element: <Menu />,
  },
  {
    path: '/Login',
    element: <Login />,
  },
  {
    path: '/Cadrastro',
    element: <Cadrastro />,
  },
  {
    path: '/Cart',
    element: <Cart />,
  },
]);
