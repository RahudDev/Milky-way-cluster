// BlogRoutes.tsx
import React from "react";
import { Routes, Route } from "react-router-dom";

// ✅ Import YouTube posts and their titles
import BlogPost1, { blogTitle as blogTitle1 } from "../pages/blogpost/youtubePost/Blogpost1";
import BlogPost2, { blogTitle as blogTitle2 } from "../pages/blogpost/youtubePost/BlogPost2";
import {BlogPost3 , blogTitle as blogTitle3 } from "../pages/blogpost/youtubePost/BlogPost3";
import {BlogPost4,  blogTitle as blogTitle4 } from "../pages/blogpost/youtubePost/BlogPost4";
import BlogPost5, { blogTitle as blogTitle5 } from "../pages/blogpost/youtubePost/BlogPost5";
import BlogPost6, { blogTitle as blogTitle6 } from "../pages/blogpost/youtubePost/BlogPost6";
import {BlogPost7, blogTitle as blogTitle7 } from "../pages/blogpost/youtubePost/BlogPost7";
import { BlogPost8, blogTitle as blogTitle8 } from "../pages/blogpost/youtubePost/BlogPost8";
import BlogPost9, { blogTitle as blogTitle9 } from "../pages/blogpost/youtubePost/BlogPost9";
import BlogPost10, { blogTitle as blogTitle10 } from "../pages/blogpost/youtubePost/BlogPost10";

// ✅ Import Facebook posts and their titles
import FacebookPost1, { blogTitle as facebookTitle1 } from "../pages/blogpost/FacebookPost/Blogpost1";
import FacebookPost2, { blogTitle as facebookTitle2 } from "../pages/blogpost/FacebookPost/Blogpost2";
import FacebookPost3, { blogTitle as facebookTitle3 } from "../pages/blogpost/FacebookPost/Blogpost3";
import FacebookPost4, { blogTitle as facebookTitle4 } from "../pages/blogpost/FacebookPost/Blogpost4";
import FacebookPost5, { blogTitle as facebookTitle5 } from "../pages/blogpost/FacebookPost/Blogpost5";
import FacebookPost6, { blogTitle as facebookTitle6 } from "../pages/blogpost/FacebookPost/Blogpost6";
import FacebookPost7, { blogTitle as facebookTitle7 } from "../pages/blogpost/FacebookPost/Blogpost7";
import FacebookPost8, { blogTitle as facebookTitle8 } from "../pages/blogpost/FacebookPost/Blogpost8";
import FacebookPost9, { blogTitle as facebookTitle9 } from "../pages/blogpost/FacebookPost/Blogpost9";
import FacebookPost10, { blogTitle as facebookTitle10 } from "../pages/blogpost/FacebookPost/Blogpost10";

// ✅ Import Instagram posts and their titles
import InstagramPost1, { blogTitle as instagramTitle1 } from "../pages/blogpost/InstagramPost/Blogpost1";
import InstagramPost2, { blogTitle as instagramTitle2 } from "../pages/blogpost/InstagramPost/Blogpost2";
import InstagramPost3, { blogTitle as instagramTitle3 } from "../pages/blogpost/InstagramPost/Blogpost3";
import InstagramPost4, { blogTitle as instagramTitle4 } from "../pages/blogpost/InstagramPost/Blogpost4";
import InstagramPost5, { blogTitle as instagramTitle5 } from "../pages/blogpost/InstagramPost/Blogpost5";
import InstagramPost6, { blogTitle as instagramTitle6 } from "../pages/blogpost/InstagramPost/Blogpost6";
import InstagramPost7, { blogTitle as instagramTitle7 } from "../pages/blogpost/InstagramPost/Blogpost7";
import InstagramPost8, { blogTitle as instagramTitle8 } from "../pages/blogpost/InstagramPost/Blogpost8";
import InstagramPost9, { blogTitle as instagramTitle9 } from "../pages/blogpost/InstagramPost/Blogpost9";
import InstagramPost10, { blogTitle as instagramTitle10 } from "../pages/blogpost/InstagramPost/Blogpost10";

