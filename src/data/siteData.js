export const ASSETS = {
  viralIcon: 'https://framerusercontent.com/images/LFas6lcLm3H2glSteWdgbxz1dk.png?width=82&height=81',
  heroStoryAvatar: 'https://framerusercontent.com/images/Rbw6rvapFkrGEhgPd2cq4ZKqX2M.png?width=1200&height=1200',
  heroStoryVideo1: 'https://framerusercontent.com/assets/0oniLdlZhN2RUR1zCzsqMbMHfQ8.mp4',
  heroStoryVideo2: 'https://framerusercontent.com/assets/TR9SXrUqMBTLyfoDFBPUh4qvHfE.mp4',
  heroStoryVideo3: 'https://framerusercontent.com/assets/9BKR8n5yij6np4F4fhXpbwixLWI.mp4',
  heroStoryPoster: 'https://framerusercontent.com/images/Ze2Z3GdVZQYVGrkE4Px3n4CTSL8.jpg?width=1200&height=1200',
  serviceContentVideo: 'https://framerusercontent.com/assets/SCuqi0qyfpukKLtZm0jURfE.mp4',
  serviceManagementVideo: 'https://framerusercontent.com/assets/64ZMhO5aQtuzPw6cPEGQKIEos.mp4',
  servicePaidVideo: 'https://framerusercontent.com/assets/u0e0HQVXrB8r4Av9RYEjAmZ7rw.mp4',
  glowhausVideo: 'https://framerusercontent.com/assets/FaxcwHWdhZxkAcLltQoQxhlJciw.mp4',
  glowhausLogo: 'https://framerusercontent.com/images/yFHgV1OOpi4Y9SNihdiTqSFXU.png?width=764&height=230',
  borderVideo: 'https://framerusercontent.com/assets/ivRWT4MpF3dEd4ZReBgUKNVtbI.mp4',
  borderLogo: 'https://framerusercontent.com/images/5yAQGgd5vJTVZYanxjrkpFdmQg.png',
  theoVideo: 'https://framerusercontent.com/assets/EnIr8BLCc5cHl97sMAoX13URc.mp4',
  theoLogo: 'https://framerusercontent.com/images/69NwSQTZdaPQiRERZGtuCR9PiXc.svg?width=373&height=90',
  snapshotVideo: 'https://framerusercontent.com/assets/GI1Yps7V0WbK7DoV2bzv2Rtw.mp4',
  snapshotLogo: 'https://framerusercontent.com/images/MAGQpAofWdJFpEB9kfRCN9wrLqk.png',
  bloomVideo: 'https://framerusercontent.com/assets/6XfEmiD6m02yjpZAyc2nDmmOA.mp4',
  elenaAvatar: 'https://framerusercontent.com/images/spfOSmDREC26YmpSFS1EN7rf6U.png?width=626&height=623',
  teamSofia: 'https://framerusercontent.com/images/pKvsoBw7PzMwvEKRY0A10BwE.png?width=800&height=1200',
  teamJames: 'https://framerusercontent.com/images/uJwKxRho34Dyfp9eIo59t8wvMzc.png?width=800&height=1200',
  teamMaya: 'https://framerusercontent.com/images/Stt4Tl0zY1ga9S38HEpPTJMrWH0.png?width=800&height=1200',
  creatorStack: [
    'https://framerusercontent.com/images/JXj1gMlZAEFz67V1awAqdQtxap4.png?width=1200&height=1008',
    'https://framerusercontent.com/images/vD3PvBtI3aeZSgKB7RixZIDEh8.png?width=1200&height=1008',
    'https://framerusercontent.com/images/xMuAbQgSgXMeR9HeV4Ufq70aFI.png?width=1200&height=1008',
    'https://framerusercontent.com/images/816ODdMCTJ1NkxXiNjkxdbPRjjM.png?width=1200&height=1008',
  ],
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'Blog', to: '/blog' },
]

