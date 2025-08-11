
import Profile from "./components/Profile.jsx";

export default function App () {
    const userData = [
        {
            imgSrc: "/alpha.webp",
            name: "Alpha",
            role: "One of the Seven Shades",
            alias : "------",
            race : "Elf",
            series: "The Eminence in Shadow",
            description : "Alpha (アルファ, Arufa?) (Aλφα) is the commander in chief of Shadow Garden and the first seat of the Seven Shadows.",
            buttonLabel : "https://the-eminence-in-shadow.fandom.com/wiki/Alpha",
        },
        
        {
            imgSrc:"/beta.webp",
            name : "Beta",
            role : "One of the Seven Shades",
            alias : "Beta The Steadfast",
            race : "Elf",
            series: "The Eminence in Shadow",
            description : "Beta (ベータ, Bēta?) (Βήτα) is the third initial member of Shadow Garden and the second seat of the Seven Shadows.",
            buttonLabel : "https://the-eminence-in-shadow.fandom.com/wiki/Beta",
        },

        {
            imgSrc: "/gamma.webp",
            name : "Gamma",
            role : "One of the Seven Shades",
            alias: "Gamma the Brain",
            race : "Elf",
            series : "The Eminence in Shadow",
            description : "Gamma (ガンマ, Ganma?) (Γάμμα) is the fourth initial member of Shadow Garden and the third seat of the Seven Shadows.",
            buttonLabel : "https://the-eminence-in-shadow.fandom.com/wiki/Gamma",
        },

        {
            imgSrc: "/delta.webp",
            name : "Delta",
            role : "One of the Seven Shades",
            alias: "Gunshot Delta",
            race : "Therianthrope",
            series : "The Eminence in Shadow",
            description : "Delta (デルタ, Deruta?) (Δέλτα), born as Sara (サラ, Sara?), is the fifth initial member of Shadow Garden and the fourth seat of the Seven Shadows.",
            buttonLabel : "https://the-eminence-in-shadow.fandom.com/wiki/Delta",
        },

        {
            imgSrc: "/epsilon.webp",
            name : "Epsilon",
            role : "One of the Seven Shades",
            alias: "Epsilon the Faithful",
            race : "Elf",
            series : "The Eminence in Shadow",
            description : "Epsilon (イプシロン, Ipushiron?) (Έψιλον) is the sixth initial member of Shadow Garden and the fifth seat of the Seven Shadows",
            buttonLabel : "https://the-eminence-in-shadow.fandom.com/wiki/Epsilon",
        },

        {
            imgSrc: "/zeta.webp",
            name : "Zeta",
            role : "One of the Seven Shades",
            alias: "Zeta the Prodigy",
            race : "Therianthrope",
            series : "The Eminence in Shadow",
            description : "Zeta (ゼータ, Zēta?) (Ζήτα), formerly known as Lilim (リリム, Ririmu?), is the seventh initial member of Shadow Garden and the sixth seat of the Seven Shadows.",
            buttonLabel : "https://the-eminence-in-shadow.fandom.com/wiki/Zeta",
        },

        {
            imgSrc: "/eta.jpg",
            name : "Eta",
            role : "One of the Seven Shades",
            alias: "Eta Lloyd Wright",
            race : "Elf",
            series : "The Eminence in Shadow",
            description : "Eta (イータ, Īta?) (Ήτα) is the eighth initial member of Shadow Garden and the seventh seat of the Seven Shadows.",
            buttonLabel : "https://the-eminence-in-shadow.fandom.com/wiki/Eta",
        },

        
    ]
    return (
        <>
            <Profile userData = {userData[0]}/>
            <Profile userData = {userData[1]}/>
            <Profile userData = {userData[2]}/>
            <Profile userData = {userData[3]}/>
            <Profile userData = {userData[4]}/>
            <Profile userData = {userData[5]}/>
            <Profile userData = {userData[6]}/>
        </>
    )
}