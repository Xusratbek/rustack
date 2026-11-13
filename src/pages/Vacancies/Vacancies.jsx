import { useState } from 'react'
import { Collapse } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { useTranslation } from "react-i18next";

const Vacancies = () => {
    const [callModal, setCallModal] = useState(false)
    const { t } = useTranslation();

    const openCallModal = () => {
        setCallModal(true)
    }

    const closeCallModal = () => {
        setCallModal(false)
    }
    return (
        <section className='container py-6'>
            <h1 className='text-[32px] leading-[1.18] font-medium mb-[32px] fira' >Вакансии</h1>
            <Collapse
                size="large"
                items={[{
                    key: '1', label: 'Автоэлектрик', children:
                        <div>
                            <h3 className='text-[18px] leading-[1.1] font-medium fira'>Обязанности:</h3>
                            <ul className='list-disc px-8 leading-[1.5] py-1 text-[18px]'>
                                <li className=''>электромонтаж осветительного оборудования</li>
                                <li>монтаж электрооборудования и надстроек на спецавтомобили</li>
                            </ul>
                            <div className='pt-6'>
                                <h3 className='text-[18px] leading-[1.1] font-medium fira'>Требования:</h3>

                                <ul className='list-disc fira leading-[1.5]  px-8 py-1 text-[18px]'>
                                    <li>опыт работы приветствуется</li>
                                    <li>желание обучаться новому</li>
                                </ul>
                            </div>

                            <div className='py-6'>
                                <h3 className='text-[18px] leading-[1.1] font-medium fira'>Условия:</h3>

                                <ul className='list-disc fira leading-[1.5] px-8 py-1 text-[18px]'>
                                    <li>желание обучаться новому</li>
                                    <li>полный соцпакет</li>
                                    <li>отапливаемый цех, хорошие бытовые условия</li>
                                    <li>предоставляем обучение по данному направлению</li>
                                </ul>
                            </div>

                            <div className='mt-4 px-8'>
                                <button onClick={() => setCallModal(!callModal)} className='bg-[#fec80b] rounded-[4px] w-[163px] h-[43px] text-[16px] leading-[110%] fira'>Откликнуться</button>
                            </div>


                        </div>

                }]}
            />

            {/* modal  */}


            <div onClick={closeCallModal} className={`bg-[#00000099] z-50 items-center justify-center absolute inset-0 top-0 left-0 ${callModal ? 'flex' : 'hidden'}`}>
                <div onClick={(e) => e.stopPropagation()} className='z-10 mt-6 bg-white rounded-md'>
                    <div className='flex justify-end p-2'>
                        <CloseOutlined style={{ fontSize: "28px" }} onClick={closeCallModal} />
                    </div>
                    <div className='py-8 '>
                        <div className='text-[#000000] flex flex-col items-center '>
                            <h3 className='fira font-medium text-3xl leading-[120%]'>Оставить заявку</h3>
                            <p className='fira font-normal text-base leading-[130%] '>на вакансию «Автоэлектрик»</p>
                        </div>
                        <form className='px-16  '>
                            <div className='flex py-4 flex-col'>
                                <label className='text-sm leading-none text-[#000000] mb-[5px]' htmlFor="">{t("yourName")} *</label>
                                <input className='border rounded-sm py-2 pl-3 pr-[41px] border-solid outline-none focus:border-[#FEC80B] focus:shadow-[0px_0px_8px_rgba(254,200,11,0.4)] border-[#a2a2a2]' type="text" placeholder={t("yourNameInput")} />
                            </div>

                            <div className='flex pb-4 flex-col'>
                                <label className='text-sm leading-none text-[#000000] mb-[5px]' htmlFor="">E-mail *</label>
                                <input className='border rounded-sm py-2 pl-3 pr-[41px] border-solid  outline-none focus:border-[#FEC80B] focus:shadow-[0px_0px_8px_rgba(254,200,11,0.4)] border-[#a2a2a2] ' type="email" placeholder='your@mail.com' />

                            </div>


                            <div className='flex pb-4 flex-col'>
                                <label className='text-sm leading-none text-[#000000] mb-[5px]' htmlFor="">{t("phoneNumber")} *</label>
                                <input className='border rounded-sm py-2 pl-3 pr-[41px] border-solid  outline-none focus:border-[#FEC80B] focus:shadow-[0px_0px_8px_rgba(254,200,11,0.4)] border-[#a2a2a2] ' type="tel" placeholder={t("phoneNumberInput")} />

                            </div>


                            <div className='flex flex-col'>
                                <label className='text-sm leading-none text-[#000000] mb-[5px]' htmlFor="">Ссылка на резюме</label>
                                <input className='border rounded-sm py-2 pl-3 pr-[41px] border-solid  outline-none focus:border-[#FEC80B] focus:shadow-[0px_0px_8px_rgba(254,200,11,0.4)] border-[#a2a2a2] ' type="tel" placeholder='https:// ...' />

                            </div>

                            <div className='mt-4  flex gap-2'>
                                <input type='checkbox' />
                                <p className='fira text-sm'>{t("agree")} <a className='text-[#551A8B] ' href=''>{t("processing")}</a> </p>

                            </div>


                            <button className='bg-[#FEC80B] mt-10 fira leading-[110%] w-full py-4 rounded-md '>{t("submitRequest")}</button>
                            
                        </form>
                    </div>
                </div>
            </div>


        </section>
    )
}

export default Vacancies