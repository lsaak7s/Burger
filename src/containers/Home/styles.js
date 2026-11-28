import styled from 'styled-components';

import logo from '../../assets/fundo4.jpg';

const weight = 600;

export const ContainerHeader = styled.div`
  display: flex;
  flex-direction: column;

  min-height: 100vh;
  min-width: 100%;

  main {
    display: flex;
    align-items: center;
    justify-content: flex-end;

    width: 100%;
    height: 500px;
    padding-right: 10%;

    background: url('${logo}');

    background-size: cover;
    background-position: center;

    h1 {
      font-size: 80px;
      font-weight: ${weight};
      color: rgb(255, 255, 255);
    }
  }
`;

export const CarouselContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  min-width: 100%;

  padding: 20px;
`;
