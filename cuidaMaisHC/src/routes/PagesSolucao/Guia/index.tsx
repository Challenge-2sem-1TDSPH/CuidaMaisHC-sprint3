import { Link } from "react-router-dom";

export default function Guia(){
    return(
        <main>
            <div>
                <h1>Guia</h1>
                <p>Bem-vindo ao nosso app! Agende suas consultas médicas de forma rápida e fácil, seguindo as instruções na tela. Se precisar de ajuda, estamos à disposição. Clique no botão abaixo para agendar sua consulta.</p>
                <Link to="/agendamento">Clique Aqui</Link>
            </div>
            <div>
                <h1>Robô</h1>
                <p>Olá! Sou seu assistente de consultas, pronto para ajudar a marcar, lembrar e acompanhar suas consultas médicas. Estou à disposição para tirar dúvidas ou ajudar.</p>
            </div>
        </main>
    );
}