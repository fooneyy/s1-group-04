export function Loading() {
    return (
        <p className="muted" role="status">
            Loading menus...
        </p>
    );
}

export function ErrorMessage({ message, onRetry }) {
    const errorText =
        typeof message === "string" ? message : message?.message || String(message);

    return (
        <div className="card error" role="alert">
            <p>Could not load menus: {errorText}</p>

            <button className="btn" type="button" onClick={onRetry}>
                Try Again
            </button>
        </div>
    );
}
