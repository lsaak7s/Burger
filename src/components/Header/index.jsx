import { useNavigate } from 'react-router-dom';

import logo from '../../assets/logo1.jpg';
import { HeaderConteiner, Nav, Img } from './styles.js';

export function Header() {
  const navigate = useNavigate();

  const returnHome = () => {
    navigate('/Cadrastro');
  };

  return (
    <HeaderConteiner>
      <Nav>
        <Img src={logo} alt="Logo Burger" onClick={returnHome} />
        <span className="uteis">Burger</span>
        <span className="uteis">Pedidos</span>
        <span className="uteis">Contatos</span>
        <span className="uteis">Conta</span>
      </Nav>
    </HeaderConteiner>
  );
}
