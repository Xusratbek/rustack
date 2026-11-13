import React from 'react'

const Promo = () => {
  return (
    <section className='container'>
        <h1 className='text-[32px] leading-[1.18] font-medium fira mb-[32px]'>Рекламные материалы</h1>
        <div className='mb-[40px] '>
            <h3 className='text-[24px] leading-[1.2] fira font-medium my-[10px]'>OOO РУСТРАК</h3>
            <a target="_blank" className='underline text-[18px] leading-[1.5] fira ' href="https://rtrf.ru/upload/iblock/dc7/05zscdtqwo09vw8ebd2dob3xwxa9c9wt.pdf">Завод-доработчик коммерческого транспорта</a>
        </div>
        <div className='flex flex-col mb-[40px]'>
            <h3 className='text-[24px] leading-[1.2] my-[10px] font-medium fira '>Автотопливозаправщики</h3>
            <a target="_blank" className='underline text-[18px] leading-[1.5] fira' href="https://rtrf.ru/upload/iblock/a33/aq4p9vkztmdcuz4h0knxnjbyps1hm5mx.pdf">Листовка ГАЗ NEXT</a>
            <a target="_blank" className='underline text-[18px] leading-[1.5] fira' href="https://rtrf.ru/upload/iblock/58c/kw4j96cw2tg7ydn92e81s7a9yrdpqc8s.pdf">Листовка ГАЗ</a>
            <a target="_blank" className='underline text-[18px] leading-[1.5] fira' href="https://rtrf.ru/upload/iblock/f48/c0qtzrjnfix9tvmknmvrcf7abaxssyau.pdf">Листовка FUSO</a>
        </div>

        <div className='flex flex-col mb-[40px]'>
            <h3 className='text-[24px] leading-[1.2] my-[10px] font-medium fira '>Автотопливозаправщики</h3>
            <a target="_blank" className='underline text-[18px] leading-[1.5] fira' href="https://rtrf.ru/upload/iblock/06d/nnn1put7h22qmnw702hiqrci3i986p2t.pdf">Листовка ГАЗ NEXT пищевая цистерна</a>
            <a target="_blank" className='underline text-[18px] leading-[1.5] fira' href="https://rtrf.ru/upload/iblock/a86/hfopgqh0pfvbej4cahrcl0lftaoixsno.pdf">Листовка FUSO пищевая цистерна</a>
        </div>
        

    </section>
  )
}

export default Promo