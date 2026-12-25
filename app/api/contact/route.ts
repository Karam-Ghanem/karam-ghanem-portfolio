import { NextResponse } from "next/server";

type ContactPayload = {
    name?: string;
    email?: string;
    message?: string;
    company?: string;
};

function isValidEmail(value: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(req: Request) {
    try {
        const body = (await req.json()) as ContactPayload;
        if (body.company && body.company.trim().length > 0) {
            return NextResponse.json({ ok: true });
        }


        const name = body.name?.trim() ?? "";
        const email = body.email?.trim() ?? "";
        const message = body.message?.trim() ?? "";

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: "All fields are required." },
                { status: 400 }
            );
        }

        if (!isValidEmail(email)) {
            return NextResponse.json(
                { error: "Please enter a valid email address." },
                { status: 400 }
            );
        }

        if (message.length > 4000) {
            return NextResponse.json(
                { error: "Message is too long." },
                { status: 400 }
            );
        }

        const apiKey = process.env.RESEND_API_KEY;
        if (!apiKey) {
            return NextResponse.json(
                { error: "Email service is not configured." },
                { status: 500 }
            );
        }

        const resendRes = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: "Portfolio Contact <onboarding@resend.dev>",
                to: ["karamghanem34@gmail.com"],
                reply_to: email,
                subject: `Portfolio Inquiry from ${name}`,
                text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
            }),
        });

        if (!resendRes.ok) {
            return NextResponse.json(
                { error: "Failed to deliver email." },
                { status: 502 }
            );
        }

        return NextResponse.json({ ok: true });
    } catch {
        return NextResponse.json(
            { error: "Invalid request payload." },
            { status: 400 }
        );
    }
}
