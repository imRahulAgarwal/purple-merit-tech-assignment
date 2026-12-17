type SectionHeadingProps = {
    id: string;
    title: string;
    count: number;
    aside?: React.ReactNode;
};

// Eyebrow label with a count badge, used above "Needs your response" and "Upcoming".
export default function SectionHeading({ id, title, count, aside }: SectionHeadingProps) {
    return (
        <div className="flex items-center justify-between gap-4">
            <h2
                id={id}
                className="flex items-center gap-2 text-xs font-semibold tracking-widest text-ink">
                {title}
                <span className="flex h-4.5 min-w-5.5 items-center justify-center rounded-md bg-surface px-1 text-tiny font-semibold tracking-normal text-ink-strong">
                    {count}
                </span>
            </h2>
            {aside}
        </div>
    );
}
