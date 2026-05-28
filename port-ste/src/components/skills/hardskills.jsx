// import "./hardskills.css"
// import React from "react";

// export function Hardskills({name, img}){
//     return(
//         <>
//         <div className="hardskills-container">
//             <div className="hardskills-img">
//                 <img src={img} alt={name} className="skill-icon" />
//             </div>
//             <span>{name}</span>
//         </div>
//         </>
//     )
// }



import React from "react";
import "./hardskills.css";

export function Hardskills({ name, img }) {
    return (
        <div className="hardskills-container">
            <div className="hardskills-img">
                <img src={img} alt={name} className="skill-icon" />
            </div>
            <span>{name}</span>
        </div>
    );
}