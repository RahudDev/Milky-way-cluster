import React from "react";
import { Link } from "react-router-dom";
import { Youtube, Instagram, Facebook, Send, Store, Code, Music, MessageCircle, X } from "lucide-react";

const platforms = [
  { name: "YouTube", path: "/ai-milky/youtube", icon: <Youtube size={32} className="text-danger" /> },
  { name: "TikTok", path: "/ai-milky/tiktok", icon: <Music size={32} className="text-dark" /> },
    { name: "Discord", path: "/ai-milky/discord", icon: <MessageCircle size={32} className="text-indigo-500" /> },
  { name: "X (Twitter)", path: "/ai-milky/x-twitter", icon: <X size={32} className="text-black" /> },
  { name: "Instagram", path: "/ai-milky/instagram", icon: <Instagram size={32} className="text-pink-500" /> },
  { name: "Facebook", path: "/ai-milky/facebook", icon: <Facebook size={32} className="text-primary" /> },
  { name: "Telegram", path: "/ai-milky/telegram", icon: <Send size={32} className="text-info" /> },
  { name: "Play Store", path: "/ai-milky/play-store", icon: <Store size={32} className="text-success" /> },
  { name: "Web Dev", path: "/ai-milky/web-development", icon: <Code size={32} className="text-warning" /> },
];

const PlatformChooser: React.FC = () => {
  return (
    <div className="container py-5">
      <h1 className="display-4 fw-bold text-center mb-4 gradient-text">✨ AI Milky Generator</h1>
      <p className="lead text-center mb-5">
        Choose a platform below to generate optimized content with AI, It's Free! 🚀
      </p>

      <div className="row g-4 justify-content-center">
        {platforms.map((p) => (
          <div key={p.name} className="col-12 col-md-4 col-lg-3">
            <Link to={p.path} className="text-decoration-none">
              <div className="card h-100 shadow-sm border-0 platform-card text-center p-4">
                <div className="mb-3">{p.icon}</div>
                <h5 className="fw-bold">{p.name}</h5>
                <p className="text-muted small">Generate AI content for {p.name}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlatformChooser;
