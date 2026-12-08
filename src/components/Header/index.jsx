import {
  UserGearIcon,
  ShoppingCartIcon,
  HamburgerIcon,
} from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';

//import logo from '../../assets/logo1.jpg';
import {
  HeaderConteiner,
  Navigation,
  Nav,
  Option,
  UserContent,
} from './styles.js';

export function Header() {
  const navigate = useNavigate();

  const returnHome = () => {
    navigate('/Home');
  };

  return (
    <HeaderConteiner>
      <Navigation>
        <Nav>
          <HamburgerIcon size={50} className="Logo" onClick={returnHome} />
          <p className="Contatos">Contatos</p>
        </Nav>
        <Option>
          <UserContent>
            <UserGearIcon color="#ffffff" size={30} />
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
