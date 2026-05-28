import "./txtProjet.css"

export function TxtProjet({title, desc}){
    return(
        <>
        <div className="txt-projet-container">
            <div className="txt-projet-content">
                <div className="txt-projet-title">
                    <h1>{title}</h1>
                </div>
                <div className="txt-projet-desc">
                    <p>{desc}</p>
                </div>
            </div>
            
        </div>
        </>
    )
}