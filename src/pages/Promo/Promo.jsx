import React from 'react'
import { useTranslation } from 'react-i18next'

const Promo = () => {
  const { t } = useTranslation();

  return (
    <section className='container px-4 xl:px-0 pb-10'>
        <h1 className='text-2xl sm:text-[32px] leading-[1.18] font-medium fira mb-5 sm:mb-[32px]'>{t("promoTitle")}</h1>
        <div className='mb-8 sm:mb-[40px]'>
            <h3 className='text-xl sm:text-[24px] leading-[1.2] fira font-medium my-[10px]'>{t("promoCompanyName")}</h3>
            <a target="_blank" className='underline text-base sm:text-[18px] leading-[1.5] fira break-words' href="https://rtrf.ru/upload/iblock/dc7/05zscdtqwo09vw8ebd2dob3xwxa9c9wt.pdf">{t("promoMainLink")}</a>
        </div>
        <div className='flex flex-col mb-8 sm:mb-[40px]'>
            <h3 className='text-xl sm:text-[24px] leading-[1.2] my-[10px] font-medium fira '>{t("promoFuelTitle")}</h3>
            <a target="_blank" className='underline text-base sm:text-[18px] leading-[1.5] fira break-words' href="https://rtrf.ru/upload/iblock/a33/aq4p9vkztmdcuz4h0knxnjbyps1hm5mx.pdf">{t("promoGazNext")}</a>
            <a target="_blank" className='underline text-base sm:text-[18px] leading-[1.5] fira break-words' href="https://rtrf.ru/upload/iblock/58c/kw4j96cw2tg7ydn92e81s7a9yrdpqc8s.pdf">{t("promoGaz")}</a>
            <a target="_blank" className='underline text-base sm:text-[18px] leading-[1.5] fira break-words' href="https://rtrf.ru/upload/iblock/f48/c0qtzrjnfix9tvmknmvrcf7abaxssyau.pdf">{t("promoFuso")}</a>
        </div>

        <div className='flex flex-col mb-8 sm:mb-[40px]'>
            <h3 className='text-xl sm:text-[24px] leading-[1.2] my-[10px] font-medium fira '>{t("promoFoodTitle")}</h3>
            <a target="_blank" className='underline text-base sm:text-[18px] leading-[1.5] fira break-words' href="https://rtrf.ru/upload/iblock/06d/nnn1put7h22qmnw702hiqrci3i986p2t.pdf">{t("promoGazNextFood")}</a>
            <a target="_blank" className='underline text-base sm:text-[18px] leading-[1.5] fira break-words' href="https://rtrf.ru/upload/iblock/a86/hfopgqh0pfvbej4cahrcl0lftaoixsno.pdf">{t("promoFusoFood")}</a>
        </div>
        

    </section>
  )
}

export default Promo