import { Link } from "react-router-dom";

export default function Home(){
    return( 
        <main>
            <div>
                <h1>Hospital das Clínicas FMUSP</h1>
                <p>O Hospital das Clínicas da Faculdade de Medicina da Universidade de São Paulo é um complexo de instituições de saúde, localizado em várias regiões da cidade de São Paulo, Brasil.</p>
            </div>
            <div>
                <h1>Benefícios Cuida Mais HC</h1>
                <p>Acesso simples para idosos</p>
                <p>Assistende virtual simples</p>
                <p>Login fácil</p>
                <p>Acessibilidade para aqueles com dificuldades em utilizar o celular na saúde digital</p>
            </div>
            <div>Entre na sua conta ou faça login</div>
            <Link to="/login-or-create-account">Entrar</Link>
            <div>
                <p>Se tiver dúvidas acesse nossa página de <Link to="/FAQ">Dúvidas Frenquentes</Link></p>
            </div>
            <div>
                <h1>Contato</h1>
                <p>Entre em contato conosco através da página de <Link to="/contato">Contato</Link></p>
            </div>
            <div>
                <h1>Integrantes</h1>
                <p>O Cuida Mais HC foi produzido por Moisés Waidemann, Gabriel Sbranna e Thiago Mota. Acesse <Link to="/integrantes">Integrantes </Link>para mais informações sobre.</p>
            </div>
        </main>
    );
}