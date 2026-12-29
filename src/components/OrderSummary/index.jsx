import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { useCart } from '../../hooks/CartContext';
import { api } from '../../services/api';
import { formatPrice } from '../../utils/formatprice';
import { Button } from '../index';
import { Container, Title, ItemsList, Item, Total } from './styles';

export function OrderSummary() {
  const Navigate = useNavigate();
  const { cartProduct } = useCart();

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

  const submitOrder = async () => {
    const products = cartProduct.map((product) => {
      return { id: product.id, quantity: product.quantity };
    });

    try {
      const { status } = await api.post('/Pedidos', products, {
        validateStatus: () => true,
      });

      if (status === 200 || status === 201) {
        setTimeout(() => {
          Navigate('/Home');
        }, 2000);

        toast.success('Conta ja criada');
      } else if (status === 400) {
        toast.error('Conta ja criada');
      } else {
        throw new Error();
      }
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error('Conta ja criada');
    }
  };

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
      <Button onClinck={submitOrder}>Fazer pedido</Button>
    </Container>
  );
}
