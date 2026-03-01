'use client';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Copy, Instagram, Linkedin, Twitter } from 'lucide-react';
import { Article } from './ArticleCard';
import { useState } from 'react';

interface SummaryModalProps {
  article: Article | null;
  isOpen: boolean;
  onClose: () => void;
}

export function SummaryModal({ article, isOpen, onClose }: SummaryModalProps) {
  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  if (!article || !article.summary_content) return null;

  const content = article.summary_content;

  const handleCopy = (text: string, tab: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTab(tab);
    setTimeout(() => setCopiedTab(null), 2000);
  };

  const TabContentBlock = ({ text, tabName }: { text: string; tabName: string }) => (
    <div className="relative group mt-4">
      <ScrollArea className="h-[300px] w-full rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
        <pre className="text-zinc-300 font-sans whitespace-pre-wrap text-[15px] leading-relaxed">
          {text}
        </pre>
      </ScrollArea>
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button 
          size="sm" 
          variant="secondary" 
          className="bg-zinc-800 hover:bg-zinc-700 text-white"
          onClick={() => handleCopy(text, tabName)}
        >
          <Copy className="w-4 h-4 mr-2" />
          {copiedTab === tabName ? 'Copied!' : 'Copy'}
        </Button>
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[700px] bg-zinc-900 border-zinc-800 p-0 overflow-hidden shadow-2xl">
        <div className="p-6 pb-2">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white mb-2">
              Social Drafts
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Generated from: {article.title}
            </DialogDescription>
          </DialogHeader>
        </div>

        <Tabs defaultValue="x" className="w-full">
          <div className="px-6 border-b border-zinc-800">
            <TabsList className="bg-transparent border-b-0 justify-start h-auto p-0 space-x-6">
              <TabsTrigger 
                value="x" 
                className="data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3 pt-2 px-1 text-zinc-400"
              >
                <Twitter className="w-4 h-4 mr-2" />
                X Thread
              </TabsTrigger>
              <TabsTrigger 
                value="instagram"
                className="data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3 pt-2 px-1 text-zinc-400"
              >
                <Instagram className="w-4 h-4 mr-2" />
                Instagram
              </TabsTrigger>
              <TabsTrigger 
                value="linkedin"
                className="data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3 pt-2 px-1 text-zinc-400"
              >
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </TabsTrigger>
              <TabsTrigger 
                value="summary"
                className="data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3 pt-2 px-1 text-zinc-400"
              >
                Summary
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="p-6 pt-0 bg-zinc-900/50">
            <TabsContent value="x" className="mt-0 outline-none">
              <TabContentBlock text={content.x_thread} tabName="x" />
            </TabsContent>
            <TabsContent value="instagram" className="mt-0 outline-none">
              <TabContentBlock text={content.instagram_caption} tabName="instagram" />
            </TabsContent>
            <TabsContent value="linkedin" className="mt-0 outline-none">
              <TabContentBlock text={content.linkedin_post} tabName="linkedin" />
            </TabsContent>
            <TabsContent value="summary" className="mt-0 outline-none">
              <TabContentBlock text={content.summary} tabName="summary" />
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
