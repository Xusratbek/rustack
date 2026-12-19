import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import left from '../../assets/images/left.svg';
import right from '../../assets/images/right.svg';
import newsData from '../../data/newsData.js';
import { getNewsTitle } from '../../utils/i18nHelpers.js';

const News = () => {
  const { t } = useTranslation();
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="container max-sm:px-4 px-4 xl:px-0">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="fira text-2xl sm:text-3xl md:text-4xl font-bold text-black">
            {t('news')}
          </h2>

          <div className="flex gap-4 shrink-0">
            <button
              ref={setPrevEl}
              type="button"
              aria-label="Previous news"
              className="border hover:bg-[#FEC80B] transition-all duration-300 ease-in-out w-[39px] h-[39px] rounded-sm flex items-center justify-center border-[#000000]"
            >
              <img src={left} alt="left-btn" />
            </button>
            <button
              ref={setNextEl}
              type="button"
              aria-label="Next news"
              className="border hover:bg-[#FEC80B] transition-all duration-300 ease-in-out w-[39px] h-[39px] rounded-sm flex items-center justify-center border-[#000000]"
            >
              <img src={right} alt="right-btn" />
            </button>
          </div>
        </div>

        <Swiper
          loop={newsData.length > 4}
          slidesPerView={4}
          spaceBetween={24}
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
          {newsData.map((item) => {
            const newsUrl = `/news/${item.slug}`;

            return (
              <SwiperSlide key={item.id} className="!h-auto">
                <article className="group flex h-full flex-col">
                  <Link
                    to={newsUrl}
                    className="block h-[205px] w-full overflow-hidden rounded-[10px] bg-gray-100"
                  >
                    <img
                      src={item.img}
                      alt={getNewsTitle(t, item)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col pt-4">
                    <time className="mb-2 text-[14px] text-black">
                      {item.date}
                    </time>

                    <Link
                      to={newsUrl}
                      title={getNewsTitle(t, item)}
                      className="fira mb-5 line-clamp-3 min-h-[66px] text-[16px] font-bold leading-[1.35] text-black transition hover:text-gray-600"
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
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default News;
