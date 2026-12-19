import React from 'react'
import { useTranslation } from 'react-i18next'
import useFancybox from '../../components/Fansybox/Fancybox';



const Cert = () => {
    const { t } = useTranslation();
    const [fancyboxRef] = useFancybox({});


    return (
        <section ref={fancyboxRef} className='container px-4 xl:px-0 pb-10'>
            <h1 className='text-2xl sm:text-[32px] leading-[1.18] font-medium mb-5 sm:mb-[32px] fira'>{t("certificates")}</h1>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 py-6' >
                <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href='https://rtrf.ru/upload/iblock/88f/lfpg08cpnv32dp7dib8xm8coq45o2dp2.jpg' data-fancybox="gallery">
                    <img className='w-full h-auto' src="https://rtrf.ru/upload/iblock/88f/lfpg08cpnv32dp7dib8xm8coq45o2dp2.jpg" alt="" />
                </a>
                <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href="https://rtrf.ru/upload/iblock/6cc/g1qe2gvh8o9ga8sq26qrf50xyvhonazg.jpg" data-fancybox="gallery" >
                    <img className='w-full h-auto' src="https://rtrf.ru/upload/iblock/6cc/g1qe2gvh8o9ga8sq26qrf50xyvhonazg.jpg" alt="" />
                </a>
                <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href="https://rtrf.ru/upload/iblock/7a3/jdq2ka2wug4cnn6hfqn1u08kxw2gebyp.jpg" data-fancybox="gallery" >
                    <img className='w-full h-auto' src="https://rtrf.ru/upload/iblock/7a3/jdq2ka2wug4cnn6hfqn1u08kxw2gebyp.jpg" alt="" />
                </a>
                <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href="https://rtrf.ru/upload/iblock/017/29m07mi7j5wrge0y2hfof2kptw7hc034.jpg" data-fancybox="gallery">
                    <img className='w-full h-auto' src="https://rtrf.ru/upload/iblock/017/29m07mi7j5wrge0y2hfof2kptw7hc034.jpg" alt="" />

                </a>
                <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href='https://rtrf.ru/upload/iblock/36f/7f6uvphrktry6x7c14zf52x410vmkv8t.jpg' data-fancybox="gallery"  >
                    <img className='w-full h-auto' src='https://rtrf.ru/upload/iblock/36f/7f6uvphrktry6x7c14zf52x410vmkv8t.jpg' alt="" />

                </a>

                <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href='https://rtrf.ru/upload/iblock/15e/vlp2t8kk4gh67zsm853kb1vrdir4d116.jpg' data-fancybox="gallery"  >
                    <img className='w-full h-auto' src='https://rtrf.ru/upload/iblock/15e/vlp2t8kk4gh67zsm853kb1vrdir4d116.jpg' alt="" />

                </a>

                <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href='https://rtrf.ru/upload/iblock/83b/8u498zj3mjn9td1hzqz5dgju6k6sop7c.jpg' data-fancybox="gallery"  >
                    <img className='w-full h-auto' src='https://rtrf.ru/upload/iblock/83b/8u498zj3mjn9td1hzqz5dgju6k6sop7c.jpg' alt="" />

                </a>

                <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href='https://rtrf.ru/upload/iblock/6f7/0uivkstrnbap60kwq6t214p6ayl8qilp.jpg' data-fancybox="gallery"  >
                    <img className='w-full h-auto' src='https://rtrf.ru/upload/iblock/6f7/0uivkstrnbap60kwq6t214p6ayl8qilp.jpg' alt="" />

                </a>


                <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href='https://rtrf.ru/upload/iblock/d71/tfxi001nepba4c58itrda5bacxa4ath4.jpg' data-fancybox="gallery"  >
                    <img className='w-full h-auto' src='https://rtrf.ru/upload/iblock/d71/tfxi001nepba4c58itrda5bacxa4ath4.jpg' alt="" />

                </a>


                <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href='https://rtrf.ru/upload/iblock/bdd/dwsx28vtxt2qaw7sbhet0h5mh49clcr8.jpg' data-fancybox="gallery"  >
                    <img className='w-full h-auto' src='https://rtrf.ru/upload/iblock/bdd/dwsx28vtxt2qaw7sbhet0h5mh49clcr8.jpg' alt="" />

                </a>

                <a className='border border-solid border-[#EBEBEB] rounded-[4px] overflow-hidden' href='https://rtrf.ru/upload/iblock/be8/zgtb6wg4lfwi1m9da3k613qoykprxes2.jpg' data-fancybox="gallery"  >
                    <img className='w-full h-auto' src='https://rtrf.ru/upload/iblock/be8/zgtb6wg4lfwi1m9da3k613qoykprxes2.jpg' alt="" />

                </a>


            </div>

        </section>
    )
}

export default Cert




