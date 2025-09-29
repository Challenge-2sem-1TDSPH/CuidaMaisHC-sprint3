import Menu from "../Menu/Menu";
import logo from "../../../public/Images/ImgCabecalho/logohc.png"
import { Link } from "react-router-dom";
import { FiArrowLeft } from 'react-icons/fi';

export default function Cabecalho(){
    return(
        <header>
            <div>
                <div className="tituloHeader">
                <Link to="/"><img src={logo} alt="Imagem do Logo do Hospital das clínicas"/></Link>
                <h1>Cuida Mais HC</h1>
                </div>
                <Menu/>
            </div>
            <div className="return">
                <p><FiArrowLeft  /></p>
            </div>
        </header>
    );
} 