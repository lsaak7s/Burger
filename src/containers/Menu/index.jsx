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

  // 1. Mude a lógica do filtro para usar 0 como o "Mostrar Tudo"
  // E use "==" em vez de "===" para não ter erro de Texto vs Número
  const filteredProducts =
    activeCategory === 0
      ? products
      : products.filter((product) => {
          // Pega o ID da categoria do produto de qualquer jeito que ele venha
          const productCategoryId =
            product.category_id ||
            (product.category && product.category.id) ||
            product.CategoryId;

          // Compara ignorando se é texto ou número
          return String(productCategoryId) === String(activeCategory);
        });

  // 2. No useEffect, vamos garantir que ele não pegue o ID 1 por engano se você quer filtrar
  useEffect(() => {
    async function loadData() {
      const { data: categoriesData } = await api.get('/listCategories');
      const { data: productsData } = await api.get('/listProducts');

      const NewProducts = productsData.map((product) => ({
        currentValue: formatPrice(product.price),
        ...product,
      }));

      setCategories(categoriesData);
      setProducts(NewProducts);

      const queryParams = new URLSearchParams(search);
      const categoryIdFromUrl = queryParams.get('category');

      if (categoryIdFromUrl) {
        setActiveCategory(Number(categoryIdFromUrl));
      } else if (categoriesData.length > 0) {
        // Se você quer que a página comece mostrando TUDO:
        // setActiveCategory(0);

        // Se quer que comece filtrado na primeira categoria:
        setActiveCategory(categoriesData[0].id);
      }
    }
    loadData();
  }, []);

  console.log('ID Ativo:', activeCategory);
  console.log('Produtos Atuais:', products);
  return (
    <Container>
      <Header />
      <Banner>
        <h1>
          O MELHOR <br /> HAMBURGUER <br /> ESTA AQUI!
        </h1>
      </Banner>

      <CategoryMenu>
        {/* Botão opcional para mostrar TUDO */}
        <ButtonCategory
          onClick={() => setActiveCategory(0)}
          $isActive={activeCategory === 0}
        >
          Tudo
        </ButtonCategory>

        {categories.map((category) => (
          <ButtonCategory
            key={category.id}
            $isActive={category.id === activeCategory}
            onClick={() => {
              // ✅ Forma mais segura e simples de navegar
              navigate(`/Menu?category=${category.id}`, { replace: true });
              setActiveCategory(category.id);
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
