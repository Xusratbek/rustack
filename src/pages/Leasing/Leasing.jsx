import React from 'react'
import { useTranslation } from 'react-i18next'

const Leasing = () => {
    const { t } = useTranslation();

    return (
        <section className='container px-4 xl:px-0 pb-10'>
            <div>
                <h1 className='text-2xl sm:text-[32px] leading-[1.18] font-medium fira mb-5 sm:mb-[32px]'>{t("leasingTitle")}</h1>
                <p className='text-base sm:text-[18px] leading-[1.5] fira font-normal '>{t("leasingP1")}</p>
                <p className='max-w-[950px] text-base sm:text-[18px] leading-[1.5] fira'>{t("leasingP2")}</p>
            </div>
            <div>
                <h3 className='text-xl sm:text-[24px] leading-[1.18] font-medium mb-4 sm:mb-[32px] fira mt-10 md:mt-[72px]'>{t("leasingTermsTitle")}</h3>
                <p className='max-w-[990px] leading-[1.5] text-base sm:text-[18px] fira '>{t("leasingTermsText")}</p>
            </div>
            <div>
                <h3 className='text-xl sm:text-[24px] leading-[1.18] font-medium mb-4 sm:mb-[32px] fira mt-10 md:mt-[72px]'>{t("leasingAdvTitle")}</h3>
                <p className='max-w-[965px] leading-[1.5] text-base sm:text-[18px] fira'>{t("leasingAdvText")}</p>
            </div>
            <div className='mt-12 md:mt-24'>
                <h3 className='fira font-medium text-xl sm:text-[24px] leading-[120%] pb-6'>{t("leasingTypesTitle")}</h3>
                <ul className='flex flex-col gap-6'>
                    <li className='flex gap-4 items-start'>
                        <div className='w-[38px] h-[38px] shrink-0 flex justify-center items-center text-xl sm:text-[24px] bg-[#FEC80B] font-medium fira rounded-[50%]'>1</div>
                        
                        <p className='max-w-[901px] fira flex flex-col gap-2 font-normal text-base sm:text-[18px] leading-[150%] '>
                            <strong className='text-xl sm:text-[24px] font-medium leading-[120%] fira'>{t("leasingT1Title")}</strong> 
                            {t("leasingT1Text")}
                        </p>
                    </li>
                    <li className='flex gap-4 items-start'>
                        <div className='w-[38px] h-[38px] shrink-0 flex justify-center items-center text-xl sm:text-[24px] bg-[#FEC80B] font-medium fira rounded-[50%]'>2</div>
                        <p className='max-w-[901px] fira flex flex-col gap-2 font-normal text-base sm:text-[18px] leading-[150%]'> 
                            <strong className='text-xl sm:text-[24px] font-medium leading-[120%] fira' >{t("leasingT2Title")}</strong> 
                            {t("leasingT2Text")}
                        </p>
                    </li>
                    <li className='flex gap-4 items-start'>
                        <div className='w-[38px] h-[38px] shrink-0 flex justify-center items-center text-xl sm:text-[24px] bg-[#FEC80B] font-medium fira rounded-[50%]'>3</div>
                        <p className='max-w-[901px] fira flex flex-col gap-2 font-normal text-base sm:text-[18px] leading-[150%]'>
                            <strong className='text-xl sm:text-[24px] font-medium leading-[120%] fira'>{t("leasingT3Title")}</strong>
                            {t("leasingT3Text")}
                        </p>
                    </li>

                </ul>
            </div>

            <div className='mt-10 md:mt-14'> 
                <h3 className='fira mb-5 font-medium text-xl sm:text-[24px] leading-[120%] '>{t("leasingPartnerTitle")}</h3>
                <p className='fira font-normal text-base sm:text-[18px] leading-[150%] max-w-[984px]'>{t("leasingPartnerText")}</p>
                <p className='max-w-[924px] font-normal text-base sm:text-[18px] leading-[150%] fira mt-3'>{t("leasingMoreInfo")} <a href="tel:88312250055">8 (831) 225-00-55</a></p>

            </div>



        </section>
    )
}

export default Leasing