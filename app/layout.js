import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
    title: "BitLink - Your trusted URL shortener",
    description: "BitLink helps you shorten your Urls easily'",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="font-sans">
                <Navbar/>
                {children}
            </body>
        </html>
    );
}
