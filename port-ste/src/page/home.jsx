import "./home.css"
import { NameUser } from "../components/home/nameUser"
import { FondCanvas } from "../components/home/fondCanva"
import { StarCanvas } from "../components/stars"

export function Home(){
    return(
        <div className="home-container">
            <FondCanvas/>
            <div className="home-content">
                <NameUser/>
                <StarCanvas size={600}/>
            </div>
        </div>
    )
}