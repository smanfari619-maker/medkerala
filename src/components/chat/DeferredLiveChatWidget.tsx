'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const LiveChatWidget = dynamic(() => import('./LiveChatWidget'), { ssr: false });

// The chat window loads on demand when something dispatches 'open-ai-chat'
// (the menu overlay or the mobile menu). There is no floating launcher: the
// header menu carries the chat entry, so no button sits over the page.
export default function DeferredLiveChatWidget() {
  const [loaded, setLoaded] = useState(false);
  const [openOnLoad, setOpenOnLoad] = useState(false);

  useEffect(() => {
    const openChat = () => {
      setOpenOnLoad(true);
      setLoaded(true);
    };

    window.addEventListener('open-ai-chat', openChat);
    return () => window.removeEventListener('open-ai-chat', openChat);
  }, []);

  return loaded ? <LiveChatWidget initialOpen={openOnLoad} /> : null;
}
