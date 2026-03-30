import "./LogoBar.css";
import ambujacementslogo from "../../assets/logos/ambujacementlogo.svg.png";
import ihcllogo from "../../assets/logos/ihcllogo.svg.png";
import rillogo from "../../assets/logos/rillogo.png";
import siemenslogo from "../../assets/logos/siemenslogo.png";
import jwlogo from "../../assets/logos/jwlogo.png";
import jclogo from "../../assets/logos/jclogo.png";
import nirlonlogo from "../../assets/logos/nirlonlogo.png";
import theleelalogo from "../../assets/logos/theleelalogo.png";
import godrejlogo from "../../assets/logos/godrejlogo.png";
import icllogo from "../../assets/logos/icllogo.png";
import nmimslogo from "../../assets/logos/nmimslogo.png";
import pramilalogo from "../../assets/logos/parmilalogo.png";
import citilogo from "../../assets/logos/citilogo.png";
import courtyardlogo from "../../assets/logos/courtyardlogo.png";
import adanilogo from "../../assets/logos/adanilogo.svg.png";
import vslogo from "../../assets/logos/vslogo.png";

const logos = [
    { name: "The Indian Hotels Company Ltd", id: "ihcl", path: ihcllogo },
    { name: "Ambuja Cement", id: "ambujacement", path: ambujacementslogo },
    { name: "Reliance Industries Ltd", id: "ril", path: rillogo },
    { name: "Siemens", id: "siemens", path: siemenslogo },
    { name: "JW Marriott", id: "jwmarriott", path: jwlogo },
    { name: "Johnson Controls", id: "jc", path: jclogo },
    { name: "Nirlon Ltd", id: "nirlon", path: nirlonlogo },
    { name: "The Leela Mumbai", id: "theleela", path: theleelalogo },
    { name: "Godrej Properties", id: "godrej", path: godrejlogo },
    { name: "ICL Education Society Mumbai", id: "icl", path: icllogo },
    { name: "SVKM's NMIMS University", id: "nmims", path: nmimslogo },
    { name: "Pramila Hospital and IVF Center", id: "pramila", path: pramilalogo },
    { name: "Citi", id: "citibank", path: citilogo },
    { name: "Courtyard by Marriott", id: "courtyard", path: courtyardlogo },
    { name: "Adani Group", id: "adani", path: adanilogo },
    { name: "Vishwa Samudra", id: "vishwadamudra", path: vslogo }

];

const tickerLogos = [...logos, ...logos];

const WhiteToAlphaFilter = () => (
    <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="remove-white">
            {/* This math converts high-brightness pixels (white) to 0 opacity */}
            <feColorMatrix type="matrix" values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                -1 -1 -1 1 1"
            />
        </filter>
    </svg>
);

export default function LogoBar() {
    return (
        <div className="logo-marquee-wrapper">
            <div className="logo-marquee-track">
                {tickerLogos.map((logo, index) => (
                    /* The Item handles horizontal spacing */
                    <div key={`${logo.id}-${index}`} className="logo-marquee-item">


                        <div
                            className="wave-effect"
                            style={{ animationDelay: `${index * 0.2}s` }}
                        >

                            <div className="logo-bubble">
                                <img
                                    src={logo.path}
                                    alt={logo.name}
                                    className="brand-logo-img"
                                    draggable="false"
                                />
                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}