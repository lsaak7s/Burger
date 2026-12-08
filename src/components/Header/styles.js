import styled from 'styled-components';

export const HeaderConteiner = styled.header``;
export const Navigation = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;

  width: 100%;

  padding: 20px 50px; /* Dá um respiro nas laterais */

  background-color: rgb(26, 26, 26); /* Cor escura como na foto */
`;

export const Nav = styled.nav`
  .Logo {
    cursor: pointer;
  }

  hr {
    height: 40px;
  }
  display: flex;
  align-items: center;

  font-size: 20px;
  gap: 30px;

  color: rgb(255, 255, 255);

  cursor: pointer;
`;

export const Option = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 20px;

  color: rgb(255, 255, 255);

  cursor: pointer;
  .User {
    color: rgb(129, 44, 193);
  }
  .Sair {
    color: rgb(193, 44, 44);
  }
`;

export const UserContent = styled.div``;