export const HERO_STORIES = [
  {
    id: 'story-1',
    username: 'jessicasu',
    time: '6h',
    avatar: ASSETS.heroStoryAvatar,
    video: ASSETS.heroStoryVideo1,
    poster: ASSETS.heroStoryPoster,
  },
  {
    id: 'story-2',
    username: 'jessicasu',
    time: '4h',
    avatar: ASSETS.heroStoryAvatar,
    video: ASSETS.heroStoryVideo2,
  },
  {
    id: 'story-3',
    username: 'jessicasu',
    time: '2h',
    avatar: ASSETS.heroStoryAvatar,
    video: ASSETS.heroStoryVideo3,
  },
]

export const SERVICES = [
  {
    title: 'Content Creation',
    description: 'Short-form video, UGC, reels, and visuals designed to stop the scroll and spark engagement.',
    video: ASSETS.serviceContentVideo,
  },
  {
    title: 'Social Management',
    description: 'We handle your content calendar, posting, and day-to-day management of your socials.',
    video: ASSETS.serviceManagementVideo,
  },
  {
    title: 'Paid Media',
    description: 'We build and manage targeted ad campaigns that turn attention into results and help you scale.',
    video: ASSETS.servicePaidVideo,
  },
]

export const MISSION_PARAGRAPHS = [
  'We work with brands who are ready to take their social media presence seriously.',
  'Not just to fill a feed or chase trends, but to show up with purpose and build something that actually grows.',
  'For us, content is just the starting point.',
  'Our approach combines strategy, execution, and consistency. We handle the planning, posting, and platform management so you can focus on running the business.',
  "If you're ready to grow with intention, we’d love to help.",
]

export const HOW_WE_WORK_STEPS = [
  {
    icon: 'diamond',
    title: 'Strategy First',
    description: 'We align on goals, audience, and content direction before anything goes live.',
  },
  {
    icon: 'phone',
    title: 'Create & Manage',
    description: 'We handle the production, scheduling, and posting across all key platforms.',
  },
  {
    icon: 'filter',
    title: 'Review & Refine',
    description: 'We track performance, learn what’s working, and adjust as needed.',
  },
]

export const COMPARISON_OTHER = [
  'Generic content templates',
  'Monthly reporting only',
  'Separate teams for different platforms',
  'Long-term contracts required',
  'One-size-fits-all approach',
]

export const COMPARISON_VIRAL = [
  'Custom content for your brand',
  'Real-time performance tracking',
  'Integrated cross-platform strategy',
  'Flexible month-to-month options',
  'Tailored to your specific goals',
]

export const TEAM = [
  { name: 'Sofia Little', role: 'Creative Lead', image: ASSETS.teamSofia },
  { name: 'James Cohen', role: 'Founder & CEO', image: ASSETS.teamJames },
  { name: 'Maya Rodriguez', role: 'Growth Specialist', image: ASSETS.teamMaya },
]

export const FAQS = [
  {
    question: 'How quickly will we see results?',
    answer:
      "Most clients see increased engagement within the first 2 weeks, with significant growth typically happening by month 2. We focus on building sustainable momentum rather than quick spikes that don't last.",
  },
  {
    question: 'What platforms do you manage?',
    answer:
      'We handle Instagram, TikTok, Facebook, LinkedIn, and Twitter. We recommend focusing on 2-3 platforms where your audience is most active rather than spreading thin across everything.',
  },
  {
    question: 'Do you work with our industry?',
    answer:
      "We've worked with beauty, fashion, food, tech, wellness, and professional services. Our approach adapts to any industry - what matters is understanding your audience and goals.",
  },
  {
    question: 'What if we want to cancel?',
    answer:
      "No problem. We work month-to-month with 30 days notice. No long-term contracts or cancellation fees. We're confident you'll want to stay, but we don't believe in trapping anyone.",
  },
  {
    question: 'How involved do we need to be?',
    answer:
      'You stay as involved as you want. Some clients prefer weekly check-ins, others are happy with monthly reviews. We handle the day-to-day so you can focus on running your business.',
  },
]

