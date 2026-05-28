import "./visualProjet.css"

export function VisualProjet({img, alt}){
    return(
        <div className="visual-projet-container">
            <img src={img} alt={alt} className="project-img" />
        </div>
    )
}