import { FaFile } from "react-icons/fa6"

const Navbar = () => {
  return (
    <nav>
            <h1 className="myname">Satyajeet Jena</h1>
            <div className="button_div">
                <a href="#home">
                    <button className="butt">Home</button>
                </a>

                <a href="#about">
                    <button className="butt">About</button>
                </a>
                <a href="#project">
                <button className="butt">Projects</button>
                </a>
                <a href="#get">
                    <button className="butt">Contact</button>
                </a>
                
            </div>

            <a href="src/assets/SATYAJEET_JENA_protfolio.pdf" download>
                {/* <button className="download_button">Download_cv <span><FaFile size={22} id="cvicon"/></span></button> */}
                <button className="download_button">Download_cv <FaFile size={25} id="cvicon"/></button>
            </a>

        </nav>
  )
}
export default Navbar