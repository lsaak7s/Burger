import { Footer } from '../../components/footer';
import { Header } from '../../components/Header';
import { ContainerHeader } from './styles';

export function Cart() {
  return (
    <ContainerHeader>
      <Header />

      <main>
        <h1>Cart!</h1>
      </main>

      <Footer />
    </ContainerHeader>
  );
}
