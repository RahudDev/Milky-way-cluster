import AIMagicGenerator from "../AI-magic";

const FacebookPage = () => {
  return (
    <AIMagicGenerator
      platform="Facebook"
      title="AI FB Content Master"
      subtitle="Dominate Facebook Reach with AI"
      description="Create engaging posts, ad copy, and call-to-actions optimized for Facebook"
      placeholder="e.g., 'Promoting a new fitness coaching program with free trial offer...'"
      instructions={`You are a Facebook marketing expert.
Generate:
1. ✍️ Engaging Post Copy  
2. 🏷️ Suggested Hashtags  
3. 📊 Ad Caption Ideas  
4. 🚀 Engagement Tips`}
    />
  );
};

export default FacebookPage;
