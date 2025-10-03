// import { products } from "../poudat/data";

import type { Icat, Ihinadl } from "../../compoutans/laoyout/MineLouyot";

import CartItem from "./catList";





function Catitop({ cate, sitcate }: { cate: Icat[]; sitcate: Ihinadl }) {
    return (<>

        {cate.map(cates => <CartItem sitcate={sitcate} key={cates.id} cates={cates} />)}


    </>);

}

export default Catitop;
