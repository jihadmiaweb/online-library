

import { MdFavoriteBorder } from "react-icons/md";
import type { IProduct } from "./data";


function Podatecatepopup({ onclick, item, sitcate }: { onclick: () => void; item: IProduct; sitcate: (item: IProduct) => void; }) {
    return (
        <div className="w-full h-screen fixed top-0 left-0 bg-white/0 backdrop-blur-md z-10 flex justify-center items-center">
            <div className="w-[600px] h-60 border-none pl-2  bg-white rounded-[6px] ml-[60px] border border-amber-500 ">

                <div className="flex gap-4 h-full">



                    {/* Text Section */}
                    <div className="flex-1 text-neutral-950 flex flex-col justify-center">
                        <h1 className="text-[16px] font-bold">{item.name}</h1>
                        <span className="text-[10px] font-normal text-gray-600">{item.category}</span>
                        <p className="mt-1 text-sm leading-relaxed">
                            {item.description}
                        </p>

                        <div className="pt-3 flex gap-5 ">
                            <button onClick={() => sitcate(item)} className="  hover:bg-cyan-300     hover:text-fuchsia-800   transition-colors duration-300   rounded-[3px]  bg-cyan-900 p-1 dark:text-white cursor-pointer  ">${item.price} | Add to cart</button>
                            <button className="hover:text-fuchsia-800   transition-colors duration-300  text-[30px] p-1.5 text-pink-800 border-3 rounded-[5px] border-cyan-950"><MdFavoriteBorder /></button>
                            <button onClick={() => onclick()} className=" px-2 hover:bg-cyan-300     hover:text-fuchsia-800   transition-colors duration-300   rounded-[3px]  bg-emerald-800 p-1 dark:text-white cursor-pointer  ">Close</button>

                        </div>
                    </div>
                    <div className="w-[160px] flex-shrink-0">
                        <img className="w-full h-full object-cover rounded" src={item.image} alt="Poster" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Podatecatepopup;



