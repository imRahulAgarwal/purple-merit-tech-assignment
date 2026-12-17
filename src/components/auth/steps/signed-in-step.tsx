import AuthCard from "@/components/auth/auth-card";

// There is no design for the signed-in state yet, so it shows a plain message.
export default function SignedInStep() {
    return (
        <AuthCard
            size="auth"
            className="p-6 sm:p-12">
            <h2
                id="auth-dialog-title"
                className="text-center text-xl leading-7 font-semibold text-ink">
                Signed in
            </h2>
        </AuthCard>
    );
}
