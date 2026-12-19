import logo from '../../assets/images/logo.png'
import arrow from '../../assets/icons/arrow.png'
import phone from '../../assets/icons/phone.svg'

import favorites from '../../assets/icons/favorites.svg'
import { useState, useEffect, useRef } from 'react'
import Modal from '../Modal/Modal'
import { NavLink } from 'react-router-dom'
import { SearchOutlined } from '@ant-design/icons';
import { DownOutlined } from '@ant-design/icons';
import { Dropdown, Space } from 'antd';
import CatologModal from '../Modal/CatologModal'
import { useTranslation } from 'react-i18next'
import search from '../../assets/icons/search.svg'
import ru from "../../assets/icons/ru.svg"
import us from "../../assets/icons/us.svg"
import uz from "../../assets/icons/uz.svg"
import { ShoppingCart } from 'lucide-react'



const languages = [
  {
    code: 'uz',
    label: 'UZ',
    flag: uz,
  },
  {
    code: 'ru',
    label: 'RU',
    flag: ru,
  },
  {
    code: 'en',
    label: 'US',
    flag: us,
  },
];

const Header = () => {


  const {t, i18n } = useTranslation();

  const currentLangCode = i18n.language?.slice(0, 2) || 'ru';

  const currentLanguage =
    languages.find((lang) => lang.code === currentLangCode) || languages[1];

  const handleMenuClick = ({ key }) => {
    i18n.changeLanguage(key);
  };


  const menuItems = languages.map((lang) => ({
    key: lang.code,
    label: (
      <div
        className={`flex items-center justify-between gap-3 px-2 py-1 rounded-lg ${currentLanguage.code === lang.code ? 'bg-amber-400 font-bold' : ''
          }`}
      >
        <img
          src={lang.flag}
          alt={lang.label}
          style={{ width: 24, height: 24, borderRadius: '50%', objectFit: 'cover' }}
        />
        <span>{lang.label}</span>
      </div>
    ),
  }));





  const [selectedCode, setSelectedCode] = useState('uz');
  const [hoursModalOpen, setHoursModalOpen] = useState(false)
  const hoursModalRef = useRef(null)
  const [callModal, setCallModal] = useState(false)

  // 
  const [catalogModal, setCatalogModal] = useState(false)
  const [aboutModal, setAboutModal] = useState(false)
  const [mediaModal, setMediaModal] = useState(false)

  const openCatologModal = () => {
    setCatalogModal(true)
  }

  const closeCatalogModal = () => {
    setCatalogModal(false)
  }



  const handleChange = value => {
    console.log(`selected ${value}`);
  };

  const openHoursModal = () => {
    setHoursModalOpen(true)
  }

  const closeHourseModal = () => {
    setHoursModalOpen(false)
  }

  useEffect(() => {
    if (!hoursModalOpen) return

    const handleClickOutside = (e) => {
      if (hoursModalRef.current && !hoursModalRef.current.contains(e.target)) {
        closeHourseModal()
      }
    }

    window.addEventListener('click', handleClickOutside)

    return () => {
      window.removeEventListener('click', handleClickOutside)
    }
  }, [hoursModalOpen])

  const openCallModal = () => {
    setCallModal(true)
  }

  const closeCallModal = () => {
    setCallModal(false)
  }

  const closeMenuModal = () => {
    setCatalogModal(false)
    setAboutModal(false)
    setMediaModal(false)
  }

  const toggleCatalog = () => {
    if (catalogModal || aboutModal || mediaModal) {
      closeMenuModal()
    } else {
      setCatalogModal(true)
    }
  };

  useEffect(() => {
    const scrollClosed = callModal || catalogModal || aboutModal || mediaModal

    if (scrollClosed) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }


    return () => {
      document.body.style.overflow = ''
    }
  }, [callModal, catalogModal, aboutModal, mediaModal])



  return (
    <>
      <header className='container pt-3.5 max-lg:pt-3 max-lg:pb-2 px-4 xl:px-0 pb-2 flex justify-between items-center gap-3 w-full'>
        <div className='flex items-center gap-1.5 min-w-0' >

          <a href="/" className='shrink-0'>
            <img src={logo} alt="logo" className='max-sm:h-8 max-sm:w-auto' />
          </a>
          <div className='h-5.75 w-0.5 bg-[#FEC80B] max-lg:hidden '>

          </div>
          <a className='fira text-[14px] max-lg:hidden leading-none max-w-44 text-[#000000]' href="">

            {t("productionAndSale")}
          </a>

        </div>

        <div className='flex justify-between gap-[80px] max-xl:gap-[30px] max-sm:gap-3 items-center shrink-0'>
          <a ref={hoursModalRef} className='flex max-sm:hidden flex-col relative'>
            <button onClick={() => setHoursModalOpen((v) => !v)} className='flex w-full max-sm:hidden max-lg:hidden items-center justify-end gap-1 '>
              <span className='max-w-5xl max-sm:hidden text-[16px] leading-[1.3]'>{t("workingHours")}</span>
              <img className='transition-transform max-sm:hidden duration-300 ease-out' style={{ transform: hoursModalOpen ? "rotate(180deg)" : "rotate(0deg)" }} src={arrow} alt="arrow" />
            </button>
            <span className='text-[15px] max-sm:hidden text-right max-md:hidden max-w-5xl leading-[1.13] whitespace-nowrap max-lg:max-w-[156px] max-lg:whitespace-normal max-lg:text-end text-[#a2a2a2]'>
              {t("adress")}
            </span>
            <div onClick={(e) => e.stopPropagation()} className={hoursModalOpen ? "flex flex-col gap-1 absolute right-0 top-5 text-end bg-white p-[14px] shadow-[0px_0px_24px_rgba(150,150,150,0.12)]" : "hidden"}>
              <div className='fira text-[14px]  font-normal leading-none'>
                <span > {t("monFri")} :</span>
                <span> {t("hour")} </span>
              </div>
              <div className='fira text-[14px] text-left '>
                <span> {t("satSun")}:</span>
                <span> {t("closed")}</span>
              </div>
            </div>
          </a>


          <div className='flex gap-4'>
            <div className='flex max-sm:hidden flex-col  '>
              <div className='flex w-full items-center justify-end gap-1 '>
                <span className=' text-[#a2a2a2] text-[16px] md:text-[15px]  leading-[1.3]'>{t("forRegions")}:</span>
                <a className='text-[#a2a2a2] text-[15px] leading-[1.13]' href="tel:88005110525">8 (800)-511-05-25</a>
              </div>
              <div className='flex w-full   max-md:flex   items-center gap-1 '>
                <span className='text-left text-[#a2a2a2] max-md:text-[15px] text-[15px] whitespace-nowrap leading-[1.3]'>{t("nizhnyNovgorod")}:</span>

                <a className='text-[#a2a2a2] text-[15px] leading-[1.13] whitespace-nowrap ' href="tel:88005110525">8 (831) 235-25-51</a>
              </div>
            </div>
            <button onClick={openCallModal} className='bg-[#FEC80B] flex items-center justify-center hidden md:flex w-[46px] h-[46px] rounded-full'>

              <img className='w-[24px] h-[24px]' src={phone} alt="" />


            </button>
            <a className='bg-[#FEC80B] flex md:hidden  px-3 py-2 rounded-full' href="tel:+998918295305">
              <img src={phone} alt="" />
            </a>
          </div>
        </div>
      </header>
      <hr className='text-[#FEC80B]' />
      <div className='px-4 xl:px-0 max-lg:pt-4 max-lg:pb-4 flex items-center gap-4 sm:gap-10 justify-between container pt-2 pb-6'>
        <div className='flex gap-4 sm:gap-8 items-center'>
          <div>
            <button onClick={toggleCatalog} className='flex gap-4 max-lg:gap-1  px-5 py-2.5  bg-[#fec80b] rounded-sm border-none  items-center'>
              <div className='flex flex-col gap-1 items-center'>
                <div className={`${catalogModal || aboutModal || mediaModal ? 'rotate-[45deg] relative top-1' : ''} burger-line `}></div>
                <div className={`${catalogModal || aboutModal || mediaModal ? 'hidden' : ' '} burger-line duration-200`} ></div>
                <div className={`${catalogModal || aboutModal || mediaModal ? 'rotate-[-45deg] relative top-[-2px]' : ''} burger-line`} ></div>

              </div>
              <span className=' hidden sm:inline fira font-normal text-lg leading-[110%]   hover:bg-yellow '>{t("catalog")}</span>

            </button>
          </div>
          <nav className='max-lg:hidden'>
            <ul className='flex justify-center gap-10 max-xl:gap-6 fira font-normal text-base leading-[130%]'>
              <li className='flex gap-1 items-center'>
                <button onClick={() => setAboutModal((e) => !e)} className='fira flex items-center gap-2 font-normal text-base leading-[130%]'>
                  {t("aboutUs")}
                  <img className='transition-transform duration-300 ease-out' style={{ transform: aboutModal ? "rotate(180deg)" : "rotate(0deg)" }} src={arrow} alt="arrow" />

                </button>
              </li>
              <li className='flex gap-1 items-center'>
                <button onClick={() => setMediaModal((e) => !e)} className='fira flex items-center gap-2 font-normal text-base leading-[130%]'>
                  {t("media")}
                  <img className='transition-transform duration-300 ease-out' style={{ transform: mediaModal ? "rotate(180deg)" : "rotate(0deg)" }} src={arrow} alt="arrow" />

                </button>
              </li>
              <li className='flex items-center'>
                <NavLink onClick={closeMenuModal} className='fira font-normal text-base leading-[130%]' to={"/service"}> {t("service")} </NavLink>
              </li>
              <li className='flex items-center'>
                <NavLink onClick={closeMenuModal} className='fira font-normal text-base leading-[130%]' to={"/remont"}> {t("repair")} </NavLink>
              </li>
              <li className='flex items-center'>
                <NavLink onClick={closeMenuModal} className='fira font-normal text-base leading-[130%]' to={"/news"}> {t("news")} </NavLink>
              </li>
              <li className='flex items-center'>
                <NavLink onClick={closeMenuModal} className='fira font-normal text-base leading-[130%]' to={"/contact"}> {t("contacts")} </NavLink>
              </li>

            </ul>
          </nav>
        </div>

        <div className='flex gap-5 items-center max-md:gap-3 shrink-0'>
          <div className='w-[312px] py-2  max-xl:hidden rounded-3xl flex focus-within:shadow-[0px_0px_8px_rgba(254,200,11,0.4)] px-4 border border-solid border-[#FEC80B]'>
            <input className='outline-none w-[93%]' type="text" />
            <button>
              <SearchOutlined className='text-xl' />
            </button>
          </div>
          <button className='max-md:block hidden'>
            <SearchOutlined className='text-3xl' />
          </button>
          <NavLink to={""} > <ShoppingCart /> </NavLink>
          <NavLink to={""} > <img className='w-[30px] h-[30px]' src={favorites} alt="" /> </NavLink>
          <Dropdown
            menu={{
              items: menuItems,
              onClick: handleMenuClick,
            }}
            trigger={['click']}
            placement="bottomRight"
          >
            <div className="cursor-pointer flex items-center">
              <Space style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                <img
                  src={currentLanguage.flag}
                  alt={currentLanguage.label}
                  className="w-8 h-8 rounded-full object-cover"
                />
              </Space>
            </div>
          </Dropdown>
        </div>
      </div>
      <Modal closeCallModal={closeCallModal} callModal={callModal} />
      <CatologModal catalogModal={catalogModal} aboutModal={aboutModal} mediaModal={mediaModal} closeMenu={closeMenuModal} />
    </>
  )
}

export default Header