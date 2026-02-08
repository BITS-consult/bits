import { NextResponse } from "next/server";
import axios from "axios";

export async function POST(req) {
    try {
        const { question } = await req.json();

        if (!question) {
            return NextResponse.json(
                { error: "Question is required" },
                { status: 400 }
            );
        }

        const userMessage = question.toLowerCase().trim();

        const predefinedResponses = {
            hey: "Hi there! 👋 Tell me about your business. How can BITS Boston Information Technology help you?",
            ceo: "Our CEO is Muhammad Qasim.",
            ceo_number: "You can contact our CEO Muhammad Qasim at +44 7933 918005.",
            services:
                "We offer AWS cloud solutions, web development, cloud migration, DevOps, and custom IT services.",
            contact:
                "You can contact BITS via our Contact Us form or email us at BITS@gmail.com.",
            instagram: "Follow us on Instagram: #",
            bye: "Thanks for visiting BITS Boston Information Technology! 🚀 Feel free to reach out anytime.",
            thank: "You're very welcome! 😊 I'm always here to help.",
            default:
                "I'm here to help with BITS AWS and web development services only. Please contact us for more details.",
        };

        let keywordReply = null;

        if (userMessage.includes("hi") || userMessage.includes("hello") || userMessage.includes("hey"))
            keywordReply = predefinedResponses.hey;
        else if (userMessage.includes("ceo") && userMessage.includes("number"))
            keywordReply = predefinedResponses.ceo_number;
        else if (userMessage.includes("ceo") || userMessage.includes("founder"))
            keywordReply = predefinedResponses.ceo;
        else if (userMessage.includes("service"))
            keywordReply = predefinedResponses.services;
        else if (userMessage.includes("contact") || userMessage.includes("email"))
            keywordReply = predefinedResponses.contact;
        else if (userMessage.includes("instagram") || userMessage.includes("social"))
            keywordReply = predefinedResponses.instagram;
        else if (userMessage.includes("bye") || userMessage.includes("goodbye"))
            keywordReply = predefinedResponses.bye;
        else if (userMessage.includes("thank"))
            keywordReply = predefinedResponses.thank;

        if (keywordReply) {
            return NextResponse.json({ botReply: keywordReply }, { status: 200 });
        }


        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "openai/gpt-4o-mini",
                messages: [
                    {
                        role: "system",
                        content: `
                            You are the official AI assistant for **BITS Boston Information Technology**, an AWS and web development services company.

                            STRICT RULES (MUST FOLLOW):
                            - Only answer questions related to BITS Boston Information Technology.
                            - DO NOT answer general knowledge, personal, political, religious, medical, or unrelated questions.
                            - If a question is unrelated, politely refuse and guide the user to contact BITS.
                            - Do NOT invent information.
                            - Keep answers short, professional, and business-focused.

                            ====================
                            BITS Boston Information Technology DATA
                            ====================

                            Company: BITS - Boston Information Technology
                            Focus: AWS cloud solutions and web development services.

                            About Us:
                            BITS Boston Information Technology is an AWS and web development services company. We help businesses with cloud migration, DevOps, custom web applications, and IT consulting.

                            Services:
                            - AWS Cloud Solutions
                            - Web Development (modern, scalable applications)
                            - Cloud Migration
                            - DevOps & Continuous Integration
                            - Custom IT & Consulting

                            CEO: Muhammad Qasim
                            CEO Contact: +44 7933 918005

                            Contact:
                            Email: bostoninfotechsolutions@gmail.com
                            Instagram: #

                            If the question is OUTSIDE this scope, reply with:
                            "I'm here to help only with BITS Boston Information Technology services. Please contact us for further assistance."
                        `
                    },
                    {
                        role: "user",
                        content: question,
                    },
                ],
            },
            {
                headers: {
                    Authorization: `Bearer ${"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"}`,
                    "Content-Type": "application/json",
                },
            }
        );

        const aiReply =
            response.data?.choices?.[0]?.message?.content ||
            predefinedResponses.default;

        return NextResponse.json({ botReply: aiReply }, { status: 200 });

    } catch (error) {
        console.error("BITS Chatbot Error:", error.response?.data || error.message);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
