// DiscordPage.tsx
import AIMagicGenerator from "../AI-magic";

const DiscordPage = () => {
  return (
    <AIMagicGenerator
      platform="Discord"
      title="AI Discord Wizard"
      subtitle="Grow Your Discord Server with AI"
      description="Generate engaging server messages, announcements, and community prompts tailored for Discord"
      placeholder="e.g., 'Welcome message for new gaming community members...'"
      instructions={`You are a Discord community growth expert.
Generate:
1. 👋 Welcome/Announcement Message  
2. 💬 Community Engagement Prompts  
3. 🏷️ Suggested Emojis & Hashtags  
4. 🤝 Tips to Boost Server Activity`}
    />
  );
};

export default DiscordPage;
