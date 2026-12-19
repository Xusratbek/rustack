import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import categories from '../../data/categories.js'

const customTitles = {
  'Adr-category-trucks': 'ADR / EXII category trucks',
}

const getTitle = (item) =>
  customTitles[item.slug] || item.title.replace(/-/g, ' ')

const Catalog = () => {
  const { t } = useTranslation();
  const items = Object.values(categories[0])

  return (
    <section className="container py-6 md:py-10 max-sm:px-4 px-4 xl:px-0">
      <div className="grid  grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 md:gap-6 lg:grid-cols-4 lg:gap-[38px]">
        {items.map((item) => (
          <Link
            key={item.slug}
            to={`/catalog/${item.slug}`}
            className="group flex aspect-[16/9.5] flex-col overflow-hidden rounded-md border border-gray-100 bg-white px-3 pt-4
                       shadow-[0_2px_14px_rgba(0,0,0,0.04)] transition-all duration-200
                       sm:aspect-square sm:pt-5 md:aspect-[9/10] lg:aspect-[480/540]
                       hover:border-yellow-400 hover:shadow-[0_0_14px_rgba(250,204,21,0.45)]"
          >
            <h3 className="fira text-lg font-normal leading-tight text-black sm:text-xl lg:text-[22px] xl:text-[24px]">
              {t(`cat_${item.slug}`, { defaultValue: getTitle(item) })}
            </h3>
            <p className="mt-1 text-sm text-gray-400 sm:text-base">
              {item.trak.length} {item.trak.length === 1 ? t('model') : t('models')}
            </p>

            <div className="flex min-h-0 flex-1 items-end justify-center pb-3 sm:pb-5 lg:pb-6">
              <img
                src={item.img}
                alt={getTitle(item)}
                className="max-h-full w-full object-contain"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Catalog