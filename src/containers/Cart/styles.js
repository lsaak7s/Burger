import styled from 'styled-components';

export const ContainerHeader = styled.nav`
  display: flex;
  flex-direction: column;

  min-height: 100vh;
  min-width: 100%;

  nav {
    display: flex;
    align-items: center;
    justify-content: center;

    min-height: 193px;
    min-width: 100%;

    background-color: rgb(116, 114, 114);
  }
  main {
    display: flex;
    align-items: center;
    justify-content: center;

    min-height: 193px;
    min-width: 100%;

    color: rgb(97, 161, 32);
    background-color: rgb(186, 183, 183);
  }
`;
