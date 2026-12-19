import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import left from '../../assets/images/left.svg';
import right from '../../assets/images/right.svg';
import { findNewsBySlug, getMoreNews } from '../../data/newsData.js';
import { getNewsTitle } from '../../utils/i18nHelpers.js';

const NewsDetail = () => {
  const { t } = useTranslation();
  const { slug } = useParams();
  const navigate = useNavigate();
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  const article = findNewsBySlug(slug);
  const moreNews = getMoreNews(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!article) {
    return (
      <section className="bg-[#F9F9F9] py-16">
        <div className="container max-sm:px-4 px-4 xl:px-0 text-center">
          <h1 className="fira mb-4 text-3xl font-bold text-black">
            {t('newsNotFound')}
          </h1>
          <p className="mb-6 text-gray-500">
            {t('newsNotFoundText')}
          </p>
          <Link
            to="/news"
            className="inline-flex items-center justify-center rounded-md bg-[#FEC80B] px-6 py-3 fira font-medium text-black transition hover:bg-[#f0bc00]"
          >
            {t('allNews')}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-[#F9F9F9]">
      {/* Article section */}
      <article className="container max-sm:px-4 px-4 xl:px-0 pt-6 pb-12 md:pb-16">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-5 inline-flex items-center gap-2 bg-transparent border-0 p-0 text-[15px] text-gray-500 transition hover:text-black"
        >
          <ArrowLeft size={16} strokeWidth={1.7} />
          <span>{t('back')}</span>
        </button>

        <h1 className="fira mb-3 text-2xl sm:text-3xl lg:text-[34px] font-bold leading-tight text-black">
          {getNewsTitle(t, article)}
        </h1>

        <time className="mb-8 block text-[14px] text-gray-900">
          {article.date}
        </time>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5 text-[15px] sm:text-[16px] leading-[1.6] text-[#1f1f1f]">
            {(article.content && article.content.length > 0
              ? article.content
              : [article.summary]
            ).map((block, index) => {
              if (typeof block === 'string') {
                return (
                  <p key={index} className="whitespace-pre-line">
                    {block}
                  </p>
                );
              }

              if (block.type === 'heading') {
                return (
                  <h3 key={index} className="pt-2 font-bold text-black">
                    {block.text}
                  </h3>
                );
              }

              if (block.type === 'bold') {
                return (
                  <p key={index} className="font-bold text-black">
                    {block.text}
                  </p>
                );
              }

              if (block.type === 'italic') {
                return (
                  <p key={index} className="italic">
                    {block.text}
                  </p>
                );
              }

              if (block.type === 'quote') {
                return (
                  <blockquote key={index} className="space-y-1 italic text-[#e06a1b]">
                    {block.title && (
                      <p className="font-bold">{block.title}</p>
                    )}
                    <p>{block.text}</p>
                  </blockquote>
                );
              }

              if (block.type === 'image') {
                return (
                  <div key={index} className="overflow-hidden rounded-[8px] bg-gray-100">
                    <img
                      src={block.src}
                      alt={block.alt || getNewsTitle(t, article)}
                      className="w-full max-w-[440px] object-cover"
                    />
                  </div>
                );
              }

              if (block.type === 'list') {
                return (
                  <div key={index} className="space-y-1.5">
                    {block.title && (
                      <h3 className="font-bold text-black">{block.title}</h3>
                    )}
                    {block.subtitle && (
                      <p className="text-[#1f1f1f]">{block.subtitle}</p>
                    )}
                    <ul className="list-disc pl-5 space-y-1">
                      {block.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                );
              }

              if (block.type === 'rich') {
                return (
                  <p key={index} className="whitespace-pre-line">
                    {block.parts.map((part, i) => {
                      if (typeof part === 'string') return part;
                      if (part.bold) {
                        return (
                          <strong key={i} className="font-bold text-black">
                            {part.bold}
                          </strong>
                        );
                      }
                      if (part.boldItalic) {
                        return (
                          <strong key={i} className="font-bold italic text-black">
                            {part.boldItalic}
                          </strong>
                        );
                      }
                      if (part.italic) {
                        return (
                          <em key={i} className="italic">
                            {part.italic}
                          </em>
                        );
                      }
                      if (part.to) {
                        return (
                          <Link
                            key={i}
                            to={part.to}
                            className="text-[#3b4cca] hover:underline"
                          >
                            {part.link}
                          </Link>
                        );
                      }
                      if (part.href) {
                        return (
                          <a
                            key={i}
                            href={part.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#1a0dab] hover:underline"
                          >
                            {part.link}
                          </a>
                        );
                      }
                      return null;
                    })}
                  </p>
                );
              }

              return null;
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[12px] bg-gray-100">
              <img
                src={article.img}
                alt={getNewsTitle(t, article)}
                className="h-[260px] sm:h-[380px] lg:h-[440px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </article>

      {/* More news section */}
      {moreNews.length > 0 && (
        <section className="container max-sm:px-4 px-4 xl:px-0 pt-4 pb-14 md:pb-20">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="fira text-2xl sm:text-3xl font-bold text-black">
              {t('moreNews')}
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
            key={slug}
            loop={moreNews.length > 4}
            slidesPerView={4}
            spaceBetween={20}
            modules={[Navigation]}
            navigation={{
              prevEl,
              nextEl,
            }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 14 },
              600: { slidesPerView: 2, spaceBetween: 16 },
              920: { slidesPerView: 3, spaceBetween: 18 },
              1200: { slidesPerView: 4, spaceBetween: 20 },
            }}
            className="!h-auto"
          >
            {moreNews.map((item) => (
              <SwiperSlide key={item.id} className="!h-auto">
                <Link
                  to={`/news/${item.slug}`}
                  className="group flex h-full flex-col rounded-[12px] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition hover:shadow-[0_8px_24px_rgba(0,0,0,0.07)]"
                >
                  <time className="mb-2 text-[13px] text-gray-900">
                    {item.date}
                  </time>

                  <h3
                    title={getNewsTitle(t, item)}
                    className="fira mb-6 line-clamp-2 min-h-[44px] text-[16px] font-bold leading-[1.35] text-black transition group-hover:text-gray-700"
                  >
                    {getNewsTitle(t, item)}
                  </h3>

                  <span className="mt-auto inline-flex items-center gap-3 text-[15px] text-gray-400 transition group-hover:text-black">
                    <span>{t('readMore')}</span>
                    <ArrowRight size={18} strokeWidth={1.5} />
                  </span>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
      )}
    </div>
  );
};

export default NewsDetail;
