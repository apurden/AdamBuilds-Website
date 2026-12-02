import React from 'react';
import { Link } from 'react-router-dom';
import {
  AudioLines,
  Palette,
  Box,
  ScanEye,
  MessageSquareText,
  Clapperboard,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import FadeIn from '../components/FadeIn';
import SEO from '../components/SEO';
import LanternOptInForm from '../components/LanternOptInForm';

const features = [
  {
    icon: AudioLines,
    title: 'Word timings and a storyboard',
    body: 'Claude finds the second every word of your song is sung, then plans one shot per lyric line, so the big moments land right on the beat.',
  },
  {
    icon: Palette,
    title: 'The style test',
    body: 'The same 8 seconds of your song in five very different looks, side by side, so you pick a style by watching it instead of guessing.',
  },
  {
    icon: Box,
    title: 'The 3D test',
    body: 'Fifteen seconds of the hardest moment built in free 3D in the browser, with real depth, light and camera moves, before you commit to the whole song.',
  },
  {
    icon: ScanEye,
    title: 'The full build, with a self-check',
    body: 'The whole video, plus the check I wish I had asked for on day one: Claude looks at one frame for every second and fixes faces, hands and mistakes before you see it.',
  },
  {
    icon: MessageSquareText,
    title: 'Notes Claude can fix fast',
    body: 'The simple note format that turned my changes into five-minute fixes: the timestamp, what is wrong, and what you want instead.',
  },
  {
    icon: Clapperboard,
    title: 'What it really takes',
    body: 'Which Claude plan you need, where the free tools come in, and how long my video took from the first test to the final version.',
  },
];

const steps = [
  {
    n: '01',
    title: 'Drop your email',
    body: 'Enter your email below. Kit sends you one confirmation email.',
  },
  {
    n: '02',
    title: 'Confirm it',
    body: 'Click the button in that email and you go straight to the prompts page.',
  },
  {
    n: '03',
    title: 'Copy and paste',
    body: 'Each prompt has a copy button. Send them to Claude Code, in order, in one chat.',
  },
];

const needs = [
  'Claude Code. It comes with any paid Claude plan (Pro and up). I used it in the Claude desktop app.',
  'Your finished song as an audio file, plus the lyrics. Mine was made in Suno with my own voice.',
  'Optional: the Suno connector, so Claude can get the word timings straight from Suno. It is in beta and you may need to sign up for early access on Suno\'s site first. Without it, Claude can find another way to time the words.',
  'Some patience. It is a big project: mine took a couple of days of back and forth, with Claude doing the building and me watching and giving notes.',
];

const Lantern: React.FC = () => {
  return (
    <div className="min-h-screen pt-4 px-6 pb-24">
      <SEO
        title="Free Music Video Starter Prompts"
        description="The prompts I would use to start an animated music video for your own song with Claude Code: word timings, a style test, a 3D test, a self-checked build and notes."
      />

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-16">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-purple/20 rounded-full blur-[120px] -z-10 animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-cta/10 rounded-full blur-[120px] -z-10" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeIn delay={100}>
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass-premium text-sm font-bold text-brand-cta uppercase tracking-widest">
              <Sparkles size={16} /> Free Prompts
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500 pb-2">
              Let Claude Draw a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-cta text-gradient-animate">
                Music Video for Your Song
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={250}>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              You saw the video. Drop your email and I'll send you the five
              prompts I'd use to start your own: the word timings, the style
              test, the 3D test, the full build with Claude checking its own
              work, and how to give notes it can fix fast. Every frame drawn in
              code, no video AI.
            </p>
          </FadeIn>

          <FadeIn delay={350}>
            <div id="get" className="max-w-2xl mx-auto mb-4">
              <LanternOptInForm />
            </div>
            <p className="text-xs text-slate-500">
              One confirmation email, then the prompts. Unsubscribe anytime.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* What you get */}
      <section className="max-w-6xl mx-auto py-16">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-4">
            What you'll <span className="text-gradient">get</span>
          </h2>
          <p className="text-slate-400 text-center max-w-2xl mx-auto mb-14">
            Five prompts you send in one chat, in order. Each one follows a
            decision from the video.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 80}>
              <div className="glass-card h-full p-8 hover:bg-white/[0.05] transition-all group hover:-translate-y-2 duration-500">
                <div className="p-4 w-fit bg-brand-accent/10 rounded-2xl text-brand-accent group-hover:scale-110 transition-transform mb-6">
                  <f.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-cta transition-colors">
                  {f.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">{f.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto py-16">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-14">
            How it <span className="text-gradient">works</span>
          </h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <FadeIn key={s.n} delay={i * 120}>
              <div className="glass-premium rounded-3xl p-8 h-full relative">
                <span className="text-5xl font-black text-white/10 absolute top-4 right-6">
                  {s.n}
                </span>
                <h3 className="text-xl font-bold text-brand-cta mb-3 pr-12">
                  {s.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">{s.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* What you need */}
      <section className="max-w-3xl mx-auto py-8">
        <FadeIn>
          <div className="glass-card rounded-3xl p-8 md:p-10">
            <h2 className="text-2xl font-extrabold text-white mb-2">
              What you need
            </h2>
            <ul className="mt-5 space-y-3">
              {needs.map((n) => (
                <li key={n} className="flex gap-3 text-slate-300 leading-relaxed">
                  <span className="text-brand-cta font-black">•</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </section>

      {/* Final CTA */}
      <section className="max-w-4xl mx-auto py-16">
        <FadeIn>
          <div className="glass-premium rounded-3xl p-10 md:p-16 relative overflow-hidden text-center group transition-all duration-500 hover:shadow-[0_0_50px_rgba(168,85,247,0.2)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/10 rounded-full blur-[80px] -z-10 animate-pulse-slow" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-cta/5 rounded-full blur-[60px] -z-10" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-tight">
                <span className="text-white">Ready to give your song </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-cta text-gradient-animate">
                  a music video?
                </span>
              </h2>
              <p className="text-slate-400 mb-10 max-w-lg mx-auto text-lg leading-relaxed">
                Enter your email and confirm it. The button in that email takes
                you to the prompts.
              </p>
              <div className="max-w-2xl mx-auto mb-6">
                <LanternOptInForm />
              </div>
              <p className="text-sm text-slate-500">
                Already subscribed and confirmed?{' '}
                <Link
                  to="/lantern/prompts"
                  className="inline-flex items-center gap-1 text-brand-cta hover:text-white transition-colors font-bold"
                >
                  Go straight to the prompts <ArrowRight size={14} />
                </Link>
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

    </div>
  );
};

export default Lantern;
