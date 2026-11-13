import React from 'react'

const Video = () => {
    return (
        <section className='container pb-8'>
            <div className='flex justify-between items-center mb-6'>
                <h1 className='text-[32px] fira font-medium leading-[118%]'>
                    Фотогалерея производителя автоспецтехники РусТрак
                </h1>
                <button className='w-[180px] h-[44px] hover:bg-[#ffd43a] rounded-[4px] border-2 border-[#fec80b]  '>
                    Смотреть фото
                </button>
            </div>
            <div className='flex w-full gap-24 '>
                <iframe width="630" height="360" src="https://www.youtube.com/embed/08tNWRWhfo0?si=g2eqyal_906fK3AF" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                <iframe width="630" height="360" src="https://www.youtube.com/embed/rD2Jr1l0kfM?si=YiPM6srH6nL08LRG" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
        </section>
    )
}

export default Video






