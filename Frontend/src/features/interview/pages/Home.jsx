import React, { useState, useRef } from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview.js";
import { useNavigate } from "react-router";

const Home = () => {
    const { loading, generateReport, reports } = useInterview();

    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");
    const [resumeFile, setResumeFile] = useState(null);

    // Local state specifically for report generation
    const [isGenerating, setIsGenerating] = useState(false);

    const resumeInputRef = useRef(null);
    const navigate = useNavigate();

    // ─────────────────────────────────────────────
    // FILE SELECTION & REMOVE
    // ─────────────────────────────────────────────
    const handleResumeChange = (event) => {
        const file = event.target.files?.[0];
        if (!file) {
            setResumeFile(null);
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Resume must be smaller than 5MB.");
            event.target.value = "";
            setResumeFile(null);
            return;
        }

        if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
            alert("Please upload a PDF resume.");
            event.target.value = "";
            setResumeFile(null);
            return;
        }

        setResumeFile(file);
    };

    const handleRemoveResume = (event) => {
        event.preventDefault();
        event.stopPropagation();
        setResumeFile(null);
        if (resumeInputRef.current) {
            resumeInputRef.current.value = "";
        }
    };

    // ─────────────────────────────────────────────
    // GENERATE REPORT
    // ─────────────────────────────────────────────
    const handleGenerateReport = async () => {
        if (!jobDescription.trim()) {
            alert("Please enter a job description.");
            return;
        }

        if (!resumeFile && !selfDescription.trim()) {
            alert("Please upload a resume or provide a self description.");
            return;
        }

        try {
            setIsGenerating(true); // <--- Triggers the Fancy AI Orb Screen

            const data = await generateReport({
                jobDescription,
                selfDescription,
                resumeFile
            });

            if (!data?._id) {
                throw new Error("Interview report was not created.");
            }

            navigate(`/interview/${data._id}`);
        } catch (error) {
            console.error(error);
            alert(
                error?.response?.data?.message ||
                "Unable to generate interview plan. Please try again."
            );
        } finally {
            setIsGenerating(false);
        }
    };

    // ─────────────────────────────────────────────
    // 1. GENERATING REPORT SCREEN (AI ORB ANIMATION)
    // ─────────────────────────────────────────────
    if (isGenerating) {
        return (
            <main className="ai-loading-screen">
                <div className="ai-loader">
                    <div className="ai-loader__orb">
                        <span />
                        <span />
                        <span />
                    </div>

                    <h1>Building your interview strategy</h1>
                    <p>
                        Analyzing your resume, matching skills with the job and generating personalized technical questions...
                    </p>

                    <div className="ai-loader__steps">
                        <div className="loader-step loader-step--active">
                            <span className="loader-step__dot" />
                            Analyzing candidate profile
                        </div>
                        <div className="loader-step">
                            <span className="loader-step__dot" />
                            Matching job requirements
                        </div>
                        <div className="loader-step">
                            <span className="loader-step__dot" />
                            Generating technical questions
                        </div>
                        <div className="loader-step">
                            <span className="loader-step__dot" />
                            Building preparation roadmap
                        </div>
                    </div>

                    <div className="ai-loader__bar">
                        <span />
                    </div>
                </div>
            </main>
        );
    }

    // ─────────────────────────────────────────────
    // 2. NORMAL INITIAL LOADING SCREEN (BASIC SPINNER)
    // ─────────────────────────────────────────────
    if (loading) {
        return (
            <main className="normal-loader-screen">
                <div className="spinner" />
                <p>Loading...</p>
            </main>
        );
    }

    // ─────────────────────────────────────────────
    // 3. MAIN PAGE VIEW
    // ─────────────────────────────────────────────
    return (
        <div className="home-page">
            {/* Header */}
            <header className="page-header">
                <h1>
                    Create Your Custom <span className="highlight">Interview Plan</span>
                </h1>
                <p>
                    Let our AI analyze the job requirements and your unique profile to build a winning interview strategy.
                </p>
            </header>

            {/* Main Card */}
            <div className="interview-card">
                <div className="interview-card__body">
                    {/* JOB DESCRIPTION */}
                    <div className="panel panel--left">
                        <div className="panel__header">
                            <h2>Target Job Description</h2>
                            <span className="badge badge--required">Required</span>
                        </div>
                        <textarea
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            className="panel__textarea"
                            placeholder="Paste the full job description here..."
                            maxLength={5000}
                        />
                        <div className="char-counter">{jobDescription.length} / 5000 chars</div>
                    </div>

                    <div className="panel-divider" />

                    {/* PROFILE */}
                    <div className="panel panel--right">
                        <div className="panel__header">
                            <h2>Your Profile</h2>
                        </div>

                        <div className="upload-section">
                            <label className="section-label">
                                Upload Resume
                                <span className="badge badge--best">Best Results</span>
                            </label>

                            <label className={`dropzone ${resumeFile ? "dropzone--uploaded" : ""}`} htmlFor="resume">
                                {!resumeFile ? (
                                    <>
                                        <span className="dropzone__icon">↑</span>
                                        <p className="dropzone__title">Click to upload or drag & drop</p>
                                        <p className="dropzone__subtitle">PDF (Max 5MB)</p>
                                    </>
                                ) : (
                                    <div className="resume-selected">
                                        <div className="resume-selected__icon">✓</div>
                                        <div className="resume-selected__details">
                                            <p className="resume-selected__name">{resumeFile.name}</p>
                                            <p className="resume-selected__meta">
                                                {(resumeFile.size / 1024 / 1024).toFixed(2)} MB · PDF
                                            </p>
                                            <span className="resume-selected__status">Resume uploaded successfully</span>
                                        </div>
                                        <button
                                            type="button"
                                            className="resume-selected__remove"
                                            onClick={handleRemoveResume}
                                            aria-label="Remove resume"
                                        >
                                            ×
                                        </button>
                                    </div>
                                )}

                                <input
                                    ref={resumeInputRef}
                                    hidden
                                    type="file"
                                    id="resume"
                                    name="resume"
                                    accept=".pdf,application/pdf"
                                    onChange={handleResumeChange}
                                />
                            </label>
                        </div>

                        <div className="or-divider">
                            <span>OR</span>
                        </div>

                        <div className="self-description">
                            <label className="section-label" htmlFor="selfDescription">
                                Quick Self-Description
                            </label>
                            <textarea
                                value={selfDescription}
                                onChange={(e) => setSelfDescription(e.target.value)}
                                id="selfDescription"
                                name="selfDescription"
                                className="panel__textarea panel__textarea--short"
                                placeholder="Briefly describe your experience, key skills..."
                            />
                        </div>

                        <div className="info-box">
                            <span className="info-box__icon">ℹ</span>
                            <p>
                                Either a <strong>Resume</strong> or a <strong>Self Description</strong> is required to generate your personalized plan.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="interview-card__footer">
                    <span className="footer-info">AI-Powered Strategy Generation</span>
                    <button
                        onClick={handleGenerateReport}
                        className="generate-btn"
                        disabled={
                            isGenerating ||
                            !jobDescription.trim() ||
                            (!resumeFile && !selfDescription.trim())
                        }
                    >
                        ✦ Generate My Interview Strategy
                    </button>
                </div>
            </div>

            

            <footer className="page-footer">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
            </footer>
        </div>
    );
};

export default Home;