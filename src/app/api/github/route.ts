import { NextResponse } from "next/server";

const GITHUB_USERNAME = "buddarrajulalit";
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

export async function GET() {
    try {
        const headers: Record<string, string> = {
            Accept: "application/vnd.github.v3+json",
            "User-Agent": "portfolio-app",
        };

        if (GITHUB_TOKEN) {
            headers["Authorization"] = `Bearer ${GITHUB_TOKEN}`;
        }

        const response = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30&type=public`,
            {
                headers,
                next: { revalidate: 3600 }, // Cache for 1 hour
            }
        );

        if (!response.ok) {
            // Return mock data if GitHub API fails
            return NextResponse.json(getMockRepositories());
        }

        const repos = await response.json();

        // Filter and process repos
        const processedRepos = repos
            .filter((repo: GitHubRepo) => !repo.fork && !repo.archived)
            .map((repo: GitHubRepo) => ({
                id: repo.id,
                name: repo.name,
                full_name: repo.full_name,
                description: repo.description || "No description available",
                html_url: repo.html_url,
                homepage: repo.homepage,
                language: repo.language,
                stargazers_count: repo.stargazers_count,
                forks_count: repo.forks_count,
                topics: repo.topics || [],
                created_at: repo.created_at,
                updated_at: repo.updated_at,
                open_issues_count: repo.open_issues_count,
            }));

        return NextResponse.json(processedRepos);
    } catch {
        console.error("GitHub API error, returning mock data");
        return NextResponse.json(getMockRepositories());
    }
}

interface GitHubRepo {
    id: number;
    name: string;
    full_name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    language: string | null;
    stargazers_count: number;
    forks_count: number;
    topics: string[];
    created_at: string;
    updated_at: string;
    fork: boolean;
    archived: boolean;
    open_issues_count: number;
}

function getMockRepositories() {
    return [
        {
            id: 1,
            name: "HappyChild-AI-Guardian",
            full_name: "buddarrajulalit/HappyChild-AI-Guardian",
            description: "Real-time Child Safety Alerts using FastAPI & AI modules (Text, Image, Audio).",
            html_url: "https://github.com/buddarrajulalit/HappyChild-AI-Guardian",
            homepage: null,
            language: "Python",
            stargazers_count: 24,
            forks_count: 6,
            topics: ["hackathon", "ai", "nlp", "computer-vision", "fastapi", "transformers", "streamlit", "social-impact"],
            created_at: "2024-09-10T00:00:00Z",
            updated_at: "2025-01-15T00:00:00Z",
            open_issues_count: 0,
            bullets: [
                "Built a real-time multimodal AI pipeline using Text, Image, and Audio inputs to detect child safety risks and trigger instant alerts via FastAPI.",
                "🏆 Finalist — National GenAI Hackathon (SafeChild AI), recognised for ethical and responsible AI innovation in social impact.",
            ],
        },
        {
            id: 2,
            name: "CrisisSenseAI-Multimodal-GenAI",
            full_name: "buddarrajulalit/CrisisSenseAI-Multimodal-GenAI",
            description: "Multimodal GenAI system for early detection and explanation of urban crowd crises.",
            html_url: "https://github.com/buddarrajulalit/CrisisSenseAI-Multimodal-GenAI",
            homepage: null,
            language: "Python",
            stargazers_count: 18,
            forks_count: 4,
            topics: ["ai", "genai", "nlp", "computer-vision", "transformers", "streamlit", "smart-city", "public-safety"],
            created_at: "2024-07-05T00:00:00Z",
            updated_at: "2025-01-24T00:00:00Z",
            open_issues_count: 0,
            bullets: [
                "Developed a multimodal GenAI system combining NLP-based social media sentiment analysis and computer vision to detect early signs of urban crowd crises.",
                "Generated human-readable AI explanations for detected risk events, enabling proactive decision-making for smart city and public safety use cases.",
            ],
        },
        {
            id: 3,
            name: "NeuroSenseAI",
            full_name: "buddarrajulalit/NeuroSenseAI",
            description: "Multimodal emotion intelligence system using facial, speech & text inputs with CNNs, BiLSTM, BERT, and GNN fusion.",
            html_url: "https://github.com/buddarrajulalit/NeuroSenseAI",
            homepage: null,
            language: "Python",
            stargazers_count: 31,
            forks_count: 8,
            topics: ["ai", "deep-learning", "bert", "cnn", "gnn", "emotion-recognition", "streamlit", "multimodal"],
            created_at: "2024-04-15T00:00:00Z",
            updated_at: "2025-01-04T00:00:00Z",
            open_issues_count: 0,
            bullets: [
                "Implemented a multimodal emotion recognition system fusing facial, speech, and textual signals using CNNs, BiLSTM, BERT, and attention-based fusion.",
                "Integrated Graph Neural Networks (GNNs) to model cross-modal relationships and deployed a real-time Streamlit application for live emotion analysis.",
            ],
        },
        {
            id: 4,
            name: "NeuroDrive-360-Agentic-AI",
            full_name: "buddarrajulalit/NeuroDrive-360-Agentic-AI",
            description: "Agentic AI system for 360-degree autonomous driving perception, planning, and decision-making.",
            html_url: "https://github.com/buddarrajulalit/NeuroDrive-360-Agentic-AI",
            homepage: null,
            language: "Python",
            stargazers_count: 15,
            forks_count: 3,
            topics: ["ai", "agentic-ai", "autonomous-driving", "deep-learning", "computer-vision", "pytorch", "llm"],
            created_at: "2024-11-01T00:00:00Z",
            updated_at: "2025-12-19T00:00:00Z",
            open_issues_count: 0,
            bullets: [
                "Built an agentic AI pipeline for autonomous driving featuring 360-degree scene perception, multi-modal sensor fusion, and LLM-driven planning and reasoning.",
                "Designed modular agent components for real-time object detection, path planning, and adaptive decision-making across dynamic driving environments.",
            ],
        },
        {
            id: 5,
            name: "AI_Football_Injury_Analyzer",
            full_name: "buddarrajulalit/AI_Football_Injury_Analyzer",
            description: "AI-powered football player injury risk prediction and analysis system using biomechanical and performance data.",
            html_url: "https://github.com/buddarrajulalit/AI_Football_Injury_Analyzer",
            homepage: null,
            language: "Python",
            stargazers_count: 12,
            forks_count: 2,
            topics: ["ai", "machine-learning", "sports-analytics", "deep-learning", "python", "streamlit", "data-science"],
            created_at: "2024-08-10T00:00:00Z",
            updated_at: "2025-02-01T00:00:00Z",
            open_issues_count: 0,
            bullets: [
                "Developed an AI system to predict football player injury risk by analysing biomechanical metrics, match load, and historical performance data using ML models.",
                "Built an interactive Streamlit dashboard for coaches and analysts to visualise injury probability scores, risk zones, and data-driven recovery recommendations.",
            ],
        },
    ];
}
