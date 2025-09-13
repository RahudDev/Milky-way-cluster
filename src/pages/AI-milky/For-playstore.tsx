import AIMagicGenerator from "../AI-magic";

const PlayStorePage = () => {
  return (
    <AIMagicGenerator
      platform="Play Store"
      title="AI Play Store Optimizer"
      subtitle="Boost Your App Downloads with AI"
      description="Get ASO-optimized titles, descriptions, and keywords tailored to Google Play Store"
      placeholder="e.g., 'A mobile app that helps people track their daily habits and goals...'"
      instructions={`You are an App Store Optimization (ASO) expert.
Generate:
1. 📱 Optimized App Title  
2. 📝 Compelling App Description  
3. 🏷️ Keywords  
4. 🚀 Tips to Improve CTR & Installs`}
    />
  );
};

export default PlayStorePage;
