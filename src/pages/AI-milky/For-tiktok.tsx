import AIMagicGenerator from "../AI-magic";

const TikTokPage = () => {
  return (
    <AIMagicGenerator
      platform="TikTok"
      title="AI TikTok Booster"
      subtitle="Create Viral TikToks with AI"
      description="Get catchy hooks, trending sounds, and viral hashtag suggestions instantly"
      placeholder="e.g., 'A 30-second funny skit about forgetting your password...'"
      instructions={`You are an expert TikTok content strategist.
Generate:
1. 🎵 Hook/Intro Line  
2. 🏷️ Trending Hashtags  
3. 🎶 Suggested Music/Audio  
4. 📈 Engagement Tips`}
    />
  );
};

export default TikTokPage;
