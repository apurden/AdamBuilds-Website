import React, { useState } from 'react';
import { Copy, Check, Plug, Clock, ExternalLink } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import SEO from '../components/SEO';
import { LANTERN_PROMPTS, LanternPrompt } from '../data/lanternPrompts';

const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Fallback for browsers/contexts without the clipboard API
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
};

const PromptCard: React.FC<{ prompt: LanternPrompt; n: number }> = ({ prompt, n }) => {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    await copyText(prompt.text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="glass-premium rounded-3xl overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 border-b border-white/10">
        <div>
          <h3 className="text-white font-bold">
            <span className="text-slate-500 mr-2">{String(n).padStart(2, '0')}</span>
            {prompt.title}
          </h3>
          <p className="text-sm text-slate-400 mt-1">{prompt.when}</p>
        </div>
        <button
          type="button"
          onClick={onCopy}
          className={`shrink-0 self-start sm:self-auto flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all ${
            copied
              ? 'bg-brand-accent/20 text-brand-accent'
              : 'bg-brand-cta text-brand-dark hover:bg-brand-ctaHover'
          }`}
        >
          {copied ? (
            <>
              <Check size={16} /> Copied!
            </>
          ) : (
            <>
              <Copy size={16} /> Copy prompt
            </>
          )}
        </button>
      </div>
      <pre className="p-6 text-sm md:text-base text-slate-200 whitespace-pre-wrap break-words leading-relaxed bg-black/30 font-mono">
        {prompt.text}
      </pre>
      {prompt.note && (
        <p className="px-6 py-4 border-t border-white/10 text-sm text-slate-400 leading-relaxed">
          {prompt.note}
        </p>
      )}
    </div>
  );
};

const before = [
  'Make a new folder and put your song file (MP3 or WAV) and a text file of the lyrics in it.',
  'Open Claude Code on that folder. I used the Code tab in the Claude desktop app.',
  'Send the prompts below in order, in one chat, and swap in your own details where you see [brackets]. Claude sets up the free tools it needs as it goes.',
];

const myNumbers = [
  'Song: 3 minutes 10 seconds, my voice in Suno, just the vocals and the flute.',
  '5,686 frames across ten scenes, all drawn in code. No AI images and no AI video.',
  'A full render took about 25 minutes on my Mac, at about a quarter of a second a frame.',
  'About five full versions, each one fixing my notes on the last.',
];

const LanternPrompts: React.FC = () => {
  return (
    <div className="min-h-screen pt-4 px-6 pb-24">
      <SEO
        title="Your Music Video Starter Prompts"
        description="The prompts from my video to start an animated music video for your own song with Claude Code, every frame drawn in code."
      />

      <section className="max-w-3xl mx-auto pt-20 pb-10 text-center">
        <FadeIn delay={100}>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500 pb-2">
            Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-cta text-gradient-animate">
              music video
            </span>{' '}
            starter prompts
          </h1>
        </FadeIn>
        <FadeIn delay={200}>
          <p className="text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
            Send these in order in one chat. Each one follows a decision from
            the video, and each answer builds on the one before.
          </p>
        </FadeIn>
      </section>

      {/* Before you start + the Suno connector */}
      <section className="max-w-3xl mx-auto pb-12 grid gap-4">
        <FadeIn>
          <div className="glass-card rounded-3xl p-8">
            <h2 className="flex items-center gap-3 text-xl font-extrabold text-white mb-4">
              <span className="p-2.5 rounded-xl bg-brand-accent/10 text-brand-accent">
                <Clock size={20} />
              </span>
              Before you start
            </h2>
            <ol className="space-y-3">
              {before.map((s, i) => (
                <li key={s} className="flex gap-3 text-slate-300 leading-relaxed">
                  <span className="text-brand-cta font-black">{i + 1}.</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              Claude Code comes with any paid Claude plan (Pro and up), checked
              Dec 1, 2026. A project this size uses a lot of your Claude usage,
              so on a smaller plan you may need to pause and pick it up after
              your limit resets.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="glass-card rounded-3xl p-8">
            <h2 className="flex items-center gap-3 text-xl font-extrabold text-white mb-4">
              <span className="p-2.5 rounded-xl bg-brand-accent/10 text-brand-accent">
                <Plug size={20} />
              </span>
              Optional: the Suno connector
            </h2>
            <p className="text-slate-300 leading-relaxed">
              With Suno connected, Claude can ask Suno for the exact second
              every word is sung, which is how I got my timings. It's in beta:
              sign up for early access on Suno's page, then add it to Claude as
              a custom connector with the address{' '}
              <span className="font-mono text-brand-cta break-all">
                https://api.suno.com/mcp
              </span>{' '}
              and sign in to Suno. No connector? Prompt 1 tells Claude to find
              another way.
            </p>
            <a
              href="https://suno.com/release-notes/suno-mcp-beta"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-cta hover:text-white transition-colors"
            >
              Suno's MCP beta page <ExternalLink size={14} />
            </a>
          </div>
        </FadeIn>
      </section>

      {/* The prompts */}
      <section className="max-w-3xl mx-auto">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-8">
            The five <span className="text-gradient">prompts</span>
          </h2>
        </FadeIn>
        <div className="grid gap-6">
          {LANTERN_PROMPTS.map((p, i) => (
            <FadeIn key={p.id} delay={i * 60}>
              <PromptCard prompt={p} n={i + 1} />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* What mine took */}
      <section className="max-w-3xl mx-auto pt-16">
        <FadeIn>
          <div className="glass-premium rounded-3xl p-8 md:p-10">
            <h2 className="text-2xl font-extrabold text-white mb-2">
              What mine took
            </h2>
            <p className="text-slate-400 leading-relaxed">
              So you know what to expect. Your song and your computer will be
              different.
            </p>
            <ul className="mt-5 space-y-3">
              {myNumbers.map((n) => (
                <li key={n} className="flex gap-3 text-slate-300 leading-relaxed">
                  <span className="text-brand-cta font-black">•</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </section>
    </div>
  );
};

export default LanternPrompts;
