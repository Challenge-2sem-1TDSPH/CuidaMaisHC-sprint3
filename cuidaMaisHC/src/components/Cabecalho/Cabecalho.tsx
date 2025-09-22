import Menu from "../Menu/Menu";
import logo from "../../../public/Images/ImgCabecalho/logohc.png"
import { Link } from "react-router-dom";

export default function Cabecalho(){
    return(
        <header>
            <Link to="/"><img src={logo} alt="Imagem do Logo do Hospital das clínicas"/></Link>
            <h1>Cuida Mais HC</h1>
            <Menu/>
        </header>
    );
}