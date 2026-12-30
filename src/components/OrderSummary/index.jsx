import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { useCart } from '../../hooks/CartContext';
import { api } from '../../services/api';
import { formatPrice } from '../../utils/formatprice';
import { Button } from '../index';
import { Container, Title, ItemsList, Item, Total } from './styles';

export function OrderSummary() {
  const Navigate = useNavigate();
  const { cartProduct, clearCart } = useCart();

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
      const token = localStorage.getItem('token'); // ou onde você guarda o token
      const response = await api.post(
        '/Pedidos',
        { products },
        {
          headers: { Authorization: `Bearer ${token}` }, // ESSENCIAL para passar pelo authMidllewares
          validateStatus: () => true,
        }
      );

      if (response.status === 200 || response.status === 201) {
        toast.success('Pedido realizado com sucesso!');
        Navigate('/Home'); // Ou use navigate('/Home') se preferir
        clearCart();
      } else if (response.status === 400) {
        toast.error('Erro ao processar os itens do pedido.');
      } else {
        toast.error('Erro no servidor ao criar o pedido.');
      }
    } catch (error) {
      if (error.response) {
        // O servidor respondeu com um status diferente de 2xx
        toast.error(error.response.data.error || 'Erro desconhecido');
      } else if (error.request) {
        // A requisição foi feita, mas não houve resposta
        toast.error('Erro de conexão com o servidor.');
      } else {
        // Algo aconteceu ao preparar a requisição
        toast.error('Erro ao preparar a requisição.');
      }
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
      <Button onClick={submitOrder}>Fazer pedido</Button>
    </Container>
  );
}
