import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import newsData from '../../data/newsData.js';
import { getNewsTitle } from '../../utils/i18nHelpers.js';

const ITEMS_PER_BATCH = 8;

const NewsPage = () => {
  const { t } = useTranslation();
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [startPage, setStartPage] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef(null);

  const featuredNews = newsData.slice(0, 6);
  const activeFeatured = featuredNews[activeSlideIndex] || featuredNews[0];

  const totalPages = Math.ceil(newsData.length / ITEMS_PER_BATCH);
  const startIndex = (startPage - 1) * ITEMS_PER_BATCH;
  const endIndex = Math.min(currentPage * ITEMS_PER_BATCH, newsData.length);
  const visibleNews = newsData.slice(startIndex, endIndex);
  const hasMore = endIndex < newsData.length;

  const handleShowMore = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handlePageChange = (page) => {
    if (
      page < 1 ||
      page > totalPages ||
      (page === currentPage && startPage === currentPage)
    ) {
      return;
    }
    setStartPage(page);
    setCurrentPage(page);
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white pb-16">
      {/* Page Title & Featured News Slider */}
      <section className="container max-sm:px-4 px-4 xl:px-0 pt-2 pb-12 md:pb-16">
        <h1 className="fira mb-6 md:mb-8 text-3xl sm:text-4xl font-bold text-black">
          {t('rustrakNews')}
        </h1>

        {activeFeatured && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-6">
              <Swiper
                modules={[Pagination, Autoplay]}
                slidesPerView={1}
                loop={featuredNews.length > 1}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                onSlideChange={(swiper) =>
                  setActiveSlideIndex(swiper.realIndex)
                }
                className="!h-[260px] sm:!h-[340px] lg:!h-[390px] overflow-hidden rounded-[12px] bg-gray-100"
              >
                {featuredNews.map((item) => (
                  <SwiperSlide key={item.id}>
                    <Link
                      to={`/news/${item.slug}`}
                      className="block h-full w-full"
                    >
                      <img
                        src={item.img}
                        alt={getNewsTitle(t, item)}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="lg:col-span-6 pt-1 lg:pt-4 flex flex-col items-start">
              <time className="mb-2 text-[14px] text-black">
                {activeFeatured.date}
              </time>

              <Link
                to={`/news/${activeFeatured.slug}`}
                className="fira mb-8 lg:mb-12 text-xl sm:text-2xl lg:text-[26px] font-bold leading-snug text-black transition hover:text-gray-700"
              >
                {getNewsTitle(t, activeFeatured)}
              </Link>

              <Link
                to={`/news/${activeFeatured.slug}`}
                className="inline-flex items-center gap-3 text-[15px] text-gray-400 transition hover:text-black"
              >
                <span>{t('readMore')}</span>
                <ArrowRight size={18} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* News Grid */}
      <section
        ref={gridRef}
        className="container max-sm:px-4 px-4 xl:px-0 pt-2 scroll-mt-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {visibleNews.map((item) => {
            const newsUrl = `/news/${item.slug}`;

            return (
              <article key={item.id} className="group flex h-full flex-col">
                <Link
                  to={newsUrl}
                  className="block h-[200px] w-full overflow-hidden rounded-[10px] bg-gray-100"
                >
                  <img
                    src={item.img}
                    alt={getNewsTitle(t, item)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col pt-4">
                  <time className="mb-2 text-[13px] text-black">
                    {item.date}
                  </time>

                  <Link
                    to={newsUrl}
                    title={getNewsTitle(t, item)}
                    className="fira mb-5 line-clamp-3 min-h-[64px] text-[16px] font-bold leading-[1.35] text-black transition hover:text-gray-600"
                  >
                    {getNewsTitle(t, item)}
                  </Link>

                  <Link
                    to={newsUrl}
                    className="mt-auto inline-flex items-center gap-3 self-start text-[15px] text-gray-400 transition hover:text-black"
                  >
                    <span>{t('readMore')}</span>
                    <ArrowRight size={18} strokeWidth={1.5} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Show more button */}
        {hasMore && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={handleShowMore}
              className="h-[52px] min-w-[180px] rounded-[6px] bg-[#FEC80B] px-10 fira text-[16px] font-medium text-black transition hover:bg-[#f0bc00] active:scale-[0.98]"
            >
              {t('showMore')}
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="News pagination"
            className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`inline-flex items-center gap-1.5 bg-transparent border-0 px-2 py-1 fira text-[15px] font-medium transition ${
                currentPage === 1
                  ? 'cursor-not-allowed text-gray-300'
                  : 'text-black hover:text-gray-600'
              }`}
            >
              <ChevronLeft size={18} strokeWidth={1.8} />
              <span>{t('back')}</span>
            </button>

            <div className="flex items-center gap-1 sm:gap-2">
              {Array.from({ length: totalPages }, (_, idx) => {
                const page = idx + 1;
                const isActive = page === currentPage;

                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex h-[38px] w-[38px] items-center justify-center rounded-full fira text-[15px] font-semibold transition ${
                      isActive
                        ? 'bg-[#FEC80B] text-black'
                        : 'bg-transparent text-black hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`inline-flex items-center gap-1.5 bg-transparent border-0 px-2 py-1 fira text-[15px] font-medium transition ${
                currentPage === totalPages
                  ? 'cursor-not-allowed text-gray-300'
                  : 'text-black hover:text-gray-600'
              }`}
            >
              <span>{t('next')}</span>
              <ChevronRight size={18} strokeWidth={1.8} />
            </button>
          </nav>
        )}
      </section>
    </div>
  );
};

export default NewsPage;
