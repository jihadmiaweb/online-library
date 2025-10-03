import { IoCloseSharp } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";

const SraceList = () => {
    return (
        <div className="flex pl-2 ">
            <div className="w-[50px] pb-2">
                <img src="./imgas/1.png" alt="" />
            </div>
            <div className="pl-5 bg-green-400 w-full mb-2">
                <h1 className="text-[14px] font-bold">Lorem ipsum book name here</h1>
                <p className="text-[10px] font-normal">Lorem ipsum book name here</p>
                <span className="text-[14px] font-bold ">BDT: 200 TK</span>
            </div>
        </div>
    )
}

function Sarce({ isout }: { isout: () => void }) {




    // function Sarce({ isout }: { isout:any }) {
    return (<div className="w-full h-screen fixed top-0 left-0 bg-white/0 backdrop-blur-md z-10 flex justify-center items-center ">
        <div className="w-[600px] h-80 py-5 bg-white rounded-[6px] ml-[60px] ">
            <div className=" relative px-2 border-b border-b-gray-500">
                <FaSearch className=" absolute top-1.5" />
                <input type="text" className="w-full pl-5 focus:outline-0" />
                <IoCloseSharp onClick={() => isout()} className=" absolute -top-2 right-0 text-[30px] cursor-pointer" />
            </div>

            <div className="flex justify-center items-center font-bold mb-5">
                <span>No item found</span>
            </div>
            <div className=" overflow-y-scroll h-[230px]">
                <SraceList />
                <SraceList />
                <SraceList />
                <SraceList />
                <SraceList />
                <SraceList />

            </div>

        </div>
    </div>);
}

export default Sarce;