import { CarouselCategory } from '../../components/CarouselCategory';
import { CarouselProducts } from '../../components/CarouselProducts';
import { Footer } from '../../components/footer';
import { Header } from '../../components/Header';
import { ContainerHeader, CarouselContainer } from './styles';

export function Home() {
  return (
    <ContainerHeader>
      <Header />

      <main>
        <h1>Bem-vindo!</h1>
      </main>

      <CarouselContainer>
        <section>
          <CarouselProducts />
          <CarouselCategory />
        </section>
      </CarouselContainer>
      <Footer />
    </ContainerHeader>
  );
}
