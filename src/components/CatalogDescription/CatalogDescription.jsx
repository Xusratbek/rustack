import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import data from '../../data/categories.js';
import QuoteModal from '../Modal/QuoteModal.jsx';
import {
  getFilterLabel,
  getFilterOption,
  getProductName,
} from '../../utils/i18nHelpers.js';
import {
  List,
  LayoutGrid,
  ShoppingCart,
  Search,
  Heart,
  Check,
  Download,
  SlidersHorizontal,
  RotateCcw,
  X,
} from 'lucide-react';

const categoryList = data?.[0] ? Object.values(data[0]) : [];

const sortItems = [
  { key: 'popularity', labelKey: 'sortPopularity' },
  { key: 'newest', labelKey: 'sortNewest' },
  { key: 'in_stock', labelKey: 'sortInStock' },
  { key: 'price_asc', labelKey: 'sortPriceAsc' },
  { key: 'brand', labelKey: 'sortBrand' },
];

const getBrandName = (model) => {
  const knownBrands = [
    'KAMAZ', 'MAZ', 'GAZ', 'JAC', 'DAEWOO', 'FOTON',
    'DONG FENG', 'DONGFENG', 'FAW', 'SHACMAN', 'ISUZU',
    'KOMPAS', 'PALFINGER', 'URAL', 'SOLLERS', 'Valday',
  ];
  const text = `${model.name || ''} ${model.base_chassis || ''}`.toUpperCase();
  const found = knownBrands.find((b) => text.includes(b.toUpperCase()));
  return found || model.base_chassis?.split(' ')[0] || '—';
};

const formatPrice = (model) => {
  if (typeof model.price === 'number') {
    return `${model.price.toLocaleString('ru-RU')} ${model.currency || ''}`.trim();
  }
  return model.price || 'Price upon request';
};

const hiddenInputStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '1px',
  height: '1px',
  padding: 0,
  margin: 0,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
  border: 0,
  opacity: 0,
  pointerEvents: 'none',
  appearance: 'none',
  WebkitAppearance: 'none',
};

