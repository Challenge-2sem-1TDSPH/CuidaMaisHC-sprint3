import { Link } from "react-router-dom";

export default function Menu(){
    return(
        <div className="opcaosMenu">
          <Link className="opcao" to="/">Home</Link>
          <Link className="opcao"  to="/FAQ">Dúvidas Frequentes</Link>
          <Link className="opcao" to="/contato">Contato</Link>
          <Link className="opcao" to="/integrantes">Integrantes</Link>
          <Link className="opcao" to="/agendamento">Agendamento</Link>
          <Link className="opcao" to="/calendario">Calendário</Link>
          <Link className="opcao" to="/login-or-create-account">Entrar</Link>
          <Link className="opcao" to="/guia">Guia Rápido</Link> 
        </div>
    );
}