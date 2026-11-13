import { useState } from 'react';
import gallerydata from "../../data/photogallerydata.json";
import useFancybox from '../../components/Fansybox/Fancybox';


const Photogallery = () => {
    const filterCategory = ["avtomobil", "production", "aboutCompany", "exhibitions"];

    const [activeCategory, setActiveCategory] = useState("avtomobil");

    const filteredData = gallerydata.filter(item => item.category === activeCategory);
    const [fancyboxRef] = useFancybox({});

    return (
        <section ref={fancyboxRef} className='container mx-auto py-6'>
            <div className='flex justify-between items-center mb-6'>
                <h1 className='text-[32px] fira font-medium leading-[118%]'>
                    Фотогалерея производителя автоспецтехники РусТрак
                </h1>
                <button className='w-[180px] h-[44px] hover:bg-[#ffd43a] rounded-[4px] border-2 border-[#fec80b]  '>
                    Смотреть видео
                </button>
            </div>

            <div className='flex justify-start gap-6 mb-8'>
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
                        {category}
                    </button>
                ))}
            </div>

            {/* Grid konteyneri */}
            <div className='grid grid-cols-4 gap-4 auto-rows-[200px]'>
                {filteredData.length > 0 ? (
                    filteredData.map((item, index) => {
                        
                        const isBig = index % 15 === 4;

                        return (
                            <div 
                                key={item.id || index} 
                                className={`shadow-sm overflow-hidden relative ${
                                    isBig ? "col-span-2 row-span-2" : "col-span-1 row-span-1"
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
                    <p className='col-span-4 text-center text-gray-500 py-6'>
                        rasm mavjud emas
                    </p>
                )}
            </div>
        </section>
    );
};

export default Photogallery;