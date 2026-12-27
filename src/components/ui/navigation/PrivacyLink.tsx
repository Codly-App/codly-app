// Link para a política de privacidade, usado na apresentação, no login e nas configurações.
import clsx from "clsx";
import Link from "next/link";

interface PrivacyLinkProps {
    readonly className?: string;
}

export function PrivacyLink({ className }: PrivacyLinkProps) {
    return (
        <Link
            href="/privacy"
            className={clsx("text-sm font-semibold text-primary", className)}
        >
            Política de Privacidade
        </Link>
    );
}
