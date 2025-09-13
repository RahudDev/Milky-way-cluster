// XPage.tsx
import AIMagicGenerator from "../AI-magic";

const XPage = () => {
  return (
    <AIMagicGenerator
      platform="X"
      title="AI X (Twitter) Booster"
      subtitle="Boost Your Reach on X with AI"
      description="Craft viral tweets, trending hashtags, and engagement strategies to grow your presence on X"
      placeholder="e.g., 'Sharing tips about productivity hacks for entrepreneurs...'"
      instructions={`You are a social media strategist for X (Twitter).
Generate:
1. ✍️ Viral Tweet Copy  
2. 🏷️ Trending Hashtags  
3. 🔁 Thread/Post Suggestions  
4. 📈 Engagement & Growth Tips`}
    />
  );
};

export default XPage;
