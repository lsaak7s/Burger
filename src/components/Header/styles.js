import styled from 'styled-components';

export const HeaderConteiner = styled.header``;
export const Navigation = styled.nav`
  display: flex;
  justify-content: center; /* Joga o logo pra esquerda e o menu pra direita */
  align-items: center; /* Alinha tudo verticalmente no centro */

  width: 100%;

  padding: 20px 50px; /* Dá um respiro nas laterais */

  background-color: rgb(26, 26, 26); /* Cor escura como na foto */
`;

export const Nav = styled.nav`
  .Contatos {
    font-size: 20px;

    color: rgb(255, 255, 255);

    cursor: pointer;
  }
`;

export const Img = styled.img`
  width: 70px;
  height: 70px;

  object-fit: contain;

  border-radius: 50%; /* Logo redondo, como na foto */
  cursor: pointer;
`;

export const Option = styled.div`
  font-size: 20px;

  color: rgb(255, 255, 255);

  cursor: pointer;
`;
