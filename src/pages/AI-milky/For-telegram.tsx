import AIMagicGenerator from "../AI-magic";

const TelegramPage = () => {
  return (
    <AIMagicGenerator
      platform="Telegram"
      title="AI Telegram Wizard"
      subtitle="Build Stronger Telegram Communities with AI"
      description="Generate community messages, channel updates, and engagement prompts instantly"
      placeholder="e.g., 'Daily motivational message for a crypto trading group...'"
      instructions={`You are a Telegram community manager expert.
Generate:
1. 📢 Channel Post Text  
2. 💬 Community Engagement Questions  
3. 🏷️ Suggested Hashtags/Keywords  
4. 🤝 Retention Tips`}
    />
  );
};

export default TelegramPage;
