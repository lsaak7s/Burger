import { Footer } from '../../components/footer';
import { Header } from '../../components/Header';
import { Container, Banner, CategoryMenu, ProductConteiner } from './styles';

export function Menu() {
  return (
    <Container>
      <Header />
      <Banner>
        <h1>
          O MELHOR <br />
          HAMBURGUER
          <br /> ESTA AQUI!
          <br /> <span>Esse cardápio está irresistível!</span>
        </h1>
      </Banner>
      <CategoryMenu></CategoryMenu>
      <ProductConteiner></ProductConteiner>

      <Footer />
    </Container>
  );
}
