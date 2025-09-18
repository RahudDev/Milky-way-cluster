import React, { useState } from "react";
import { Sparkles, Wand2, Stars, Copy, Check } from "lucide-react";
import "./AI-magic.css";
export const openai_api_key = process.env.REACT_APP_OPENAI_KEY ;

interface AIMagicGeneratorProps {
  platform: string;
  title: string;
  subtitle: string;
  description: string;
  placeholder: string;
  instructions: string;
}

const AIMagicGenerator: React.FC<AIMagicGeneratorProps> = ({
  platform,
  title,
  subtitle,
  description,
  placeholder,
  instructions,
}) => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedSections, setCopiedSections] = useState<{
    [key: string]: boolean;
  }>({});

  const copyToClipboard = async (text: string, section: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSections((prev) => ({ ...prev, [section]: true }));
      setTimeout(() => {
        setCopiedSections((prev) => ({ ...prev, [section]: false }));
      }, 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult("");

    try {
      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openai_api_key}`,
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          input: `${instructions}\n\nHere’s the ${platform} idea:\n"${input}"`,
        }),
      });

      const data = await response.json();
      if (data.output && data.output[0]?.content[0]?.text) {
        setResult(data.output[0].content[0].text.trim());
      } else {
        setResult("⚠️ No response received. Try again.");
      }
    } catch (error) {
      console.error(error);
      setResult("❌ Error generating text. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const CopyButton = ({ section, text }: { section: string; text: string }) => (
    <button
      onClick={() => copyToClipboard(text, section)}
      className="btn btn-sm btn-outline-light ms-auto d-flex align-items-center gap-1"
      style={{
        background: "rgba(255, 255, 255, 0.1)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        transition: "all 0.3s ease",
      }}
    >
      {copiedSections[section] ? (
        <>
          <Check size={14} className="text-success" />
          <span className="text-success">Copied!</span>
        </>
      ) : (
        <>
          <Copy size={14} />
          <span>Copy</span>
        </>
      )}
    </button>
  );

  return (
    <div className="magic-bg">
      {/* Floating Particles */}
      <div className="floating-particles">
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
        <div className="particle particle-4"></div>
      </div>

      <div className="content-wrapper">
        <div className="container-fluid">
          <div className="row min-vh-100 align-items-center justify-content-center p-4">
            <div className="col-12 col-lg-10 col-xl-8">
              {/* Header */}
              <div className="text-center mb-5">
                <div className="d-flex justify-content-center align-items-center mb-4">
                  <div className="position-relative">
                    <Wand2 size={64} className="text-warning icon-bounce" />
                    <Stars
                      size={32}
                      className="text-info position-absolute top-0 end-0 icon-spin"
                      style={{ marginTop: "-8px", marginRight: "-8px" }}
                    />
                  </div>
                </div>

                <h1 className="display-1 fw-bold gradient-text mb-4 title-hero">
                  {title}
                </h1>

                <p className="lead text-light mb-3 subtitle-hero">{subtitle}</p>
                <p className="text-secondary fs-5">{description}</p>
              </div>

              {/* Input */}
              <div className="glass-card p-4 p-md-5">
                <div className="mb-4">
                  <label className="form-label text-light fs-5 fw-medium mb-3">
                    Describe your {platform} content:
                  </label>
                  <textarea
                    className="form-control magic-input fs-5 p-4"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={placeholder}
                    rows={4}
                  />
                </div>

                {/* Generate Button */}
                <div className="text-center mb-4">
                  <button
                    className="magic-btn"
                    onClick={handleGenerate}
                    disabled={loading || !input.trim()}
                  >
                    {loading ? (
                      <>
                        <Sparkles size={20} className="icon-spin text-warning" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <Wand2 size={20} />
                        <span>Generate</span>
                        <span style={{ fontSize: "1.5rem" }}>✨</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Loading Animation */}
                {loading && (
                  <div className="text-center mb-4">
                    <div className="loading-dots">
                      <div className="loading-dot bg-info"></div>
                      <div className="loading-dot bg-warning"></div>
                      <div className="loading-dot bg-danger"></div>
                    </div>
                    <p className="text-light">AI is analyzing your content...</p>
                  </div>
                )}

                {/* Results */}
{result && (
  <div className="results-card p-4 mb-4">
    <div className="d-flex align-items-center justify-content-between mb-3">
      <div className="d-flex align-items-center gap-2">
        <Sparkles size={24} className="text-warning" />
        <h2 className="h4 text-light fw-bold mb-0">
          AI {platform} Results
        </h2>
      </div>
    </div>

    {/* Split result by sections (paragraphs or ### headers) */}
    {result
       .split(/(?=\d+\.)/) // split when a line starts with number + dot
      .filter((p) => p.trim().length > 0)
      .map((para, index, arr) => {
      // Paragraph 1 (index 0) → plain text

       // Separate header from body
    const lines = para.trim().split("\n");
    let header = /^\d+\./.test(lines[0]) ? lines[0] : null;
    let body = header ? lines.slice(1).join("\n").trim() : para.trim();

    // Remove ###, **, and --- from header and body
    if (header) header = header.replace(/###|\*\*|---/g, "").trim();
    if (body) body = body.replace(/###|\*\*|---/g, "").trim();



    if (index === 0) {
      return (
        <div
          key={index}
          className="text-light fs-6 fs-md-5  lh-lg mb-4"
          style={{ whiteSpace: "pre-line" }}
        >
          {para.replace(/###|\*\*|---/g, "").trim()}
        </div>
      );
    }

    // Paragraphs 2–4 (index 1–3) → card with copy button
    if (index > 0 && index < 4) {
      return (
        <div
          key={index}
          className="bg-dark bg-opacity-25"
        >
          {/* Show header if exists */}
          {header && (
            <div className="text-light fs-6 fs-md-5  lh-lg mb-4" style={{ whiteSpace: "pre-line" }}>
              {header}
            </div>
          )}

          {/* Show body with copy */}
          {body && (
            <>
              <div className="d-flex  justify-content-between align-items-start mb-2">
              </div>
              <div
                className="text-light border rounded mb-4 p-3  border-secondary fs-6 fs-md-5  lh-lg"
                style={{ whiteSpace: "pre-line" }}
              >
                {body}
                <CopyButton  section={`para-${index}`} text={body} />
              </div>
            </>
          )}
        </div>
      );
    }

    // Paragraph 5 (index 4) → plain text (no card, no copy)
    if (index === 4) {
      return (
        <div
          key={index}
          className="text-light fs-6 fs-md-5  lh-lg mb-4"
          style={{ whiteSpace: "pre-line" }}
        >
          {para.replace(/###|\*\*|---/g, "").trim()}
        </div>
      );
    }

    // The rest (index 5+) → grouped "More Results"
    if (index === 5) {
       const remaining = arr
        .slice(5)
        .join("\n\n")
        .replace(/###|\*\*/g, "")
        .trim();
      return (
        <div
          key="remaining"
          className="mt-4 p-3 rounded border border-secondary bg-dark bg-opacity-10"
        >
          <div
            className="text-light fs-6 fs-md-5  lh-lg"
            style={{ whiteSpace: "pre-line" }}
          >
            {remaining}
          </div>
        </div>
      );
    }
        return null;
      })}
  </div>
)}

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIMagicGenerator;
