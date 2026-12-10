import { Link } from 'react-router-dom';
import styled from 'styled-components';

const fontSizeLow = '22px';

export const Navigation = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;

  width: 100%;

  padding: 20px 50px; /* Dá um respiro nas laterais */

  background-color: rgb(26, 26, 26); /* Cor escura como na foto */
`;

export const Nav = styled.div`
  hr {
    height: 35px;
  }

  display: flex;
  align-items: center;

  gap: 30px;
`;

export const LogoWrapper = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  .Logo {
    color: ${(props) => (props.$isActive ? 'rgb(129, 44, 193)' : 'rgb(255, 255, 255)')};
  }
`;

export const MenuWrapper = styled(Link)`
  color: ${(props) => (props.$isActive ? 'rgb(129, 44, 193)' : 'rgb(255, 255, 255)')};

  font-size: ${fontSizeLow};

  cursor: pointer;
`;

export const Option = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: ${fontSizeLow};

  hr {
    height: 35px;
  }

  color: rgb(255, 255, 255);

  cursor: pointer;
  .User {
    color: rgb(129, 44, 193);
  }
  .Sair {
    color: rgb(193, 44, 44);
  }
`;

export const CartWrapper = styled(Link)`
  display: flex;
  align-items: center;

  gap: 10px;

  color: ${(props) => (props.$isActive ? 'rgb(129, 44, 193)' : 'rgb(255, 255, 255)')};
`;

export const UserContent = styled.div``;
