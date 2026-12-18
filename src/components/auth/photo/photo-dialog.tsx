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
            layoutClassName="items-start pt-auth-top-photo pb-4">
            <div className="flex w-full max-w-110 flex-col gap-5 rounded-3xl bg-white p-6 font-sans shadow-auth-photo sm:p-8">
                <h2
                    id={titleId}
                    className="text-center text-title leading-auto font-bold text-ink">
                    {title}
                </h2>
                <p className="text-center text-caption leading-auto text-muted">{description}</p>
                {children}
            </div>
        </AuthDialog>
    );
}
