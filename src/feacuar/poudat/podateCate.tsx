
import { useState } from "react";
import { products as podatedata } from "./data";
import PoudetList from "./poudatList";

export type indale = (porop: number) => void; // id হলো number

const Poudecate = ({ sitcate }: { sitcate: any }) => {
    const modatadate = podatedata.map(product => {
        return {
            ...product,
            isFavaret: false
        };
    });

    const [products, setProducts] = useState(modatadate);

    const hindale: indale = (id) => {
        console.log("Clicked product id:", id);

        // উদাহরণ: প্রোডাক্টকে favorite toggle করা
        setProducts(prev =>
            prev.map(p =>
                p.id === id ? { ...p, isFavaret: !p.isFavaret } : p
            )
        );
    };

    return (
        <div className="w-[calc(100%-250px)] grid grid-cols-4 ml-[250px] gap-3 overflow-y-scroll h-full p-4">
            {products.map(item => (
                <PoudetList
                    key={item.id}
                    item={item}
                    sitcate={sitcate}
                    setpodate={hindale} // নাম ক্লিয়ার করে দিলাম
                />
            ))}
        </div>
    );
};

export default Poudecate;


// import { useState } from "react";
// import { products as podatedata } from "./data";
// import PoudetList from "./poudatList";
// export type indale = (porop: id) => void;

// const Poudecate = ({ sitcate }: { sitcate: any }) => {

//     const modatadate = podatedata.map(products => {
//         return {
//             ...products,
//             isFavaret: false
//         }
//     });

//     const [products, setpodate] = useState(modatadate)

//     const hindale: indale = (porop: id) => {

//         console.log(porop);


//     }


//     return (
//         <div className="w-[calc(100%-250px)] grid grid-cols-4 ml-[250px] gap-3 overflow-y-scroll h-full p-4">
//             {products.map(item => <PoudetList setpodate={hindale} key={item.id} item={item} sitcate={sitcate} />)}
//         </div>

//     );
// }

// export default Poudecate;


