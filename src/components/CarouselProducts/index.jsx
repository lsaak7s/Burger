import { useState, useEffect } from 'react';
import CarouselModule from 'react-multi-carousel';
const Carousel = CarouselModule.default || CarouselModule;
import 'react-multi-carousel/lib/styles.css';

import { api } from '../../services/api';
import { CardProducts } from '../CardProducts';
import { formatPrice } from './../../utils/formatprice';
import { ContainerCarrocel, Title } from './styles';

export function CarouselProducts() {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      const { data } = await api.get('/listProducts');

      const onlyOffers = data
        .filter((products) => products.offer)
        .map((products) => {
          return {
            ...products,
            currentValue: formatPrice(products.price),
          };
        });
      setOffers(onlyOffers);

      console.log(data);
    }
    loadProducts();
  }, []);

  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 7,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <ContainerCarrocel>
      <Title>Ofertas do dia</Title>

      <Carousel
        responsive={responsive}
        infinite={true}
        partialVisible={false}
        itemClass="carousel-item"
      >
        {offers.map((products) => (
          <CardProducts key={products.id} products={products} />
        ))}
      </Carousel>
    </ContainerCarrocel>
  );
}
