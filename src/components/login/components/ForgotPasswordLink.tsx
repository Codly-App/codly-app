// Link "Esqueceu sua senha?" do formulário de login.
interface ForgotPasswordLinkProps {
    readonly loading: boolean;
    readonly onClick: () => void;
}

export function ForgotPasswordLink({
    loading,
    onClick,
}: ForgotPasswordLinkProps) {
    return (
        <div className="text-right">
            <button
                type="button"
                onClick={onClick}
                disabled={loading}
                className="cursor-pointer text-xs font-medium text-primary hover:underline disabled:opacity-60"
            >
                Esqueceu sua senha?
            </button>
        </div>
    );
}
