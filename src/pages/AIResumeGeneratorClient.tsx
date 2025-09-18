// File: AIImageGeneratorClient.tsx
import React, { useState } from "react";
import { openai_api_key } from "./AI-magic";

const AIImageGeneratorClient: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [generatedImage, setGeneratedImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerateImage = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setGeneratedImage("");

    try {
      const response = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openai_api_key}`,
        },
        body: JSON.stringify({
          model: "dall-e-2", // 👈 this is the model
          prompt: prompt,
          size: "512x512", // You can allow user to pick "512x512" / "1024x1024"
          n: 1,
        }),
      });

      const data = await response.json();
      const imageUrl = data.data?.[0]?.url || "";
      setGeneratedImage(imageUrl);
    } catch (err) {
      console.error(err);
      setGeneratedImage("⚠️ Failed to generate image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">✨ AI Image Generator</h2>

      {/* Prompt Input */}
      <div className="mb-6">
        <textarea
          placeholder="Describe the image you want... (e.g., 'Futuristic YouTube thumbnail with neon lights and text: Learn AI Today!')"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full p-3 border rounded text-lg"
          rows={4}
        />
      </div>

      {/* Generate Button */}
      <button
        onClick={handleGenerateImage}
        disabled={loading}
        className="w-full bg-purple-600 text-white font-semibold py-3 px-4 rounded hover:bg-purple-700 transition"
      >
        {loading ? "Creating Image..." : "Generate Image"}
      </button>

      {/* Image Output */}
      {generatedImage && (
        <div className="mt-8 text-center">
          {generatedImage.startsWith("http") ? (
            <img
              src={generatedImage}
              alt="AI generated"
              className="rounded-lg shadow-lg mx-auto max-w-full"
            />
          ) : (
            <p className="text-red-500">{generatedImage}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default AIImageGeneratorClient;
