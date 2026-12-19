import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import arrow from '../../assets/icons/arrow.png'
import { useTranslation } from 'react-i18next'

const categoryLinks = [
    { to: '/catalog/Curtain-trucks', labelKey: 'curtain_cars' },
    { to: '/catalog/Crane-manipulators', labelKey: 'truck_mounted_cranes' },
    { to: '/catalog/Fuel-bowsers', labelKey: 'fuel_tankers' },
    { to: '/catalog/Aerial-work-platforms', labelKey: 'truck_mounted_hydraulic_lifts' },
    { to: '/catalog/Tanker-trucks', labelKey: 'tank_trucks' },
    { to: '/catalog/Tow-trucks', labelKey: 'car_tow_trucks' },
    { to: '/catalog', labelKey: 'flatbed_trucks', end: true },
    { to: '/catalog/Insulated-vans', labelKey: 'insulated_vans' },
    { to: '/catalog/Container-chassis-trucks', labelKey: 'container_ships' },
    { to: '/catalog/Hook-lifts', labelKey: 'hooklifts' },
    { to: '/catalog/Dump-trucks', labelKey: 'dump_trucks' },
    { to: '/catalog/Adr-category-trucks', labelKey: 'adr_vehicles' },
]

const aboutLinks = [
    { to: '/about', labelKey: 'about_company' },
    { to: '/news', labelKey: 'news' },
    { to: '/partners', labelKey: 'partners' },
    { to: '/production', labelKey: 'production' },
    { to: '/suppliers', labelKey: 'suppliers_partners' },
    { to: '/reviews', labelKey: 'reviews' },
    { to: '/cert', labelKey: 'certificates' },
    { to: '/vacancies', labelKey: 'vacancies' },
    { to: '/leasing', labelKey: 'credit_leasing' },
]

const mediaLinks = [
    { to: '/photogallery', labelKey: 'photo_gallery' },
    { to: '/video', labelKey: 'video' },
    { to: '/promo', labelKey: 'advertising_materials' },
    { to: '/info', labelKey: 'information_materials' },
]

const mainLinks = [
    { to: '/service', labelKey: 'service' },
    { to: '/remont', labelKey: 'repair' },
    { to: '/news', labelKey: 'news' },
    { to: '/contact', labelKey: 'contacts' },
]

const getLinkClass = ({ isActive }) =>
    isActive ? 'text-[#fec80b] duration-200' : 'hover:text-[#fec80b] duration-200'

const CatologModal = ({ catalogModal, aboutModal, mediaModal, closeMenu }) => {

    const [hoursModalOpen, setHoursModalOpen] = useState(false)
    const [aboutUsModalOpen, setAboutUsModalOpen] = useState(false)
    const { t } = useTranslation();

    const handleLinkClick = () => {
        closeMenu?.()
        window.scrollTo({ top: 0 })
    }

    return (
        <div className={`${catalogModal || aboutModal || mediaModal ? 'block' : 'hidden'} fixed inset-x-0 top-[118px] sm:top-[136px] lg:top-[146px] bottom-0 z-50 w-full overflow-y-auto duration-300 bg-[#F9F9F9]`}>
            <div className='container px-4 xl:px-0 py-6 pb-12 grid grid-cols-3 max-sm:grid-cols-1 max-md:grid-cols-2 max-md:gap-6 gap-8'>
                <div className='flex flex-col gap-4'>
                    <h3 onClick={() => setHoursModalOpen((e) => !e)} className='fira flex items-center gap-2 font-extrabold text-2xl '>
                        {t("categories")}
                        <img className=' hidden max-sm:block transition-transform duration-300 ease-out' style={{ transform: hoursModalOpen ? "rotate(180deg)" : "rotate(0deg)" }} src={arrow} alt="arrow" />

                    </h3>
                    <ul className='flex flex-col gap-4 fira text-base font-normal leading-[130%]'>
                        {categoryLinks.map((item) => (
                            <li key={item.labelKey}>
                                <NavLink
                                    to={item.to}
                                    end={item.end}
                                    onClick={handleLinkClick}
                                    className={getLinkClass}
                                >
                                    {t(item.labelKey)}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                </div>
                <div className='flex flex-col gap-4'>
                    <h3 onClick={() => setAboutUsModalOpen((e) => !e)} className='fira font-extrabold text-2xl flex items-center gap-2' >
                        {t("aboutUs")}
                        <img className='hidden max-sm:block transition-transform duration-300 ease-out' style={{ transform: aboutUsModalOpen ? "rotate(180deg)" : "rotate(0deg)" }} src={arrow} alt="arrow" />

                    </h3>
                    <ul className='flex flex-col gap-4 fira text-base font-normal leading-[130%]'>
                        {aboutLinks.map((item) => (
                            <li key={item.labelKey}>
                                <NavLink
                                    to={item.to}
                                    onClick={handleLinkClick}
                                    className={getLinkClass}
                                >
                                    {t(item.labelKey)}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className='flex justify-between  max-lg:flex-col max-md:gap-4 max-lg:justify-start max-lg:gap-12'>
                    <div className='flex flex-col gap-4'>
                        <h3 className='fira font-extrabold text-2xl '>{t("media")}</h3>
                        <ul className='flex flex-col gap-4 fira text-base font-normal leading-[130%]'>
                            {mediaLinks.map((item) => (
                                <li key={item.labelKey}>
                                    <NavLink
                                        to={item.to}
                                        onClick={handleLinkClick}
                                        className={getLinkClass}
                                    >
                                        {t(item.labelKey)}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className='flex flex-col gap-4 fira text-2xl font-extrabold leading-[160%]'>
                        {mainLinks.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                onClick={handleLinkClick}
                                className={({ isActive }) =>
                                    `fira font-extrabold text-2xl duration-200 ${isActive ? 'text-[#fec80b]' : 'hover:text-[#fec80b]'}`
                                }
                            >
                                {t(item.labelKey)}
                            </NavLink>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default CatologModal