export const AWARDS = [
  {
    award: 'Social Media Agency of the Year',
    description: 'Recognized for outstanding creative campaigns and measurable client results across multiple industries.',
    year: '2024',
  },
  {
    award: 'Best Content Strategy Campaign',
    description: 'Awarded for our innovative approach to turning user-generated content into viral marketing moments.',
    year: '2023',
  },
  {
    award: 'Digital Marketing Innovation Award',
    description: 'Honored for developing new methodologies that consistently drive engagement and conversion rates.',
    year: '2024',
  },
  {
    award: 'Rising Agency Excellence',
    description: 'Recognized as one of the fastest-growing social media agencies with exceptional client satisfaction scores.',
    year: '2023',
  },
]

export const CASE_STUDIES = [
  {
    slug: 'glowhaus',
    name: 'Glowhaus',
    category: 'Beauty',
    year: '2025',
    subtitle: 'A premium beauty brand creating clean, effective skincare products for conscious consumers.',
    video: ASSETS.glowhausVideo,
    logo: ASSETS.glowhausLogo,
    platforms: ['instagram', 'facebook', 'tiktok', 'twitter-x'],
    challengeLead:
      'Glowhaus came to us with great products but low engagement on social media. They needed a content strategy that would showcase their clean beauty philosophy while driving real audience growth.',
    challengeBody:
      "Glowhaus had built a loyal customer base through word-of-mouth, but their social presence wasn't reflecting the quality of their brand or converting browsers into buyers.",
    strategyLead:
      'We developed a UGC-driven content strategy focused on short-form video content, specifically optimized for Instagram Reels to maximize organic reach and engagement.',
    strategyBody:
      'Our approach combined authentic customer testimonials with behind-the-scenes content showing their clean ingredient sourcing and product development process.',
    results: [
      { value: 128, suffix: 'K', label: 'Reel Views', sublabel: 'In the first 30 days' },
      { value: 245, suffix: '%', label: 'Engagement', sublabel: 'Compared to previous month' },
      { value: 189, suffix: '%', label: 'Follower Growth', sublabel: 'In the first 90 days' },
    ],
  },
  {
    slug: 'border',
    name: 'Border',
    category: 'Technology',
    year: '2025',
    subtitle: 'A premium audio brand crafting high-quality headphones for music enthusiasts and creative professionals.',
    video: ASSETS.borderVideo,
    logo: ASSETS.borderLogo,
    platforms: ['instagram', 'facebook', 'tiktok', 'twitter-x'],
    challengeLead:
      'Border wanted to position themselves as the premium choice for audio enthusiasts while breaking into the competitive headphone market dominated by larger brands.',
    challengeBody:
      'They had superior sound quality but lacked brand recognition and needed to communicate their value proposition to both casual listeners and audio professionals.',
    strategyLead:
      'We developed a content strategy highlighting the technical superiority and craftsmanship of Border headphones through product demonstrations and artist collaborations.',
    strategyBody:
      'Our approach included partnerships with musicians and audio engineers who could authentically speak to the product quality, combined with sleek product showcases.',
    results: [
      { value: 94, suffix: 'K', label: 'Video Views', sublabel: 'Across Reels & TikTok' },
      { value: 278, suffix: '%', label: 'Engagement', sublabel: 'Compared to previous quarter' },
      { value: 203, suffix: '%', label: 'Brand Mentions', sublabel: 'Organic creator mentions' },
    ],
  },
  {
    slug: 'theo',
    name: 'Theo',
    category: 'Fashion',
    year: '2024',
    subtitle: 'A contemporary fashion label designing elevated essentials for the modern, confident woman.',
    video: ASSETS.theoVideo,
    logo: ASSETS.theoLogo,
    platforms: ['instagram', 'facebook', 'tiktok', 'twitter-x'],
    challengeLead:
      'Theo needed to build brand awareness ahead of their new collection launch while establishing themselves as a go-to destination for elevated everyday fashion.',
    challengeBody:
      'As an emerging fashion brand, Theo struggled to cut through the noise in a crowded market and needed a strategy to build anticipation and drive pre-orders.',
    strategyLead:
      'We created a multi-platform campaign combining lifestyle photography with behind-the-scenes content, focusing on the stories behind each piece and the women who wear them.',
    strategyBody:
      "Our strategy included influencer partnerships with micro-influencers who embodied Theo's aesthetic and values, creating authentic content that resonated with their target audience.",
    results: [
      { value: 85, suffix: 'K', label: 'New Followers', sublabel: 'In six weeks' },
      { value: 173, suffix: '%', label: 'Engagement Rate', sublabel: 'Compared to previous month' },
      { value: 156, suffix: '%', label: 'Website Traffic', sublabel: 'From social channels' },
    ],
  },
  {
    slug: 'snapshot',
    name: 'SnapShot',
    category: 'Photography',
    year: '2025',
    subtitle: 'A luxury real estate photography service specializing in stunning property visuals for high-end listings.',
    video: ASSETS.snapshotVideo,
    logo: ASSETS.snapshotLogo,
    platforms: ['instagram', 'facebook', 'tiktok', 'twitter-x'],
    challengeLead:
      'SnapShot needed to differentiate their luxury real estate photography services in a market where quality varies widely and establish themselves as the premium choice.',
    challengeBody:
      "Real estate agents weren't seeing the value in professional photography, and SnapShot needed to demonstrate how superior visuals directly impact property sales.",
    strategyLead:
      'We created before-and-after content showcasing the dramatic difference professional photography makes, combined with case studies showing faster sales and higher offers.',
    strategyBody:
      "Our strategy focused on educating the market about the ROI of professional photography while showcasing SnapShot's portfolio of stunning luxury properties.",
    results: [
      { value: 76, suffix: 'K', label: 'Content Views', sublabel: 'In the first 45 days' },
      { value: 189, suffix: '%', label: 'Inquiry Rate', sublabel: 'From qualified agents' },
      { value: 234, suffix: '%', label: 'Booking Increase', sublabel: 'Quarter-over-quarter' },
    ],
  },
]

