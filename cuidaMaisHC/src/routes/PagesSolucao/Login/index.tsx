import { useNavigate } from "react-router-dom";
import FormLogin from "../../../components/FormLogin/FormLogin";
import type { tipoLogin } from "../../../types/tipoLogin";
import { useForm } from "react-hook-form";

export default function Login(){
    const navigate = useNavigate();
    const {register, handleSubmit} = useForm<tipoLogin>();

    const onSubmit = handleSubmit(async (data) => {
    try {
      const response = await fetch(`http://localhost:3001/usuarios?cpf=${data.cpf}`);
      const usuarios = await response.json();

      if (usuarios.length === 0) {
        alert("CPF não encontrado!");
        return;
      }
      const usuario = usuarios[0];
      if (usuario.senha === data.senha) {
        alert("Login realizado com sucesso!");
        navigate("/");
      } else {
        alert("Senha incorreta.");
      }
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      alert("Erro ao tentar logar.");
    }
  });


    return(
        <main>
            <h1>Login</h1>
            <FormLogin
            register={register}
            onSubmit={onSubmit}
            />
        </main>
    );
}