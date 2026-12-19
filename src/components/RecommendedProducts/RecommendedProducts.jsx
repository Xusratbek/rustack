import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import left from '../../assets/images/left.svg';
import right from '../../assets/images/right.svg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import {
  formatProductPrice,
  getRecommendedProducts,
} from '../../data/recommendedProducts.js';
import QuoteModal from '../Modal/QuoteModal.jsx';
import { getProductName } from '../../utils/i18nHelpers.js';

const RecommendedProducts = ({
  title,
  excludeSlug,
  bgClass = 'bg-white',
  showFavorite = false,
}) => {
  const { t } = useTranslation();
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [quoteProduct, setQuoteProduct] = useState(null);

  const items = getRecommendedProducts(excludeSlug);

  if (items.length === 0) return null;

  const toggleFavorite = (e, slug) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(slug) ? prev.filter((id) => id !== slug) : [...prev, slug]
    );
  };

  const handleQuoteClick = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    setQuoteProduct(item);
  };

  const displayPrice = (item) => {
    const raw = formatProductPrice(item);
    return raw === 'Price upon request' ? t('priceUponRequest') : raw;
  };

  return (
    <section className={`${bgClass} py-12 md:py-16`}>
      <div className="container max-sm:px-4 px-4 xl:px-0">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="fira text-2xl sm:text-3xl md:text-4xl font-bold text-black">
            {title || t('recommendedProducts')}
          </h2>

          <div className="flex gap-4 shrink-0">
            <button
              ref={setPrevEl}
              type="button"
              aria-label="Previous products"
              className="border hover:bg-[#FEC80B] transition-all duration-300 ease-in-out w-[39px] h-[39px] rounded-sm flex items-center justify-center border-[#000000]"
            >
              <img src={left} alt="left-btn" />
            </button>
            <button
              ref={setNextEl}
              type="button"
              aria-label="Next products"
              className="border hover:bg-[#FEC80B] transition-all duration-300 ease-in-out w-[39px] h-[39px] rounded-sm flex items-center justify-center border-[#000000]"
            >
              <img src={right} alt="right-btn" />
            </button>
          </div>
        </div>

        <Swiper
          key={excludeSlug || 'home'}
          loop={items.length > 4}
          spaceBetween={24}
          slidesPerView={4}
          modules={[Navigation]}
          navigation={{
            prevEl,
            nextEl,
          }}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 16 },
            600: { slidesPerView: 2, spaceBetween: 20 },
            920: { slidesPerView: 3, spaceBetween: 22 },
            1200: { slidesPerView: 4, spaceBetween: 24 },
          }}
          className="!h-auto"
        >
          {items.map((item) => {
            const productUrl = `/catalog/${item.categorySlug}/${item.slug}`;
            const isFav = favorites.includes(item.slug);

            return (
              <SwiperSlide key={`${item.categorySlug}-${item.slug}`} className="!h-auto">
                <div className="group flex h-full flex-col">
                  <Link
                    to={productUrl}
                    className="relative block h-[215px] w-full overflow-hidden rounded-[10px] bg-gray-100"
                  >
                    <img
                      src={item.img}
                      alt={getProductName(t, item)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {showFavorite && (
                      <button
                        type="button"
                        onClick={(e) => toggleFavorite(e, item.slug)}
                        aria-label={t('addToFavorites')}
                        className="absolute top-3 right-3 text-gray-800 hover:text-red-500 transition cursor-pointer"
                      >
                        <Heart
                          size={20}
                          strokeWidth={1.8}
                          className={isFav ? 'fill-red-500 text-red-500' : ''}
                        />
                      </button>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col pt-4">
                    <Link
                      to={productUrl}
                      title={getProductName(t, item)}
                      className="fira mb-3 line-clamp-2 min-h-[44px] text-[16px] leading-[1.35] text-black transition hover:text-gray-600"
                    >
                      {getProductName(t, item)}
                    </Link>

                    <p className="fira mb-5 text-[20px] font-bold leading-tight text-black">
                      {displayPrice(item)}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3">
                      <Link
                        to={productUrl}
                        className="inline-flex h-[42px] items-center justify-center rounded-[4px] bg-[#FEC80B] px-7 fira text-[14px] font-medium text-black transition hover:bg-[#f0bc00]"
                      >
                        {t('readMore')}
                      </Link>

                      <button
                        type="button"
                        onClick={(e) => handleQuoteClick(e, item)}
                        className="bg-transparent border-0 p-0 text-[14px] text-gray-400 transition hover:text-black"
                      >
                        {t('getQuote')}
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      <QuoteModal
        isOpen={Boolean(quoteProduct)}
        onClose={() => setQuoteProduct(null)}
        productName={getProductName(t, quoteProduct)}
      />
    </section>
  );
};

export default RecommendedProducts;
