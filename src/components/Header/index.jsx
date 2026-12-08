import {
  UserGearIcon,
  ShoppingCartIcon,
  HamburgerIcon,
} from '@phosphor-icons/react';
import { useNavigate, useResolvedPath } from 'react-router-dom';

import {
  Navigation,
  Nav,
  Option,
  UserContent,
  LogoWrapper,
  ContatosWrapper,
} from './styles.js';

export function Header() {
  const navigate = useNavigate();
  const { pathname } = useResolvedPath();
  const isHome = pathname === '/Home';
  const isMenu = pathname === '/Menu';

  const returnHome = () => {
    navigate('/Home');
  };
  const returnMenu = () => {
    navigate('/Menu');
  };
  const returnCart = () => {
    navigate('/Cart');
  };

  console.log(pathname);

  return (
    <Navigation>
      <Nav>
        <LogoWrapper $isActiveHome={isHome} onClick={returnHome}>
          <HamburgerIcon size={50} className="Logo" />
        </LogoWrapper>

        <hr></hr>
        <ContatosWrapper
          $isActiveMenu={isMenu}
          onClick={returnMenu}
          className="Contatos"
        >
          Contatos
        </ContatosWrapper>
      </Nav>
      <Option>
        <UserGearIcon color="#ffffff" size={40} />
        <UserContent>
          <p className="Conta">
            Olá, <span className="User">isaac</span>
          </p>
          <p className="Sair">Sair</p>
        </UserContent>
        <ShoppingCartIcon size={30} />
        <p className="Carrinho">Carrinho</p>
      </Option>
    </Navigation>
  );
}
