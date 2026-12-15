import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Default link preview (LinkedIn, WhatsApp, X) for every page that has no image of its own.
export const alt = "Market Wavegen: B2B demand generation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
    const logo = await readFile(join(process.cwd(), "public/logo.png"));
    const src = `data:image/png;base64,${logo.toString("base64")}`;
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#ffffff",
                    borderBottom: "18px solid #0158e6",
                }}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} width={844} height={282} alt="" />
                <div style={{ marginTop: 36, fontSize: 40, color: "#1f2140", fontWeight: 600 }}>
                    B2B Demand Generation
                </div>
            </div>
        ),
        size,
    );
}
