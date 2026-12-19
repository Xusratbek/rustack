import categories from './categories.js';

export const getAllCategories = () =>
  categories?.[0] ? Object.values(categories[0]) : [];

export const formatCategoryTitle = (category) => {
  if (!category) return '';
  if (category.slug === 'Adr-category-trucks') {
    return 'ADR / EXII category trucks';
  }
  return (category.title || category.slug || '').replace(/-/g, ' ');
};

export const findCategoryBySlug = (slug) => {
  if (!slug) return null;
  const target = slug.toLowerCase();
  return (
    getAllCategories().find(
      (cat) => String(cat.slug).toLowerCase() === target
    ) || null
  );
};

export const findProductBySlugs = (categorySlug, productSlug) => {
  const category = findCategoryBySlug(categorySlug);
  if (!category || !productSlug) return null;

  const targetProduct = productSlug.toLowerCase();
  const product = (category.trak || []).find(
    (item) => String(item.slug).toLowerCase() === targetProduct
  );

  if (!product) return null;
  return { category, product };
};

export const findProductBySlug = (productSlug) => {
  if (!productSlug) return null;
  const target = productSlug.toLowerCase();

  for (const category of getAllCategories()) {
    const product = (category.trak || []).find(
      (item) => String(item.slug).toLowerCase() === target
    );
    if (product) return { category, product };
  }

  return null;
};

export const formatProductPrice = (product) => {
  if (!product) return 'Price upon request';
  if (typeof product.price === 'number') {
    return `${product.price.toLocaleString('ru-RU')} ${product.currency || ''}`.trim();
  }
  return product.price || 'Price upon request';
};

// Recommended products list mapped to real entries in categories.js
const RECOMMENDED_KEYS = [
  {
    categorySlug: 'Curtain-trucks',
    productSlug: 'curtain-truck1-maz-438121-kornet',
  },
  {
    categorySlug: 'Curtain-trucks',
    productSlug: 'curtain-truck2-maz-631228-524-010',
  },
  {
    categorySlug: 'Curtain-trucks',
    productSlug: 'curtain-truck3-kamaz-4308',
  },
  {
    categorySlug: 'Curtain-trucks',
    productSlug: 'curtain-truck4-kamaz-65657',
  },
  {
    categorySlug: 'Crane-manipulators',
    productSlug: 'crane-manipulator1-maz-6312s5-8535-012',
  },
  {
    categorySlug: 'Aerial-work-platforms',
    productSlug: 'aerial-platform1-palfinger-p-240a-hd-78',
  },
  {
    categorySlug: 'Fuel-bowsers',
    productSlug: 'fuel-tanker1-sadko-9-c41a13',
  },
  {
    categorySlug: 'Tanker-trucks',
    productSlug: 'tanker-truck1-gazon-next-4-2-food-tank',
  },
  {
    categorySlug: 'Tow-trucks',
    productSlug: 'tow-truck1-kamaz-4308-palfinger-rk-13500t',
  },
  {
    categorySlug: 'Insulated-vans',
    productSlug: 'insulated-van1-isothermal-van-kamaz-43089',
  },
  {
    categorySlug: 'Hook-lifts',
    productSlug: 'hook-lift1-palfinger-ph-t20pi-isuzu-giga-q',
  },
  {
    categorySlug: 'Dump-trucks',
    productSlug: 'dump-truck1-grain-kamaz-6520-3072-53-4388g6',
  },
];

export const recommendedProducts = RECOMMENDED_KEYS.map(
  ({ categorySlug, productSlug }) => {
    const match = findProductBySlugs(categorySlug, productSlug);
    if (!match) return null;
    const { category, product } = match;
    return {
      ...product,
      categorySlug: category.slug,
      categoryTitle: formatCategoryTitle(category),
    };
  }
).filter(Boolean);

export const getRecommendedProducts = (excludeSlug) => {
  if (!excludeSlug) return recommendedProducts;
  const target = excludeSlug.toLowerCase();
  return recommendedProducts.filter(
    (item) => String(item.slug).toLowerCase() !== target
  );
};
