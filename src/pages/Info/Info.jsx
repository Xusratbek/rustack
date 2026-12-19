import React from 'react'
import { useTranslation } from 'react-i18next'

const Info = () => {
  const { t } = useTranslation();

  return (
    <section className='container px-4 xl:px-0 pb-10'>
        <h1 className='text-2xl sm:text-[32px] leading-[1.18] font-medium fira mb-5 sm:mb-[32px]'>{t("infoTitle")}</h1>

    </section>
  )
}

export default Info










