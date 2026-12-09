import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;

  /* Define o tamanho fixo ideal para o card */
  width: 300px;
  height: 240px;

  /* Cor de fundo cinza suave/pastel */
  background-color: rgb(215, 205, 205);
  border-radius: 20px;

  /* Espaçamento interno e margem externa */
  padding: 20px;
  margin: 30px 10px 10px 10px;

  div {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 4px;
    margin-bottom: 12px;
  }

  p {
    font-size: 20px;
    font-weight: 600;
    color: #1a1a1a;
    margin: 0;
  }

  strong {
    font-size: 20px;
    font-weight: 500;
    color: #418b3b;
  }
`;

export const CardImg = styled.img`
  max-width: 140px;
  max-height: 100px;

  margin-top: -34px;
  margin-left: 50%;
  align-self: center;
`;
