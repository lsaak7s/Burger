import styled from 'styled-components';

export const ContainerButton = styled.button`
  /* Flexbox para alinhar o ícone do carrinho perfeitamente no centro */
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  height: 40px;

  background-color: #9758a6;
  border: none;
  border-radius: 15px;

  cursor: pointer;

  transition: background-color 0.2s ease-in-out;

  .CartIcon {
    filter: brightness(0) invert(1); /* Transforma o ícone preto/azul em branco */
  }

  &:hover {
    background-color: #7d408c; /* Escurece o roxo ao passar o mouse */
  }

  &:active {
    opacity: 0.8; /* Efeito visual de clique */
  }
`;
