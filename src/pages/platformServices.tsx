// src/components/PlatformCards.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const platforms = [
  {
    id: 'youtube',
    name: 'YouTube',
    image: '/assets/youtube-play.png',
    description: 'Subscribers, watch hours, views & more.',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    image: '/assets/facebook/facebook.png',
    description: 'Followers, likes, post boost & more.',
  },
   {
    id: 'x-twitter',
    name: 'X/Twitter',
    image: '/assets/twitter/x-followers.webp',
    description: 'Followers, likes, Retweet boost & more.',
  }, {
    id: 'discord',
    name: 'Discord',
    image: '/assets/discord/discord.png',
    description: 'Members more.',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    image: '/assets/instagram/instagram.png',
    description: 'Followers, likes, reels views & more.',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    image: '/assets/telegram/telegram.png',
    description: 'Channel members, group growth & more.',
  },
  {
    id: 'play-store',
    name: 'Play Store',
    image: '/assets/play-store/play-store.png',
    description: 'App installs, reviews & ratings boost.',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    image: '/assets/tiktok/tiktok.png',
    description: 'Followers, views, video boost & more.',
  },
  {
    id: 'web-development',
    name: 'Web Development',
    image: '/assets/web-development/web-development.png',
    description: 'Landing pages, SEO optimization & more.',
  },
];


const PlatformCards = () => {
  const navigate = useNavigate();

  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-5">Explore Platform Services</h2>
      <div className="row justify-content-center">
        {platforms.map((platform) => (
          <div className="col-md-6 col-lg-3 mb-4" key={platform.id}>
            <div
              className="card shadow-sm h-100 border-0 hover-shadow transition rounded-4 text-center"
              style={{ cursor: 'pointer' }}
              onClick={() => navigate(`/services/${platform.id}`)}
            >
              <img
                src={platform.image}
                alt={platform.name}
                className="p-4"
                style={{ height: '150px', objectFit: 'contain' }}
              />
              <div className="card-body">
                <h5 className="card-title fw-semibold">{platform.name}</h5>
                <p className="card-text text-muted">{platform.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .hover-shadow:hover {
          transform: scale(1.03);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
        }
        .transition {
          transition: all 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default PlatformCards;
