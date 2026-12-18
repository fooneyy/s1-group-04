import { Link, useParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function VendorPage() {
    const { id } = useParams();
    const { vendor, menu, loading, error } = useVendor(id);

    if (loading) return <Loading />;

    if (error)
        return (
            <ErrorMessage
                message={error}
                onRetry={() => window.location.reload()}
            />
        );

    if (!vendor) {
        return (
            <section className="card">
                <h2>Vendor not found</h2>
                <p className="muted">
                    There is no vendor with that address.
                </p>
                <Link to="/">Back to vendors</Link>
            </section>
        );
    }

    // Preserve vendor information for cart and orders
    const items = menu.map((item) => ({
        ...item,
        vendorName: vendor.name,
        vendorOwnerUid: vendor.ownerUid ?? null,
    }));

    // Opening Hours and Sold Out feature
    const availableCount = items.filter(
        (item) =>
            item.soldOut !== true &&
            item.available !== false
    ).length;

    const soldOutCount = items.filter(
        (item) => item.soldOut === true
    ).length;

    const unavailableCount = items.filter(
        (item) =>
            item.soldOut !== true &&
            item.available === false
    ).length;

    return (
        <>
            <p>
                <Link to="/">&larr; All vendors</Link>
            </p>

            <section>

                {/* Vendor information */}
                <div className="card vendor-info-card">

                    <h2 className="section-title">
                        Menu: {vendor.name}
                    </h2>

                    <p className="muted">
                        <strong>Location:</strong>{" "}
                        {vendor.location}
                    </p>

                    <p className="muted">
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

                    {/* Food availability summary */}
                    <div className="vendor-menu-summary">

                        <div className="vendor-summary-item">
                            <span>Total Menu Items</span>
                            <strong>{items.length}</strong>
                        </div>

                        <div className="vendor-summary-item">
                            <span>Available</span>
                            <strong>{availableCount}</strong>
                        </div>

                        <div className="vendor-summary-item">
                            <span>Sold Out</span>
                            <strong>{soldOutCount}</strong>
                        </div>

                        <div className="vendor-summary-item">
                            <span>Unavailable</span>
                            <strong>{unavailableCount}</strong>
                        </div>

                    </div>

                </div>

                {/* Closed shop notice */}
                {!vendor.isOpen && (
                    <p className="vendor-closed-notice">
                        This shop is currently closed.
                        Please check the opening hours.
                    </p>
                )}

                {/* Existing menu functionality */}
                <MenuList items={items} />

            </section>
        </>
    );
}

export default VendorPage;