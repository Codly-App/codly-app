// Lista dos itens do menu usada pela barra inferior e pelo menu lateral.
import {
    FiAward,
    FiBookOpen,
    FiHome,
    FiMessageCircle,
    FiUser,
    FiUsers,
} from "react-icons/fi";

export const NAV_ITEMS = [
    { href: "/", label: "Início", icon: FiHome },
    { href: "/courses", label: "Cursos", icon: FiBookOpen },
    { href: "/tutor", label: "Tutor", icon: FiMessageCircle },
    { href: "/ranking", label: "Ranking", icon: FiAward },
    { href: "/friends", label: "Amigos", icon: FiUsers },
    { href: "/profile", label: "Perfil", icon: FiUser },
];
