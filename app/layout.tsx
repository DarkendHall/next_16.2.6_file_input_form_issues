import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "FormData reset issue"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
