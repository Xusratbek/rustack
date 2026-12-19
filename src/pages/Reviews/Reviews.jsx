import React from 'react'
import { useTranslation } from 'react-i18next'
import useFancybox from '../../components/Fansybox/Fancybox';
import fancybox1 from '../../assets/images/fancybox1.jpg'
import fancybox2 from '../../assets/images/fancybox2.jpg'
import fancybox3 from '../../assets/images/fancybox3.jpg'
import fancybox4 from '../../assets/images/fancybox4.jpg'
import fancybox5 from '../../assets/images/fancybox5.jpg'



const Reviews = () => {
    const { t } = useTranslation();
    const [fancyboxRef] = useFancybox({});
  return (
    <section ref={fancyboxRef} className='container px-4 xl:px-0 pb-10'>
        <h1 className='text-2xl sm:text-[32px] leading-[1.18] font-medium fira '>{t("reviews")}</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 py-6' >
            <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href={fancybox1} data-fancybox="gallery">
                <img className='w-full h-auto' src={fancybox1} alt="" />
            </a>
            <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href={fancybox2} data-fancybox="gallery" >
                <img className='w-full h-auto' src={fancybox2} alt="" />
            </a>
            <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href={fancybox3} data-fancybox="gallery" >
                <img className='w-full h-auto' src={fancybox3} alt="" />
            </a>
            <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href={fancybox4} data-fancybox="gallery">
            <img className='w-full h-auto' src={fancybox4} alt="" />

            </a>
            <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href={fancybox5} data-fancybox="gallery"  >
            <img className='w-full h-auto' src={fancybox5} alt="" />

            </a>


        </div>

    </section>
  )
}

export default Reviews




















