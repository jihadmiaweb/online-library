







import { useState } from "react";
import Poudecate from "../../feacuar/poudat/podateCate";
// import Sarce from "../../feacuar/srace/sarce";
import Foter from "./Foter";
import Hider from "./Hider";
import Listver from "./Listver";
export interface Icat {
    id: number
    name: string,
    price: number,
    quantity: number,
    totle: () => number
}
export type Ihinadl = (porop: number, id: number) => void


function MineLoyout() {
    const [cate, sitcate] = useState<Icat[]>([]);




    const quantityhin = (porop: number, id: number) => {
        const exten = cate.find(cat => cat.id === id)
        if (!exten) return
        if (porop < 1) return


        const exline = cate.map(cat => {
            if (cat.id === id) {
                return { ...cat, quantity: porop };
            }
            return cat;
        });

        sitcate(exline);





    }



    const cathindaler = (cat: Icat) => {

        const nowcates: Icat = {
            id: cat.id,
            name: cat.name,
            price: cat.price,
            quantity: 1,
            totle: function () {
                return this.price * this.quantity;
            }
        };
        const exists = cate.some(c => c.id === cat.id);
        if (!exists) {
            sitcate([
                ...cate,
                nowcates
            ]);
        }


    }
    // console.log(cate);



    return (
        <>
            <Hider sitcate={quantityhin} cate={cate} />

            <div className="flex h-[calc(100vh-110px)] relative ">
                {/* Sidebar */}
                <Listver />
                <div className=" absolute">
                    {/* <Sarce /> */}
                </div>

                {/* Main content */}
                <div className="flex-1 overflow-y-auto ">
                    <Poudecate sitcate={cathindaler} />


                </div>

            </div>

            <Foter />
        </>
    );
}

export default MineLoyout;


