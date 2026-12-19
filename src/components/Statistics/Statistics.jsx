import React from 'react'
import { useTranslation } from 'react-i18next'

const Statistics = () => {
  const { t } = useTranslation();


  return (
    <div className='bg-[#FEC80B] w-full mt-12 md:mt-24'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 container px-4 xl:px-0 py-10 md:py-12'>
            <div>
                <h3 className='fira font-medium text-6xl sm:text-7xl lg:text-8xl leading-[100%]'>17</h3>
                <h5 className='fira font-medium text-2xl lg:text-3xl leading-[120%]'>{t("stats1Title")}</h5>
                <p className='fira font-normal text-base lg:text-lg leading-[150%] mt-3 md:mt-6 max-w-[276px]'>{t("stats1Text")}</p>
            </div>
            <div>
            <h3 className='fira font-medium text-6xl sm:text-7xl lg:text-8xl'>85</h3>
            <h5  className='fira font-medium text-2xl lg:text-3xl leading-[120%]'>{t("stats2Title")}</h5>
            <p className='fira font-normal text-base lg:text-lg leading-[150%] mt-3 md:mt-6 max-w-[276px]'>{t("stats2Text")}</p>
            </div>
            <div>
            <h3 className='fira font-medium text-6xl sm:text-7xl lg:text-8xl'>11</h3>
            <h5 className='fira font-medium text-2xl lg:text-3xl leading-[120%]'>{t("stats3Title")}</h5>
            <p className='fira font-normal text-base lg:text-lg leading-[150%] mt-3 md:mt-6 max-w-[276px]'>{t("stats3Text")}</p>
            </div>
        </div>
    </div>
  )
}

export default Statistics






