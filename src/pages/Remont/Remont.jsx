import React from 'react'
import { useTranslation } from 'react-i18next'
import remontcar1 from '../../assets/images/remontcar1.webp'
import remontcar2 from '../../assets/images/remontcar2.webp'
import remontcar3 from '../../assets/images/remontcar3.webp'
import remontcar4 from '../../assets/images/remontcar4.webp'
import remontcar5 from '../../assets/images/remontcar5.webp'
import remontcar6 from '../../assets/images/remontcar6.webp'
import remonthero from '../../assets/images/remonthero.webp'
import remont1 from '../../assets/images/remont1.webp'
import remont2 from '../../assets/images/remont2.webp'
import remont3 from '../../assets/images/remont3.webp'

import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';


const Remont = () => {
    const { t } = useTranslation();

    return (
        <section className='container px-4 xl:px-0 pb-16 md:pb-36'>
            <div >
                <h1 className='text-2xl sm:text-[32px] fira leading-[1.18] font-medium mb-5 sm:mb-[32px]'>
                    {t("remontTitle")}
                </h1>
                <p className='text-base sm:text-[18px] fira leading-[1.5] max-w-[1250px]'>
                    {t("remontIntro")}
                </p>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-[1024px] mx-auto mt-6'>
                    <img className='w-full h-[220px] sm:h-[300px] lg:h-[336px] object-cover rounded-sm' src={remontcar1} alt="" />
                    <img className='w-full h-[220px] sm:h-[300px] lg:h-[336px] object-cover rounded-sm' src={remontcar2} alt="" />
                </div>
                <div className='flex justify-center mt-6'>
                    <button className='bg-[#fec80b] fira font-bold w-full sm:w-[310px] min-h-[42px] px-4 py-2 text-sm sm:text-[16px] rounded-[5px] uppercase'>{t("remontCalcBtn")}</button>
                </div>
            </div>

            <div>
                <h2 className='text-[22px] fira font-bold mt-[20px] mb-[12px] leading-[1.5] '>{t("remontServicesTitle")}</h2>
                <p>{t("remontServicesText")}</p>
                <p> <strong>{t("remontImportantLabel")}</strong> {t("remontImportantText")} </p>


            </div>
            <div className='flex flex-col lg:flex-row justify-center gap-4 sm:gap-6 pt-8 pb-2'>
                <ReactCompareSlider className='w-full lg:w-[600px] rounded-lg h-[240px] sm:h-[340px] lg:h-[400px] object-cover'
                    itemOne={<ReactCompareSliderImage src={remontcar3} alt="Image one" />}
                    itemTwo={<ReactCompareSliderImage src={remontcar4} alt="Image two" />}
                />

                <ReactCompareSlider className='w-full lg:w-[300px] rounded-lg h-[240px] sm:h-[340px] lg:h-[400px] object-cover'
                    itemOne={<ReactCompareSliderImage src={remontcar5} alt="Image one" />}
                    itemTwo={<ReactCompareSliderImage src={remontcar6} alt="Image two" />}
                />

            </div>
            <div className='py-2'>
                <h2 className='text-[22px] fira leading-[1.5] font-semibold'>{t("remontAdvTitle")}</h2>
                
                        <div >
                            <div className='flex   gap-4 py-2  items-start'>
                                <p className='text-[#fec80b] text-[16px]'>♦</p>
                                <p className='max-w-[1124px]'>{t("remontAdv1")}</p>

                            </div>
                            <div className='flex gap-4 py-2  items-start'>
                                <p className='text-[#fec80b] text-[16px]'>♦</p>
                                <p className='max-w-[1124px]'>{t("remontAdv2")}</p>

                            </div>
                            <div className='flex gap-4 py-2  items-start'>
                                <p className='text-[#fec80b] text-[16px]'>♦</p>
                                <p className='max-w-[1124px]'>{t("remontAdv3")}</p>
                            </div>
                            <div className='flex gap-4 py-2  items-start'>
                                <p className='text-[#fec80b] text-[16px]'>♦</p>
                                <p className='max-w-[1124px]'>{t("remontAdv4")}</p>
                            </div>
                            <div className='flex gap-4 py-2  items-start'>
                                <p className='text-[#fec80b] text-[16px]'>♦</p>
                                <p className='max-w-[1124px]'>{t("remontAdv5")}</p>

                            </div>
                            <div className='flex gap-4 py-2  items-start'>
                                <p className='text-[#fec80b] text-[16px]'>♦</p>
                                <p className='max-w-[1124px]'>{t("remontAdv6")}</p>
                            </div>

                        </div>
                    
            </div>
            <div>
                <img className='w-full h-auto rounded-sm' src={remonthero} alt="" />
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 w-full py-6'>
                <img className='w-full h-auto object-cover rounded-sm' src={remont1} alt="" />
                <img className='w-full h-auto object-cover rounded-sm' src={remont2} alt="" />
                <img className='w-full h-auto object-cover rounded-sm' src={remont3} alt="" />

            </div>
            <div className='flex justify-center'>
                <button className='w-full sm:w-[310px] min-h-[42px] px-4 py-2 fira text-sm sm:text-[16px] font-bold cursor-pointer bg-[#fec80b] rounded-[5px]'>{t("remontCalcBtn")}</button>
            </div>
            <div className='py-4'>
                <h2 className='text-xl sm:text-[22px] fira leading-[1.5] font-bold'>{t("remontQualityTitle")}</h2>
                <p className='max-w-[1260px] py-2 fira text-base sm:text-[18px] leading-[1.5]'>{t("remontQualityText")}</p>

            </div>

        </section>
    )
}

export default Remont