export const BLOG_POSTS = [
  {
    slug: 'how-to-create-content-that-actually-converts',
    date: 'Oct 17, 2025',
    title: 'How to Create Content That Actually Converts',
    subtitle: "Stop creating content that gets likes but doesn't drive sales. Here's what actually works.",
    image: 'https://framerusercontent.com/images/tjIlCkPWXNo8Yho6YL9qnH16h8g.png?width=1200&height=900',
    sections: [
      { type: 'h2', text: 'Understanding the Purpose of Each Post' },
      {
        type: 'p',
        text: "Every piece of content should have a job. That might be to drive traffic, generate leads, educate your audience, or close a sale—but it should never just be there to “keep the feed alive.” If your goal isn't clear before you post, you can’t expect your audience to take action.",
      },
      { type: 'h3', text: 'Why intention matters more than volume' },
      {
        type: 'p',
        text: "Posting every day might look impressive, but if none of it supports your bigger business goals, you're just spinning your wheels. It's better to post three strategic pieces per week than to flood your feed with filler.",
      },
      { type: 'h2', text: 'Creating Content That Moves People' },
      {
        type: 'p',
        text: "Conversion doesn't happen by accident. It starts with understanding what your audience actually wants, what their objections are, and how your product or service solves a real problem in their life.",
      },
      { type: 'h3', text: 'Speak to problems, not just features' },
      {
        type: 'p',
        text: "Great converting content starts with empathy. If you're a brand selling skincare, don’t just talk about ingredients. Talk about how it feels to wake up with irritated skin and how your product helps someone start their day with confidence.",
      },
      { type: 'h3', text: 'Make the next step obvious' },
      {
        type: 'p',
        text: 'If someone reads your caption, watches your Reel, or taps through your carousel and still doesn’t know what to do next, that’s on you. Clear CTAs (even soft ones) are what turn interest into action.',
      },
      { type: 'h2', text: 'Measuring What Actually Matters' },
      {
        type: 'p',
        text: 'If your top-performing post has 20K views and 500 likes but didn’t move your business forward, it’s not really a win. Conversion content might not always go viral—but it will convert consistently when built right.',
      },
      { type: 'h3', text: 'Focus on quality engagement over reach' },
      {
        type: 'p',
        text: 'Track saves, shares, link clicks, profile visits, and DMs—these are signs that people are taking action, not just scrolling past. The best content builds momentum quietly but powerfully.',
      },
    ],
  },
  {
    slug: 'how-we-scaled-a-beauty-brand-to-100k',
    date: 'Aug 30, 2025',
    title: 'How We Scaled a Beauty Brand to 100K',
    subtitle: 'A detailed breakdown of the strategy, content, and tactics that drove explosive growth for our client.',
    image: 'https://framerusercontent.com/images/bpBPTuohSA81yz6E8gAobhFw.png?width=1200&height=900',
    sections: [
      { type: 'h2', text: 'Starting With the Right Foundation' },
      {
        type: 'p',
        text: 'This wasn’t about going viral. It was about building a brand that deserved attention. When Glowhaus came to us, they had great products and loyal customers, but their social content wasn’t telling the story. We focused first on building clarity—what they wanted to be known for, who they were speaking to, and how to consistently show up with value.',
      },
      { type: 'h3', text: 'Less output, more intention' },
      {
        type: 'p',
        text: 'We stopped the endless posting and built a real system. Three content pillars. One clear visual style. A schedule designed for quality, not just quantity.',
      },
      { type: 'h2', text: 'Leading With Creator-Led Content' },
      {
        type: 'p',
        text: 'We knew traditional product posts wouldn’t cut it. So we shifted focus to user-generated content and short-form video—content that felt real, relatable, and platform-native.',
      },
      { type: 'h3', text: 'Reels became the engine' },
      {
        type: 'p',
        text: 'Glowhaus’ Reels strategy was simple. Real customers. Real use cases. Real moments. Each one was built with a hook, a message, and a reason to share.',
      },
      { type: 'h2', text: 'Turning Attention Into Community' },
      {
        type: 'p',
        text: 'Growth wasn’t just about reach—it was about connection. We spent time responding to comments, sharing DMs, and building relationships that turned followers into advocates.',
      },
      { type: 'h3', text: 'Results that compound' },
      {
        type: 'p',
        text: 'By month six, Glowhaus had passed 100K followers. But more importantly, they had built an audience that engaged, purchased, and stuck around.',
      },
    ],
  },
  {
    slug: 'what-to-track-beyond-vanity-metrics',
    date: 'Aug 21, 2025',
    title: 'What to Track Beyond Vanity Metrics',
    subtitle: "Likes and follows don't pay the bills. Here's how to measure what actually matters to your business.",
    image: 'https://framerusercontent.com/images/QbNs7b77ns0B8fOYkFR5LBjYDfU.png?width=1200&height=900',
    sections: [
      { type: 'h2', text: 'Engagement Means Nothing Without Action' },
      {
        type: 'p',
        text: 'It’s easy to fall in love with surface-level stats. But likes and comments are just signals—they don’t automatically lead to sales. The metrics that matter most are the ones tied to movement: clicks, conversions, and repeat behavior.',
      },
      { type: 'h3', text: 'Focus on what leads to the next step' },
      {
        type: 'p',
        text: 'Think about the journey from scroll to sale. What tells you someone is getting closer? Profile visits, link clicks, saves, DMs—these are the signs that people aren’t just watching. They’re thinking.',
      },
      { type: 'h2', text: 'Conversion Starts With the Right Content' },
      {
        type: 'p',
        text: 'Not all content is meant to convert, and that’s fine. Some builds trust. Some drives traffic. But if you never measure what happens after the view, you’ll never know what’s working.',
      },
      { type: 'h3', text: 'Start small, then zoom out' },
      {
        type: 'p',
        text: 'Track the number of people who clicked your link, filled out a form, or visited your website after seeing your content. Then connect those actions to actual results—sales, signups, or leads.',
      },
      { type: 'h2', text: 'What Gets Tracked Gets Improved' },
      {
        type: 'p',
        text: 'The brands that grow fastest are the ones that know their numbers. They don’t just look at what performed well—they dig into why it performed and how to repeat it.',
      },
      { type: 'h3', text: 'Measure less, but measure better' },
      {
        type: 'p',
        text: 'You don’t need a hundred data points. You need a few clear signals that align with your goals. Once you find those, track them consistently and build around what works.',
      },
    ],
  },
  {
    slug: 'why-your-reels-arent-getting-views',
    date: 'Aug 8, 2025',
    title: "Why Your Reels Aren't Getting Views",
    subtitle: 'Common mistakes that kill your reach and the simple changes that can make your content go viral.',
    image: 'https://framerusercontent.com/images/gFuY5RzVu45TwVLpadCGDBL5Yrs.png?width=1200&height=900',
    sections: [
      { type: 'h2', text: 'Reels Are Still the Fastest Way to Grow' },
      {
        type: 'p',
        text: 'If you\'re trying to build reach on Instagram right now, Reels are still your best bet. But just hitting "post" isn’t enough. If you\'re not seeing views, chances are you\'re missing one or two critical fundamentals that the best creators use every time.',
      },
      { type: 'h3', text: "Your Hook Isn't Strong Enough" },
      {
        type: 'p',
        text: 'If someone doesn’t understand what your Reel is about in the first 2 seconds, they’re gone. The best-performing Reels start with a clear, visual hook that makes you stop scrolling. It might be a bold question, a relatable moment, or just a visually intriguing frame—but something has to grab attention fast.',
      },
      { type: 'h2', text: 'You’re Over-Editing (Or Under-Thinking)' },
      {
        type: 'p',
        text: 'Too many Reels either feel like overproduced commercials or aimless vlogs. Neither performs well. You don’t need fancy transitions or cinematic B-roll—you need clarity. A simple story, a clear structure, and something your audience actually cares about.',
      },
      { type: 'h3', text: 'Clear beats clever' },
      {
        type: 'p',
        text: 'Some creators try to be too smart with their captions, visuals, or structure. But most successful Reels are surprisingly straightforward. Say what you mean. Show what matters. Keep people watching.',
      },
      { type: 'h2', text: 'Your Content Isn’t Platform-Native' },
      {
        type: 'p',
        text: 'Content that feels like it belongs on Reels always performs better than content repurposed from elsewhere. That means vertical framing, on-trend audio, and a structure that works with swiping behavior.',
      },
      { type: 'h3', text: 'Respect the format' },
      {
        type: 'p',
        text: "Each platform has its own content rhythm. Reels isn't just another video feed—it's a specific environment. When your content feels out of place, it won’t land. Learn the rules so you can bend them properly.",
      },
    ],
  },
]

