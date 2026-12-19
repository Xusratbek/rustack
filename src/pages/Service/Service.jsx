import React from 'react'
import { useTranslation } from 'react-i18next'

import servicelogo from '../../assets/images/servicelogo.png'

const Service = () => {
    const { t } = useTranslation();

    return (
        <section className='container pb-10'>
            <div className='flex flex-col lg:flex-row justify-between gap-10 px-4 xl:px-0'>
                <div className='min-w-0'>
                    <h1 className='text-2xl sm:text-[32px] fira leading-[1.18] font-medium max-w-[874px] mb-5 sm:mb-[32px]'>{t("serviceTitle")}</h1>
                    <p className='text-base sm:text-[18px] fira leading-[1.5] max-w-[882px]'>{t("serviceIntro")}</p>
                    <div className='my-10 md:my-20 flex flex-col gap-6'>
                        <h3 className='text-xl sm:text-[24px] font-medium fira leading-[1.2] mb-2 sm:mb-[12px]'>{t("serviceHowTitle")}</h3>
                        <div className='pl-0 sm:pl-[32px] flex flex-col gap-5 '>
                            <div className='flex gap-4 items-start'>
                                <div className='w-[38px] h-[38px] shrink-0 text-xl sm:text-[24px] bg-[#FEC80B] font-semibold leading-[1] rounded-[50%] flex items-center justify-center'>1</div>
                                <p className='max-w-[786px] fira text-base sm:text-[18px] leading-[1.5] font-normal'> <a className='underline' href="https://rtrf.ru/service/upload/RKLMACTRT26.pdf">{t("serviceStep1Link")}</a> {t("serviceStep1Text")}</p>
                            </div>
                            <div className='flex gap-4 items-start sm:items-center'>
                                <div className='w-[38px] h-[38px] shrink-0 text-xl sm:text-[24px] bg-[#FEC80B] font-semibold leading-[1] rounded-[50%] flex items-center justify-center'>2</div>
                                <p className='text-base sm:text-[18px] fira leading-[1.5] font-normal'>{t("serviceStep2Text")}</p>
                            </div>
                            <div className='flex gap-4 items-start sm:items-center'>
                                <div className='w-[38px] h-[38px] shrink-0 text-xl sm:text-[24px] bg-[#FEC80B] font-semibold leading-[1] rounded-[50%] flex items-center justify-center'>3</div>
                                <p className='fira max-w-[711px] text-base sm:text-[18px]'>{t("serviceStep3Text")} <a href="mailto:kb1@rtrf.ru">kb1@rtrf.ru</a> </p>
                            </div>
                        </div>

                    </div>
                    <p className='mb-6 sm:mb-[35px] text-base sm:text-[18px] max-w-[882px] fira leading-[1.5] '>{t("serviceAfter")}</p>
                    <p className='text-base sm:text-[18px] leading-[1.5]  max-w-[882px] '>{t("serviceQuestionsPrefix")} <a className='text-base sm:text-[18px] leading-[1.5] fira' href="tel:88312250055" >8 (831) 225-00-55 ({t("phoneExt")} 610)</a> {t("orByEmail")} <a href="mailto:kb1@rtrf.ru">kb1@rtrf.ru</a> </p>

                </div>

                <div className='mt-0 lg:mt-24 shrink-0'>
                    <div className='w-full sm:w-[311px] min-h-[380px] lg:h-[409px] border border-[#EBEBEB] rounded-[4px] py-6 px-4 flex flex-col justify-between gap-6 shadow-[0px_0px_24px_0px_rgba(150,150,150,0.12)]'>
                        <div className='flex flex-col gap-2 items-center justify-center '>
                            <img className='w-[150px] h-[150px]' src={servicelogo} alt="" />
                            <h2 className='fira font-medium text-[24px] leading-[120%]'>{t("serviceManagerName")}</h2>
                            <p className='fira text-center text-[16px] leading-[130%] text-normal'>{t("serviceManagerRole")}</p>
                        </div>
                        <div className='flex flex-col items-center font-normal fira text-[16px] leading-[130%]'>
                            <a  href="tel:88312352517" >(831) 225-00-55 ({t("phoneExt")} 124)</a>
                            <a  href="mailto:info+8425@rtrf.ru">kb1@rtrf.ru</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Service