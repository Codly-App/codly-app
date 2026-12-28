// Define o formato dos dados da tela de amigos: pessoa, amigo, pedidos e resultado da busca.
// São só descrições do que a API devolve, sem lógica.
export type Relation = "none" | "friend" | "sent" | "received";

export interface PublicUser {
    uid: string;
    name: string;
    avatarUrl: string | null;
}

export interface SearchUser extends PublicUser {
    relation: Relation;
}

export interface Friend extends PublicUser {
    xp: number;
    level: number;
    weeklyXp: number;
    online: boolean | null;
    currentCourse: string | null;
    streak: number | null;
    lastSeenAt: string | null;
}

export interface FriendsData {
    friends: Friend[];
    received: PublicUser[];
    sent: PublicUser[];
}

export type FriendsTab = "friends" | "duos" | "requests" | "search";
