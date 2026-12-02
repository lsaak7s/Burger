import PropTypes from 'prop-types';

import { CardButton } from '../CardButton';
import { Container, CardImg } from './styles';

// ✅ Mudei de "products" para "product" (singular)
export function CardProducts({ product }) {
  console.log(product); // Agora vai aparecer o objeto certo!

  if (!product) return null;

  return (
    <Container>
      <CardImg src={product.url} alt={product.name} />
      <div>
        <p>{product.name}</p>
        <strong>{product.currentValue}</strong>
      </div>
      <CardButton />
    </Container>
  );
}

// ✅ Corrigi de .prototype para .propTypes
CardProducts.propTypes = {
  product: PropTypes.object,
};
