import { Link } from "react-router-dom";

export default function Menu(){
    return(
        <div>
          <Link to="/">Home</Link> |
          <Link to="/FAQ"> Dúvidas Frequentes</Link> | 
          <Link to="/contato"> Contato</Link> |
          <Link to="/integrantes"> Integrantes</Link> 
        </div>
    );
}