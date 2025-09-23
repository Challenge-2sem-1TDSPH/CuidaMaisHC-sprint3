import type { UseFormRegister } from "react-hook-form";
import type { tipoLoginOrCreateAccount } from "./tipoLoginOrCreateAccount";

export type TipoPropsFormLoginOrcreateAccount = { 
    register: UseFormRegister<tipoLoginOrCreateAccount>;
    onSubmit: () => void;  
}
