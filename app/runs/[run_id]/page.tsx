"use client";

export default function RunDetailPage({ params }: { params: { run_id: string } }) {
    return (
        <div className="container">
            <h1 className="page-title">Run Details</h1>
            <p className="page-subtitle">Run ID: {params.run_id}</p>

            <div className="card">
                <p className="muted">
                    Detailed run view coming soon. This will show the full timeline, metrics, and output for this specific run.
                </p>
            </div>
        </div>
    );
}
