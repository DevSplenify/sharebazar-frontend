import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const url = req.nextUrl.searchParams.get("url");
    if (!url) {
        return new NextResponse("Missing url param", { status: 400 });
    }

    const upstream = await fetch(url, {
        headers: { Range: req.headers.get("range") ?? "bytes=0-" },
    });

    const headers = new Headers();
    headers.set("Content-Type", upstream.headers.get("Content-Type") ?? "audio/mpeg");
    const contentRange = upstream.headers.get("Content-Range");
    const contentLength = upstream.headers.get("Content-Length");
    if (contentRange) headers.set("Content-Range", contentRange);
    if (contentLength) headers.set("Content-Length", contentLength);
    headers.set("Accept-Ranges", "bytes");

    return new NextResponse(upstream.body, {
        status: upstream.status,
        headers,
    });
}
