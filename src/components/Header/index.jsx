import { UserGearIcon, ShoppingCartIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';

import logo from '../../assets/logo1.jpg';
import { HeaderConteiner, Navigation, Nav, Img, Option } from './styles.js';

export function Header() {
  const navigate = useNavigate();

  const returnHome = () => {
    navigate('/Home');
  };

  return (
    <HeaderConteiner>
      <Navigation>
        <Nav>
          <Img src={logo} alt="Logo Burger" onClick={returnHome} />
          <span className="Contatos">Contatos</span>
        </Nav>
        <Option>
          <UserGearIcon color="#ffffff" size={30} />
          <p className="Conta">Conta</p>
          <ShoppingCartIcon size={30} />
          <p className="Carrinho">Carrinho</p>
        </Option>
      </Navigation>
    </HeaderConteiner>
  );
}
