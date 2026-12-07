# DataPulse 7.0 - Social Media Integration Guide

**Complete guide for integrating DataPulse with Facebook, Twitter/X, TikTok, and LinkedIn**

---

## Table of Contents
1. [Overview](#overview)
2. [Facebook Integration](#facebook-integration)
3. [Twitter/X Integration](#twitterx-integration)
4. [TikTok Integration](#tiktok-integration)
5. [LinkedIn Integration](#linkedin-integration)
6. [Sharing Implementation](#sharing-implementation)
7. [Analytics & Tracking](#analytics--tracking)

---

## Overview

DataPulse integrates with major social media platforms to enable:
- Social login (OAuth)
- Share functionality
- Analytics tracking
- Social media marketing
- Community engagement

### Social Media Accounts

| Platform | Handle | URL |
|:---------|:-------|:----|
| **Facebook** | DataPulse AI | https://facebook.com/datapulse.ai |
| **Twitter/X** | @DataPulseAI | https://twitter.com/datapulseai |
| **TikTok** | @datapulse.ai | https://tiktok.com/@datapulse.ai |
| **LinkedIn** | DataPulse AI | https://linkedin.com/company/datapulse-ai |
| **Instagram** | @datapulse.ai | https://instagram.com/datapulse.ai |
| **YouTube** | DataPulse AI | https://youtube.com/@datapulseai |

---

## Facebook Integration

### Step 1: Create Facebook App

1. Go to [Facebook Developers](https://developers.facebook.com)
2. Create new app: **DataPulse**
3. Choose app type: **Consumer**
4. Fill in app details

### Step 2: Configure Facebook Login

```javascript
// Install SDK
npm install react-facebook-login

// Implementation
import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props';

export function FacebookLoginButton() {
  const handleFacebookResponse = (response) => {
    const { accessToken, userID, name, email, picture } = response;
    
    // Send to backend
    fetch('/api/auth/facebook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        accessToken,
        userID,
        name,
        email,
        picture: picture.data.url
      })
    });
  };

  return (
    <FacebookLogin
      appId="YOUR_FACEBOOK_APP_ID"
      autoLoad={false}
      fields="name,email,picture"
      callback={handleFacebookResponse}
      render={(renderProps) => (
        <button onClick={renderProps.onClick} className="facebook-btn">
          Login with Facebook
        </button>
      )}
    />
  );
}
```

### Step 3: Share to Facebook

```javascript
// Share functionality
export function ShareToFacebook({ title, description, link, image }) {
  const handleShare = () => {
    window.FB.ui({
      method: 'share',
      href: link,
      hashtag: '#DataPulse',
      quote: `${title}\n\n${description}`,
      picture: image,
    }, function(response){});
  };

  return (
    <button onClick={handleShare} className="share-facebook-btn">
      Share on Facebook
    </button>
  );
}
```

### Facebook Pixel Setup

```html
<!-- Add to index.html -->
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', 'YOUR_PIXEL_ID');
  fbq('track', 'PageView');
</script>
```

---

## Twitter/X Integration

### Step 1: Create Twitter App

1. Go to [Twitter Developer Portal](https://developer.twitter.com)
2. Create new project: **DataPulse**
3. Create app with OAuth 2.0 enabled
4. Get API keys and tokens

### Step 2: Configure Twitter Login

```javascript
// Install SDK
npm install react-twitter-auth

// Implementation
import TwitterLogin from 'react-twitter-auth/dist/twitter-auth-button';

export function TwitterLoginButton() {
  const handleTwitterResponse = (response) => {
    const { token, tokenSecret, userId, userName } = response;
    
    // Send to backend
    fetch('/api/auth/twitter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        token,
        tokenSecret,
        userId,
        userName
      })
    });
  };

  return (
    <TwitterLogin
      authCallback={handleTwitterResponse}
      onFailure={(error) => console.error(error)}
      requestTokenUrl="https://api.datapulse.io/auth/twitter/request-token"
      accessTokenUrl="https://api.datapulse.io/auth/twitter/access-token"
      userAuthorizationUrl="https://twitter.com/oauth/authorize"
      consumerKey="YOUR_CONSUMER_KEY"
      consumerSecret="YOUR_CONSUMER_SECRET"
    />
  );
}
```

### Step 3: Tweet Functionality

```javascript
// Share to Twitter/X
export function ShareToTwitter({ text, url, hashtags }) {
  const handleTweet = () => {
    const tweetText = `${text}\n\n${url}\n\n${hashtags.map(h => `#${h}`).join(' ')}`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    window.open(twitterUrl, '_blank', 'width=600,height=400');
  };

  return (
    <button onClick={handleTweet} className="share-twitter-btn">
      Share on Twitter/X
    </button>
  );
}
```

### Twitter Analytics

```javascript
// Track conversions
window.twttr.conversion.trackPid('o5iqh', { tw_sale_amount: 0, tw_order_quantity: 0 });

// Track events
gtag('event', 'conversion', {
  'allow_custom_scripts': true,
  'aw_remarketing_only': false
});
```

---

## TikTok Integration

### Step 1: Create TikTok Developer App

1. Go to [TikTok Developer](https://developers.tiktok.com)
2. Create new app: **DataPulse**
3. Get Client Key and Client Secret
4. Configure redirect URI

### Step 2: TikTok Login

```javascript
// Install SDK
npm install @tiktok/tiktok-js-sdk

// Implementation
export function TikTokLoginButton() {
  const handleTikTokLogin = async () => {
    try {
      const response = await fetch('/api/auth/tiktok/authorize', {
        method: 'GET'
      });
      const { authUrl } = await response.json();
      window.location.href = authUrl;
    } catch (error) {
      console.error('TikTok login failed:', error);
    }
  };

  return (
    <button onClick={handleTikTokLogin} className="tiktok-btn">
      Login with TikTok
    </button>
  );
}
```

### Step 3: TikTok Share

```javascript
// Share to TikTok
export function ShareToTikTok({ videoUrl, description, hashtags }) {
  const handleShare = () => {
    const shareUrl = `https://www.tiktok.com/share/video?url=${encodeURIComponent(videoUrl)}&desc=${encodeURIComponent(description)}`;
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  return (
    <button onClick={handleShare} className="share-tiktok-btn">
      Share on TikTok
    </button>
  );
}
```

---

## LinkedIn Integration

### Step 1: Create LinkedIn App

1. Go to [LinkedIn Developers](https://www.linkedin.com/developers)
2. Create new app: **DataPulse**
3. Get Client ID and Client Secret
4. Configure redirect URI

### Step 2: LinkedIn Login

```javascript
// Install SDK
npm install react-linkedin-login-oauth2

// Implementation
import LinkedInLogin from "react-linkedin-login-oauth2";
import { LinkedInLogoIcon } from "react-linkedin-login-oauth2";

export function LinkedInLoginButton() {
  const handleLinkedInResponse = (code) => {
    // Send code to backend
    fetch('/api/auth/linkedin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    });
  };

  return (
    <LinkedInLogin
      clientId="YOUR_CLIENT_ID"
      onSuccess={(code) => handleLinkedInResponse(code)}
      onError={(error) => console.log(error)}
      redirectUrl="https://datapulse.io/auth/linkedin/callback"
      scope="r_basicprofile r_emailaddress"
      className="linkedin-btn"
    >
      <LinkedInLogoIcon /> Login with LinkedIn
    </LinkedInLogin>
  );
}
```

### Step 3: Share to LinkedIn

```javascript
// Share article to LinkedIn
export function ShareToLinkedIn({ title, description, url, image }) {
  const handleShare = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      '_blank',
      'width=600,height=400'
    );
  };

  return (
    <button onClick={handleShare} className="share-linkedin-btn">
      Share on LinkedIn
    </button>
  );
}
```

---

## Sharing Implementation

### Universal Share Component

```typescript
import React from 'react';
import { ShareToFacebook } from './FacebookShare';
import { ShareToTwitter } from './TwitterShare';
import { ShareToTikTok } from './TikTokShare';
import { ShareToLinkedIn } from './LinkedInShare';

interface ShareProps {
  title: string;
  description: string;
  url: string;
  image?: string;
  hashtags?: string[];
}

export function SocialShareButtons({ title, description, url, image, hashtags = [] }: ShareProps) {
  return (
    <div className="social-share-container">
      <h3>Share on Social Media</h3>
      <div className="share-buttons">
        <ShareToFacebook
          title={title}
          description={description}
          link={url}
          image={image}
        />
        <ShareToTwitter
          text={title}
          url={url}
          hashtags={hashtags}
        />
        <ShareToTikTok
          videoUrl={url}
          description={description}
          hashtags={hashtags}
        />
        <ShareToLinkedIn
          title={title}
          description={description}
          url={url}
          image={image}
        />
      </div>
    </div>
  );
}
```

### Share URLs

```javascript
// Generate shareable URLs
export const generateShareUrls = (baseUrl, title, description) => {
  const encodedUrl = encodeURIComponent(baseUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedDesc = encodeURIComponent(description);

  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodedDesc}%20${encodedUrl}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`
  };
};
```

---

## Analytics & Tracking

### Google Analytics Integration

```javascript
// Track social shares
gtag('event', 'share', {
  'method': 'facebook',
  'content_type': 'article',
  'item_id': 'article_123'
});

gtag('event', 'share', {
  'method': 'twitter',
  'content_type': 'article',
  'item_id': 'article_123'
});
```

### Custom Analytics

```javascript
// Track social conversions
export function trackSocialEvent(platform, action, label) {
  fetch('/api/analytics/social', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      platform,
      action,
      label,
      timestamp: new Date().toISOString(),
      userId: getCurrentUserId()
    })
  });
}
```

---

## Social Media Content Calendar

### Posting Schedule

| Day | Time | Content Type | Platform |
|:----|:-----|:-------------|:---------|
| Monday | 9:00 AM | Tip/Tutorial | Twitter, LinkedIn |
| Tuesday | 2:00 PM | Agent Spotlight | Facebook, TikTok |
| Wednesday | 10:00 AM | News/Update | All Platforms |
| Thursday | 3:00 PM | User Story | Instagram, LinkedIn |
| Friday | 4:00 PM | Weekly Recap | Twitter, LinkedIn |
| Saturday | 11:00 AM | Behind-the-Scenes | TikTok, Instagram |
| Sunday | 6:00 PM | Community Highlight | Facebook, Twitter |

### Content Ideas

1. **Agent Spotlights:** Highlight each AI agent's capabilities
2. **Tips & Tricks:** Share productivity tips
3. **Case Studies:** Real-world use cases
4. **Behind-the-Scenes:** Development process
5. **User Stories:** Customer success stories
6. **Industry News:** AI and tech news
7. **Events:** Webinars, launches, updates

---

## Hashtag Strategy

### Primary Hashtags
```
#DataPulse #AIConsciousness #AGI #ArtificialIntelligence #FutureOfAI
```

### Secondary Hashtags
```
#MachineLearning #Automation #Productivity #Technology #Innovation
#SmartAgent #DataAnalysis #Security #ContentCreation #BusinessIntelligence
```

### Campaign Hashtags
```
#DataPulse2030 #SentientNexus #AIRevolution #ConsciousnessMetrics
```

---