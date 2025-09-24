import { FaGooglePlay, FaAppStore, FaFacebook, FaInstagram, FaYoutube} from "react-icons/fa";


export default function Rodape(){
    return(
        <footer>
            <p>&copy; 2025 Cuida Mais HC - Todos os direitos reservados</p>
            <h1>Contato</h1>
            <div>
                <p className="div">
                    <a target="_blank" rel="noopner noreferrer" href="https://web.facebook.com/hospitaldasclinicasdafmusp"><FaFacebook /></a> |
                    <a target="_blank" rel="noopner noreferrer" href="https://www.instagram.com/hospitalhcfmusp/"><FaInstagram /></a> |
                    <a target="_blank" rel="noopner noreferrer" href="https://www.youtube.com/@hospitaldasclinicasdafmusp3623"><FaYoutube /></a> |
                    <a target="_blank" rel="noopner noreferrer" href="https://play.google.com/store/apps/details?id=com.netihc.portaldopaciente"> <FaGooglePlay/></a> |
                    <a target="_blank" rel="noopner noreferrer" href="https://apps.apple.com/br/app/portal-do-paciente-hc/id1572694502"> <FaAppStore/></a>
                </p>
            </div>
        </footer>
    );
} 