import React from 'react'
import { useTranslation } from 'react-i18next'

const Video = () => {
    const { t } = useTranslation();

    return (
        <section className='container px-4 xl:px-0 pb-10'>
            <div className='flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6'>
                <h1 className='text-2xl sm:text-[32px] fira font-medium leading-[118%]'>
                    {t("galleryTitle")}
                </h1>
                <button className='w-full sm:w-[180px] shrink-0 h-[44px] hover:bg-[#ffd43a] rounded-[4px] border-2 border-[#fec80b]  '>
                    {t("watchPhoto")}
                </button>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-2 w-full gap-6 lg:gap-10'>
                <iframe className='w-full aspect-video rounded-md' src="https://www.youtube.com/embed/08tNWRWhfo0?si=g2eqyal_906fK3AF" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                <iframe className='w-full aspect-video rounded-md' src="https://www.youtube.com/embed/rD2Jr1l0kfM?si=YiPM6srH6nL08LRG" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            </div>
        </section>
    )
}

export default Video






