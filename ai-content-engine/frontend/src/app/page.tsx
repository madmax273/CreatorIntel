'use client';

import { useState, useEffect } from 'react';
import { ArticleCard, Article } from '@/components/dashboard/ArticleCard';
import { SummaryModal } from '@/components/dashboard/SummaryModal';
import { Sidebar } from '@/components/layout/Sidebar';
import { motion } from 'framer-motion';

// Mock data to enable offline dev and layout preview before API is running
const MOCK_ARTICLES: Article[] = [
  {
    id: "1",
    title: "The Future of AI Agents in Next.js applications: A definitive guide",
    url: "https://example.com/1",
    source: "Hacker News",
    trend_score: 9.8,
    published_at: new Date().toISOString(),
    summary_content: {
      summary: "AI agents are increasingly being integrated into Next.js applications to provide dynamic, personalized experiences. This guide covers architecture patterns and practical implementations.",
      instagram_caption: "Ready to supercharge your Next.js apps? ⚡🤖 AI agents are the future of dynamic web experiences! Dive into our definitive guide on building smarter, not harder. #WebDev #NextJS #AIAgents #TechTrends",
      x_thread: "1/ 🧵 Are you ready for the AI Agent revolution in web development?\n\nIf you're building with Next.js, integrating AI agents is becoming essential. Here's what you need to know about the future of dynamic apps.\n\n👇\n\n2/ The key is moving beyond static generation. AI agents allow your app to independently reason, fetch context, and execute tasks on behalf of the user entirely in the background.\n\n3/ Why Next.js? Its server actions and edge compute capabilities make it the perfect pairing for low-latency AI inference without exposing API keys to the client window. Time to build! 🚀",
      linkedin_post: "The web development landscape is shifting rapidly. If you aren't considering how AI agents can enhance your Next.js applications, you might be falling behind.\n\nI just read an excellent definitive guide on this topic. It explores how server-side inference and dynamic reasoning can be tightly coupled within the App Router.\n\nThis isn't just about chatbots; it's about applications that can execute complex workflows on behalf of users.\n\nAre you experimenting with AI agents in your current stack? \n\n#SoftwareEngineering #NextJS #ArtificialIntelligence #WebDevelopment"
    }
  },
  {
    id: "2",
    title: "React 19 RC is out: What you need to know about compiler changes",
    url: "https://example.com/2",
    source: "React Blog",
    trend_score: 8.5,
    published_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    summary_content: {
      summary: "React 19 Release Candidate introduces a new compiler that automatically memoizes components, reducing the need for manual useMemo and useCallback hooks while improving performance.",
      instagram_caption: "Say goodbye to manual memoization! 👋 React 19 RC is finally here and the new compiler is an absolute game-changer for performance. Write cleaner code, let the compiler do the heavy lifting! ⚛️✨ #ReactJS #FrontendDeveloper #WebDesign",
      x_thread: "1/ React 19 RC just dropped and the biggest news is the Compiler! ⚛️🔥\n\nNo more scattering useMemo and useCallback everywhere just to prevent re-renders.\n\nHere’s a quick breakdown of what changes for your daily workflow. 👇\n\n2/ The React Compiler now automatically understands your component's dependencies and memoizes the output during build time.\n\nThis means less boilerplate and significantly fewer performance bugs in complex UIs.\n\n3/ It's currently opt-in, but it's the clear direction for the ecosystem. Time to upgrade those dependencies and start testing your apps against the RC! 🚀",
      linkedin_post: "Excellent news for the frontend community! React 19 Release Candidate is officially here.\n\nThe most significant architectural shift is the new React Compiler. For years, we've relied on manual optimization hooks like useMemo and useCallback to manage performance issues related to unnecessary re-renders.\n\nThe new compiler automates this process at build time, allowing developers to focus on declarative UI logic rather than micro-optimizations.\n\nI'm looking forward to cleaner component files and more robust applications. Has anyone tested their production apps against the RC yet?\n\n#ReactJS #Frontend #SoftwareDevelopment #WebPerf"
    }
  },
  {
    id: "3",
    title: "Supabase vs Firebase: The 2024 Developer Survey Results",
    url: "https://example.com/3",
    source: "Dev.to",
    trend_score: 7.2,
    published_at: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: "4",
    title: "How to design modern minimalist dashboards that convert",
    url: "https://example.com/4",
    source: "UX Collective",
    trend_score: 9.1,
    published_at: new Date(Date.now() - 3600000 * 1).toISOString(),
    summary_content: {
      summary: "Modern minimalist dashboards prioritize whitespace, clear typography, and contextual data disclosure to improve user focus and conversion rates.",
      instagram_caption: "Less is more! 🎨 Learn the secrets of designing minimalist dashboards that not only look beautiful but actually convert. Hint: it's all about whitespace and typography! 💻✨ #UIUX #WebDesign #DashboardDesign",
      x_thread: "1/ Designing dashboards? Please stop filling every pixel with data. 🛑\n\nMinimalist design isn't just an aesthetic choice; it directly impacts conversion and user retention. Here’s how. 👇\n\n2/ Prioritize Whitespace: Let your data breathe. Clutter increases cognitive load.\n\nTypography matters: Use scale and weight to guide the eye to the most important metric first.\n\n3/ Progressive Disclosure: Only show the data the user needs *right now*. Hide complex controls behind intuitive interactions. Good design is invisible! 🎨",
      linkedin_post: "A common mistake in SaaS design is equating 'more data' with 'more value.'\n\nA recent deep-dive on modern dashboard design highlights why minimalism is crucial for user success and conversion. By leveraging generous whitespace, strong typographical hierarchy, and progressive disclosure, we can drastically reduce cognitive load.\n\nThe goal isn't to build an airplane cockpit; it's to provide clarity so the user can make an informed decision quickly.\n\nWhen designing your next feature, ask yourself: what can I remove?\n\n#UXDesign #ProductDesign #SaaS #UserExperience"
    }
  }
];

export default function Home() {
  const [articles, setArticles] = useState<Article[]>(MOCK_ARTICLES);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Real implementation would fetch here:
  // useEffect(() => {
  //   fetch('http://localhost:8000/api/v1/trending')
  //     .then(res => res.json())
  //     .then(data => setArticles(data.trending));
  // }, []);

  const handleOpenSummary = (article: Article) => {
    setSelectedArticle(article);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex">
      <Sidebar />
      
      <main className="flex-1 md:ml-64 p-6 md:p-12 relative">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto">
          <header className="mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4"
            >
              Trending Topics
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-zinc-400 text-lg max-w-2xl"
            >
              The most viral stories right now, ranked by engagement and curated for your next post.
            </motion.p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 pb-20">
            {articles.map((article, i) => (
              <div key={article.id} style={{ animationDelay: `${i * 100}ms` }} className="animate-in fade-in slide-in-from-bottom-8 duration-500 fill-mode-both">
                <ArticleCard 
                  article={article} 
                  onOpenSummary={handleOpenSummary} 
                />
              </div>
            ))}
          </div>
        </div>
      </main>

      <SummaryModal 
        article={selectedArticle} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
