import { useState, useEffect } from 'react';

import { CardProducts } from '../../components/CardProducts';
import { Footer } from '../../components/footer';
import { Header } from '../../components/Header';
import { api } from '../../services/api';
import { formatPrice } from '../../utils/formatprice';
import {
  Container,
  Banner,
  CategoryMenu,
  ProductConteiner,
  ButtonCategory,
} from './styles';

export function Menu() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadCategoris() {
      const { data } = await api.get('/listCategories');
      setCategories(data);
    }

    async function loadProducts() {
      const { data } = await api.get('/listProducts');

      const NewProducts = data.map((product) => {
        return {
          currentValue: formatPrice(product.price),
          ...product,
        };
      });
      setProducts(NewProducts);
      console.log(categories);
      console.log(products);
      console.log(data);
    }

    loadCategoris();
    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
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
      <CategoryMenu>
        {categories.map((category) => (
          <ButtonCategory key={category.id}>{category.name}</ButtonCategory>
        ))}
      </CategoryMenu>
      <ProductConteiner>
        {products.map((products) => (
          <CardProducts products={products} key={products.id} />
        ))}
      </ProductConteiner>

      <Footer />
    </Container>
  );
}
