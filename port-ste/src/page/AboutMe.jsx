import "./aboutMe.css"
import { TxtAboutMe } from "../components/aboutMe/txtAboutMe"
import { StarCanvas } from "../components/stars"

export function AboutMe(){
    return(
        <>
            <div className="about-container">
                <div className="about-content">
                    <StarCanvas size={500}/>
                    <TxtAboutMe/>
                </div>
            </div>  
        </>
    )
}

