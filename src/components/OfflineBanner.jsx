import { useOnlineStatus } from "../hooks/useOnlineStatus.js";

function OfflineBanner() {
    const online = useOnlineStatus();
    if (online) return null;
    return (
        <p className="offline-banner" role="status">
            You are offline. You see what was loaded on your last visit. Changes
            are saved on this device and sent when you reconnect.
        </p>
    );
}

export default OfflineBanner;
