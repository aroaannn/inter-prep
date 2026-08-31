// src/features/interview/pages/Reports.jsx
import React from "react";
import { useNavigate } from "react-router";
import { useInterview } from "../hooks/useInterview";
import "../style/home.scss"; // Adjust path to your scss file

const Reports = () => {
    const { reports } = useInterview();
    const navigate = useNavigate();

    return (
        <div className="reports-page" style={{ padding: "2rem" }}>
            <section className="recent-reports">

<div className="reports-header">

    <div className="reports-heading">

        <h2>
            Recent Interview Plans
        </h2>

        <p>
            Review and revisit your personalized
            interview preparation strategies
        </p>

    </div>

    <span className="reports-count">
        {reports.length}
    </span>

</div>


{reports.length > 0 ? (

    <ul className="reports-list">

        {reports.map((report) => (

            <li
                key={report._id}
                className="report-item"
                onClick={() =>
                    navigate(
                        `/interview/${report._id}`
                    )
                }
            >

                {/* Icon */}

                <div className="report-icon">
                    ✦
                </div>


                {/* Report information */}

                <div className="report-content">

                    <h3>
                        {report.title ||
                            "Untitled Position"}
                    </h3>

                    <p className="report-meta">

                        <span>
                            Generated on{" "}
                            {new Date(
                                report.createdAt
                            ).toLocaleDateString()}
                        </span>

                        <span className="meta-dot" />

                        <span>
                            Interview Strategy
                        </span>

                    </p>

                </div>


                {/* Match score */}

                <p className="match-score">

                    Match Score:{" "}
                    {report.matchScore}%

                </p>


                {/* Arrow */}

                <span className="report-arrow">
                    →
                </span>

            </li>

        ))}

    </ul>

) : (

    <div className="reports-empty">

        <div className="empty-icon">
            ✦
        </div>

        <h3>
            No interview plans yet
        </h3>

        <p>
            Generate your first personalized
            interview strategy and it will appear here.
        </p>

    </div>

)}

</section>
        </div>
    );
};

export default Reports;