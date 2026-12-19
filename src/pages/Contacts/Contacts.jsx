import React from 'react'
import { useTranslation } from 'react-i18next'
import contactdata from '../../data/contact.json'
import { formatPhoneExt } from '../../utils/i18nHelpers.js'

const Contacts = () => {
  const { t } = useTranslation();

  return (
    <section className='container px-4 xl:px-0 pb-10'>
      <div>
        <h1 className='text-2xl sm:text-[32px] fira leading-[1.18] font-medium mb-5 sm:mb-[32px]'>{t("contactsTitle")}</h1>
        <div className='w-full flex flex-col lg:flex-row'>
          <div className='w-full lg:w-[30%] flex flex-col justify-between gap-6 bg-[#FEC80B] p-6 sm:p-[32px]'>
            <div>
              <p className='text-[18px] fira leading-[1.5]'>
                {t("contactsAddress")}
              </p>
            </div>
            <div className='text-[18px] leading-[1.5] fira '>
              <div>
                <b>{t("nizhnyNovgorod")}: </b>
                <a href="tel:88312250055" >8 (831) 235-25-17</a>
              </div>
              <div>
                <b>{t("forRegions")}:  </b>
                <a href="tel:88005110525" > 8 (800)-511-05-25</a>
              </div>
              <div>
                <b>{t("emailLabel")} </b>
                <a href="mailto:info+8425@rtrf.ru" > info+8425@rtrf.ru</a>

              </div>
            </div>
            <div>
              <b>{t("serviceAppointment")} </b>
              <a href="tel:88312250055" >8 (831) 225-00-55</a>
            </div>

          </div>
          <iframe
            className='w-full lg:w-[70%]'
            src="https://maps.google.com/maps?q=Urganch,Uzbekistan&z=13&output=embed"
            width="100%"
            height="320"
            loading="lazy"
          />
        </div>
      </div>
      <div className='w-full mt-14 md:mt-[130px]'>
        <h2 className='fira text-2xl sm:text-[32px] mb-5 sm:mb-[32px] leading-[1.18] font-medium '>{t("employees")}</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
          {
            contactdata.map((item, idx) => (
              <div key={idx} className='shadow-[0_0_24px_rgba(150,150,150,0.12)] p-4 w-full min-h-[340px] h-full flex flex-col justify-between gap-4 bg-[#ffffff] border border-solid rounded-[8px] border-[#ebebeb]'>
                <div className='flex flex-col items-center '>
                  <img className='w-[139px] h-[139px]' src={item.img} alt="" />
                  <h4 className='text-[24px] text-center  leading-[1.2] font-medium fira '>{t(`employee_${idx}_name`, { defaultValue: item.full_name })}</h4>
                  <span className='text-[16px] text-center leading-[1.3] text-[#a2a2a2] fira'>{t(`employee_${idx}_pos`, { defaultValue: item.position })}</span>
                </div>
                <div className='text-center text-[16px] leading-[1.3] fira flex flex-col '>
                  <a href={`tel:${item.phone}`} >{formatPhoneExt(t, item.phone)}</a>
                  <a href={`tel:${item.mobile}`} >{item.mobile}</a>
                  <a href={`mailto:${item.email}`} >{item.email}</a>
                </div>
              </div>

            ))
          }
        </div>

      </div>
    </section>
  )
}

export default Contacts








