import React from 'react'
import right from '../../assets/images/right.svg'
import left from '../../assets/images/left.svg'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { Link } from 'react-router-dom'

import 'swiper/css'
import '../../index.css'
import data from '../../data/categories.js'

const categoryList = Object.values(data[0])

const Categories = () => {
  return (
    <div className='py-16'>
      <div className='flex justify-between items-center'>
        <h2 className='fira font-medium text-4xl'>Categories</h2>
        <div className='flex gap-4'>
          <button
            id='category-prev'
            className='border hover:bg-[#FEC80B] transition-all duration-300 ease-in-out w-[39px] h-[39px] rounded-sm flex items-center justify-center border-[#000000]'
          >
            <img src={left} alt='left-btn' />
          </button>
          <button
            id='category-next'
            className='border hover:bg-[#FEC80B] transition-all duration-300 ease-in-out w-[39px] h-[39px] rounded-sm flex items-center justify-center border-[#000000]'
          >
            <img src={right} alt='right-btn' />
          </button>
        </div>
      </div>

      <br />

      <Swiper
        loop={true}
        slidesPerView={4}
        spaceBetween={30}
        navigation={{
          prevEl: '#category-prev',
          nextEl: '#category-next',
        }}
        breakpoints={{
          0: { slidesPerView: 1 },
          600: { slidesPerView: 2 },
          919: { slidesPerView: 3 },
          1200: { slidesPerView: 4 },
        }}
        modules={[Navigation]}
        className='my-swiper'
      >
        {categoryList.map((item) => {
          const count = item.trak?.length || 0
          return (
            <SwiperSlide key={item.slug}>
              <Link
                to={`/catalog/${item.slug}`}
                className='relative block h-[340px] rounded-lg border border-[#E5E5E5] bg-white overflow-hidden hover:shadow-md transition-shadow duration-300'
              >
                <div className='p-5'>
                  <h3 className='fira text-2xl leading-tight text-black'>
                    {item.title.replace(/-/g, ' ')}
                  </h3>
                  <p className='text-gray-400 mt-1'>
                    {count} {count === 1 ? 'model' : 'models'}
                  </p>
                </div>

                <img
                  src={item.img}
                  alt={item.title}
                  className='absolute bottom-0 right-0 w-[85%] object-contain'
                />
              </Link>
            </SwiperSlide>
          )
        })}
      </Swiper>
    </div>
  )
}

export default Categories