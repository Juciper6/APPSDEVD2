import "../styles/body.css"
import "../styles/profile.css"

export default function Profile ({ userData }) {
    return (
        <>
            <div className="profilecontainer">
                <div className="imgcontainer">
                    <img className="images" src={userData.imgSrc} alt={userData.name} />
                </div>
                
                <div className="detailscontainer">
                    <h1>{userData.name}</h1>
                    <h2>{userData.role}</h2>
                    <h2>{userData.series}</h2>
                    <h2>{userData.race}</h2>
                    <p>{userData.description}</p>
                    <h2>{userData.alias}</h2>
                    <a href={userData.buttonLabel} target="_blank"><button className="button" buttonLabel={userData.buttonLabel}>Find More</button></a>
                </div>
            </div>
        </>
    )
}