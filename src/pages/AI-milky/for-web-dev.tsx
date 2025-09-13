import AIMagicGenerator from "../AI-magic";

const WebDevPage = () => {
  return (
    <AIMagicGenerator
      platform="Web Development"
      title="AI Web Dev Assistant"
      subtitle="Build Smarter Websites with AI"
      description="Generate SEO-ready meta titles, descriptions, and content strategies for web projects"
      placeholder="e.g., 'A portfolio website for a freelance graphic designer...'"
      instructions={`You are a web development SEO strategist.
Generate:
1. 🌐 Meta Title  
2. 📝 Meta Description  
3. 🏷️ SEO Keywords  
4. 💡 Content Strategy Suggestions`}
    />
  );
};

export default WebDevPage;