// ✅ Import Twitter posts and their titles
import TwitterPost1, { blogTitle as twitterTitle1 } from "../pages/blogpost/TwitterPost/Blogpost1";
import TwitterPost2, { blogTitle as twitterTitle2 } from "../pages/blogpost/TwitterPost/Blogpost2";
import TwitterPost3, { blogTitle as twitterTitle3 } from "../pages/blogpost/TwitterPost/Blogpost3";
import TwitterPost4, { blogTitle as twitterTitle4 } from "../pages/blogpost/TwitterPost/Blogpost4";
import TwitterPost5, { blogTitle as twitterTitle5 } from "../pages/blogpost/TwitterPost/Blogpost5";
import TwitterPost6, { blogTitle as twitterTitle6 } from "../pages/blogpost/TwitterPost/Blogpost6";
import TwitterPost7, { blogTitle as twitterTitle7 } from "../pages/blogpost/TwitterPost/Blogpost7";
import TwitterPost8, { blogTitle as twitterTitle8 } from "../pages/blogpost/TwitterPost/Blogpost8";
import TwitterPost9, { blogTitle as twitterTitle9 } from "../pages/blogpost/TwitterPost/Blogpost9";
import TwitterPost10, { blogTitle as twitterTitle10 } from "../pages/blogpost/TwitterPost/Blogpost10";

// ✅ Import TikTok posts and their titles
import TiktokPost1, { blogTitle as tiktokTitle1 } from "../pages/blogpost/TiktokPost/Blogpost1";
import TiktokPost2, { blogTitle as tiktokTitle2 } from "../pages/blogpost/TiktokPost/Blogpost2";
import TiktokPost3, { blogTitle as tiktokTitle3 } from "../pages/blogpost/TiktokPost/Blogpost3";
import TiktokPost4, { blogTitle as tiktokTitle4 } from "../pages/blogpost/TiktokPost/Blogpost4";
import TiktokPost5, { blogTitle as tiktokTitle5 } from "../pages/blogpost/TiktokPost/Blogpost5";
import TiktokPost6, { blogTitle as tiktokTitle6 } from "../pages/blogpost/TiktokPost/Blogpost6";
import TiktokPost7, { blogTitle as tiktokTitle7 } from "../pages/blogpost/TiktokPost/Blogpost7";
import TiktokPost8, { blogTitle as tiktokTitle8 } from "../pages/blogpost/TiktokPost/Blogpost8";
import TiktokPost9, { blogTitle as tiktokTitle9 } from "../pages/blogpost/TiktokPost/Blogpost9";
import TiktokPost10, { blogTitle as tiktokTitle10 } from "../pages/blogpost/TiktokPost/Blogpost10";

// ✅ Import Discord posts and their titles
import DiscordPost1, { blogTitle as discordTitle1 } from "../pages/blogpost/DiscordPost/Blogpost1";
import DiscordPost2, { blogTitle as discordTitle2 } from "../pages/blogpost/DiscordPost/Blogpost2";
import DiscordPost3, { blogTitle as discordTitle3 } from "../pages/blogpost/DiscordPost/Blogpost3";
import DiscordPost4, { blogTitle as discordTitle4 } from "../pages/blogpost/DiscordPost/Blogpost4";
import DiscordPost5, { blogTitle as discordTitle5 } from "../pages/blogpost/DiscordPost/Blogpost5";
import DiscordPost6, { blogTitle as discordTitle6 } from "../pages/blogpost/DiscordPost/Blogpost6";
import DiscordPost7, { blogTitle as discordTitle7 } from "../pages/blogpost/DiscordPost/Blogpost7";
import DiscordPost8, { blogTitle as discordTitle8 } from "../pages/blogpost/DiscordPost/Blogpost8";
import DiscordPost9, { blogTitle as discordTitle9 } from "../pages/blogpost/DiscordPost/Blogpost9";
import DiscordPost10, { blogTitle as discordTitle10 } from "../pages/blogpost/DiscordPost/Blogpost10";

// ✅ Import Telegram posts and their titles
import TelegramPost1, { blogTitle as telegramTitle1 } from "../pages/blogpost/TelegramPost/Blogpost1";
import TelegramPost2, { blogTitle as telegramTitle2 } from "../pages/blogpost/TelegramPost/Blogpost2";
import TelegramPost3, { blogTitle as telegramTitle3 } from "../pages/blogpost/TelegramPost/Blogpost3";
import TelegramPost4, { blogTitle as telegramTitle4 } from "../pages/blogpost/TelegramPost/Blogpost4";
import TelegramPost5, { blogTitle as telegramTitle5 } from "../pages/blogpost/TelegramPost/Blogpost5";
import TelegramPost6, { blogTitle as telegramTitle6 } from "../pages/blogpost/TelegramPost/Blogpost6";
import TelegramPost7, { blogTitle as telegramTitle7 } from "../pages/blogpost/TelegramPost/Blogpost7";
import TelegramPost8, { blogTitle as telegramTitle8 } from "../pages/blogpost/TelegramPost/Blogpost8";
import TelegramPost9, { blogTitle as telegramTitle9 } from "../pages/blogpost/TelegramPost/Blogpost9";
import TelegramPost10, { blogTitle as telegramTitle10 } from "../pages/blogpost/TelegramPost/Blogpost10";

