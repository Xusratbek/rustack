import React from 'react'
import { useTranslation } from 'react-i18next'

const Statistics = () => {
  const { t } = useTranslation();


  return (
    <section className='bg-[#FEC80B] w-full mt-12 md:mt-24'>
        <div className='w-full container px-4 sm:px-6 xl:px-0 py-10 md:py-12 grid grid-cols-1 min-[600px]:grid-cols-3 gap-8 min-[600px]:gap-5 md:gap-8'>
            <div className='w-full'>
                <h3 className='fira font-medium text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[100%]'>17</h3>
                <h5 className='fira font-medium text-xl md:text-2xl lg:text-3xl leading-[120%] mt-2'>{t("stats1Title")}</h5>
                <p className='fira font-normal text-sm sm:text-[15px] lg:text-lg leading-[150%] mt-3 md:mt-6 w-full lg:max-w-[276px]'>{t("stats1Text")}</p>
            </div>
            <div className='w-full'>
                <h3 className='fira font-medium text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[100%]'>85</h3>
                <h5 className='fira font-medium text-xl md:text-2xl lg:text-3xl leading-[120%] mt-2'>{t("stats2Title")}</h5>
                <p className='fira font-normal text-sm sm:text-[15px] lg:text-lg leading-[150%] mt-3 md:mt-6 w-full lg:max-w-[276px]'>{t("stats2Text")}</p>
            </div>
            <div className='w-full'>
                <h3 className='fira font-medium text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[100%]'>11</h3>
                <h5 className='fira font-medium text-xl md:text-2xl lg:text-3xl leading-[120%] mt-2'>{t("stats3Title")}</h5>
                <p className='fira font-normal text-sm sm:text-[15px] lg:text-lg leading-[150%] mt-3 md:mt-6 w-full lg:max-w-[276px]'>{t("stats3Text")}</p>
            </div>
        </div>
    </section>
  )
}

export default Statistics