const CatalogPage = () => {
  const { t } = useTranslation();
  const [selectMenu, setSelectMenu] = useState('tab1');
  const [selectedFilters, setSelectedFilters] = useState({});
  const [appliedFilters, setAppliedFilters] = useState({});
  const [brandSearch, setBrandSearch] = useState('');
  const [sortBy, setSortBy] = useState('brand');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [quoteProduct, setQuoteProduct] = useState(null);
  const sortRef = useRef(null);
  const resultsRef = useRef(null);
  const { slug } = useParams();

  const category = categoryList.find((item) => item.slug === slug);
  const models = category?.trak || [];
  const filters = category?.filters || [];

  useEffect(() => {
    setSelectedFilters({});
    setAppliedFilters({});
    setBrandSearch('');
    setSortBy('brand');
    setIsSortOpen(false);
  }, [slug]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsSortOpen(false);
        setIsFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFilterOpen]);

  // Faqat Show products bosilganda yangilanadigan appliedFilters bo'yicha filtrlanadi
  const filteredModels = useMemo(() => {
    return models.filter((model) => {
      return Object.entries(appliedFilters).every(([filterKey, selectedValues]) => {
        if (!selectedValues || selectedValues.length === 0) return true;

        if (filterKey === 'Brand') {
          const searchableText = `${model.name || ''} ${model.base_chassis || ''} ${model.title || ''}`
            .toLowerCase()
            .replace(/\s+/g, '');
          return selectedValues.some((brand) =>
            searchableText.includes(String(brand).toLowerCase().replace(/\s+/g, ''))
          );
        }

        if (filterKey === 'Gross weight, tons') {
          const weightKg = Number(model.groos_weight);
          if (isNaN(weightKg)) return false;

          return selectedValues.some((opt) => {
            if (opt === 'up to 5.5') return weightKg <= 5500;
            if (opt === 'up to 12') return weightKg <= 12000;
            if (opt === 'up to 20') return weightKg <= 20000;
            if (opt === 'over 20') return weightKg > 20000;
            return false;
          });
        }

        if (filterKey === 'Platform length, m') {
          const lengthMm = Number(model.platform_length);
          if (isNaN(lengthMm)) return false;

          return selectedValues.some((opt) => {
            const optStr = String(opt);
            if (optStr.includes('...')) {
              const [min, max] = optStr.split('...').map(Number);
              const lengthM = lengthMm / 1000;
              return lengthM >= min && lengthM <= max;
            }
            const optNum = Number(opt);
            const targetMm = optNum < 100 ? optNum * 1000 : optNum;
            return lengthMm === targetMm;
          });
        }

        const fullText = JSON.stringify(model).toLowerCase();
        return selectedValues.some((val) =>
          fullText.includes(String(val).toLowerCase())
        );
      });
    });
  }, [models, appliedFilters]);

  const sortedModels = useMemo(() => {
    const list = [...filteredModels];

    if (sortBy === 'popularity') {
      list.sort((a, b) => (Number(b.popularity) || 0) - (Number(a.popularity) || 0));
    } else if (sortBy === 'newest') {
      list.sort((a, b) => {
        const aDate = a.created_at || a.date ? new Date(a.created_at || a.date).getTime() : NaN;
        const bDate = b.created_at || b.date ? new Date(b.created_at || b.date).getTime() : NaN;
        if (!isNaN(aDate) && !isNaN(bDate)) {
          return bDate - aDate;
        }
        return (Number(b.id) || 0) - (Number(a.id) || 0);
      });
    } else if (sortBy === 'in_stock') {
      list.sort((a, b) => (b.in_stock ? 1 : 0) - (a.in_stock ? 1 : 0));
    } else if (sortBy === 'price_asc') {
      list.sort((a, b) => {
        const aNum = typeof a.price === 'number' ? a.price : Infinity;
        const bNum = typeof b.price === 'number' ? b.price : Infinity;
        return aNum - bNum;
      });
    } else if (sortBy === 'brand') {
      list.sort((a, b) => getBrandName(a).localeCompare(getBrandName(b)));
    }

    return list;
  }, [filteredModels, sortBy]);

  if (!category) {
    return (
      <section className="container px-4 xl:px-0 py-10">
        <p className="text-gray-500">{t('categoryNotFound')}</p>
      </section>
    );
  }

  const handleFilterChange = (filterKey, option) => {
    setSelectedFilters((prev) => {
      const currentValues = prev[filterKey] || [];
      const exists = currentValues.includes(option);
      const updatedValues = exists
        ? currentValues.filter((val) => val !== option)
        : [...currentValues, option];

      if (updatedValues.length === 0) {
        const { [filterKey]: _, ...rest } = prev;
        return rest;
      }

      return { ...prev, [filterKey]: updatedValues };
    });
  };

  const handleResetFilters = () => {
    setSelectedFilters({});
    setAppliedFilters({});
    setBrandSearch('');
  };

  const toggleFavorite = (favKey) => {
    setFavorites((prev) =>
      prev.includes(favKey)
        ? prev.filter((item) => item !== favKey)
        : [...prev, favKey]
    );
  };

  const handleShowProducts = () => {
    setAppliedFilters({ ...selectedFilters });
    setIsFilterOpen(false);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentSortKey =
    sortItems.find((item) => item.key === sortBy)?.labelKey || 'sortBrand';
  const currentSortLabel = t(currentSortKey);
  const displayPrice = (model) => {
    const raw = formatPrice(model);
    return raw === 'Price upon request' ? t('priceUponRequest') : raw;
  };
  const translateFilterLabel = (key) => getFilterLabel(t, key);
  const hasActiveFilters =
    Object.keys(selectedFilters).length > 0 ||
    Object.keys(appliedFilters).length > 0;
  const activeFilterCount = Object.values(selectedFilters).reduce(
    (sum, vals) => sum + (vals?.length || 0),
    0
  );

  const renderFilterFields = () =>
    filters.map((filter, idx) => {
      if (!filter.options || filter.options.length === 0) return null;

      const isBrandFilter = !filter.label;
      const filterKey = filter.label || 'Brand';

      const visibleOptions = isBrandFilter
        ? filter.options.filter((opt) =>
            String(opt).toLowerCase().includes(brandSearch.toLowerCase())
          )
        : filter.options;

      return (
        <div
          key={idx}
          className="mb-8 last:mb-6 w-full text-left"
          style={{ marginLeft: 0, paddingLeft: 0 }}
        >
          <h3 className="fira font-bold text-[17px] text-black mb-4 text-left leading-tight">
            {translateFilterLabel(filterKey)}
          </h3>

          {isBrandFilter && (
            <div className="relative mb-5 w-full">
              <input
                type="text"
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                placeholder={t('find')}
                className="w-full box-border border border-[#bdbdbd] rounded-[4px] px-3.5 py-2.5 pr-10 text-[15px] text-black placeholder:text-[#999999] outline-none focus:border-black transition"
              />
              <Search
                size={20}
                strokeWidth={1.6}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-black pointer-events-none"
              />
            </div>
          )}

          <div
            className="flex flex-col items-start gap-3 w-full"
            style={{ margin: 0, padding: 0 }}
          >
            {visibleOptions.map((option) => {
              const isChecked = (selectedFilters[filterKey] || []).includes(option);

              return (
                <label
                  key={option}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',
                    gap: '12px',
                    width: '100%',
                    margin: 0,
                    padding: 0,
                    textAlign: 'left',
                  }}
                  className="cursor-pointer select-none text-[15px] leading-[22px] text-black hover:text-gray-700"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleFilterChange(filterKey, option)}
                    style={hiddenInputStyle}
                    className="peer"
                  />
                  <span
                    style={{ margin: 0, padding: 0 }}
                    className={`w-[22px] h-[22px] shrink-0 box-border rounded-[3px] border flex items-center justify-center transition peer-focus-visible:ring-2 peer-focus-visible:ring-[#fec80b] peer-focus-visible:ring-offset-1 ${
                      isChecked
                        ? 'bg-[#fec80b] border-[#fec80b]'
                        : 'bg-white border-[#bdbdbd]'
                    }`}
                  >
                    {isChecked && (
                      <Check size={14} strokeWidth={2.8} className="text-black" />
                    )}
                  </span>
                  <span
                    style={{ margin: 0, padding: 0 }}
                    className="flex-1 min-w-0 text-left break-words"
                  >
                    {getFilterOption(t, option)}
                  </span>
                </label>
              );
            })}

            {visibleOptions.length === 0 && (
              <p className="text-xs text-gray-400">{t('noMatchesFound')}</p>
            )}
          </div>
        </div>
      );
    });

  return (
    <section className="container px-4 xl:px-0 py-6">
      {/* Yuqori qism: Sarlavha va Sort */}
      <div className="mb-6 flex flex-col gap-4 lg:mb-8 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-baseline gap-3 sm:gap-6">
          <h1 className="fira text-2xl sm:text-3xl md:text-4xl font-bold mt-2">
            {t(`cat_${category.slug}`, { defaultValue: category.title })}
          </h1>
          <p className="text-gray-400 mt-1">
            {sortedModels.length} {sortedModels.length === 1 ? t('model') : t('models')}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end sm:gap-8 lg:gap-16">
          {/* Planshet va mobil uchun Filter tugmasi */}
          <button
            type="button"
            onClick={() => setIsFilterOpen(true)}
            aria-label={t('filters')}
            aria-expanded={isFilterOpen}
            className="flex lg:hidden items-center gap-3 bg-transparent border-0 p-0 cursor-pointer group"
          >
            <span className="relative flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[4px] bg-[#fec80b] text-black transition group-hover:bg-[#f0bc00]">
              <SlidersHorizontal size={20} strokeWidth={2} />
              {activeFilterCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-black px-1 text-[11px] font-semibold text-white">
                  {activeFilterCount}
                </span>
              )}
            </span>
            <span className="fira text-[16px] font-medium text-black">
              {t('filter')}
            </span>
          </button>

          <div className="flex items-center gap-4 sm:gap-6 lg:gap-12">
          <div ref={sortRef} className="relative flex gap-2 items-center">
            <p className="text-gray-400">{t('sortBy')}</p>
            <button
              type="button"
              onClick={() => setIsSortOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={isSortOpen}
              className="text-black hover:text-gray-600 font-semibold cursor-pointer bg-transparent border-0 p-0 transition"
            >
              {currentSortLabel}
            </button>

            {isSortOpen && (
              <ul
                role="menu"
                aria-label="Sort options"
                className="absolute right-0 top-full mt-2 z-50 w-[200px] bg-white border border-[#bdbdbd] rounded-[8px] overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.08)] divide-y divide-[#e5e7eb] m-0 p-0 list-none"
              >
                {sortItems.map((item) => {
                  const isActive = sortBy === item.key;

                  return (
                    <li key={item.key} role="none">
                      <button
                        type="button"
                        role="menuitemradio"
                        aria-checked={isActive}
                        onClick={() => {
                          setSortBy(item.key);
                          setIsSortOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-[15px] font-semibold transition cursor-pointer bg-transparent border-0 ${
                          isActive
                            ? 'text-black bg-gray-100'
                            : 'text-black hover:bg-gray-50'
                        }`}
                      >
                        {t(item.labelKey)}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="flex items-center gap-2 text-[#a1a1a1]">
            <button
              type="button"
              onClick={() => setSelectMenu('tab2')}
              className={`w-[32px] h-[32px] flex items-center justify-center rounded-full transition cursor-pointer ${
                selectMenu === 'tab2'
                  ? 'bg-[#fec80b] text-black'
                  : 'bg-transparent text-[#a1a1a1] hover:text-black'
              }`}
              aria-label="List view"
            >
              <List size={20} strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => setSelectMenu('tab1')}
              className={`w-[32px] h-[32px] flex items-center justify-center rounded-full transition cursor-pointer ${
                selectMenu === 'tab1'
                  ? 'bg-[#fec80b] text-black'
                  : 'bg-transparent text-[#a1a1a1] hover:text-black'
              }`}
              aria-label="Grid view"
            >
              <LayoutGrid size={19} fill="currentColor" stroke="currentColor" />
            </button>
          </div>
          </div>
        </div>
      </div>

      {/* Asosiy kontent: Chap sidebar (desktop) + O'ng tomonda mahsulotlar */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* DESKTOP SIDEBAR */}
        <aside className="hidden lg:block w-[290px] shrink-0 bg-white rounded-[4px] px-6 py-7 shadow-[0_4px_24px_rgba(0,0,0,0.06)] text-left">
          {renderFilterFields()}

          <div className="pt-1 flex flex-col gap-2 w-full">
            <button
              type="button"
              onClick={handleShowProducts}
              className="w-full bg-[#fec80b] hover:bg-[#f0bc00] transition text-black fira font-normal text-[16px] py-3 rounded-[4px] cursor-pointer"
            >
              {t('showProducts')}
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="w-full text-xs text-gray-500 hover:text-black py-1.5 transition cursor-pointer"
              >
                {t('resetFilters')}
              </button>
            )}
          </div>
        </aside>

        {/* MAHSULOTLAR RO'YXATI */}
        <div ref={resultsRef} className="flex-1 w-full min-w-0">
          {sortedModels.length === 0 ? (
            <div className="py-12 text-center bg-white border border-dashed border-gray-200 rounded-md">
              <p className="text-gray-500 mb-3">
                {t('noModelsMatch')}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-sm bg-[#fec80b] px-4 py-2 rounded-sm font-medium cursor-pointer"
                >
                  {t('resetFilters')}
                </button>
              )}
            </div>
          ) : selectMenu === 'tab2' ? (
            /* LIST VIEW */
            <div className="flex flex-col gap-5">
              {sortedModels.map((model) => {
                const favKey = `${category.slug}-${model.id}`;
                const isFav = favorites.includes(favKey);
                const productUrl = `/catalog/${category.slug}/${model.slug}`;

                return (
                  <div
                    key={favKey}
                    className="group bg-white border border-gray-100 rounded-md p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition flex flex-col md:flex-row items-stretch gap-6"
                  >
                    <Link
                      to={productUrl}
                      className="relative block w-full md:w-[270px] h-[200px] shrink-0 overflow-hidden rounded-md bg-gray-100"
                    >
                      {model.img && (
                        <img
                          src={model.img}
                          alt={getProductName(t, model)}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleFavorite(favKey);
                        }}
                        aria-label="Add to favorites"
                        className="absolute top-3 right-3 text-gray-800 hover:text-red-500 transition cursor-pointer"
                      >
                        <Heart
                          size={20}
                          strokeWidth={1.8}
                          className={isFav ? 'fill-red-500 text-red-500' : ''}
                        />
                      </button>
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-center py-1">
                      <Link
                        to={productUrl}
                        className="fira text-[20px] font-medium text-gray-900 hover:text-gray-600 leading-snug mb-5 transition"
                      >
                        {getProductName(t, model)}
                      </Link>

                      <div className="flex flex-col gap-2.5 text-[13px]">
                        <div className="flex items-baseline justify-between">
                          <span className="text-gray-400 shrink-0">{t('brand')}</span>
                          <span className="flex-1 border-b border-dotted border-gray-300 mx-2" />
                          <span className="text-gray-600 font-medium shrink-0">
                            {getBrandName(model)}
                          </span>
                        </div>

                        {model.vehicle_length && (
                          <div className="flex items-baseline justify-between">
                            <span className="text-gray-400 shrink-0">
                              {t('vehicleDimensions')}
                            </span>
                            <span className="flex-1 border-b border-dotted border-gray-300 mx-2" />
                            <span className="text-gray-600 shrink-0">
                              {model.vehicle_length} x {model.vehicle_width} x {model.vehicle_height} {t('unit_mm')}
                            </span>
                          </div>
                        )}

                        {model.payload_capacity && (
                          <div className="flex items-baseline justify-between">
                            <span className="text-gray-400 shrink-0">
                              {t('loadCapacityKg')}
                            </span>
                            <span className="flex-1 border-b border-dotted border-gray-300 mx-2" />
                            <span className="text-gray-600 shrink-0">
                              {model.payload_capacity}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="w-full md:w-[210px] shrink-0 flex flex-col items-center justify-center gap-3 md:pl-4">
                      <h3 className="fira text-[20px] font-semibold text-gray-900 text-center">
                        {displayPrice(model)}
                      </h3>

                      <Link
                        to={productUrl}
                        className="w-full inline-flex items-center justify-center bg-[#fec80b] hover:bg-[#f0bc00] transition text-black fira font-medium text-[14px] py-2.5 rounded-[4px] cursor-pointer"
                      >
                        {t('readMore')}
                      </Link>

                      <button
                        type="button"
                        onClick={() => setQuoteProduct(model)}
                        className="text-[14px] text-gray-800 hover:text-black hover:underline transition bg-transparent border-0 cursor-pointer"
                      >
                        {t('getQuote')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* GRID VIEW (DEFAULT) */
            <div className="grid grid-cols-1 sm:grid-cols-2 min-[880px]:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-5 xl:gap-6">
              {sortedModels.map((model) => {
                const favKey = `${category.slug}-${model.id}`;
                const isFav = favorites.includes(favKey);
                const productUrl = `/catalog/${category.slug}/${model.slug}`;

                return (
                  <div
                    key={favKey}
                    className="group w-full h-full flex flex-col bg-white border border-[#ececec] rounded-[6px] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:border-gray-200 transition-all duration-200"
                  >
                    <Link
                      to={productUrl}
                      className="relative block w-full h-[230px] overflow-hidden bg-gray-100 shrink-0"
                    >
                      {model.img && (
                        <img
                          src={model.img}
                          alt={getProductName(t, model)}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleFavorite(favKey);
                        }}
                        aria-label="Add to favorites"
                        className="absolute top-3 right-3 text-gray-800 hover:text-red-500 transition cursor-pointer"
                      >
                        <Heart
                          size={20}
                          strokeWidth={1.8}
                          className={isFav ? 'fill-red-500 text-red-500' : ''}
                        />
                      </button>
                    </Link>

                    <div className="px-4 pt-4 pb-4 flex flex-col flex-1">
                      <Link
                        to={productUrl}
                        title={getProductName(t, model)}
                        className="fira text-[15px] leading-[1.35] text-gray-900 hover:text-gray-600 line-clamp-2 min-h-[41px] mb-2 transition"
                      >
                        {getProductName(t, model)}
                      </Link>

                      <h3 className="text-[19px] fira font-semibold text-black leading-tight mb-4">
                        {displayPrice(model)}
                      </h3>

                      <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 shrink-0">
                          <Link
                            to={productUrl}
                            className="inline-flex items-center justify-center h-[38px] px-4 fira text-[13px] font-medium text-black bg-[#fec80b] hover:bg-[#f0bc00] active:scale-[0.98] transition rounded-[4px] whitespace-nowrap cursor-pointer"
                          >
                            {t('readMore')}
                          </Link>
                          
                            <ShoppingCart size={22} strokeWidth={1.7} />
                          
                        </div>

                        <button
                          type="button"
                          onClick={() => setQuoteProduct(model)}
                          className="flex items-center gap-1 text-[13px] font-medium text-gray-500 hover:text-black whitespace-nowrap transition shrink-0 bg-transparent border-0 cursor-pointer"
                        >
                          <span>{t('getQuote')}</span>
                          <Download size={13} strokeWidth={1.8} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Planshet va mobil uchun chapdan ochiluvchi to'liq ekran Filter modali */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t('filters')}
        aria-hidden={!isFilterOpen}
        className={`fixed inset-0 z-[100] flex flex-col bg-white lg:hidden transition-transform duration-300 ease-out ${
          isFilterOpen ? 'translate-x-0 pointer-events-auto' : '-translate-x-full pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between bg-black px-5 py-4 text-white shrink-0">
          <h2 className="fira text-[20px] font-semibold leading-tight">
            {t('filters')}
          </h2>
          <button
            type="button"
            onClick={() => setIsFilterOpen(false)}
            aria-label={t('close')}
            className="flex h-9 w-9 items-center justify-center rounded-full text-white hover:bg-white/10 transition bg-transparent border-0 cursor-pointer"
          >
            <X size={22} strokeWidth={2} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 bg-white">
          <button
            type="button"
            onClick={handleResetFilters}
            className="mb-6 inline-flex items-center gap-2 bg-transparent border-0 p-0 text-[15px] text-gray-400 hover:text-black transition cursor-pointer"
          >
            <RotateCcw size={16} strokeWidth={1.8} />
            <span>{t('resetShort')}</span>
          </button>

          {renderFilterFields()}
        </div>

        <div className="shrink-0 border-t border-gray-100 bg-white px-5 py-4">
          <button
            type="button"
            onClick={handleShowProducts}
            className="w-full rounded-[4px] bg-[#fec80b] py-3.5 fira text-[16px] font-medium text-black transition hover:bg-[#f0bc00] cursor-pointer"
          >
            {t('showProducts')}
          </button>
        </div>
      </div>

      <QuoteModal
        isOpen={Boolean(quoteProduct)}
        onClose={() => setQuoteProduct(null)}
        productName={quoteProduct ? getProductName(t, quoteProduct) : ''}
      />
    </section>
  );
};

export default CatalogPage;