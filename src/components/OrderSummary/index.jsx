import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

import { useCart } from '../../hooks/CartContext';
import api from '../../services/api';
import { formatPrice } from '../../utils/formatprice';
import { Container, Title, ItemsList, Item, Total } from './styles';

export function OrderSummary() {
  const [finalPrice, setFinalPrice] = useState(0);
  const [deliveryTax] = useState(500);

  const { cartProduct, clearCart } = useCart();

  useEffect(() => {
    const allProducts = cartProduct.reduce((acc, current) => {
      return current.price * current.quantity + acc;
    }, 0);
    setFinalPrice[allProducts];
  }, [cartProduct]);

  // Filtrar apenas itens com quantity > 0 para remover "item fantasma"
  const validItems = cartProduct.filter((prd) => prd.quantity > 0);

  const items = validItems.map((prd) => (
    <Item key={prd.id}>
      <span>{prd.name || 'Item'}</span>
      <span>
        {prd.quantity}x - {formatPrice(prd.price)}
      </span>
    </Item>
  ));

  const total = validItems.reduce(
    (sum, prd) => sum + prd.quantity * prd.price,
    0
  );

  const formattedTotal = formatPrice(total);

  return (
    <Container>
      <Title>Resumo do Pedido</Title>
      <ItemsList>
        {validItems.length > 0 ? items : <span>Nenhum item no carrinho</span>}
      </ItemsList>
      <Total>
        <span>Total</span>
        <span>{formattedTotal}</span>
      </Total>
    </Container>
  );
}
