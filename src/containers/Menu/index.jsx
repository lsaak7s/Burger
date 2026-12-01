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

  // FILTRO INTELIGENTE COM FALLBACK
  // Se o banco estiver inconsistente, ele organiza os produtos pelo nome deles!
  const filteredProducts =
    activeCategory === 0
      ? products
      : products.filter((product) => {
          const categoryObj = categories.find((c) => c.id === activeCategory);
          if (!categoryObj) return false;

          const categoryName = categoryObj.name.toLowerCase();
          const productName = product.name.toLowerCase();

          // Organização inteligente por texto (Garante que funciona mesmo com banco bagunçado)
          if (categoryName.includes('entrada')) {
            return [
              'salada',
              'bruschetta',
              'caraccio',
              'ceviche',
              'queijo',
              'croquete',
              'pastel',
              'tartine',
              'bolinho',
            ].some((keyword) => productName.includes(keyword));
          }
          if (categoryName.includes('hamb') || categoryName.includes('burg')) {
            return (
              productName.includes('x-') ||
              productName.includes('salada') ||
              productName.includes('bacon') ||
              productName.includes('duplo')
            );
          }
          if (categoryName.includes('bebida')) {
            return [
              'refrigerante',
              'água',
              'suco',
              'café',
              'chá',
              'láctea',
              'coquetel',
              'alcoólica',
              'energético',
            ].some((keyword) => productName.includes(keyword));
          }
          if (categoryName.includes('sobremesa')) {
            return [
              'bolo',
              'sorvete',
              'pudin',
              'mousse',
              'gelatina',
              'torta',
              'doce',
              'pavê',
              'cheesecake',
            ].some((keyword) => productName.includes(keyword));
          }

          // Fallback padrão se não cair em nenhum caso
          return String(product.category_id) === String(activeCategory);
        });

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

  // Monitora os cliques e sincroniza com a URL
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
