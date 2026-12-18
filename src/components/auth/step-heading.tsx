type StepHeadingProps = {
    id: string;
    title: string;
    description: React.ReactNode;
};

// Left-aligned heading + description used on every step after the identify step.
export default function StepHeading({ id, title, description }: StepHeadingProps) {
    return (
        <div className="flex flex-col gap-1">
            <h2
                id={id}
                className="text-lg leading-7 font-medium text-ink">
                {title}
            </h2>
            <p className="text-base leading-6 text-muted">{description}</p>
        </div>
    );
}
