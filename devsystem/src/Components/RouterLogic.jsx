import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export default function RouterLogic() {

    const { logado } = useAuth();

    if (!logado) {
        return <Navigate to="/" replace />
    }

    // Exibe as rotas filhas dentro da rota pai
    return <Outlet />;
}
