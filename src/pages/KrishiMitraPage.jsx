import React, { useState } from 'react';
import { Mic, Volume2, VolumeX, Send, MessageSquare, HelpCircle } from 'lucide-react';
import { Card, Button, Badge, DemoBanner } from '../components/ui';
import { useLanguage, LANGUAGES } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { recommendationService } from '../services/recommendationService';

const SAMPLE_PROMPTS = [
  { lang: 'mr', text: 'माझ्या कांद्याला कोणत्या बाजारात चांगला भाव मिळेल?' },
  { lang: 'hi', text: 'मुझे अपनी फसल कहाँ बेचनी चाहिए?' },
  { lang: 'en', text: 'Where can I get better net returns for my crop?' },
  { lang: 'mr', text: '२० क्विंटल सोयाबीन लातूर की पुणे कुठे विकावे?' },
  { lang: 'hi', text: '20 क्विंटल प्याज के लिए कौन सी मंडी बेहतर है?' },
];

export function KrishiMitraPage() {
  const { language, setLanguage, t } = useLanguage();
  const { showToast } = useToast();
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [inputText, setInputText] = useState('');
  const [conversation, setConversation] = useState(() => [
    {
      id: 'km-init',
      question: SAMPLE_PROMPTS[0].text,
      response: recommendationService.generateContextualAdvice({
        query: SAMPLE_PROMPTS[0].text,
        commodityId: 'onion',
        quantityQtl: 20,
        language: 'mr',
      }),
    },
  ]);

  const askKrishiMitra = (questionText, forcedLang = language) => {
    if (!questionText.trim()) {
      showToast(t('validation.required'), 'error');
      return;
    }
    const resp = recommendationService.generateContextualAdvice({
      query: questionText,
      quantityQtl: 20,
      language: forcedLang,
    });
    setConversation((prev) => [{ id: `km-${Date.now()}`, question: questionText, response: resp }, ...prev]);
    setInputText('');
  };

  const simulateMicCapture = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      const matchingPrompt = SAMPLE_PROMPTS.find((p) => p.lang === language) || SAMPLE_PROMPTS[2];
      askKrishiMitra(matchingPrompt.text, language);
      showToast('Simulated voice query processed (Demo UI — not live speech recognition)', 'info');
    }, 1300);
  };

  const handleReadAloud = (text) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } else {
      showToast('Simulated audio playback (Browser speech synthesis unavailable)', 'info');
    }
  };

  return (
    <div className="page-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Multilingual Voice-First Experience</span>
          <h1 className="section-title">{t('krishiMitra.title')}</h1>
          <p className="section-subtitle">{t('krishiMitra.subtitle')}</p>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <DemoBanner>{t('krishiMitra.protoNotice')}</DemoBanner>
        </div>

        <div className="grid grid-sidebar">
          {/* Voice Console + Responses */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <Card style={{ textAlign: 'center', padding: '2rem 1.5rem', background: 'linear-gradient(180deg, #F3FAF6 0%, #FFFFFF 100%)' }}>
              {/* Language Switch Pills */}
              <div style={{ display: 'inline-flex', gap: '0.45rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '1.5rem' }}>
                {LANGUAGES.map((lang) => (
                  <Button
                    key={lang.code}
                    size="sm"
                    variant={language === lang.code ? 'primary' : 'outline'}
                    onClick={() => setLanguage(lang.code)}
                  >
                    {lang.nativeLabel}
                  </Button>
                ))}
              </div>

              {/* Large Farmer-Friendly Microphone Button */}
              <div style={{ marginBottom: '1.1rem' }}>
                <button
                  type="button"
                  onClick={simulateMicCapture}
                  className={isListening ? 'voice-listening' : ''}
                  aria-label={isListening ? t('krishiMitra.micListening') : t('krishiMitra.micIdle')}
                  style={{
                    width: '108px',
                    height: '108px',
                    borderRadius: '50%',
                    border: '4px solid var(--color-agri-100)',
                    background: isListening ? 'var(--color-gold-500)' : 'var(--color-forest-900)',
                    color: isListening ? '#1a1302' : 'var(--color-text-inverse)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-md)',
                  }}
                >
                  <Mic size={42} />
                </button>
              </div>

              <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--color-forest-950)', marginBottom: '0.35rem' }}>
                {isListening ? t('krishiMitra.micListening') : t('krishiMitra.micIdle')}
              </div>
              <Badge variant="demo">Simulated Voice UI • Future STT / TTS Ready</Badge>

              {/* Text Alternative */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  askKrishiMitra(inputText);
                }}
                style={{ display: 'flex', gap: '0.6rem', marginTop: '1.5rem', maxWidth: '560px', marginInline: 'auto' }}
              >
                <input
                  type="text"
                  className="ms-input"
                  placeholder="Type in मराठी, हिंदी, or English..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
                <Button type="submit" variant="primary">
                  <Send size={16} />
                </Button>
              </form>
            </Card>

            {/* Response Cards */}
            {conversation.map((item) => (
              <Card key={item.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <MessageSquare size={18} color="var(--color-forest-800)" />
                    <strong style={{ fontSize: '1.05rem' }}>{item.question}</strong>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleReadAloud(item.response.summaryText)}
                  >
                    {isSpeaking ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    {isSpeaking ? t('krishiMitra.stopReading') : t('krishiMitra.readAloud')}
                  </Button>
                </div>

                <div style={{ padding: '1rem', background: 'var(--color-agri-50)', borderRadius: '12px', border: '1px solid var(--color-border-subtle)', fontSize: '1rem', lineHeight: 1.65 }}>
                  {item.response.summaryText}
                </div>

                <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--color-text-muted)', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span>Data Source: {item.response.dataSource} ({item.response.dataDate})</span>
                  <Badge variant="demo">DEMO RESPONSE</Badge>
                </div>
              </Card>
            ))}
          </div>

          {/* Right Sidebar: Sample Prompts & FAQs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <Card>
              <h3 style={{ fontSize: '1.08rem', marginBottom: '0.75rem' }}>{t('krishiMitra.samplePromptsTitle')}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {SAMPLE_PROMPTS.map((sp, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setLanguage(sp.lang);
                      askKrishiMitra(sp.text, sp.lang);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '0.8rem 0.95rem',
                      borderRadius: '10px',
                      border: '1px solid var(--color-border-subtle)',
                      background: 'var(--color-bg-primary)',
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: '0.92rem',
                      color: 'var(--color-forest-950)',
                    }}
                  >
                    <Badge variant="neutral" className="mr-badge" style={{ marginRight: '0.4rem' }}>{sp.lang.toUpperCase()}</Badge>{' '}
                    {sp.text}
                  </button>
                ))}
              </div>
            </Card>

            <Card variant="soft">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.6rem' }}>
                <HelpCircle size={18} color="var(--color-forest-800)" />
                <h3 style={{ fontSize: '1.05rem', margin: 0 }}>{t('krishiMitra.faqTitle')}</h3>
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.86rem', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <li>Ask about Onion, Soybean, Tomato, Cotton, Pomegranate, or Wheat.</li>
                <li>Switch instantly between Marathi (मराठी), Hindi (हिंदी), and English.</li>
                <li>Future phase integrates Bhashini / Google STT & TTS for rural voice calls.</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
