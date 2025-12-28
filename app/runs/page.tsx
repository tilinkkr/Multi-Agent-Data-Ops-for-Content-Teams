"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function RunsPage() {
    const [runs, setRuns] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchRuns() {
            try {
                const res = await fetch("/api/runs");
                const data = await res.json();
                setRuns(data);
            } catch (e) {
                console.error("Failed to fetch runs", e);
            } finally {
                setLoading(false);
            }
        }
        fetchRuns();
    }, []);

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 className="page-title">Run History</h1>
                    <p className="page-subtitle">
                        Complete audit trail of all pipeline executions
                    </p>
                </div>
                <Link href="/dashboard" className="muted" style={{ textDecoration: 'none' }}>
                    ← Back to Dashboard
                </Link>
            </div>

            {loading ? (
                <div className="card">
                    <p className="muted">Loading run history...</p>
                </div>
            ) : runs.length === 0 ? (
                <div className="card">
                    <p className="muted">No runs yet. Generate content from the dashboard to see history here.</p>
                </div>
            ) : (
                runs.map((run) => (
                    <Link
                        key={run.id}
                        href={`/runs/${run.run_id}`}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                        <div className="card" style={{ cursor: 'pointer', transition: 'border-color 0.2s' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <span style={{ fontSize: '20px' }}>
                                        {run.final_status === "SUCCESS" ? "✅" : run.final_status === "FAILED" ? "❌" : "⚠️"}
                                    </span>
                                    <div>
                                        <div style={{ fontWeight: 600, marginBottom: '4px' }}>
                                            Run {run.run_id.slice(0, 8)}...
                                        </div>
                                        <div className="muted">
                                            Accuracy: {run.accuracy_score}/10 · Clarity: {run.clarity_score}/10 · Retries: {run.retries}
                                        </div>
                                    </div>
                                </div>
                                <div className="muted" style={{ fontSize: '13px' }}>
                                    {new Date(run.created_at).toLocaleString([], {
                                        month: 'short',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </div>
                            </div>
                        </div>
                    </Link>
                ))
            )}
        </div>
    );
}
