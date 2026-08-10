import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const accessKey =
      process.env.WEB3FORMS_ACCESS_KEY ||
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (accessKey) {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          subject: subject || `New Portfolio Inquiry from ${name}`,
          message,
          from_name: "Manav Gupta Portfolio",
          to: "gmanav405@gmail.com",
        }),
      });

      const data = await response.json();
      if (!data.success) {
        return NextResponse.json(
          { success: false, error: data.message || "Failed to deliver message via provider." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "Message processed successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error. Please email directly." },
      { status: 500 }
    );
  }
}
