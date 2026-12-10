import styled from 'styled-components';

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

    background-size: cover;
    background-position: center;

    h1 {
      font-size: 80px;
      color: rgb(255, 255, 255);
    }
  }
`;
