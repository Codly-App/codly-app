// Bloco com a lista de amigos, ou aviso quando ainda não há nenhum.
import { FiUsers } from "react-icons/fi";
import { FriendCard } from "@/components/friends/components/FriendCard";
import type { Friend } from "@/components/friends/types";
import { EmptyState } from "@/components/ui/display/EmptyState";

interface FriendsListSectionProps {
    readonly friends: Friend[];
}

export function FriendsListSection({ friends }: FriendsListSectionProps) {
    if (friends.length === 0) {
        return (
            <EmptyState
                icon={<FiUsers />}
                title="Você ainda não tem amigos"
                description="Use a aba Buscar para encontrar pessoas e enviar um pedido."
            />
        );
    }

    return (
        <section
            aria-label="Seus amigos"
            className="flex flex-col gap-3 md:grid md:grid-cols-2"
        >
            {friends.map((friend) => (
                <FriendCard key={friend.uid} friend={friend} />
            ))}
        </section>
    );
}
