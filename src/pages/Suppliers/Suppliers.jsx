import React from 'react'
import { useTranslation } from 'react-i18next'

const Suppliers = () => {
  const { t } = useTranslation();

  return (
    <section className='container px-4 xl:px-0 pb-12'>

        <h1 className='text-2xl sm:text-[32px] leading-[1.18] font-medium mb-4 sm:mb-[32px] fira'>{t("suppliersTitle")}</h1>
        <h3 className='text-xl sm:text-[32px] leading-[1.18] font-medium mb-5 sm:mb-[32px] fira'>{t("suppliersSubtitle")}</h3>
        <p className='text-base sm:text-[18px] fira mb-6 sm:mb-[35px] leading-[1.5] max-w-[882px] '>{t("suppliersP1")}</p> 
        <p className='text-base sm:text-[18px] leading-[1.5] max-w-[962px] fira '>{t("suppliersP2")}</p>
        <p className='text-base sm:text-[18px] leading-[1.5] max-w-[882px] fira mb-6 sm:mb-[35px]'>{t("suppliersP3")}</p>
        <p className='text-base sm:text-[18px] fira leading-[1.5] max-w-[882px] mb-5 sm:mb-[35px]'>{t("suppliersValue")}</p>
        <ul className='flex flex-col gap-3 mb-6 sm:mb-[35px]'>
            <li className='flex gap-4 items-start'>
                <div className='flex items-center justify-center w-[32px] h-[32px] shrink-0 bg-[#FEC80B] font-medium text-lg sm:text-[20px] rounded-[50%] '>1</div>
                <p className='text-base sm:text-[18px] leading-[1.5] max-w-[882px] fira'>{t("suppliersV1")}</p>
            </li>
            <li className='flex gap-4 items-start'>
                <div className='flex items-center justify-center w-[32px] h-[32px] shrink-0 bg-[#FEC80B] font-medium text-lg sm:text-[20px] rounded-[50%] '>2</div>
                <p className='text-base sm:text-[18px] leading-[1.5] max-w-[882px] fira'>{t("suppliersV2")}</p>
            </li>
            <li className='flex gap-4 items-start'>
                <div className='flex items-center justify-center w-[32px] h-[32px] shrink-0 bg-[#FEC80B] font-medium text-lg sm:text-[20px] rounded-[50%] '>3</div>
                <p className='text-base sm:text-[18px] leading-[1.5] max-w-[882px] fira'>{t("suppliersV3")}</p>
            </li>
            <li className='flex gap-4 items-start'>
                <div className='flex items-center justify-center w-[32px] h-[32px] shrink-0 bg-[#FEC80B] font-medium text-lg sm:text-[20px] rounded-[50%] '>4</div>
                <p className='text-base sm:text-[18px] leading-[1.5] max-w-[882px] fira'>{t("suppliersV4")}</p>
            </li>
        </ul>
        <p className='text-base sm:text-[18px] mb-5 sm:mb-[35px] leading-[1.5] max-w-[882px] fira'>{t("suppliersPrinciplesTitle")}</p>
        <ul className='text-base sm:text-[18px] leading-[1.5] fira mb-6 sm:mb-[35px]'>
            
            <li>{t("suppliersPr1")}</li>
            <li>{t("suppliersPr2")}</li>
            <li>{t("suppliersPr3")}</li>
        </ul>
        <p className='text-base sm:text-[18px] fira leading-[1.5] w-full lg:w-[75%]'>{t("suppliersClosing1")}</p>
        <p className='text-base sm:text-[18px] leading-[1.5] max-w-[882px] fira'>{t("suppliersClosing2")}</p>
        
         
    </section>
  )
}

export default Suppliers















