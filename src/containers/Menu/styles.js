import styled from 'styled-components';

const weight = 600;

export const Container = styled.div`
  display: flex;
  flex-direction: column;

  min-height: 100vh;
  min-width: 100%;

  h1 {
    font-size: 80px;
    font-weight: ${weight};
    color: rgb(0, 0, 0);
  }
`;
