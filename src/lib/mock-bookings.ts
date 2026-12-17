import { MOCK_SAVE_DELAY_MS, type Availability } from "@/data/bookings";

// There is no real backend in this assignment. These functions stand in for API calls
// and wait briefly so the "Saving…" state is visible.

async function waitForMockResponse() {
    await new Promise((resolve) => {
        setTimeout(resolve, MOCK_SAVE_DELAY_MS);
    });
}

export async function saveAvailability({ availability }: { availability: Availability }) {
    await waitForMockResponse();

    return availability;
}
