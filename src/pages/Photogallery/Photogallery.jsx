import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import gallerydata from "../../data/photogallerydata.json";
import useFancybox from '../../components/Fansybox/Fancybox';


const Photogallery = () => {
    const { t } = useTranslation();
    const filterCategory = ["avtomobil", "production", "aboutCompany", "exhibitions"];

    const [activeCategory, setActiveCategory] = useState("avtomobil");

    const filteredData = gallerydata.filter(item => item.category === activeCategory);
    const [fancyboxRef] = useFancybox({});

    return (
        <section ref={fancyboxRef} className='container mx-auto px-4 xl:px-0 py-6 pb-10'>
            <div className='flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6'>
                <h1 className='text-2xl sm:text-[32px] fira font-medium leading-[118%]'>
                    {t("galleryTitle")}
                </h1>
                <Link
                    to="/video"
                    className='w-full sm:w-[180px] shrink-0 h-[44px] flex items-center justify-center hover:bg-[#ffd43a] rounded-[4px] border-2 border-[#fec80b]'
                >
                    {t("watchVideo")}
                </Link>
            </div>

            <div className='flex flex-wrap justify-start gap-2 sm:gap-4 md:gap-6 mb-6 sm:mb-8'>
                {filterCategory.map((category) => (
                    <button
                        key={category}
                        className={`category px-4 py-2 text-[16px] font-normal cursor-pointer fira text-black transition-all ${
                            activeCategory === category 
                                ? "active font-bold text-[#fec80b] border-b-2 border-[#fec80b]" 
                                : "text-black"
                        }`}
                        onClick={() => setActiveCategory(category)}
                    >
                        {t(`gal_${category}`, { defaultValue: category })}
                    </button>
                ))}
            </div>

            {/* Grid konteyneri */}
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-[180px] sm:auto-rows-[200px]'>
                {filteredData.length > 0 ? (
                    filteredData.map((item, index) => {
                        
                        const isBig = index % 15 === 4;

                        return (
                            <div 
                                key={item.id || index} 
                                className={`shadow-sm overflow-hidden relative ${
                                    isBig ? "sm:col-span-2 sm:row-span-2" : "col-span-1 row-span-1"
                                }`}
                            >
                                <img
                                    src={item.img}
                                    alt={item.title || "RusTrak foto"}
                                    className='w-full h-full object-cover cursor-pointer'
                                    data-fancybox="gallery"
                                />
                                {item.title && (
                                    <p className='p-3 text-sm font-medium text-gray-800 absolute bottom-0 left-0 bg-white/80 w-full'>
                                        {item.title}
                                    </p>
                                )}
                            </div>
                        );
                    })
                ) : (
                    <p className='col-span-1 sm:col-span-2 lg:col-span-4 text-center text-gray-500 py-6'>
                        {t("galleryNoImages")}
                    </p>
                )}
            </div>
        </section>
    );
};

export default Photogallery;