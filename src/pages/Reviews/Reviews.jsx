import React from 'react'
import useFancybox from '../../components/Fansybox/Fancybox';
import fancybox1 from '../../assets/images/fancybox1.jpg'
import fancybox2 from '../../assets/images/fancybox2.jpg'
import fancybox3 from '../../assets/images/fancybox3.jpg'
import fancybox4 from '../../assets/images/fancybox4.jpg'
import fancybox5 from '../../assets/images/fancybox5.jpg'



const Reviews = () => {

    const [fancyboxRef] = useFancybox({});
  return (
    <section ref={fancyboxRef} className='container'>
        <h1 className='text-[32px] leading-[1.18] font-medium fira '>Отзывы</h1>
        <div className='grid grid-cols-4 gap-6 py-6' >
            <a className='border border-solid border-[#EBEBEB] rounded-[4px] ' href={fancybox1} data-fancybox="gallery">
                <img  src={fancybox1} alt="" />
            </a>
            <a className='border border-solid border-[#EBEBEB] rounded-[4px] ' href={fancybox2} data-fancybox="gallery" >
                <img  src={fancybox2} alt="" />
            </a>
            <a className='border border-solid border-[#EBEBEB] rounded-[4px] ' href={fancybox3} data-fancybox="gallery" >
                <img src={fancybox3} alt="" />
            </a>
            <a className='border border-solid border-[#EBEBEB] rounded-[4px] ' href={fancybox4} data-fancybox="gallery">
            <img  src={fancybox4} alt="" />

            </a>
            <a className='border border-solid border-[#EBEBEB] rounded-[4px] ' href={fancybox5} data-fancybox="gallery"  >
            <img src={fancybox5} alt="" />

            </a>


        </div>

    </section>
  )
}

export default Reviews




















