import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./MilkywayBlog.css";
import logo from './blog-image/youtube-blog.png';

// Platform-specific images
import youtubeImage from './blog-image/youtube-blog.png';
import facebookImage from './blog-image/facebook.blog.webp';
import instagramImage from './blog-image/Instagram-blog.jpg';
import twitterImage from './blog-image/x-blog.png';
import tiktokImage from './blog-image/TikTok-blog.jpg';
import discordImage from './blog-image/discord-blog.png';
import telegramImage from './blog-image/telegram-blog.jpg';
import playstoreImage from './blog-image/playstore-blog.webp';
import webdevImage from './blog-image/webdev-blog.png';

// ✅ Slugify helper
const slugify = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

// ✅ Get platform-specific image
const getPlatformImage = (platform: string) => {
  switch (platform) {
    case 'YouTube':
      return youtubeImage;
    case 'Facebook':
      return facebookImage;
    case 'Instagram':
      return instagramImage;
    case 'X (Twitter)':
      return twitterImage;
    case 'TikTok':
      return tiktokImage;
    case 'Discord':
      return discordImage;
    case 'Telegram':
      return telegramImage;
    case 'Play Store':
      return playstoreImage;
    case 'Web Development':
      return webdevImage;
    default:
      return logo;
  }
};

const blogPosts = [
  // YouTube Posts
  { title: "How to Grow Your YouTube Channel in 2025", excerpt: "Master the latest techniques to skyrocket your subscribers.", date: "August 10, 2025", platform: "YouTube" },
  { title: "Make Money from YouTube Without 1,000 Subs", excerpt: "Monetization hacks for small creators with big dreams.", date: "August 9, 2025", platform: "YouTube" },
  { title: "Top SEO Tips to Rank Your Videos Faster", excerpt: "Get your videos discovered with advanced SEO strategies.", date: "August 8, 2025", platform: "YouTube" },
  { title: "Boost Watch Time with These Simple Tricks", excerpt: "Engage viewers longer and please the algorithm.", date: "August 7, 2025", platform: "YouTube" },
  { title: "Why Milky Way Cluster is the Best Growth Service", excerpt: "Trusted by thousands, here's what sets us apart.", date: "August 6, 2025", platform: "YouTube" },
  { title: "Increase Engagement with CTAs and Polls", excerpt: "Turn passive viewers into active participants.", date: "August 5, 2025", platform: "YouTube" },
  { title: "10 Profitable Niches for YouTube Creators", excerpt: "Explore niche ideas that pay off in 2025.", date: "August 4, 2025", platform: "YouTube" },
  { title: "Understanding YouTube Monetization Rules", excerpt: "Stay compliant and keep your revenue flowing.", date: "August 3, 2025", platform: "YouTube" },
  { title: "Create a Content Plan That Works: Boost Your YouTube Growth in 2025", excerpt: "Consistency is key—here's how to stay on track.", date: "August 2, 2025", platform: "YouTube" },
  { title: "Video Trends That Will Dominate Youtube in 2025", excerpt: "Stay ahead with these emerging content styles.", date: "August 1, 2025", platform: "YouTube" },
  
  // Facebook Posts
  { title: "How to Build a Thriving Facebook Community in 2025", excerpt: "Create engaged communities that drive real business results.", date: "August 10, 2025", platform: "Facebook" },
  { title: "Facebook Ads: Advanced Targeting Strategies for 2025", excerpt: "Master the latest advertising techniques for maximum ROI.", date: "August 9, 2025", platform: "Facebook" },
  { title: "Facebook Groups: The Secret to Organic Growth", excerpt: "Leverage groups for authentic community building and engagement.", date: "August 8, 2025", platform: "Facebook" },
  { title: "Facebook Live: Engaging Your Audience in Real-Time", excerpt: "Connect with your audience through live video content.", date: "August 7, 2025", platform: "Facebook" },
  { title: "Facebook Marketplace: Selling Successfully in 2025", excerpt: "Maximize your sales potential on Facebook's e-commerce platform.", date: "August 6, 2025", platform: "Facebook" },
  { title: "Facebook Events: Driving Attendance and Engagement", excerpt: "Create memorable events that build community and drive results.", date: "August 5, 2025", platform: "Facebook" },
  { title: "Facebook Messenger Marketing: Personal Customer Connections", excerpt: "Build personal relationships through direct messaging.", date: "August 4, 2025", platform: "Facebook" },
  { title: "Facebook Analytics: Understanding Your Audience", excerpt: "Use data insights to optimize your Facebook strategy.", date: "August 3, 2025", platform: "Facebook" },
  { title: "Facebook Business Suite: Managing Multiple Platforms", excerpt: "Streamline your social media management across platforms.", date: "August 2, 2025", platform: "Facebook" },
  { title: "Facebook Privacy and Compliance: Staying Safe in 2025", excerpt: "Protect your business and users with proper privacy practices.", date: "August 1, 2025", platform: "Facebook" },
  
  // Instagram Posts
  { title: "Instagram Reels: The Ultimate Growth Strategy for 2025", excerpt: "Master short-form video content to skyrocket your reach.", date: "August 10, 2025", platform: "Instagram" },
  { title: "Instagram Shopping: Turn Followers into Customers", excerpt: "Transform your Instagram into a powerful sales channel.", date: "August 9, 2025", platform: "Instagram" },
  { title: "Instagram Stories: Maximizing Engagement and Reach", excerpt: "Build authentic connections through interactive content.", date: "August 8, 2025", platform: "Instagram" },
  { title: "Instagram Hashtags: Maximizing Discoverability in 2025", excerpt: "Use hashtags strategically to increase your reach and engagement.", date: "August 7, 2025", platform: "Instagram" },
  { title: "Instagram IGTV and Long-Form Content Strategy", excerpt: "Create engaging long-form content that builds authority.", date: "August 6, 2025", platform: "Instagram" },
  { title: "Instagram Influencer Marketing: Building Authentic Partnerships", excerpt: "Create meaningful partnerships that drive real results.", date: "August 5, 2025", platform: "Instagram" },
  { title: "Instagram Analytics: Measuring What Matters", excerpt: "Track the metrics that truly impact your success.", date: "August 4, 2025", platform: "Instagram" },
  { title: "Instagram Carousel Posts: Maximizing Engagement", excerpt: "Create compelling multi-image posts that drive interaction.", date: "August 3, 2025", platform: "Instagram" },
  { title: "Instagram Live: Real-Time Connection with Your Audience", excerpt: "Build authentic relationships through live video content.", date: "August 2, 2025", platform: "Instagram" },
  { title: "Instagram Automation: Tools and Best Practices", excerpt: "Streamline your Instagram strategy with the right tools.", date: "August 1, 2025", platform: "Instagram" },
  
  // Twitter Posts
  { title: "X (Twitter) Marketing: Building Authority in 2025", excerpt: "Establish thought leadership and drive meaningful conversations.", date: "August 10, 2025", platform: "X (Twitter)" },
  { title: "X (Twitter) Analytics: Measuring Success Beyond Followers", excerpt: "Track the metrics that truly matter for business growth.", date: "August 9, 2025", platform: "X (Twitter)" },
  { title: "X (Twitter) Threads: Mastering the Art of Long-Form Content", excerpt: "Create engaging threads that build authority and drive engagement.", date: "August 8, 2025", platform: "X (Twitter)" },
  { title: "X (Twitter) Spaces: Hosting Successful Audio Conversations", excerpt: "Build community through live audio discussions.", date: "August 7, 2025", platform: "X (Twitter)" },
  { title: "X (Twitter) Lists: Organizing Your Feed for Maximum Value", excerpt: "Curate content and build authority with strategic lists.", date: "August 6, 2025", platform: "X (Twitter)" },
  { title: "X (Twitter) Polls: Engaging Your Audience with Interactive Content", excerpt: "Increase engagement with strategic polling strategies.", date: "August 5, 2025", platform: "X (Twitter)" },
  { title: "X (Twitter) Hashtags: Strategic Use for Maximum Reach", excerpt: "Use hashtags effectively to expand your reach and visibility.", date: "August 4, 2025", platform: "X (Twitter)" },
  { title: "X (Twitter) Direct Messages: Building Personal Connections", excerpt: "Create meaningful relationships through private conversations.", date: "August 3, 2025", platform: "X (Twitter)" },
  { title: "X (Twitter) Scheduling: Optimizing Your Posting Strategy", excerpt: "Maximize engagement with strategic content scheduling.", date: "August 2, 2025", platform: "X (Twitter)" },
  { title: "X (Twitter) Crisis Management: Handling Negative Feedback", excerpt: "Protect your brand reputation with effective crisis management.", date: "August 1, 2025", platform: "X (Twitter)" },
  
  // TikTok Posts
  { title: "TikTok Algorithm Secrets: Go Viral in 2025", excerpt: "Unlock the secrets to viral content and massive reach.", date: "August 10, 2025", platform: "TikTok" },
  { title: "TikTok Business: Monetizing Your Content Strategy", excerpt: "Turn your TikTok success into sustainable revenue streams.", date: "August 9, 2025", platform: "TikTok" },
  { title: "TikTok Trends: Riding the Wave of Viral Content", excerpt: "Stay ahead of trends and create content that goes viral.", date: "August 8, 2025", platform: "TikTok" },
  { title: "TikTok Duets and Collaborations: Building Community", excerpt: "Grow your audience through strategic collaborations.", date: "August 7, 2025", platform: "TikTok" },
  { title: "TikTok Live: Real-Time Engagement and Monetization", excerpt: "Connect with your audience and monetize through live streaming.", date: "August 6, 2025", platform: "TikTok" },
  { title: "TikTok Analytics: Understanding Your Performance", excerpt: "Use data insights to optimize your TikTok strategy.", date: "August 5, 2025", platform: "TikTok" },
  { title: "TikTok SEO: Optimizing for Discoverability", excerpt: "Improve your content's visibility and reach on TikTok.", date: "August 4, 2025", platform: "TikTok" },
  { title: "TikTok Challenges: Creating and Participating", excerpt: "Leverage challenges to increase engagement and reach.", date: "August 3, 2025", platform: "TikTok" },
  { title: "TikTok Effects and Filters: Creative Content Tools", excerpt: "Enhance your content with creative effects and filters.", date: "August 2, 2025", platform: "TikTok" },
  { title: "TikTok Cross-Platform Strategy: Extending Your Reach", excerpt: "Maximize your impact across multiple social platforms.", date: "August 1, 2025", platform: "TikTok" },
  
  // Discord Posts
  { title: "Discord Server Growth: Building an Engaged Community", excerpt: "Create thriving communities that drive real engagement.", date: "August 10, 2025", platform: "Discord" },
  { title: "Discord Monetization: Turning Your Server into Revenue", excerpt: "Transform your community into a profitable business.", date: "August 9, 2025", platform: "Discord" },
  { title: "Discord Bots: Automating and Enhancing Your Server", excerpt: "Enhance your server with powerful automation and features.", date: "August 8, 2025", platform: "Discord" },
  { title: "Discord Server Moderation: Maintaining a Healthy Community", excerpt: "Create a safe and welcoming environment for your members.", date: "August 7, 2025", platform: "Discord" },
  { title: "Discord Voice Channels: Building Real-Time Connections", excerpt: "Foster deeper relationships through voice communication.", date: "August 6, 2025", platform: "Discord" },
  { title: "Discord Server Boosting: Maximizing Your Server's Potential", excerpt: "Unlock premium features and increase your server's capabilities.", date: "August 5, 2025", platform: "Discord" },
  { title: "Discord Integration: Connecting with Other Platforms", excerpt: "Streamline your workflow with powerful integrations.", date: "August 4, 2025", platform: "Discord" },
  { title: "Discord Server Analytics: Understanding Your Community", excerpt: "Use data insights to optimize your server strategy.", date: "August 3, 2025", platform: "Discord" },
  { title: "Discord Server Events: Creating Memorable Experiences", excerpt: "Build community through engaging events and activities.", date: "August 2, 2025", platform: "Discord" },
  { title: "Discord Server Security: Protecting Your Community", excerpt: "Keep your server safe with proper security measures.", date: "August 1, 2025", platform: "Discord" },
  
  // Telegram Posts
  { title: "Telegram Channels: Building a Loyal Community", excerpt: "Leverage Telegram's unique features for community growth.", date: "August 10, 2025", platform: "Telegram" },
  { title: "Telegram Bots: Automating Your Channel Management", excerpt: "Streamline your operations with powerful automation tools.", date: "August 9, 2025", platform: "Telegram" },
  { title: "Telegram Groups vs Channels: Choosing the Right Format", excerpt: "Select the best format for your community and business needs.", date: "August 8, 2025", platform: "Telegram" },
  { title: "Telegram Payments: Monetizing Your Channel", excerpt: "Generate revenue directly through Telegram's payment system.", date: "August 7, 2025", platform: "Telegram" },
  { title: "Telegram Analytics: Understanding Your Audience", excerpt: "Use data insights to optimize your Telegram strategy.", date: "August 6, 2025", platform: "Telegram" },
  { title: "Telegram Content Strategy: Creating Engaging Posts", excerpt: "Create content that resonates with your Telegram audience.", date: "August 5, 2025", platform: "Telegram" },
  { title: "Telegram Security: Protecting Your Channel and Data", excerpt: "Keep your communications secure with proper privacy measures.", date: "August 4, 2025", platform: "Telegram" },
  { title: "Telegram Integration: Connecting with Other Platforms", excerpt: "Streamline your workflow with powerful integrations.", date: "August 3, 2025", platform: "Telegram" },
  { title: "Telegram Advertising: Promoting Your Channel", excerpt: "Grow your audience with effective promotion strategies.", date: "August 2, 2025", platform: "Telegram" },
  { title: "Telegram Best Practices: Maximizing Your Success", excerpt: "Follow proven strategies for Telegram success.", date: "August 1, 2025", platform: "Telegram" },
  
  // Play Store Posts
  { title: "Google Play Store Optimization: Boost Your App's Visibility", excerpt: "Master ASO techniques to increase app downloads and rankings.", date: "August 10, 2025", platform: "Play Store" },
  { title: "Google Play Store Reviews: Building Trust and Credibility", excerpt: "Build trust and credibility through strategic review management.", date: "August 9, 2025", platform: "Play Store" },
  { title: "Google Play Store Screenshots: Visual Appeal That Converts", excerpt: "Create compelling screenshots that drive downloads.", date: "August 8, 2025", platform: "Play Store" },
  { title: "Google Play Store Pricing: Strategies for Maximum Revenue", excerpt: "Optimize your pricing strategy for maximum revenue.", date: "August 7, 2025", platform: "Play Store" },
  { title: "Google Play Store Updates: Keeping Your App Fresh", excerpt: "Maintain user engagement with strategic app updates.", date: "August 6, 2025", platform: "Play Store" },
  { title: "Google Play Store Analytics: Measuring App Performance", excerpt: "Use data insights to optimize your app's performance.", date: "August 5, 2025", platform: "Play Store" },
  { title: "Google Play Store Marketing: Promoting Your App", excerpt: "Drive downloads with effective app marketing strategies.", date: "August 4, 2025", platform: "Play Store" },
  { title: "Google Play Store Compliance: Following Guidelines", excerpt: "Stay compliant and avoid penalties with proper guidelines.", date: "August 3, 2025", platform: "Play Store" },
  { title: "Google Play Store Localization: Reaching Global Audiences", excerpt: "Expand your reach with effective localization strategies.", date: "August 2, 2025", platform: "Play Store" },
  { title: "Google Play Store Monetization: Maximizing Revenue", excerpt: "Generate maximum revenue with proven monetization strategies.", date: "August 1, 2025", platform: "Play Store" },
  
  // Web Dev Posts
  { title: "Modern Web Development: Trends and Best Practices for 2025", excerpt: "Stay ahead with the latest web development techniques.", date: "August 10, 2025", platform: "Web Development" },
  { title: "Responsive Web Design: Creating Mobile-First Experiences", excerpt: "Build websites that work perfectly on all devices.", date: "August 9, 2025", platform: "Web Development" },
  { title: "Web Performance Optimization: Speed Matters", excerpt: "Optimize your website for maximum speed and performance.", date: "August 8, 2025", platform: "Web Development" },
  { title: "Web Accessibility: Building Inclusive Websites", excerpt: "Create websites that are accessible to all users.", date: "August 7, 2025", platform: "Web Development" },
  { title: "Progressive Web Apps: The Future of Web Development", excerpt: "Build app-like experiences with modern web technologies.", date: "August 6, 2025", platform: "Web Development" },
  { title: "Web Security: Protecting Your Users and Data", excerpt: "Implement robust security measures to protect your website.", date: "August 5, 2025", platform: "Web Development" },
  { title: "Web APIs: Integrating Third-Party Services", excerpt: "Enhance your website with powerful API integrations.", date: "August 4, 2025", platform: "Web Development" },
  { title: "Web Testing: Ensuring Quality and Reliability", excerpt: "Build reliable websites with comprehensive testing strategies.", date: "August 3, 2025", platform: "Web Development" },
  { title: "Web Development Tools: Essential Resources for Developers", excerpt: "Boost your productivity with the right development tools.", date: "August 2, 2025", platform: "Web Development" },
  { title: "Web Development Trends: Staying Current in 2025", excerpt: "Keep up with the latest trends and technologies.", date: "August 1, 2025", platform: "Web Development" }
];





