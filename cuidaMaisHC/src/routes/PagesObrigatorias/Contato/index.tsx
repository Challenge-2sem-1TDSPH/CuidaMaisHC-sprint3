import vilaMariana from "../../../../public/Images/ImgPagesObrigatorias/Contato/Vila-Mariana.png"
import unidadeClinicas from "../../../../public/Images/ImgPagesObrigatorias/Contato/Unidade-Clinicas.png"
export default function Contato(){
    return(
        <main>
            <h1>Fale Conosco</h1>
            <div>
                <h2>Telefone</h2>
            </div>
            <div>
                <h2>Unidades</h2>
                <div>
                    <img src={vilaMariana} alt="Foto da unidade Vila Mariana"/>
                    <p>Unidade Vila Mariana: Rua Domingo de Soto, 100 – Vila Mariana – São Paulo (SP)</p>
                </div>
                <div>
                    <img src={unidadeClinicas} alt="Foto unidade Clínicas" />
                    <p>Unidade Clínicas: R. 1 – Cerqueira César, São Paulo, Brasil (Portaria 3 do InRad)</p>
                </div>
                <div>
                    <p>Horário de Funcionamento: De segunda a sexta-feira, das 8h às 18h.</p>
                </div>
            </div>
        </main>
    );
}