import { MdDeleteForever } from "react-icons/md";

import type { Icat, Ihinadl } from "../../compoutans/laoyout/MineLouyot";


const CartItem = ({ cates, sitcate }: { cates: Icat; sitcate: Ihinadl }) => {
    return (
        <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
            <td scope="row" className="px-6 py-4 text-gray-900 whitespace-nowrap dark:text-white">
                {cates.name}
            </td>
            <td className="px-6 py-4">
                {cates.price}
            </td>
            <td className="px-6 py-4">
                <button onClick={() => sitcate(cates.quantity - 1, cates.id)} type="button" className="focus:outline-none p-2 text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm  me-2 mb-2 dark:bg-green-600 cursor-pointer dark:focus:ring-green-800">-</button>

                {cates.quantity}
                <button onClick={() => sitcate(cates.quantity + 1, cates.id)} type="button" className="focus:outline-none ml-2 p-2 text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm  me-2 mb-2 dark:bg-green-600 cursor-pointer dark:focus:ring-green-800">+</button>
            </td>
            <td className="px-6 py-4">
                {cates.totle()}
            </td>
            <td className="px-6 py-4">
                <MdDeleteForever className="text-xl text-red-500 cursor-pointer" />

            </td>

        </tr>
    )
}

export default CartItem;







