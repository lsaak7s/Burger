import { createBrowserRouter } from 'react-router';

import { Cadrastro } from '../containers/Cadrastro';
import { Home } from '../containers/Home';
import { Login } from '../containers/Login';
import { Menu } from '../containers/Menu';

export const router = createBrowserRouter([
  {
    path: '/Login',
    element: <Login />,
  },
  {
    path: '/Cadrastro',
    element: <Cadrastro />,
  },
  {
    path: '/Home',
    element: <Home />,
  },
  {
    path: '/Menu',
    element: <Menu />,
  },
]);
