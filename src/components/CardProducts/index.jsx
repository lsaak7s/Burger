import PropTypes from 'prop-types';

import { CardButton } from '../CardButton';
import { Container, CardImg } from './styles';

export function CardProducts({ products }) {
  console.log(products);
  if (!products) return null;
  return (
    <Container>
      <CardImg src={products.url} alt={products.name} />
      <div>
        <p>{products.name}</p>
        <strong>{products.currentValue}</strong>
      </div>
      <CardButton />
    </Container>
  );
}

CardProducts.prototype = {
  products: PropTypes.object,
};
