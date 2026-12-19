import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  findCategoryBySlug,
  findProductBySlugs,
  formatCategoryTitle,
} from '../../data/recommendedProducts.js';
import { findNewsBySlug } from '../../data/newsData.js';
import { getNewsTitle, getProductName } from '../../utils/i18nHelpers.js';

const routeKeyMap = {
  catalog: 'catalog',
  about: 'about_company',
  service: 'service',
  remont: 'repair',
  contact: 'contacts',
  contacts: 'contacts',
  partners: 'partners',
  production: 'production',
  suppliers: 'suppliers_partners',
  reviews: 'reviews',
  cert: 'certificates',
  vacancies: 'vacancies',
  leasing: 'credit_leasing',
  photogallery: 'photo_gallery',
  video: 'video',
  promo: 'advertising_materials',
  info: 'information_materials',
  news: 'news',
};

const BreadCrumps = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(Boolean);

  const getSegmentLabel = (index) => {
    const segment = pathnames[index];

    if (pathnames[0] === 'catalog' && index === 1) {
      const category = findCategoryBySlug(segment);
      if (category) {
        return t(`cat_${category.slug}`, {
          defaultValue: formatCategoryTitle(category),
        });
      }
    }

    if (pathnames[0] === 'catalog' && index === 2) {
      const match = findProductBySlugs(pathnames[1], segment);
      if (match?.product) return getProductName(t, match.product);
    }

    if (pathnames[0] === 'news' && index === 1) {
      const article = findNewsBySlug(segment);
      if (article) return getNewsTitle(t, article);
    }

    const mappedKey = routeKeyMap[segment.toLowerCase()];
    if (mappedKey) return t(mappedKey);

    return segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
  };

  return (
    <nav
      className="container max-sm:px-4 px-4 xl:px-0 py-4 text-sm text-gray-400"
      aria-label="Breadcrumb"
    >
      <ol className="flex flex-wrap items-center gap-2 list-none p-0 m-0">
        <li>
          <Link to="/" className="hover:text-black transition">
            {t('home')}
          </Link>
        </li>
        {pathnames.map((segment, index) => {
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const label = getSegmentLabel(index);

          return (
            <li key={to} className="flex items-center gap-2 min-w-0">
              <span aria-hidden="true">/</span>
              {isLast ? (
                <span aria-current="page" className="text-gray-500 truncate max-w-[420px]">
                  {label}
                </span>
              ) : (
                <Link to={to} className="hover:text-black transition">
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default BreadCrumps;
