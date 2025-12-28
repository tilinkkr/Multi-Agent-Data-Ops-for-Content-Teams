"use client";

import { useState, useEffect } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function summarize(agent: string, input: string) {
    if (agent === "researcher") return "Extracted facts from PRD";
    if (agent === "writer_v1") return "Generated initial factual draft via Gemini";
    if (agent.includes("writer_rewrite")) return "Correcting draft based on feedback";
    if (agent === "fact_checker") return "Verifying draft contents";
    if (agent.includes("fact_checker") && input.includes("issues")) return "Verification failed, requested corrections";
    if (agent === "fact_checker_final" || agent === "fact_checker") return "Passed verification checks";
    if (agent === "style_polisher") return "Applied final polished tone";
    return "Agent execution completed";
}

export default function Dashboard() {
    const [prd, setPrd] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [logs, setLogs] = useState<any[]>([]);
    const [metrics, setMetrics] = useState<any[]>([]);

    useEffect(() => {
        fetchMetrics();
    }, []);

    async function fetchMetrics() {
        try {
            const res = await fetch("/api/metrics");
            const data = await res.json();
            setMetrics(data);
        } catch (e) {
            console.error("Failed to fetch metrics", e);
        }
    }

    async function fetchLogs() {
        try {
            const resLogs = await fetch("/api/logs/latest");
            const dataLogs = await resLogs.json();
            setLogs(dataLogs);
        } catch (e) {
            console.error("Failed to fetch logs", e);
        }
    }

    async function generate() {
        setLoading(true);
        setResult(null);
        setLogs([]);

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prd }),
            });

            const data = await res.json();
            setResult(data);
            await fetchLogs();
            await fetchMetrics(); // Refresh charts
        } catch (e) {
            console.error(e);
            alert("Error generating content");
        } finally {
            setLoading(false);
        }
    }

    // Chart data
    const accuracyChartData = {
        labels: metrics.map((_, i) => `Run ${i + 1}`),
        datasets: [
            {
                label: 'Accuracy Score',
                data: metrics.map(m => m.accuracy_score),
                borderColor: '#22c55e',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                tension: 0.3,
            },
        ],
    };

    const retriesChartData = {
        labels: metrics.map((_, i) => `Run ${i + 1}`),
        datasets: [
            {
                label: 'Retries',
                data: metrics.map(m => m.retries),
                backgroundColor: '#3b82f6',
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: '#1e293b',
                },
                ticks: {
                    color: '#9ca3af',
                },
            },
            x: {
                grid: {
                    color: '#1e293b',
                },
                ticks: {
                    color: '#9ca3af',
                },
            },
        },
    };

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '32px' }}>
                <div>
                    <h1 className="page-title">AI Content Pipeline</h1>
                    <p className="page-subtitle">
                        Verified multi-agent content generation pipeline
                    </p>
                </div>
                <a href="/runs" className="muted" style={{ textDecoration: 'none', fontSize: '13px' }}>
                    View Run History →
                </a>
            </div>

            {/* INPUT CARD */}
            <div className="card">
                <h2>Product Requirement Document</h2>
                <textarea
                    placeholder="Describe the product update or feature details here..."
                    value={prd}
                    onChange={(e) => setPrd(e.target.value)}
                />
                <button
                    onClick={generate}
                    disabled={loading || !prd.trim()}
                >
                    {loading ? "Processing..." : "Generate"}
                </button>
            </div>

            {/* CHARTS SECTION */}
            {metrics.length > 0 && (
                <div className="card">
                    <h2>System Metrics</h2>
                    <p className="card-description">
                        Performance trends across recent runs
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '20px' }}>
                        <div>
                            <h3 style={{ fontSize: '14px', color: '#9ca3af', marginBottom: '12px' }}>Accuracy Over Time</h3>
                            <div style={{ height: '200px' }}>
                                <Line data={accuracyChartData} options={chartOptions} />
                            </div>
                        </div>
                        <div>
                            <h3 style={{ fontSize: '14px', color: '#9ca3af', marginBottom: '12px' }}>Retries Per Run</h3>
                            <div style={{ height: '200px' }}>
                                <Bar data={retriesChartData} options={chartOptions} />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* RESULTS SECTION */}
            {result && (
                <>
                    {/* TIMELINE CARD */}
                    <div className="card">
                        <h2>Agent Execution Timeline</h2>
                        {logs.length > 0 ? (
                            logs.map((log) => (
                                <div key={log.id} className="timeline-item">
                                    <div className="status">
                                        {log.status === "SUCCESS" ? "✅" : log.status === "FAILED" ? "❌" : "⚠️"}
                                    </div>
                                    <div className="timeline-content">
                                        <div className="meta">
                                            <span>{log.agent.replace(/_/g, " ")}</span>
                                            <span>
                                                {new Date(log.created_at).toLocaleTimeString([], {
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                    second: '2-digit'
                                                })}
                                            </span>
                                        </div>
                                        <div className="summary">
                                            {summarize(log.agent, log.input)}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="muted">Loading timeline data...</p>
                        )}
                    </div>

                    {/* METRICS CARD */}
                    <div className="card">
                        <h2>Quality Verification</h2>
                        <div className="metrics">
                            <div className="metric">
                                Accuracy: <strong>{result.metrics?.accuracyScore}/10</strong>
                            </div>
                            <div className="metric">
                                Clarity: <strong>{result.metrics?.clarityScore}/10</strong>
                            </div>
                            <div className="metric">
                                Retries: <strong>{result.metrics?.retries}</strong>
                            </div>
                            <div className="metric">
                                Status: <strong>{result.metrics?.finalStatus}</strong>
                            </div>
                        </div>
                    </div>

                    {/* OUTPUT CARD */}
                    <div className="card">
                        <h2>Final Output</h2>
                        <p style={{ whiteSpace: 'pre-wrap', marginTop: '12px', lineHeight: '1.8' }}>
                            {result.blog}
                        </p>
                    </div>
                </>
            )}
        </div>
    );
}
