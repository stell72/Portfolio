import "./projets.css"
import { VisualProjet } from "../components/projet/visualProjet"
import { TxtProjet } from "../components/projet/txtProjet"

import React, { useState } from 'react';

export function Projets(){

    const list = [
        { title: "Projet 1", desc: "Explication du premier projet.", img: "lien-image-1.jpg" },
        { title: "Projet 2", desc: "Explication du deuxième projet.", img: "lien-image-2.jpg" }
    ];

    const [index, setIndex] = useState(0);

    const prev = () => setIndex(index === 0 ? list.length - 1 : index - 1);
    const next = () => setIndex(index === list.length - 1 ? 0 : index + 1);

    const currentProject = list[index];


    return(
        <>
        
            <div className="projets-container">
                <button className="arrow-btn" onClick={prev}>&lt;</button>
                    <div className="projet-content">
                        <div className="visual-projet">
                            <VisualProjet img={currentProject.img} alt={currentProject.title}/> 
                        </div>
                        <div className="txt-projet">
                                <TxtProjet title={currentProject.title} desc={currentProject.desc}/>
                        </div>
                    </div>
                <button className="arrow-btn" onClick={next}>&gt;</button>
            </div>
        
        </>
    )
}
