import React from 'react'
import qr from '../../assets/images/qr.webp'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import max from '../../assets/icons/max.svg'
import telegram from "../../assets/icons/telegram.svg"
import vk from "../../assets/icons/vk.svg"
import rutube from "../../assets/icons/rutube.png"
import youtube from "../../assets/icons/youtube.png"
import zen from "../../assets/icons/zen.png"







const Footer = () => {
  const { t } = useTranslation();
  return (
    <section className='bg-[#000000]'>
      <div className='container px-4 xl:px-0 py-10 md:py-12'>
        <div className='w-full flex flex-col lg:flex-row justify-between gap-10 lg:gap-8'>
          <div className='flex flex-col gap-1'>
            <span className='text-white fira text-[16px] leading-[1.3] font-medium '>{t("footerTelFax")}: <a href="tel:88312352517">8 (831) 235-25-17</a></span>

            <span className='text-white fira text-[16px] font-medium'>Email: <a className='text-white' href="mailto:info+8425@rtrf.ru">info+8425@rtrf.ru</a></span>

            <span className='text-white fira  text-[16px] font-medium leading-[1.3]  '>{t("footerAddress")}</span>
            <button className='w-[184px] my-3 h-[44px] bg-[#FEC80B] border-none rounded-sm  '>{t("request")}</button>
            <img className='w-[180px] h-[143px] my-2' src={qr} alt="" />
          </div>
          <div className='flex flex-col sm:flex-row gap-10 sm:gap-16 xl:gap-[160px]'>
            <div>
              <span className='text-white'>{t("aboutUs")}</span>
              <div className='flex flex-col sm:flex-row gap-4 sm:gap-12 lg:gap-24 mt-4 sm:mt-6'>
                <ul className='flex flex-col gap-3 text-white text-[14px] leading-[1] opacity-[0.9] transition-all duration-300 ease-in-out'>
                  <Link to={"/about"}>{t("about_company")}</Link>
                  <Link to={"/news"} >{t("news")}</Link>
                  <Link to={"/partners"}>{t("partners")}</Link>
                  <Link to={"/production"}>{t("production")}</Link>
                  <Link to={"/suppliers"}>{t("suppliers_partners")}</Link>
                  <Link to={"/reviews"}>{t("reviews")}</Link>
                  <Link to={"/cert"}>{t("certificates")}</Link>
                </ul>
                <ul className='flex flex-col gap-3 text-white text-[14px] leading-[1] opacity-[0.9] transition-all duration-300 ease-in-out '>
                  <Link to={"/vacancies"}>{t("vacancies")}</Link>
                  <Link to={"/leasing"}>{t("credit_leasing")}</Link>
                  <Link to={"/service"}>{t("service")}</Link>
                  <Link to={"/remont"}>{t("repair")}</Link>
                  <Link to={"/contacts"}>{t("contacts")}</Link>
                 

                </ul>
              </div>
            </div>
            <div>
              <span className='text-white'>{t("media")}</span>
              <ul className='flex flex-col gap-3 mt-6  text-white text-[14px] leading-[1] opacity-[0.9] transition-all duration-300 ease-in-out'>
                <Link to={"/photogallery"}>{t("photo_gallery")}</Link>
                <Link to={"/video"}>{t("video")}</Link>
                <Link to={"/promo"}>{t("advertising_materials")}</Link>
              </ul>
            </div>

            

          </div>

        </div>
        <div className='w-full mt-8 flex flex-col md:flex-row md:items-center justify-between gap-6'>
          <div>
             <p className='text-white fira text-[14px] leading-[1.14] opacity-[0.4]'>{t("footerCopyright")}</p>
            <p className='max-w-[447px] fira text-[14px] leading-[1.14] opacity-[0.4] text-white mt-2'>{t("footerDisclaimer")}</p>
    
          </div>
          <div className='flex flex-wrap items-center gap-4 md:mx-auto'> 
           <a href="https://max.ru/id5257099304_biz"> <img className='w-[30px] h-[30px]' src={max} alt="" /></a>
            <a href="https://t.me/rustruckrussia"><img className='w-[30px] h-[30px]' src={telegram} alt="" /></a>
            <a href="https://vk.ru/rustruck"><img className='w-[34px] h-[34px]' src={vk} alt="" /></a>
            <a href="https://rutube.ru/channel/31838454/"><img className='w-[34px] h-[34px]' src={rutube} alt="" /></a>
            <a href="https://www.youtube.com/channel/UC0dOSenU7s7mdzvnGQMyzkQ"><img className='w-[42px] h-[34px]' src={youtube} alt="" /></a>
            <a href="https://dzen.ru/rustruck?utm_referrer=rtrf.ru"><img className='w-[34px] h-[34px]' src={zen} alt="" /></a>
          </div>
             </div>

      </div>
    </section>
  )
}

export default Footer