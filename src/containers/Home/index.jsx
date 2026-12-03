import { CarouselCategory } from '../../components/CarouselCategory';
import { CarouselProducts } from '../../components/CarouselProducts';
import { Footer } from '../../components/footer';
import { Header } from '../../components/Header';
import { useUser } from '../../hooks/UserContext';
import { ContainerHeader, CarouselContainer } from './styles';

export function Home() {
  console.log(useUser());

  return (
    <ContainerHeader>
      <Header />

      <main>
        <h1>Bem-vindo!</h1>
      </main>

      <CarouselContainer>
        <section>
          <CarouselCategory />
          <CarouselProducts />
        </section>
      </CarouselContainer>
      <Footer />
    </ContainerHeader>
  );
}
