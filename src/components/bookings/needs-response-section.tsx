import RequestCard from "@/components/bookings/request-card";
import SectionHeading from "@/components/bookings/section-heading";
import type { BookingRequest } from "@/data/bookings";

type NeedsResponseSectionProps = {
    requests: BookingRequest[];
    selectedRequestId: string | null;
    onViewDetails: (requestId: string) => void;
    onAccept: (requestId: string) => void;
    onDecline: (requestId: string) => void;
};

export default function NeedsResponseSection({
    requests,
    selectedRequestId,
    onViewDetails,
    onAccept,
    onDecline,
}: NeedsResponseSectionProps) {
    if (requests.length === 0) {
        return null;
    }

    return (
        <section
            aria-labelledby="needs-response-title"
            className="mt-5.75">
            <SectionHeading
                id="needs-response-title"
                title="NEEDS YOUR RESPONSE"
                count={requests.length}
                aside={
                    <p className="text-caption text-faint">
                        Unanswered requests expire after 48h, or 2h before the call
                    </p>
                }
            />
            <ul className="mt-2.5 flex flex-col gap-3.25">
                {requests.map((request) => {
                    return (
                        <RequestCard
                            key={request.id}
                            request={request}
                            isSelected={request.id === selectedRequestId}
                            onViewDetails={() => {
                                onViewDetails(request.id);
                            }}
                            onAccept={() => {
                                onAccept(request.id);
                            }}
                            onDecline={() => {
                                onDecline(request.id);
                            }}
                        />
                    );
                })}
            </ul>
        </section>
    );
}
