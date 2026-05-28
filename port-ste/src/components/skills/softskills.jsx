// import React from "react";
// import "./softskills.css";
// import data from "../../data.json";

// export function Softskills() {
//     const list = data?.softskills || [];

//     return (
//         <section className="softskills-section">
//             <h2 className="softskills-title">Mes Soft Skills</h2>
            
//             <div className="softskills-grid">
//                 {list.map((skill, index) => (
//                     <div key={index} className="softskill-box">
//                         <div className="softskill-star-icon">✦</div>
//                         <h3>{skill.title}</h3>
//                         <p>{skill.desc}</p>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// }



import React from "react";
import "./softskills.css";
import data from "../../data.json";

export function Softskills() {
    const list = data?.softskills || [];

    return (
        <section className="softskills-section">
            <h2 className="softskills-title">Mes Soft Skills</h2>
            
            <div className="softskills-grid">
                {list.map((skill, index) => (
                    <div key={index} className="softskill-box">
                        <div className="softskill-star-icon">✦</div>
                        <h3>{skill.title}</h3>
                        <p>{skill.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
