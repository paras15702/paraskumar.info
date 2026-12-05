import { RevealOnScroll } from "../RevealOnScroll";

export const Experience = () => {

    return (
        <section id="experience" className="min-h-screen flex items-center justify-center py-20">
            <RevealOnScroll>
                <div className="max-w-5xl mx-auto px-4">

                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                        Experience
                    </h2>

                    <div className="space-y-6">

                        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 transition-all">
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                                <div>
                                    <h3 className="text-xl font-bold">Software Development Engineer Intern</h3>
                                    <p className="text-gray-300">Amazon Web Services (AWS)</p>
                                </div>
                                <div className="text-gray-400 mt-2 md:mt-0 md:text-right">
                                    <p>Sep 2026 – Nov 2026</p>
                                    <p>Bellevue, WA</p>
                                </div>
                            </div>
                            <ul className="list-disc list-inside text-gray-300 space-y-2 mt-4">
                                <li>Designed and independently built a multi-agent recommendation system using Strands Agents and Amazon Bedrock AgentCore, reducing the time new users needed to get started from 50–60 minutes to 8–10 minutes.</li>
                                <li>Adapted an internal evaluation framework to assess agent decisions at each step and compare workflow behavior across scenarios and repeated runs.</li>
                                <li>Added guardrails to ensure agent decisions followed the rules of the multi-agent recommendation workflow.</li>
                                <li>Migrated the data filtering pipeline to PySpark on Amazon EMR Serverless, replacing custom sharding with Spark partitioning and preserving existing filter logic through a Python UDF. Validated the migration by filtering a 35 GB dataset in about 10 minutes, a workload that previously failed with an out-of-memory error.</li>
                                <li>Added an integration test for an EMR container image and updated the shared test runner. Identified an SDK defect and filed a ticket documenting the observed behavior and reproduction steps, helping the team verify and fix the issue.</li>
                                <li>Reviewed teammates' code, addressed review feedback on my own changes, and participated in daily Agile standups.</li>
                            </ul>
                        </div>

                        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 transition-all">
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                                <div>
                                    <h3 className="text-xl font-bold">Full-Stack Software Engineer Intern</h3>
                                    <p className="text-gray-300">Leechy</p>
                                </div>
                                <div className="text-gray-400 mt-2 md:mt-0 md:text-right">
                                    <p>Jan 2026 – Apr 2026</p>
                                    <p>Remote</p>
                                </div>
                            </div>
                            <ul className="list-disc list-inside text-gray-300 space-y-2 mt-4">
                                <li>Improved messaging and notification reliability in a Next.js rental marketplace by centralizing React/TypeScript state management and fixing inconsistent unread counter behavior. Enhanced responsive dashboard UI using React components.</li>
                                <li>Debugged and optimized Supabase Realtime event handling, PostgreSQL RPCs, Row-Level Security policies, and SQL queries to improve backend consistency and reliability across real-time messaging workflows.</li>
                            </ul>
                        </div>

                        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 transition-all">
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                                <div>
                                    <h3 className="text-xl font-bold">Research Assistant (Pupil Tracking for ADHD)</h3>
                                    <p className="text-gray-300">University of Southern California</p>
                                </div>
                                <div className="text-gray-400 mt-2 md:mt-0 md:text-right">
                                    <p>Sep 2025 – Jan 2026</p>
                                    <p>Los Angeles, CA</p>
                                </div>
                            </div>
                            <ul className="list-disc list-inside text-gray-300 space-y-2 mt-4">
                                <li>Built an end-to-end Python pipeline for preprocessing, feature engineering, training, and evaluation of deep learning models on eye-tracking time-series data, improving F1-score by 18% across CNN, BiLSTM, and Transformer architectures.</li>
                                <li>Extracted temporal and frequency-domain features from eye-tracking time series data using Python, NumPy, and pandas to train ADHD classification models.</li>
                            </ul>
                        </div>

                        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 transition-all">
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                                <div>
                                    <h3 className="text-xl font-bold">Student Software Developer</h3>
                                    <p className="text-gray-300">University of Southern California – Facilities Planning & Management</p>
                                </div>
                                <div className="text-gray-400 mt-2 md:mt-0 md:text-right">
                                    <p>Jun 2025 – Sep 2025</p>
                                    <p>Los Angeles, CA</p>
                                </div>
                            </div>
                            <ul className="list-disc list-inside text-gray-300 space-y-2 mt-4">
                                <li>Migrated Flask authentication system from OAuth to USC Single Sign-On (SSO), reducing support tickets by 30% and eliminating session timeout issues for 500+ campus users.</li>
                                <li>Redesigned React frontend with streamlined navigation and form validation, reducing average task completion time by 25% through better UX patterns and error handling.</li>
                            </ul>
                        </div>

                        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 transition-all">
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                                <div>
                                    <h3 className="text-xl font-bold">Full-Stack Developer Intern</h3>
                                    <p className="text-gray-300">Mira Advanced Engineering</p>
                                </div>
                                <div className="text-gray-400 mt-2 md:mt-0 md:text-right">
                                    <p>Jun 2023 – Sep 2023</p>
                                    <p>Remote</p>
                                </div>
                            </div>
                            <ul className="list-disc list-inside text-gray-300 space-y-2 mt-4">
                                <li>Created and deployed 10+ React features integrated with Node.js/Express REST APIs (JWT authentication, pagination, validation), automating workflows and reducing operational overhead by 20%.</li>
                                <li>Optimized MySQL database performance through query rewrites and strategic indexing; improved dashboard response times by 37%.</li>
                            </ul>
                        </div>

                    </div>

                </div>
            </RevealOnScroll>
        </section>
    );
}


