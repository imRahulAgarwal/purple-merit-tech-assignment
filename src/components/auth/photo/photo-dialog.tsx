import AuthDialog from "@/components/auth/auth-dialog";

type PhotoDialogProps = {
    isOpen: boolean;
    titleId: string;
    title: string;
    description: string;
    onClose: () => void;
    children: React.ReactNode;
};

/**
 * Frame shared by the crop modal and the upload-failed modal. It opens on top of the profile
 * card: 440 wide, no border, stronger shadow, top at y=160 on a 960px-tall screen.
 */
export default function PhotoDialog({ isOpen, titleId, title, description, onClose, children }: PhotoDialogProps) {
    return (
        <AuthDialog
            isOpen={isOpen}
            canClose
            onClose={onClose}
            labelledBy={titleId}
            backdropClassName="backdrop:bg-white/15"
            layoutClassName="items-start pt-[max(16px,calc(50dvh-320px))] pb-4">
            <div className="w-full max-w-110 rounded-3xl bg-white p-6 font-sans shadow-[0_12px_40px_rgba(24,23,29,0.18)] sm:p-8">
                <h2
                    id={titleId}
                    className="text-center text-[22px] leading-7 font-bold text-ink">
                    {title}
                </h2>
                <p className="mt-4 text-center text-sm leading-[1.2] text-muted">{description}</p>
                {children}
            </div>
        </AuthDialog>
    );
}
