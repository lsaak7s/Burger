import {
  UserGearIcon,
  ShoppingCartIcon,
  HamburgerIcon,
} from '@phosphor-icons/react';
import { useResolvedPath } from 'react-router-dom';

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

  console.log(pathname);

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
          $isActive={pathname === '/Carrinho'}
          to={'/Carrinho'}
          className="Carrinho"
        >
          <ShoppingCartIcon size={40} />
          <p>Carrinho</p>
        </CartWrapper>

        <hr></hr>

        <UserGearIcon size={40} />
        <UserContent>
          <p className="Conta">
            Olá, <span className="User">isaac</span>
          </p>

          <p className="Sair">Sair</p>
        </UserContent>
      </Option>
    </Navigation>
  );
}