const MilkyWayBlog = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 9;
  
  // Calculate pagination
  const totalPages = Math.ceil(blogPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = blogPosts.slice(startIndex, endIndex);
  
  // Pagination handlers
  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const goToPreviousPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };
  
  const goToNextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5 fw-bold">Milky Way Cluster Tips & Tricks</h2>
      <div className="row g-4">
        {currentPosts.map((post) => (
          <div className="col-md-6 col-lg-4" key={post.title}>
            <div className="card-body-blog h-100 shadow-sm border-0 rounded-4">
              <img src={getPlatformImage(post.platform)} className="card-img-top rounded-top-4" alt={post.title} />
              <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h5 className="card-title fw-semibold mb-0">{post.title}</h5>
                  <span className="badge bg-primary text-white small">{post.platform}</span>
                </div>
                <p className="card-text text-date-blog text-muted small">{post.date}</p>
                <p className="card-text">{post.excerpt}</p>
                {/* ✅ Use slug instead of numeric ID */}
                <a href={`/tips-tricks/${slugify(post.title)}`} className="btn btn-outline-primary mt-auto rounded-pill">
                  Read More →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Pagination */}
      {totalPages > 1 && (
        <nav aria-label="Blog pagination" className="mt-5">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
                aria-label="Previous page"
              >
                <span aria-hidden="true">&laquo;</span>
              </button>
            </li>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                <button 
                  className="page-link" 
                  onClick={() => goToPage(page)}
                  aria-label={`Go to page ${page}`}
                >
                  {page}
                </button>
              </li>
            ))}
            
            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                aria-label="Next page"
              >
                <span aria-hidden="true">&raquo;</span>
              </button>
            </li>
          </ul>
          
          {/* Page info */}
          <div className="text-center mt-3">
            <small className="text-muted">
              Showing {startIndex + 1} to {Math.min(endIndex, blogPosts.length)} of {blogPosts.length} posts
            </small>
          </div>
        </nav>
      )}
    </div>
  );
};

export default MilkyWayBlog;
