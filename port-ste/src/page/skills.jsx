import "./skills.css"
import { Hardskills } from "../components/skills/hardskills"
import { Softskills } from "../components/skills/softskills"
import { StarCanvas } from "../components/stars";

import React from "react";
import data from "../data.json";

   


export function Skills(){

    const hardskillsList = data?.hardskills || [];


    return(
            <div className="skills-container">
                <div className="skills-content">
                    <div className="skills-stars-skills">
                        <div className="skills-hardskills-container">
                        {hardskillsList.map(skill => (
                            <Hardskills key={skill.id} name={skill.name} img={skill.img} />
                        ))}
                        </div>
                        <div className="stars-container">
                            <div>
                                <StarCanvas size={90}/>
                                <StarCanvas size={120}/>
                            </div>
                            <StarCanvas size={300}/>
                        </div>
                    </div>
                    

                    <div className="skills-softskills-container">
                    <Softskills />
                    </div>
                </div>
            </div>
    )
}
