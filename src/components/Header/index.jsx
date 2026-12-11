import {
  UserGearIcon,
  ShoppingCartIcon,
  HamburgerIcon,
} from '@phosphor-icons/react';
import { useResolvedPath, useNavigate } from 'react-router-dom';

import { useUser } from '../../hooks/UserContext.jsx';
import {
  Navigation,
  Nav,
  Option,
  UserContent,
  LogoWrapper,
  MenuWrapper,
  CartWrapper,
} from './styles.js';

export function Header() {
  const { pathname } = useResolvedPath();
  const navigate = useNavigate();

  const { userInfo, logout } = useUser();

  function logoutUser() {
    logout();
    navigate('/Login');
  }

  function fromCart() {
    navigate('/Cart');
  }

  return (
    <Navigation>
      <Nav>
        <LogoWrapper $isActive={pathname === '/Home'} to={'/Home'}>
          <HamburgerIcon size={50} className="Logo" />
        </LogoWrapper>

        <hr></hr>

        <MenuWrapper
          $isActive={pathname === '/Menu'}
          to={'/Menu'}
          className="Menu"
        >
          Menu
        </MenuWrapper>
      </Nav>

      <Option>
        <CartWrapper
          $isActive={pathname === '/Cart'}
          onClick={fromCart}
          className="Carrinho"
        >
          <ShoppingCartIcon size={40} />
          <p>Carrinho</p>
        </CartWrapper>

        <hr></hr>

        <UserGearIcon size={40} />
        <UserContent>
          <p className="Conta">
            Olá, <span className="User">{userInfo.name}</span>
          </p>

          <p className="Sair" onClick={logoutUser}>
            Sair
          </p>
        </UserContent>
      </Option>
    </Navigation>
  );
}
