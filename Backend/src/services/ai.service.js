const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");


// Initialize Gemini Client
const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

// ─── INTERVIEW REPORT SCHEMAS ───────────────────────────────────────────────

// 1. Zod Schema (For validating the response AFTER it comes back from Gemini)
const interviewReportSchema = z.object({
    title: z.string(),
    matchScore: z.number().min(0).max(100),
    technicalQuestions: z.array(
        z.object({
            question: z.string(),
            intention: z.string(),
            answer: z.string()
        })
    ).min(3), // Forces backend to reject if Gemini gets lazy
    behavioralQuestions: z.array(
        z.object({
            question: z.string(),
            intention: z.string(),
            answer: z.string()
        })
    ).min(3),
    skillGaps: z.array(
        z.object({
            skill: z.string(),
            severity: z.enum(["low", "medium", "high"])
        })
    ).min(1),
    preparationPlan: z.array(
        z.object({
            day: z.number(),
            focus: z.string(),
            tasks: z.array(z.string()).min(2)
        })
    ).min(5)
});

// 2. JSON Schema (Passed directly to Gemini to force structured output)
const interviewReportJsonSchema = {
    type: "object",
    properties: {
        title: {
            type: "string",
            description: "The official job title extracted STRICTLY from the provided Job Description text. Do NOT base this on the candidate's resume."
        },
        matchScore: { 
            type: "number", 
            description: "A score from 0 to 100 indicating how well the candidate's resume matches the job description." 
        },
        technicalQuestions: {
            type: "array",
            description: "Generate 5 to 10 highly relevant technical interview questions based on the job description and candidate's skills.",
            items: {
                type: "object",
                properties: {
                    question: { type: "string" },
                    intention: { type: "string" },
                    answer: { type: "string" }
                },
                required: ["question", "intention", "answer"]
            }
        },
        behavioralQuestions: {
            type: "array",
            description: "Generate 5-10 behavioral interview questions to assess soft skills, cultural fit, and past experiences.",
            items: {
                type: "object",
                properties: {
                    question: { type: "string" },
                    intention: { type: "string" },
                    answer: { type: "string" }
                },
                required: ["question", "intention", "answer"]
            }
        },
        skillGaps: {
            type: "array",
            description: "Identify 4 to 5 realistic skill gaps where the candidate falls short of the job description.",
            items: {
                type: "object",
                properties: {
                    skill: { type: "string" },
                    severity: { type: "string", enum: ["low", "medium", "high"] }
                },
                required: ["skill", "severity"]
            }
        },
        preparationPlan: {
            type: "array",
            description: "Create a detailed day preparation roadmap (minimum 10 day plan). Each day must have a specific focus and 2-4 actionable tasks.",
            items: {
                type: "object",
                properties: {
                    day: { type: "number" },
                    focus: { type: "string" },
                    tasks: { type: "array", items: { type: "string" } }
                },
                required: ["day", "focus", "tasks"]
            }
        }
    },
    required: ["title", "matchScore", "technicalQuestions", "behavioralQuestions", "skillGaps", "preparationPlan"]
};


// ─── RESUME PDF SCHEMAS ─────────────────────────────────────────────────────

const resumePdfSchema = z.object({
    html: z.string()
});

const resumePdfJsonSchema = {
    type: "object",
    properties: {
        html: {
            type: "string",
            description: "The complete HTML content of the resume, structured for PDF conversion via Puppeteer."
        }
    },
    required: ["html"]
};


// ─── SERVICES ───────────────────────────────────────────────────────────────

/**
 * Generates an interview preparation report based on resume and job description.
 */
async function generateInterviewReport(resume, selfDescription, jobDescription) {
    const prompt = `
You are an expert technical recruiter and interviewer. Generate a comprehensive, highly detailed interview preparation report for this candidate.

REQUIREMENTS:
1. title: Extract a clear, concise Job Title from the Job Description text.
2. matchScore: Evaluate how well the candidate fits the job (0-100).
3. technicalQuestions: Provide 5-10 challenging technical questions tailored to the job description. Remember it should be related to the job description only. Include the intention behind the question and a model answer.
4. behavioralQuestions: Provide 5-10 behavioral questions using the STAR method context and also you can use according to your own choice for the preparation of interview.
5. skillGaps: Identify 4 to 5 specific areas where the candidate needs improvement based on the job requirements.
6. preparationPlan: Create a comprehensive day study plan(it should be minimum 7 days plan). Each day must have a clear focus and 3 specific tasks.

Candidate Resume:
${resume}

Candidate Self Description:
${selfDescription}

Job Description:
${jobDescription}

Return ONLY a JSON object that strictly matches the provided schema.
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash", 
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: interviewReportJsonSchema
        }
    });

    // Parse Gemini response and validate it with Zod
    const parsedResponse = interviewReportSchema.parse(
        JSON.parse(response.text)
    );

    return parsedResponse;
}

/**
 * Utility function to convert an HTML string into a PDF buffer.
 */
async function generatePdfFromHtml(htmlContent) {
    const puppeteer = (await import('puppeteer')).default;
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
        format: "A4", 
        margin: {
            top: "20mm",
            bottom: "20mm",
            left: "15mm",
            right: "15mm"
        }
    });

    await browser.close();
    return pdfBuffer;
} 

/**
 * Generates an ATS-friendly HTML resume and converts it to a PDF buffer.
 */
async function generateResumePdf({ resume, selfDescription, jobDescription }) {
    const prompt = `Generate an HTML resume for a candidate with the following details:
    Resume: ${resume}
    Self Description: ${selfDescription}
    Job Description: ${jobDescription}

    The response MUST be a JSON object with a single field "html" containing the HTML string.
    The HTML should be tailored for the given job description, highlighting relevant strengths and experience.
    The content must be well-formatted, professional, and ATS-friendly (easily parsable).
    
    CRITICAL LENGTH & STYLE CONSTRAINTS:
    - The resume MUST be exactly ONE FULL A4 page. Do not make it too short (half-empty) or too long (spilling onto a second page).
    - If the provided content is sparse, expand professionally on the candidate's relevant skills, projects, and achievements.
    - Keep the content in points do not try to save space if it is not necessary. 
    - Keep text small size and make sure that content reaches till the end of page leaving minimum margin at bottom.Keep it till one page only. DO NOT EXCEED ONE PAGE AT ALL !!

    
    Do not sound like an AI; make it read like a human-written resume.
    Focus on quality and strictly match the schema.`;

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash", 
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: resumePdfJsonSchema 
        }
    });

    // Validate the response using Zod to ensure 'html' exists and is a string
    const jsonContent = resumePdfSchema.parse(JSON.parse(response.text));

    // Generate the PDF from the validated HTML string
    const pdfBuffer = await generatePdfFromHtml(jsonContent.html);

    return pdfBuffer;
}

module.exports = { generateInterviewReport, generateResumePdf };