import { Footer } from '../../components/footer';
import { Header } from '../../components/Header';
import { ContainerHeader } from './styles';

export function Cart() {
  return (
    <ContainerHeader>
      <Header />

      <nav>
        <h1>cart</h1>
      </nav>
      <main>
        <h1>Checkout - Pedido</h1>
      </main>

      <Footer />
    </ContainerHeader>
  );
}