// ✅ Import Play Store posts and their titles
import PlayStorePost1, { blogTitle as playstoreTitle1 } from "../pages/blogpost/PlayStorePost/Blogpost1";
import PlayStorePost2, { blogTitle as playstoreTitle2 } from "../pages/blogpost/PlayStorePost/Blogpost2";
import PlayStorePost3, { blogTitle as playstoreTitle3 } from "../pages/blogpost/PlayStorePost/Blogpost3";
import PlayStorePost4, { blogTitle as playstoreTitle4 } from "../pages/blogpost/PlayStorePost/Blogpost4";
import PlayStorePost5, { blogTitle as playstoreTitle5 } from "../pages/blogpost/PlayStorePost/Blogpost5";
import PlayStorePost6, { blogTitle as playstoreTitle6 } from "../pages/blogpost/PlayStorePost/Blogpost6";
import PlayStorePost7, { blogTitle as playstoreTitle7 } from "../pages/blogpost/PlayStorePost/Blogpost7";
import PlayStorePost8, { blogTitle as playstoreTitle8 } from "../pages/blogpost/PlayStorePost/Blogpost8";
import PlayStorePost9, { blogTitle as playstoreTitle9 } from "../pages/blogpost/PlayStorePost/Blogpost9";
import PlayStorePost10, { blogTitle as playstoreTitle10 } from "../pages/blogpost/PlayStorePost/Blogpost10";

// ✅ Import Web Dev posts and their titles
import WebDevPost1, { blogTitle as webdevTitle1 } from "../pages/blogpost/WebdevPost/Blogpost1";
import WebDevPost2, { blogTitle as webdevTitle2 } from "../pages/blogpost/WebdevPost/Blogpost2";
import WebDevPost3, { blogTitle as webdevTitle3 } from "../pages/blogpost/WebdevPost/Blogpost3";
import WebDevPost4, { blogTitle as webdevTitle4 } from "../pages/blogpost/WebdevPost/Blogpost4";
import WebDevPost5, { blogTitle as webdevTitle5 } from "../pages/blogpost/WebdevPost/Blogpost5";
import WebDevPost6, { blogTitle as webdevTitle6 } from "../pages/blogpost/WebdevPost/Blogpost6";
import WebDevPost7, { blogTitle as webdevTitle7 } from "../pages/blogpost/WebdevPost/Blogpost7";
import WebDevPost8, { blogTitle as webdevTitle8 } from "../pages/blogpost/WebdevPost/Blogpost8";
import WebDevPost9, { blogTitle as webdevTitle9 } from "../pages/blogpost/WebdevPost/Blogpost9";
import WebDevPost10, { blogTitle as webdevTitle10 } from "../pages/blogpost/WebdevPost/Blogpost10";

// ✅ Slugify helper
const slugify = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

