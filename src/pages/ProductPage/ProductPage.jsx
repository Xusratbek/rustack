import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  findProductBySlug,
  findProductBySlugs,
  formatProductPrice,
} from '../../data/recommendedProducts.js';
import RecommendedProducts from '../../components/RecommendedProducts/RecommendedProducts.jsx';
import QuoteModal from '../../components/Modal/QuoteModal.jsx';
import {
  getProductName,
  getProductTitle,
  getSpecValue,
} from '../../utils/i18nHelpers.js';

const ProductPage = () => {
  const { t } = useTranslation();
  const { slug, productSlug } = useParams();
  const [addedToCart, setAddedToCart] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const match =
    findProductBySlugs(slug, productSlug) || findProductBySlug(productSlug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setAddedToCart(false);
  }, [slug, productSlug]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!match) {
    return (
      <section className="container max-sm:px-4 px-4 xl:px-0 py-16 text-center">
        <h1 className="fira mb-4 text-3xl font-bold text-black">
          {t('productNotFound')}
        </h1>
        <p className="mb-6 text-gray-500">
          {t('productNotFoundText')}
        </p>
        <Link
          to="/catalog"
          className="inline-flex items-center justify-center rounded-md bg-[#FEC80B] px-6 py-3 fira font-medium text-black transition hover:bg-[#f0bc00]"
        >
          {t('backToCatalog')}
        </Link>
      </section>
    );
  }

  const { product } = match;
  const localizedName = getProductName(t, product);
  const localizedTitle = getProductTitle(t, product);
  const specLabel = (rawLabel) => t(`spec_${rawLabel}`, { defaultValue: rawLabel });
  const rawPrice = formatProductPrice(product);
  const displayPrice = rawPrice === 'Price upon request' ? t('priceUponRequest') : rawPrice;

  const summarySpecs = [
    { label: product.base_chasses || 'Base chassis', value: product.base_chassis },
    { label: product.engine_text || 'Engine', value: product.engine },
    { label: product.gearbox_text || 'Transmission', value: product.gearbox },
    {
      label: product.vehicle_length_text || 'Vehicle length, mm',
      value: product.vehicle_length,
    },
    {
      label: product.vehicle_width_text || 'Vehicle width, mm',
      value: product.vehicle_width,
    },
    {
      label: product.vehicle_height_text || 'Vehicle height, mm',
      value: product.vehicle_height,
    },
    { label: product.wheelbase_text || 'Wheelbase, mm', value: product.wheelbase },
    {
      label: product.platform_length_text || 'Platform length, m',
      value: product.platform_length,
    },
    {
      label: product.groos_weight_text || 'Gross weight, kg',
      value: product.groos_weight,
    },
    {
      label: product.curb_weight_text || 'Curb weight, kg',
      value: product.curb_weight,
    },
    {
      label: product.payload_capacity_text || 'Payload capacity, kg',
      value: product.payload_capacity,
    },
    {
      label: product.van_volume_text || 'Van volume, m3',
      value: product.van_volume,
    },
  ].filter((row) => row.value !== undefined && row.value !== null && row.value !== '');

  const specRows = [
    {
      label: product.base_chasses || 'Base chassis',
      value: product.bases_chasis || product.base_chassis,
    },
    {
      label: product.engine_text || 'Engine',
      value: product.engine,
    },
    {
      label: product.gearbox_text || 'Transmission',
      value: product.gearbox_text_description || product.gearbox,
    },
    {
      label: product.wheelbase_text || 'Wheelbase, mm',
      value: product.wheelbase,
    },
    {
      label: product.superstructure || 'Superstructure overall dimensions, mm',
      value: product.superstructure_text,
    },
    {
      label: product.platform_base || 'Platform base',
      value: product.platform_base_text,
    },
    {
      label: product.floor || 'Floor',
      value: product.floor_text,
    },
    {
      label: product.side_boards || 'Platform sides',
      value: product.side_boards_text,
    },
    {
      label: product.front_wall || 'Front wall',
      value: product.front_wall_text,
    },
    {
      label: product.frame || 'Frame',
      value: product.frame_text,
    },
    {
      label: product.rear_doors || 'Rear doors',
      value: product.rear_doors_text,
    },
    {
      label: product.tarp || 'Tarpaulin / Curtain',
      value: product.tarp_text,
    },
    {
      label: product.equipment || 'Other equipment',
      value: product.equipment_text,
    },
  ].filter((row) => row.value !== undefined && row.value !== null && row.value !== '');

  return (
    <div className="bg-white">
      {/* Hero section */}
      <section className="container max-sm:px-4 px-4 xl:px-0 pt-4 pb-12 md:pb-16">
        <h1 className="fira mb-6 md:mb-8 text-2xl sm:text-3xl lg:text-[34px] font-bold uppercase leading-tight text-black">
          {localizedName}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Product Image */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[12px] bg-gray-100">
              <img
                src={product.img}
                alt={localizedName}
                className="h-[280px] sm:h-[420px] lg:h-[520px] w-full object-cover"
              />
            </div>
          </div>

          {/* Right: Price, actions & summary specs */}
          <div className="lg:col-span-5">
            <h2 className="fira mb-5 text-2xl sm:text-[30px] font-bold leading-tight text-black">
              {displayPrice}
            </h2>

            <div className="mb-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setAddedToCart((prev) => !prev)}
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[6px] bg-[#FEC80B] px-7 fira text-[15px] font-medium text-black transition hover:bg-[#f0bc00]"
              >
                {addedToCart && <Check size={17} strokeWidth={2.5} />}
                <span>{addedToCart ? t('addedToCart') : t('addToCart')}</span>
              </button>

              <button
                type="button"
                onClick={() => setQuoteOpen(true)}
                className="inline-flex h-[46px] items-center justify-center rounded-[6px] border border-[#d9d9d9] bg-white px-7 fira text-[15px] font-normal text-black transition hover:border-black"
              >
                {t('getQuote')}
              </button>
            </div>

            {summarySpecs.length > 0 && (
              <dl className="flex flex-col divide-y divide-transparent">
                {summarySpecs.map((spec, idx) => (
                  <div
                    key={`${spec.label}-${idx}`}
                    className="flex items-start justify-between gap-4 py-1.5 text-[14px] sm:text-[15px]"
                  >
                    <dt className="text-gray-700 shrink-0">{specLabel(spec.label)}</dt>
                    <dd className="text-right font-normal text-black break-words">
                      {getSpecValue(t, spec.value)}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </section>

      {/* Specifications Table */}
      {specRows.length > 0 && (
        <section className="container max-sm:px-4 px-4 xl:px-0 py-10 md:py-14">
          <h2 className="fira mb-6 md:mb-8 text-2xl sm:text-3xl md:text-4xl font-bold text-black">
            {t('specifications')}
          </h2>

          <div className="overflow-hidden rounded-[8px] border border-[#e5e7eb] bg-white">
            <div className="bg-[#FEC80B] px-6 py-4 text-center">
              <h3 className="fira text-base sm:text-lg font-semibold text-black">
                {localizedTitle}
              </h3>
            </div>

            <div className="divide-y divide-[#e5e7eb]">
              {specRows.map((row, idx) => (
                <div
                  key={`${row.label}-${idx}`}
                  className="grid grid-cols-1 sm:grid-cols-2"
                >
                  <div className="px-6 py-4 sm:py-5 text-[14px] sm:text-[15px] font-medium sm:font-normal text-black bg-gray-50 sm:bg-white sm:border-r border-[#e5e7eb] flex items-center">
                    {specLabel(row.label)}
                  </div>
                  <div className="px-6 py-4 sm:py-5 text-[14px] sm:text-[15px] leading-relaxed text-black sm:text-center flex items-center sm:justify-center">
                    {getSpecValue(t, row.value)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recommended Products Carousel */}
      <RecommendedProducts
        title={t('recommendedProducts')}
        excludeSlug={product.slug}
        bgClass="bg-white"
      />

      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        productName={localizedName}
      />

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-black shadow-md transition hover:bg-[#FEC80B] hover:border-[#FEC80B]"
        >
          <ArrowUp size={20} strokeWidth={1.8} />
        </button>
      )}
    </div>
  );
};

export default ProductPage;
