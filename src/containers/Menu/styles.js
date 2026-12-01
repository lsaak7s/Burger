import { Link } from 'react-router-dom';
import styled from 'styled-components';

import logoMenu from '../../assets/logoMenu.jpg';

const weight = 600;

export const Container = styled.div`
  display: flex;
  flex-direction: column;

  min-height: 100vh;
  min-width: 100%;
`;
export const Banner = styled.div`
  min-height: 480px;
  width: 100%;
  position: relative;

  display: flex;
  justify-content: flex-end;
  align-items: center;

  /* 🛑 Cria a imagem de fundo separada do texto */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url(${logoMenu}) no-repeat center;
    background-size: cover;
    transform: scaleX(
      -1
    ); /* 👈 Gira APENAS a imagem para o hambúrguer ir pra esquerda */
    z-index: 1;
  }

  /* 🛑 Estiliza o texto que fica POR CIMA da imagem */
  h1 {
    position: relative;
    z-index: 2; /* Fica por cima do fundo */
    font-size: 60px;
    font-weight: ${weight};
    color: rgb(255, 255, 255);
    padding-right: 100px; /* Dá um espacinho da borda right */

    span {
      font-size: 20px;
    }
  }
`;
export const CategoryMenu = styled.div`
  display: flex;
  justify-content: center;

  font-size: 25px;
  padding-top: 30px;
  margin-top: 20px;
  gap: 30px;
`;
export const ButtonCategory = styled.button`
  color: ${(props) => (props.$isActive ? '#9758a6' : '#61a120')}; // Exemplo de cores
  border-bottom: ${(props) => (props.$isActive ? '2px solid #9758a6' : 'none')};
`;
export const ProductConteiner = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  justify-content: center;

  max-width: 1280px;

  margin: 50px auto;

  gap: 30px;
`;
