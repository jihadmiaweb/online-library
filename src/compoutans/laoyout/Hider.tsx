import { MdLightMode } from "react-icons/md";
import { FaCartPlus } from "react-icons/fa";
import { useEffect, useState } from "react";
import { themeModeHandler } from "../../ulise/themModial";
import CartPopup from "../../feacuar/cat/catpopup";
import type { Icat, Ihinadl } from "./MineLouyot";



function Hider({ cate, sitcate }: { cate: Icat[]; sitcate: Ihinadl }) {
    const [theme, setTheme] = useState("dark-mode");
    const [isboxePOPUP, setTimeout] = useState(false)
    const isHindale = () => {
        setTimeout(!isboxePOPUP)
    }

    const clickHandler = () => {
        setTheme((prev) => (prev === "dark-mode" ? "light-mode" : "dark-mode"));

    };

    useEffect(() => {
        themeModeHandler(theme);
    }, [theme]);

    return (
        <header className="py-3 border-b border-b-gray-500 px-5">
            <div className="flex justify-between items-center">
                <span className="font-bold text-2xl dark:text-white">
                    Book SELL
                </span>
                <div className="flex gap-2">
                    <button
                        onClick={clickHandler}
                        className="dark:text-white p-2 border border-gray-600 rounded-[5px] cursor-pointer"
                    >
                        <MdLightMode />
                    </button>
                    <button onClick={() => setTimeout(!isboxePOPUP)} className="dark:text-white p-2 border border-gray-600 rounded-[5px] cursor-pointer">
                        <FaCartPlus />
                    </button>
                </div>
            </div>
            <>
                {isboxePOPUP && <CartPopup sitcate={sitcate} isout={isHindale} cate={cate} />}
            </>
        </header>

    );
}

export default Hider;
