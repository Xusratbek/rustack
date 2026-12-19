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
        <section className='container px-4 xl:px-0 py-6 pb-12'>
            <h1 className='text-2xl sm:text-[32px] leading-[1.18] font-medium mb-5 sm:mb-[32px] fira' >{t("vacanciesTitle")}</h1>
            <Collapse
                size="large"
                items={[{
                    key: '1', label: t("vacJob1"), children:
                        <div>
                            <h3 className='text-base sm:text-[18px] leading-[1.1] font-medium fira'>{t("vacResp")}</h3>
                            <ul className='list-disc px-5 sm:px-8 leading-[1.5] py-1 text-base sm:text-[18px]'>
                                <li className=''>{t("vacResp1")}</li>
                                <li>{t("vacResp2")}</li>
                            </ul>
                            <div className='pt-6'>
                                <h3 className='text-base sm:text-[18px] leading-[1.1] font-medium fira'>{t("vacReq")}</h3>

                                <ul className='list-disc fira leading-[1.5] px-5 sm:px-8 py-1 text-base sm:text-[18px]'>
                                    <li>{t("vacReq1")}</li>
                                    <li>{t("vacReq2")}</li>
                                </ul>
                            </div>

                            <div className='py-6'>
                                <h3 className='text-base sm:text-[18px] leading-[1.1] font-medium fira'>{t("vacCond")}</h3>

                                <ul className='list-disc fira leading-[1.5] px-5 sm:px-8 py-1 text-base sm:text-[18px]'>
                                    <li>{t("vacReq2")}</li>
                                    <li>{t("vacCond1")}</li>
                                    <li>{t("vacCond2")}</li>
                                    <li>{t("vacCond3")}</li>
                                </ul>
                            </div>

                            <div className='mt-4 px-0 sm:px-8'>
                                <button onClick={() => setCallModal(!callModal)} className='bg-[#fec80b] rounded-[4px] w-[163px] h-[43px] text-[16px] leading-[110%] fira'>{t("vacApply")}</button>
                            </div>


                        </div>

                }]}
            />

            {/* modal  */}


            <div onClick={closeCallModal} className={`bg-[#00000099] z-50 items-center justify-center fixed inset-0 p-4 overflow-y-auto ${callModal ? 'flex' : 'hidden'}`}>
                <div onClick={(e) => e.stopPropagation()} className='z-10 w-full max-w-[480px] max-h-[90vh] overflow-y-auto bg-white rounded-md'>
                    <div className='flex justify-end p-2'>
                        <CloseOutlined style={{ fontSize: "28px" }} onClick={closeCallModal} />
                    </div>
                    <div className='py-6 sm:py-8'>
                        <div className='text-[#000000] flex flex-col items-center px-4 text-center'>
                            <h3 className='fira font-medium text-2xl sm:text-3xl leading-[120%]'>{t("vacModalTitle")}</h3>
                            <p className='fira font-normal text-sm sm:text-base leading-[130%] '>{t("vacModalRole")}</p>
                        </div>
                        <form className='px-5 sm:px-12 md:px-16'>
                            <div className='flex py-4 flex-col'>
                                <label className='text-sm leading-none text-[#000000] mb-[5px]' htmlFor="">{t("yourName")} *</label>
                                <input className='w-full border rounded-sm py-2 pl-3 pr-4 sm:pr-[41px] border-solid outline-none focus:border-[#FEC80B] focus:shadow-[0px_0px_8px_rgba(254,200,11,0.4)] border-[#a2a2a2]' type="text" placeholder={t("yourNameInput")} />
                            </div>

                            <div className='flex pb-4 flex-col'>
                                <label className='text-sm leading-none text-[#000000] mb-[5px]' htmlFor="">E-mail *</label>
                                <input className='w-full border rounded-sm py-2 pl-3 pr-4 sm:pr-[41px] border-solid  outline-none focus:border-[#FEC80B] focus:shadow-[0px_0px_8px_rgba(254,200,11,0.4)] border-[#a2a2a2] ' type="email" placeholder='your@mail.com' />

                            </div>


                            <div className='flex pb-4 flex-col'>
                                <label className='text-sm leading-none text-[#000000] mb-[5px]' htmlFor="">{t("phoneNumber")} *</label>
                                <input className='w-full border rounded-sm py-2 pl-3 pr-4 sm:pr-[41px] border-solid  outline-none focus:border-[#FEC80B] focus:shadow-[0px_0px_8px_rgba(254,200,11,0.4)] border-[#a2a2a2] ' type="tel" placeholder={t("phoneNumberInput")} />

                            </div>


                            <div className='flex flex-col'>
                                <label className='text-sm leading-none text-[#000000] mb-[5px]' htmlFor="">{t("vacResume")}</label>
                                <input className='w-full border rounded-sm py-2 pl-3 pr-4 sm:pr-[41px] border-solid  outline-none focus:border-[#FEC80B] focus:shadow-[0px_0px_8px_rgba(254,200,11,0.4)] border-[#a2a2a2] ' type="tel" placeholder='https:// ...' />

                            </div>

                            <div className='mt-4 flex items-start gap-2'>
                                <input type='checkbox' className='shrink-0' />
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