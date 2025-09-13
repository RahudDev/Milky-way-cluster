import AIMagicGenerator from "../AI-magic";

const YouTubePage = () => {
  return (
    <AIMagicGenerator
      platform="YouTube"
      title="AI Creators Helper"
      subtitle="Transform Your YouTube Content with AI"
      description="Get instant SEO optimization, engaging titles, and content strategies"
      placeholder="e.g., 'A tutorial about cooking pasta with different sauces...'"
      instructions={`You are an expert YouTube SEO strategist.
Optimize this creator's idea into:
1. 🎯 Optimized Title  
2. 📝 SEO Description  
3. 🏷️ Tags  
4. ✨ Engagement Tips`}
    />
  );
};

export default YouTubePage;
