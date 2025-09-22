import moises from "../../../../public/Images/ImgPagesObrigatorias/Integrantes/Moises.jpeg"
import gabriel from "../../../../public/Images/ImgPagesObrigatorias/Integrantes/Gabriel.jpeg"
import thiago from "../../../../public/Images/ImgPagesObrigatorias/Integrantes/Thiago.jpeg"

export default function Integrantes(){
    return(
        <main>
            <h1>Integrantes</h1>
            <div>
                <img src={moises} alt="Foto do Moisés" />
                <div>
                    <h2>Moisés Waidemann</h2>
                    <p>Olá! sou o Moisés Waidemann Molinillo Júnior, tenho 18 anos, estudo Análise e Desenvolvimentos de Sistema na Fiap, da turma 1TDSPH manhã.</p>
                </div>
            </div>
            <div>
                <img src={gabriel} alt="Foto do Gabriel" />
                <div>
                    <h2>Gabriel Sbranna</h2>
                    <p>Olá, sou o Gabriel Sbrana Campos. Tenho 18 anos, sou estudante de Análise e Desenvolvimento de Sistemas na FIAP, estou desenvolvendo uma solução para o Hospital das Clínicas, da turma 1TDSPH.</p>
                </div>
            </div>
            <div>
                <img src={thiago} alt="Foto do Thiago" />
                <div>
                    <h2>Thiago Mota</h2>
                    <p>Olá, sou o Thiago Rodriguez da Mota. Tenho 20 anos, sou estudante de Análise e Desenvolvimento de Sistemas na FIAP, estou desenvolvendo uma solução para o Hospital das Clínicas.</p>
                </div>
            </div>
        </main>
    );
}