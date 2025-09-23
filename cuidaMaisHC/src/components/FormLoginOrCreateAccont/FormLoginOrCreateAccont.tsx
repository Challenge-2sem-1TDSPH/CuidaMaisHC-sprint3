import type { TipoPropsFormLoginOrcreateAccount } from "../../types/tipoFormLoginOrCreateAccount";

export default function FormloginOrCreateAccount({register, onSubmit}: TipoPropsFormLoginOrcreateAccount){
    return(
        <div>
            <div>
                <form onSubmit={onSubmit}>
                    <div>
                        <label>Cpf: </label>
                        <input type="text" {...register("cpf", { required: true, maxLength: 11})}/>
                    </div>
                    <div>
                        <button type="submit">Entrar</button>
                    </div>
                </form>
            </div>
        </div>
    );
}