// ✅ Store posts in one array for mapping
const blogPosts = [
  // YouTube Posts
  { title: blogTitle1, Component: BlogPost1 },
  { title: blogTitle2, Component: BlogPost2 },
  { title: blogTitle3, Component: BlogPost3 },
  { title: blogTitle4, Component: BlogPost4 },
  { title: blogTitle5, Component: BlogPost5 },
  { title: blogTitle6, Component: BlogPost6 },
  { title: blogTitle7, Component: BlogPost7 },
  { title: blogTitle8, Component: BlogPost8 },
  { title: blogTitle9, Component: BlogPost9 },
  { title: blogTitle10, Component: BlogPost10 },
  
  // Facebook Posts
  { title: facebookTitle1, Component: FacebookPost1 },
  { title: facebookTitle2, Component: FacebookPost2 },
  { title: facebookTitle3, Component: FacebookPost3 },
  { title: facebookTitle4, Component: FacebookPost4 },
  { title: facebookTitle5, Component: FacebookPost5 },
  { title: facebookTitle6, Component: FacebookPost6 },
  { title: facebookTitle7, Component: FacebookPost7 },
  { title: facebookTitle8, Component: FacebookPost8 },
  { title: facebookTitle9, Component: FacebookPost9 },
  { title: facebookTitle10, Component: FacebookPost10 },
  
  // Instagram Posts
  { title: instagramTitle1, Component: InstagramPost1 },
  { title: instagramTitle2, Component: InstagramPost2 },
  { title: instagramTitle3, Component: InstagramPost3 },
  { title: instagramTitle4, Component: InstagramPost4 },
  { title: instagramTitle5, Component: InstagramPost5 },
  { title: instagramTitle6, Component: InstagramPost6 },
  { title: instagramTitle7, Component: InstagramPost7 },
  { title: instagramTitle8, Component: InstagramPost8 },
  { title: instagramTitle9, Component: InstagramPost9 },
  { title: instagramTitle10, Component: InstagramPost10 },
  
  // Twitter Posts
  { title: twitterTitle1, Component: TwitterPost1 },
  { title: twitterTitle2, Component: TwitterPost2 },
  { title: twitterTitle3, Component: TwitterPost3 },
  { title: twitterTitle4, Component: TwitterPost4 },
  { title: twitterTitle5, Component: TwitterPost5 },
  { title: twitterTitle6, Component: TwitterPost6 },
  { title: twitterTitle7, Component: TwitterPost7 },
  { title: twitterTitle8, Component: TwitterPost8 },
  { title: twitterTitle9, Component: TwitterPost9 },
  { title: twitterTitle10, Component: TwitterPost10 },
  
  // TikTok Posts
  { title: tiktokTitle1, Component: TiktokPost1 },
  { title: tiktokTitle2, Component: TiktokPost2 },
  { title: tiktokTitle3, Component: TiktokPost3 },
  { title: tiktokTitle4, Component: TiktokPost4 },
  { title: tiktokTitle5, Component: TiktokPost5 },
  { title: tiktokTitle6, Component: TiktokPost6 },
  { title: tiktokTitle7, Component: TiktokPost7 },
  { title: tiktokTitle8, Component: TiktokPost8 },
  { title: tiktokTitle9, Component: TiktokPost9 },
  { title: tiktokTitle10, Component: TiktokPost10 },
  
  // Discord Posts
  { title: discordTitle1, Component: DiscordPost1 },
  { title: discordTitle2, Component: DiscordPost2 },
  { title: discordTitle3, Component: DiscordPost3 },
  { title: discordTitle4, Component: DiscordPost4 },
  { title: discordTitle5, Component: DiscordPost5 },
  { title: discordTitle6, Component: DiscordPost6 },
  { title: discordTitle7, Component: DiscordPost7 },
  { title: discordTitle8, Component: DiscordPost8 },
  { title: discordTitle9, Component: DiscordPost9 },
  { title: discordTitle10, Component: DiscordPost10 },
  
  // Telegram Posts
  { title: telegramTitle1, Component: TelegramPost1 },
  { title: telegramTitle2, Component: TelegramPost2 },
  { title: telegramTitle3, Component: TelegramPost3 },
  { title: telegramTitle4, Component: TelegramPost4 },
  { title: telegramTitle5, Component: TelegramPost5 },
  { title: telegramTitle6, Component: TelegramPost6 },
  { title: telegramTitle7, Component: TelegramPost7 },
  { title: telegramTitle8, Component: TelegramPost8 },
  { title: telegramTitle9, Component: TelegramPost9 },
  { title: telegramTitle10, Component: TelegramPost10 },
  
  // Play Store Posts
  { title: playstoreTitle1, Component: PlayStorePost1 },
  { title: playstoreTitle2, Component: PlayStorePost2 },
  { title: playstoreTitle3, Component: PlayStorePost3 },
  { title: playstoreTitle4, Component: PlayStorePost4 },
  { title: playstoreTitle5, Component: PlayStorePost5 },
  { title: playstoreTitle6, Component: PlayStorePost6 },
  { title: playstoreTitle7, Component: PlayStorePost7 },
  { title: playstoreTitle8, Component: PlayStorePost8 },
  { title: playstoreTitle9, Component: PlayStorePost9 },
  { title: playstoreTitle10, Component: PlayStorePost10 },
  
  // Web Dev Posts
  { title: webdevTitle1, Component: WebDevPost1 },
  { title: webdevTitle2, Component: WebDevPost2 },
  { title: webdevTitle3, Component: WebDevPost3 },
  { title: webdevTitle4, Component: WebDevPost4 },
  { title: webdevTitle5, Component: WebDevPost5 },
  { title: webdevTitle6, Component: WebDevPost6 },
  { title: webdevTitle7, Component: WebDevPost7 },
  { title: webdevTitle8, Component: WebDevPost8 },
  { title: webdevTitle9, Component: WebDevPost9 },
  { title: webdevTitle10, Component: WebDevPost10 },
];

const BlogRoutes = () => {
  return (
    <Routes>
      {blogPosts.map(({ title, Component }) => (
        <Route
          key={title}
          path={`/${slugify(title)}`} // ✅ slug generated from blogTitle
          element={<Component />}
        />
      ))}
    </Routes>
  );
};

export default BlogRoutes;
