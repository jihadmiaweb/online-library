import { FaStar } from "react-icons/fa";
import { MdFavoriteBorder } from "react-icons/md";
import Podatecatepopup from "./podatecatepopup";
import { useState } from "react";
import type { IProduct } from "./data";
import { GiEternalLove } from "react-icons/gi";
import type { indale } from "./podateCate";




const PoudetList = ({ item, sitcate, setpodate }: { item: IProduct; sitcate: any; setpodate: indale }) => {
    const [ispopupdata, sitout] = useState(false)

    const ishindeler = () => {
        sitout(!ispopupdata)
    }

    return (
        <div className=" border border-gray-400  rounded-[5px] p-2 ">
            <img onClick={() => sitout(!ispopupdata)} className="w-full" src={item.image} alt="Item" />

            <div>
                <h1 className=" font-bold text-[15px] dark:text-white ">{item.name}</h1>
                <span className="text-[10px] dark:text-white">{item.category}</span>
                <div className=" flex gap-2 pt-1 text-cyan-900 ">

                    {Array(item.rating).fill(null).map((_, i) => <FaStar key={i} className="hover:text-green-900 transition-colors duration-300" />)}



                </div>
                <div className="pt-1 flex justify-between gap-1">
                    <button onClick={() => sitcate(item)} className="  hover:bg-cyan-300     hover:text-fuchsia-800   transition-colors duration-300   rounded-[3px]  bg-cyan-900 p-1.5  dark:text-white cursor-pointer  ">${item.price} | Add to cart</button>
                    <button onClick={() => setpodate(item.id)} className="hover:text-fuchsia-800   transition-colors duration-300  text-[30px] p-1.5 text-pink-800 border-1 border-cyan-950">
                        {item.isFavaret
                            ? <GiEternalLove />
                            : <MdFavoriteBorder />

                        }
                    </button>
                </div>
            </div>
            {ispopupdata && <Podatecatepopup item={item} onclick={ishindeler} sitcate={sitcate} />}
        </div>
    );
}

export default PoudetList;
