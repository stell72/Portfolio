import "./txtAboutMe.css"
import data from "../../data.json"

export function TxtAboutMe(){
    const desc= data?.desc
    return(
        <>
        <div className="txt-AboutMe-container">
            <div className="txt-about-content">
                <div className="title-about">
                    <h2>about me</h2>
                </div>
                <div className="desc-about">
                    <p>{desc}</p>
                </div>
                
            </div>
            
        </div>
        </>
    )
}