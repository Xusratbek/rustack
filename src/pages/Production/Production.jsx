import React from 'react'
import { useTranslation } from 'react-i18next'
import productionData from '../../data/production.json'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';

import '../../index.css'

const Production = () => {
  const { t } = useTranslation();

  return (
    <section className='container px-4 xl:px-0 pb-12'>
      <h1 className='text-2xl sm:text-[32px] leading-[1.18] fira font-medium mb-6 sm:mb-[32px]'>{t("production")}</h1>
      {
        productionData.map((item, idx) => (
          <div key={idx}>
            <img className='w-full h-auto mb-8 md:mb-[52px]' src={item.image} alt="" />
            <p className='max-w-[984px] mb-8 md:mb-[56px] text-base md:text-[18px] leading-[1.5] fira '>{t('production_text', { defaultValue: item.text })}</p>
            <img className='w-full h-auto mb-8 md:mb-[52px]' src={item.image2} alt="" />
            <p className='text-base md:text-[18px] leading-[1.5] fira mb-8 md:mb-[56px] max-w-[984px] '>{t('production_text2', { defaultValue: item.text2 })}</p>
            <h3 className='text-xl md:text-[24px] leading-[1.2] font-medium mb-[18px] fira'>{t('production_title', { defaultValue: item.title })}</h3>
            <p className='text-base md:text-[18px] leading-[1.5] mb-8 md:mb-[56px] max-w-[994px]'>{t('production_text3', { defaultValue: item.text3 })}</p>
            <Swiper
              
              slidesPerView={3.9}
              spaceBetween={30}

              pagination={{
                clickable: true,
              }}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                600: {
                  slidesPerView: 2,
                },
                919: {
                  slidesPerView: 3,
                },
                980: {
                  slidsPerView: 4,
                }
              }}
              className="my-about mb-[56px]"
            >
              <SwiperSlide>
                <img src={item.image3} alt="" />

              </SwiperSlide>
              <SwiperSlide>
                <img src={item.image4} alt="" />

              </SwiperSlide>
              <SwiperSlide>
                <img src={item.image5} alt="" />

              </SwiperSlide>
              <SwiperSlide>
                <img src={item.image6} alt="" />
              </SwiperSlide>
            </Swiper>
            <h3 className='text-xl md:text-[24px] leading-[1.2] fira mb-4 md:mb-[24px] font-medium '>{t('production_title2', { defaultValue: item.title2 })}</h3>
            <p className='max-w-[944px] text-base md:text-[18px] leading-[1.5] mb-8 md:mb-[56px]'>{t('production_text4', { defaultValue: item.text4 })}</p>
            <img className='w-full h-auto mb-8 md:mb-[54px]' src={item.image7} alt="" />
            <h3 className='text-xl md:text-[24px] leading-[1.2] font-medium mb-[18px] fira'>{t('production_title3', { defaultValue: item.title3 })}</h3>
            <p className='max-w-[984px] fira text-base md:text-[18px] leading-[1.5] mb-8 md:mb-[56px] '>{t('production_text5', { defaultValue: item.text5 })}</p>
            <p className='max-w-[984px] text-base md:text-[18px] leading-[1.5] '>{t('production_text6', { defaultValue: item.text6 })}</p>

          </div>

        ))
      }
    </section>
  )
}

export default Production












