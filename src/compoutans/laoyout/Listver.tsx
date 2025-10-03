import { CiSearch } from "react-icons/ci";
import { FaFire } from "react-icons/fa";
import { MdOutlineUpcoming } from "react-icons/md";
import { MdFavoriteBorder } from "react-icons/md";

import { IoIosCheckboxOutline } from "react-icons/io";
import Sarce from "../../feacuar/srace/sarce";
import { useState } from "react";

interface ListItemProps {
    title: string;
    icon: React.ReactNode;
}
const ListItem: React.FC<ListItemProps> = ({ title, icon }) => {
    return (
        <div className="border-none flex border p-3 rounded-2xl hover:text-white hover:bg-indigo-900 transition-colors duration-300">
            <div className="flex items-center text-emerald-900 text-[20px] dark:text-white hover:text-green-400">
                {icon}
                <button className="font-bold text-cyan-950 text-2xl pl-2 dark:text-white cursor-pointer hover:text-green-800 transition-colors duration-300">
                    {title}
                </button>
            </div>
        </div>
    )

}


function Listver() {

    const [issarce, searcHindel] = useState(false);
    const isHindaler = () => {
        searcHindel(!issarce)

    }
    return (
        <div className="w-[250px] h-full border-r border-gray-600 absolute p-2">
            {/* Quick Search */}
            <div onClick={() => searcHindel(!issarce)} className="  flex mb-2 border p-4 rounded-2xl hover:text-white hover:bg-indigo-700 transition-colors duration-300">
                <div className="flex items-center text-emerald-900 text-[20px] dark:text-white">
                    <CiSearch />
                    <span className="font-bold text-cyan-950 text-2xl pl-2 dark:text-white cursor-pointer hover:text-green-800 transition-colors duration-300">
                        Quick search...
                    </span>
                </div>
            </div>

            {/* New Releases */}
            <div className=" mb-2">
                <ListItem title="Trending" icon={<FaFire />} />
                <ListItem title=" New Releases" icon={<IoIosCheckboxOutline />} />
                <ListItem title="Coming Soon" icon={<MdOutlineUpcoming />} />
                <ListItem title="Favorites" icon={<MdFavoriteBorder />} />
            </div>
            {issarce && <Sarce isout={isHindaler} />}
        </div>

    );
}


export default Listver;