import type { tipoFormAgendamento } from "../../types/Forms/tipoFormAgendamento";

export default function FormAgendamento({register, onSubmit}: tipoFormAgendamento){
    return(
        <div>
            <h1>Agende sua consulta</h1>
            <div>
                <form onSubmit={onSubmit}>
                    <div>
                        <label>Cpf: </label>
                        <input type="text" {...register("cpf", { required: true, maxLength: 11})}/>
                    </div>
                    <div>
                        <label>Nome: </label>
                        <input type="text" {...register("nome", { required: true, maxLength: 200})} />
                    </div>
                    <div>
                        <label>Telefone: </label>
                        <input type="text" {...register("telefone", { required: true, maxLength: 11, minLength:11})}/>
                    </div>
                    <div>
                        <label>Data: </label>
                        <input type="date" {...register("data", { required: true, maxLength: 50})}/> 
                    </div>
                    <div>
                        <label>Horário: </label>
                        <input type="text" {...register("horario", { required: true, maxLength: 50})}/>
                    </div>
                    <div>
                        <label>Especialidade: </label>
                        <input type="select" {...register("especialidade", { required: true, maxLength: 50})}/>
                    </div>
                    <div>
                        <label>Observações *Opcional*: </label>
                        <input type="text" {...register("observacoes", { required: false, maxLength: 50})}/>
                    </div>
                    <div>
                        <button type="submit">Agendar</button>
                    </div>
                </form>
            </div>
        </div>
    );
}