import { HeaderConteiner, Nav } from './styles.js';

export function Header() {
  return (
    <HeaderConteiner>
      <Nav>
        <span className="uteis">Burger</span>
        <span className="uteis">Pedidos</span>
        <span className="uteis">Contatos</span>
        <span className="uteis">Conta</span>
      </Nav>
    </HeaderConteiner>
  );
}
