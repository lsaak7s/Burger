import { ShoppingCartIcon } from '@phosphor-icons/react';

import { ContainerButton } from './styles';

export function CardButton({ ...props }) {
  return (
    <ContainerButton {...props}>
      <ShoppingCartIcon
        size={32}
        alt="Carrinho de compras"
        className="CartIcon"
      />
    </ContainerButton>
  );
}
