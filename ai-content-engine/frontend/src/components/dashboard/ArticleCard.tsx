'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, ExternalLink } from 'lucide-react';

export interface Article {
  id: string;
  title: string;
  url: string;
  source: string;
  trend_score: number;
  published_at: string;
  summary_content?: {
    summary: string;
    instagram_caption: string;
    x_thread: string;
    linkedin_post: string;
  };
}

interface ArticleCardProps {
  article: Article;
  onOpenSummary: (article: Article) => void;
}

export function ArticleCard({ article, onOpenSummary }: ArticleCardProps) {
  // Color code the badge
  const getBadgeColor = (score: number) => {
    if (score >= 8) return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
    if (score >= 5) return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    return 'bg-zinc-500/20 text-zinc-400 border-zinc-500/30';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Card className="h-full flex flex-col bg-zinc-900/50 border-zinc-800/50 backdrop-blur-sm rounded-2xl overflow-hidden hover:border-zinc-700/50 transition-colors shadow-xl">
        <CardHeader className="pb-4">
          <div className="flex justify-between items-start gap-4 mb-2">
            <Badge variant="outline" className="bg-zinc-800/50 text-zinc-300 border-zinc-700">
              {article.source}
            </Badge>
            <Badge variant="outline" className={`font-medium ${getBadgeColor(article.trend_score)}`}>
              🔥 {article.trend_score.toFixed(1)} Trending
            </Badge>
          </div>
          <CardTitle className="text-xl md:text-2xl font-bold leading-tight text-white/90">
            {article.title}
          </CardTitle>
          <CardDescription className="text-zinc-400 text-sm mt-2">
            {new Date(article.published_at).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="flex-grow">
          <p className="text-zinc-400 text-sm line-clamp-3">
            {article.summary_content?.summary || "Analyzing trend patterns for optimal engagement..."}
          </p>
        </CardContent>

        <CardFooter className="pt-4 border-t border-zinc-800/50 flex justify-between">
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-zinc-400 hover:text-white"
            onClick={() => window.open(article.url, '_blank')}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Source
          </Button>
          
          <Button 
            className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)] rounded-xl"
            onClick={() => onOpenSummary(article)}
            disabled={!article.summary_content}
          >
            {article.summary_content ? (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                View Drafts
              </>
            ) : (
              'Processing AI...'
            )}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
