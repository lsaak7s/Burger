import {
  UserGearIcon,
  ShoppingCartIcon,
  HamburgerIcon,
} from '@phosphor-icons/react';
import { useNavigate, useResolvedPath } from 'react-router-dom';

import {
  HeaderConteiner,
  Navigation,
  Nav,
  Option,
  UserContent,
} from './styles.js';

export function Header() {
  const navigate = useNavigate();

  const pag = useResolvedPath();

  const pathname = pag;

  const returnHome = () => {
    navigate('/Home');
  };

  console.log(pathname);

  return (
    <HeaderConteiner>
      <Navigation>
        <Nav>
          <HamburgerIcon size={50} className="Logo" onClick={returnHome} />
          <hr></hr>
          <p className="Contatos">Contatos</p>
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
    </HeaderConteiner>
  );
}
