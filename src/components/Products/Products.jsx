import { useTranslation } from 'react-i18next';
import RecommendedProducts from '../RecommendedProducts/RecommendedProducts.jsx';

const Products = () => {
  const { t } = useTranslation();

  return (
    <RecommendedProducts
      title={t('recommendedProducts')}
      bgClass="bg-[#F9F9F9]"
      showFavorite={true}
    />
  );
};

export default Products;
