import React from 'react'
import { useTranslation } from 'react-i18next'
import anyQuestion from "../../assets/images/anyquestion1.webp"

const Anyquestion = () => {
    const { t } = useTranslation();

    return (
        <section className='relative overflow-hidden px-4 xl:px-0 items-center bg-[#f2f2f2] '>
            <div className='container '>
                <div className='relative z-10 py-10 md:py-14'>
                    <h2 className='fira text-2xl sm:text-3xl lg:text-[42px] leading-[1.19] font-medium '>{t("anyQuestionTitle")}</h2>
                    <p className='fira text-base sm:text-lg leading-snug sm:leading-normal py-2 '>{t("anyQuestionSubtitle")}</p>
                    <form className='flex flex-col md:flex-row gap-4 md:items-end pt-6 sm:pt-10'>
                        <div className='flex flex-col w-full md:w-auto'>
                            <label className='text-sm leading-[110%] mb-[4px] '>{t("yourName")} *</label>
                            <input placeholder={t("yourNameInput")} className='w-full md:w-[280px] lg:w-[317px] py-[11px] px-[12px] outline-none h-[44px] border rounded-sm' type="text" />
                        </div>
                        <div className='flex flex-col w-full md:w-auto'>
                            <label className='text-sm leading-[110%] mb-[4px] ' >{t("phoneNumber")} *</label>
                            <input placeholder={t("phoneNumberInput")} className='w-full md:w-[280px] lg:w-[317px] py-[11px] px-[12px] outline-none h-[44px] border rounded-sm' type="text" />
                        </div>
                        <button className='bg-[#fec80b] rounded-sm w-full md:w-[140px] h-[46px] shrink-0'>{t("send")}</button>
                    </form>
                    <div className='flex flex-wrap gap-1 items-center pt-5'>
                        <p className='fira text-sm leading-[1.3] opacity-[0.4]'>
                            {t("agreePrefix")}

                        </p>
                        <a className='underline text-[#551A8B] text-sm hover:no-underline ' href="">{t("agreeLink")}</a>


                    </div>

                </div>
                <img className='hidden lg:block h-[100%] absolute top-1 left-[70%] pointer-events-none' src={anyQuestion} alt="" />

            </div>

        </section>
    )
}

export default Anyquestion






