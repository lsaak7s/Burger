/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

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
  const [activeCategory, setActiveCategory] = useState(0);

  const navigate = useNavigate();
  const { search } = useLocation();

  // Filtragem limpa, direta e nativa por ID
  const filteredProducts =
    activeCategory === 0
      ? products
      : products.filter(
          (product) => String(product.category_id) === String(activeCategory)
        );

  // Carrega os dados da API
  useEffect(() => {
    async function loadData() {
      try {
        const { data: categoriesData } = await api.get('/listCategories');
        const { data: productsData } = await api.get('/listProducts');

        const NewProducts = productsData.map((product) => ({
          currentValue: formatPrice(product.price),
          ...product,
        }));

        setCategories(categoriesData);
        setProducts(NewProducts);
      } catch (error) {
        console.error('Erro ao carregar dados da API:', error);
      }
    }
    loadData();
  }, []);

  // Sincroniza a categoria ativa com a URL do navegador
  useEffect(() => {
    const queryParams = new URLSearchParams(search);
    const categoryIdFromUrl = queryParams.get('category');

    if (categoryIdFromUrl) {
      setActiveCategory(Number(categoryIdFromUrl));
    } else {
      setActiveCategory(0);
    }
  }, [search]);

  return (
    <Container>
      <Header />
      <Banner>
        <h1>
          O MELHOR <br /> HAMBURGUER <br /> ESTA AQUI!
        </h1>
      </Banner>

      <CategoryMenu>
        <ButtonCategory
          onClick={() => navigate('/Menu', { replace: true })}
          $isActive={activeCategory === 0}
        >
          Tudo
        </ButtonCategory>

        {categories.map((category) => (
          <ButtonCategory
            key={category.id}
            $isActive={category.id === activeCategory}
            onClick={() => {
              navigate(`/Menu?category=${category.id}`, { replace: true });
            }}
          >
            {category.name}
          </ButtonCategory>
        ))}
      </CategoryMenu>

      <ProductConteiner>
        {filteredProducts.map((product) => (
          <CardProducts product={product} key={product.id} />
        ))}
      </ProductConteiner>
      <Footer />
    </Container>
  );
}