export const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'Viral ("we," "our," or "us") respects your privacy and is committed to protecting your personal information. This policy outlines what we collect, how we use it, and your rights.',
      'When you visit our website or contact us, we may collect personal information you provide, such as your name, email address, company details, and any information submitted through forms or messages.',
      'We also collect basic usage data including your IP address, browser type, pages visited, and time spent on the site. Cookies and similar technologies help us improve your experience. We use this information to respond to inquiries, deliver support, optimize the site, send occasional updates or promotional content with your permission, and comply with legal obligations.',
      'We do not sell or rent your personal data. We may share it with trusted service providers who help us operate this website, such as hosting providers or email platforms.',
      'We may also share information when required by law or to protect our legal rights. You have the right to access the personal data we hold about you, request corrections, opt out of marketing emails, and request deletion of your data where legally applicable.',
      'To make a request, contact us at hello@viral.co. We take reasonable steps to secure your data, but no online system is completely risk-free.',
      'By using this site, you accept the inherent risks of internet communication. This site may contain links to other websites. We are not responsible for the privacy practices or content of those external sites. We may update this policy from time to time. Please check this page for the latest version.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    paragraphs: [
      'By using this website, you agree to the following terms and conditions. If you do not agree with any part of these terms, please do not use the site.',
      'All content on this site — including text, images, design, and layout — is the intellectual property of the creator and is protected by copyright laws. You may not copy, reproduce, or share any part of this website without written permission.',
      'The Whenevr template is provided as-is, with no guarantees that it will meet your exact needs or function perfectly in every situation. While it’s been built with care, we are not liable for any damages, issues, or losses resulting from the use of this template or website.',
      'Once you purchase and customize the template, you are fully responsible for how it is used. Any content, data, or media you add is your responsibility. We are not responsible for how the final website appears, functions, or is interpreted by others.',
      'We may update these terms from time to time. By continuing to use the website after updates are made, you accept the revised terms.',
      'If you have questions about these terms, contact us at hello@viral.co.',
    ],
  },
}
