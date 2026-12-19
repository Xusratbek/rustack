import React from 'react'
import { useTranslation } from 'react-i18next'

import about from '../../assets/images/about-company.webp'
import chevron from '../../assets/images/chevron-years.webp'
import right from '../../assets/images/right.svg'
import left from '../../assets/images/left.svg'
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';

import '../../index.css'
import { Navigation } from 'swiper/modules';
import aboutdata from "../../data/aboutdata.json"
import { CircleCheck } from 'lucide-react'
import aboutimg from '../../assets/images/about-track.webp'
import aboutimg2 from '../../assets/images/about-im_v2.webp'
import aboutimg3 from '../../assets/images/about-im2_v2.webp'




const About = () => {
    const { t } = useTranslation();

    return (
        <section className='w-full'>
            <div className="w-full h-[300px] sm:h-[380px] lg:h-[432px] relative bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${about})` }} >
                <div className='container h-full relative px-4 xl:px-0'>
                    <p className='max-w-[507px] absolute top-12 sm:top-24 lg:top-32 pr-4 text-[#ffffff] text-base sm:text-lg lg:text-[22px] leading-[1.2] font-medium'>{t("aboutHeroText")}</p>
                    <img className='w-[90px] sm:w-[120px] lg:w-[141px] lg:h-[151px] h-auto absolute bottom-[-20px]' src={chevron} alt="" />
                </div>

            </div>

            <div className='container px-4 xl:px-0 py-12 md:py-24'>
                <div className='flex flex-col sm:flex-row justify-between sm:items-center gap-4'>
                    <div>
                        <p className='max-w-[649px] text-lg sm:text-[22px] leading-[1.4] fira'>
                            {t("aboutIntroText")}
                        </p>

                    </div>
                    <div className='flex gap-4 shrink-0'>
                        <button id='category-prev' className='border-1 hover:bg-[#FEC80B] transition-all duration-300 ease-in-out w-[39px] rounded-sm flex items-center justify-center h-[39px] border-[#000000]'>
                            <img src={left} alt="left-btn" />
                        </button>
                        <button id='category-next' className='border-1 w-[39px]  hover:bg-[#FEC80B] transition-all duration-300 ease-in-out rounded-sm flex items-center justify-center h-[39px] text-center border-[#000000]'>
                            <img src={right} alt="right-btn" />
                        </button>
                    </div>

                </div>
                <Swiper
                    loop={true}
                    slidesPerView={4}
                    spaceBetween={30}
                    navigation={{
                        prevEl: '#category-prev',
                        nextEl: '#category-next',
                    }}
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
                    modules={[Navigation]}
                    className="my-about mt-10 md:mt-24 "
                >
                    {
                        aboutdata.map((item, idx) => (
                            <SwiperSlide key={idx}>
                                <div className='h-[373px] border border-solid border-[#ebebeb] rounded-md pt-12 px-4 pb-4'>
                                    <img src={item.img} alt="" />
                                    <h3 className='fira text-[24px] leading-[1.2] font-medium mt-12 max-w-[259px]'>{t(`about_card_${idx}_name`, { defaultValue: item.name })}</h3>
                                    <p className='max-w-[259px] leading-[1.3] text-[16px] fira mt-4'>{t(`about_card_${idx}_desc`, { defaultValue: item.description })}</p>
                                </div>
                            </SwiperSlide>
                        ))
                    }
                </Swiper>

                <div className='w-full flex flex-col lg:flex-row justify-between items-center gap-8 mt-12 md:mt-24'>
                    <div className='pt-4 lg:pt-12 w-full lg:w-auto'>
                        <h2 className='text-2xl sm:text-[32px] font-medium leading-[1.2] fira'>{t("aboutTodayTitle")}</h2>
                        <ul className='flex flex-col gap-4 mt-6 md:mt-12'>
                            <li className='flex gap-3'>
                                <CircleCheck width={24} height={24} stroke='#fff' fill='#fec80b' className='shrink-0' />
                                <p className='text-base sm:text-[18px] leading-[1.5] fira ' >{t("aboutBullet1")}</p>
                            </li>
                            <li className='flex gap-3'>
                                <CircleCheck width={24} height={24} stroke='#fff' fill='#fec80b' className='shrink-0' />
                                <p className='text-base sm:text-[18px] leading-[1.5] fira '>{t("aboutBullet2")}</p>
                            </li>
                            <li className='flex gap-3'>
                                <CircleCheck width={24} height={24} stroke='#fff' fill='#fec80b' className='shrink-0' />
                                <p className='text-base sm:text-[18px] leading-[1.5] fira '>{t("aboutBullet3")}</p>
                            </li>
                            <li className='flex gap-3'>
                                <CircleCheck width={24} height={24} stroke='#fff' fill='#fec80b' className='shrink-0' />
                                <p className='text-base sm:text-[18px] leading-[1.5] fira '>{t("aboutBullet4")}</p>
                            </li>
                            <li className='flex gap-3'>
                                <CircleCheck width={24} height={24} stroke='#fff' fill='#fec80b' className='shrink-0' />
                                <p className='text-base sm:text-[18px] leading-[1.5] fira '>{t("aboutBullet5")}</p>
                            </li>
                            <li className='flex gap-3'>
                                <CircleCheck width={24} height={24} stroke='#fff' fill='#fec80b' className='shrink-0' />
                                <p className='text-base sm:text-[18px] leading-[1.5] fira '>{t("aboutBullet6")}</p>
                            </li>

                        </ul>
                    </div>
                    <div className='w-full lg:w-auto flex justify-center'>
                        <img className='w-full max-w-[520px] h-auto' src={aboutimg} alt="" />
                    </div>
                </div>

                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12'>
                    <div className='bg-[#fec80b] min-h-[380px] lg:h-[549px] rounded-md'>
                        <div className='py-8 sm:py-14 h-full px-5 sm:px-6 flex flex-col justify-between gap-8'>
                            <div>
                                <h3 className='text-2xl sm:text-[32px] font-medium leading-[1.2] mb-[12px] fira' >{t("aboutIndustriesTitle")}</h3>
                                <p className='text-base sm:text-[18px] leading-[1.5]'>{t("aboutIndustriesText")}</p>
                            </div>

                            <div>
                                <h3 className='text-2xl sm:text-[32px] font-medium leading-[1.2] mb-[12px] fira'>{t("aboutEquipmentTitle")}</h3>
                                <p className='text-base sm:text-[18px] leading-[1.5]'>{t("aboutEquipmentText")}</p>
                            </div>

                        </div>

                    </div>
                    <div>
                        <img className='rounded-md w-full h-full object-cover' src={aboutimg2} alt="" />
                    </div>
                    <div>
                        <img className='rounded-md w-full h-full object-cover' src={aboutimg3} alt="" />
                    </div>
                     

                </div>

                <div className='mt-12 md:mt-32 max-w-[870px]'>
                    <p className='text-base sm:text-[18px] mb-6 sm:mb-[40px] leading-[1.5] fira'>{t("aboutDealersText")}</p>
                    <p className='text-base sm:text-[18px] mb-6 sm:mb-[40px] leading-[1.5] fira'>{t("aboutTrustText")}</p>
                    <p className='text-base sm:text-[18px] mb-6 sm:mb-[40px] leading-[1.5] fira'>{t("aboutClientsText")}</p>
                </div>


            </div>
        </section>
    )
}

export default About