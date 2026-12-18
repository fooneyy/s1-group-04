import { Link } from "react-router";

function VendorCard({ vendor }) {
    return (
        <Link
            to={`/vendor/${vendor.id}`}
            className="card vendor-card"
        >
            {/* Existing vendor image */}
            {vendor.iconUrl ? (
                <img
                    className="photo"
                    src={vendor.iconUrl}
                    alt={vendor.name}
                    loading="lazy"
                />
            ) : (
                <div className="thumb" aria-hidden="true">
                    {vendor.name?.charAt(0) || "?"}
                </div>
            )}

            <div>
                <h3>{vendor.name}</h3>

                <p className="muted">
                    {vendor.location}
                </p>

                {/* Opening Hours feature */}
                <p className="muted vendor-opening-hours">
                    <strong>Opening hours:</strong>{" "}
                    {vendor.openHours || "Not specified"}
                </p>

                {/* Existing shop status */}
                <span
                    className={
                        vendor.isOpen
                            ? "status open"
                            : "status closed"
                    }
                >
                    {vendor.isOpen ? "Open now" : "Closed"}
                </span>
            </div>
        </Link>
    );
}

export default VendorCard;