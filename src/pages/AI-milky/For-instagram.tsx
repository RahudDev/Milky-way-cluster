import AIMagicGenerator from "../AI-magic";

const InstagramPage = () => {
  return (
    <AIMagicGenerator
      platform="Instagram"
      title="AI Reel Wizard"
      subtitle="Boost Your Instagram Growth with AI"
      description="Craft viral captions, hashtags, and engagement strategies tailored to Instagram trends"
      placeholder="e.g., 'A reel showing a day in the life of a digital nomad in Bali...'"
      instructions={`You are an expert Instagram growth strategist.
Generate:
1. ✨ Catchy Caption  
2. 🏷️ Trending Hashtags  
3. 🎬 Reel Hook Suggestions  
4. 📈 Engagement Boosting Tips`}
    />
  );
};

export default InstagramPage;
