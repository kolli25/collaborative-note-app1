
import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Collaborative Notes",
  description: "Next.js + Redux + HeroUI collaborative note-taking app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="
          min-h-screen 
          bg-linear-to-br from-slate-900 via-blue-900 to-blue-800 
          text-white 
          font-sans 
          antialiased 
          selection:bg-blue-600/50 
          selection:text-white
        "
      >
        <div
          className="
            max-w-[1600px] 
            mx-auto 
            flex 
            flex-col 
            h-screen 
            overflow-hidden 
            shadow-xl 
            rounded-2xl 
            bg-white/5 
            backdrop-blur-lg 
            border 
            border-white/10
          "
        >
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
