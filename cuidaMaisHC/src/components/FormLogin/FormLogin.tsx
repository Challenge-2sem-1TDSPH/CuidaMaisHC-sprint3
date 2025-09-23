import type { TipoPropsFormLogin } from "../../types/Forms/tipoFormLogin"

export default function FormLogin({register, onSubmit}: TipoPropsFormLogin){
    return(
        <div>
            <h1>Crie sua conta</h1>
            <div>
                <form onSubmit={onSubmit}>
                    <div>
                        <label>Cpf: </label>
                        <input type="text" {...register("cpf", { required: true, maxLength: 11})} readOnly/>
                    </div>
                    <div>
                        <label>Senha: </label>
                        <input type="password" {...register("senha", { required: true, maxLength: 50})}/>
                    </div>
                    <div>
                        <button type="submit">Entrar</button>
                    </div>
                </form>
            </div>
        </div>
    );
}