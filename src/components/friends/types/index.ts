export type Relation = "none" | "friend" | "sent" | "received";

export interface PublicUser {
    uid: string;
    name: string;
    avatarUrl: string | null;
}

/** Resultado da busca: com o vínculo que já existe entre vocês. */
export interface SearchUser extends PublicUser {
    relation: Relation;
}

/** Amigo: online, curso atual e sequência vêm vazios (null) se ele escondeu. */
export interface Friend extends PublicUser {
    xp: number;
    online: boolean | null;
    currentCourse: string | null;
    streak: number | null;
}

export interface FriendsData {
    friends: Friend[];
    received: PublicUser[];
    sent: PublicUser[];
}

export type FriendsTab = "friends" | "requests" | "search";
