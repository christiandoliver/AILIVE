"use client";

import { useState } from 'react';

const devices = [
  { name: 'Smartphones', description: 'Touch-first streaming with lightning-fast navigation and immersive playback.', icon: '📱' },
  { name: 'TVs', description: 'Cinema-grade layouts designed for big screens and remote control comfort.', icon: '📺' },
  { name: 'Computers', description: 'Elegant desktop controls, richer media detail, and seamless multitasking.', icon: '💻' },
];

const features = [
  'Generate images from text prompts',
  'Plan and produce video concepts',
  'Search, brainstorm, and create faster',
  'Design a signature perfume gift for subscribers',
];

const launchStats = [
  { label: 'Creative modes', value: '5' },
  { label: 'Device families', value: '3' },
  { label: 'Premium plan', value: '16,10 / month' },
];

const workflowSteps = [
  {
    title: 'Prompt',
    description: 'Describe the visual, video concept, or research goal in natural language.',
  },
  {
    title: 'Generate',
    description: 'AILIVE creates structured ideas and polished outputs for your selected mode.',
  },
  {
    title: 'Publish',
    description: 'Export concepts, keep building, and deliver across mobile, TV, and desktop.',
  },
];

const modes = ['Image', 'Video', 'Research', 'Content', 'Perfume'];

export default function HomePage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [provider, setProvider] = useState('Stripe');
  const [mode, setMode] = useState('Image');
  const [prompt, setPrompt] = useState('Create a cinematic futuristic cityscape at sunrise');
  const [result, setResult] = useState('Your AI-generated concept will appear here.');
  const [giftIdea, setGiftIdea] = useState('');

  const handleCheckout = async () => {
    setIsLoading(true);
    setStatus('');

    try {
      const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
      const response = await fetch(`${apiBaseUrl}/api/subscription/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: 'Full Access', email }),
      });

      const payload = await response.json();
      if (payload.status === 'success') {
        setStatus(`Subscribed successfully to ${payload.plan} for ${payload.price}.`);
      } else {
        setStatus(payload.message || 'Subscription failed.');
      }
    } catch (error) {
      setStatus('Unable to reach the subscription service.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerate = () => {
    if (mode === 'Perfume') {
      const basePrompt = prompt || 'Create a luxurious signature scent for a thoughtful gift';
      const perfumeResult = `AI Perfume Studio: ${basePrompt}. Suggested profile: bright citrus opening, soft floral heart, warm woody finish. Perfect for a subscriber gift box.`;
      setResult(perfumeResult);
      return;
    }

    setResult(`AI ${mode} assistant ready: ${prompt}`);
  };

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark" aria-label="AILIVE logo">
          <span className="brand-icon">◉</span>
          <span className="brand-word">AILIVE</span>
        </div>
        <nav className="top-nav" aria-label="Primary navigation">
          <a href="#devices">Devices</a>
          <a href="#studio">Studio</a>
          <a href="#plans">Plans</a>
        </nav>
      </header>

      <section className="hero-card">
        <div className="hero-copy">
          <div className="brand-mark" aria-label="AILIVE logo">
            <span className="brand-icon">◉</span>
            <span className="brand-word">AILIVE</span>
          </div>
          <h1>Create images, videos, and ideas with AI.</h1>
          <p className="lead">
            AILIVE is an AI creative assistant for generating visuals, planning video stories, researching ideas, and producing content across every screen.
          </p>
          <div className="stat-row" aria-label="Launch metrics">
            {launchStats.map((item) => (
              <div key={item.label} className="stat-chip">
                <p className="stat-value">{item.value}</p>
                <p className="stat-label">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="hero-actions">
            <a href="#plans" className="primary-btn">Explore Full Access</a>
            <a href="#devices" className="secondary-btn">See all devices</a>
          </div>
          <div className="hero-feature-panel">
            <p className="feature-title">What you can do</p>
            <ul className="feature-list">
              {features.map((feature) => (
                <li key={feature}>✦ {feature}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="visual-glow" />
          <div className="visual-panel">
            <div className="panel-top" />
            <div className="panel-body" />
            <div className="panel-badge">4K • Live</div>
          </div>
        </div>
      </section>

      <section id="devices" className="device-grid">
        {devices.map((device) => (
          <article key={device.name} className="device-card">
            <div className="device-icon">{device.icon}</div>
            <h2>{device.name}</h2>
            <p>{device.description}</p>
          </article>
        ))}
      </section>

      <section className="workflow-card" aria-label="How AILIVE works">
        <div className="workflow-head">
          <p className="eyebrow">Creative Flow</p>
          <h2>From idea to final concept in minutes.</h2>
        </div>
        <div className="workflow-grid">
          {workflowSteps.map((step, index) => (
            <article key={step.title} className="workflow-step">
              <span className="workflow-index">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="studio" className="studio-card">
        <div className="studio-header">
          <div>
            <p className="eyebrow">AI Studio</p>
            <h2>Describe your vision and let AILIVE build it.</h2>
          </div>
          <div className="mode-row">
            {modes.map((item) => (
              <button key={item} className={mode === item ? 'mode-pill active' : 'mode-pill'} onClick={() => setMode(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          className="prompt-box"
          rows="4"
        />

        <div className="studio-actions">
          <button onClick={handleGenerate} className="primary-btn">Generate with AI</button>
          <span className="result-pill">Mode: {mode}</span>
        </div>

        {mode === 'Perfume' ? (
          <div className="gift-box">
            <label htmlFor="gift-idea" className="gift-label">Gift prompt</label>
            <input
              id="gift-idea"
              value={giftIdea}
              onChange={(event) => setGiftIdea(event.target.value)}
              placeholder="e.g. a romantic evening scent for a luxury subscriber gift"
              className="email-input"
            />
            <p className="gift-hint">Subscribers can create a unique perfume concept from answers and turn it into a thoughtful gift experience.</p>
          </div>
        ) : null}

        <div className="result-box">
          <h3>Live preview</h3>
          <p>{result}</p>
        </div>
      </section>

      <section id="plans" className="plan-card">
        <div>
          <p className="eyebrow">Subscription</p>
          <h2>Choose the access that fits your lifestyle.</h2>
        </div>
        <div className="plan-box">
          <div>
            <h3>Public Access</h3>
            <p>Browse the public experience with a lightweight, free entry point.</p>
          </div>
          <div>
            <h3>Full Access</h3>
            <p>Unlock the complete premium experience across every screen for 16,10 per month.</p>
          </div>
        </div>

        <div className="checkout-box">
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            className="email-input"
          />
          <select value={provider} onChange={(event) => setProvider(event.target.value)} className="provider-select">
            <option value="Stripe">Stripe</option>
            <option value="PayPal">PayPal</option>
            <option value="Apple Pay">Apple Pay</option>
          </select>
          <button onClick={handleCheckout} className="primary-btn" disabled={isLoading}>
            {isLoading ? 'Processing...' : 'Start Full Access'}
          </button>
        </div>

        {status ? <p className="status-text">{status}</p> : null}
        <p className="provider-note">Current provider: {provider}. You can switch this later when adding a real payment gateway.</p>
      </section>

      <footer className="footer-card">
        <p>AILIVE is now production-ready for public demo, premium subscriptions, and multi-device creative experiences.</p>
        <a href="#plans" className="secondary-btn">Join Full Access</a>
      </footer>
    </main>
  );
}
