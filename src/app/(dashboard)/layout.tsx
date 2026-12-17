import CallNotification from "@/components/dashboard/call-notification";
import Sidebar from "@/components/dashboard/sidebar";
import BookingsProvider from "@/providers/bookings-provider";
import MockClockProvider from "@/providers/mock-clock-provider";
import NavigationGuardProvider from "@/providers/navigation-guard-provider";

/*
 * Shell for every signed-in page: the sidebar and a main area with the design's padding
 * (content runs from x 300 to x 1400 on a 1440 screen). Below 1280 the page scrolls sideways.
 */
export default function DashboardLayout({ children }: LayoutProps<"/">) {
    return (
        <NavigationGuardProvider>
            <div className="dashboard-text flex min-h-dvh min-w-7xl bg-white">
                <Sidebar />
                <main className="min-w-0 flex-1 pt-8 pr-10 pb-10 pl-8">
                    <MockClockProvider>
                        <BookingsProvider>
                            {children}
                            <CallNotification />
                        </BookingsProvider>
                    </MockClockProvider>
                </main>
            </div>
        </NavigationGuardProvider>
    );
}
