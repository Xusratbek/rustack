import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import partners from '../../data/partners.json'


const Partners = () => {
    const { t } = useTranslation();
    const [openText,setOpenText]=useState(false)





  return (
    <section className='container px-4 xl:px-0 pb-10'>

        <h1 className='text-2xl sm:text-[32px] leading-[1.18] font-medium fira '>{t("partners")}</h1>
        {
            partners.map((item, idx) => (
                <div key={idx} className='py-6'>
                    <h3 className='text-xl sm:text-[24px] leading-[1.2] font-medium fira mb-4 sm:mb-[32px]'>{t(`partner_${idx}_name`, { defaultValue: item.name })}</h3>
                    <p className={`max-w-[882px] text-base sm:text-[18px] leading-[1.5] ${openText ? '' : 'line-clamp-6' } fira mb-[10px]`}>{t(`partner_${idx}_desc`, { defaultValue: item.description })}</p>
                    {item.link && (
                        <button type="button" onClick={() => setOpenText(!openText)} className='text-base sm:text-[18px] fira leading-[1.5] opacity-[0.5] underline text-[#000000] bg-transparent border-0 p-0 cursor-pointer block'>{t('readFull')}</button>
                    )}
                    {item.url && (
                        <a className='text-base sm:text-[18px] fira leading-[1.5] opacity-[0.5] underline text-[#000000] break-all' href={item.url}>{item.url}</a>
                    )}
                </div>
            ))
        }

    </section>
  )
}

export default Partners







