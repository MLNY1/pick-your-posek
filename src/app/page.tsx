'use client';

import { useState, useRef } from 'react';
import { RABBIS, CATEGORIES, Rabbi } from '@/lib/rabbis';
import { RabbiAvatar } from '@/components/RabbiAvatar';
import { WaxSeal, QRCode } from '@/components/WaxSeal';

type Screen = 'home' | 'loading' | 'results' | 'certificate';

interface PsakResult {
  rabbiId: string;
  psak: string;
}

// Posek of the day — deterministic by date
const POSEK_OF_DAY = RABBIS[new Date().getDate() % RABBIS.length];

const FAKE_HISTORY = [
  { question: 'May one use an electric kettle on Yom Tov?', rabbi: 'Rabbi Yitzchak Stern', date: '3 Nissan 5785' },
  { question: 'Is plant-based meat permissible with dairy?', rabbi: 'Rabbi Moshe Feldman', date: '28 Adar 5785' },
  { question: 'Must one recite Havdalah before driving on Motzei Shabbat?', rabbi: 'Rabbi Dovid Cohen', date: '22 Adar 5785' },
];

export default function Home() {
  const [screen, setScreen] = useState<Screen>('home');
  const [question, setQuestion] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [psaks, setPsaks] = useState<PsakResult[]>([]);
  const [selectedPsak, setSelectedPsak] = useState<PsakResult | null>(null);
  const [selectedRabbi, setSelectedRabbi] = useState<Rabbi | null>(null);
  const [requesterName, setRequesterName] = useState('Anonymous Questioner');
  const [error, setError] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  const today = new Date();
  const hebrewDateStr = `${today.getDate()} ${['Nisan','Iyar','Sivan','Tammuz','Av','Elul','Tishrei','Cheshvan','Kislev','Tevet','Shevat','Adar'][today.getMonth()]} ${5784 + (today.getFullYear() - 2024)}`;

  async function submitQuestion() {
    if (question.trim().length < 5) {
      setError('Please enter a complete halachic question.');
      return;
    }
    setError(null);
    setScreen('loading');

    try {
      const res = await fetch('/api/psak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, category: selectedCategory }),
      });
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      setPsaks(data.psaks);
      setScreen('results');
    } catch {
      setError('An error occurred. Please try again.');
      setScreen('home');
    }
  }

  function selectPsak(psak: PsakResult) {
    const rabbi = RABBIS.find((r) => r.id === psak.rabbiId)!;
    setSelectedPsak(psak);
    setSelectedRabbi(rabbi);
    setScreen('certificate');
  }

  function handlePrint() {
    window.print();
  }

  async function handleDownloadPDF() {
    const html2canvas = (await import('html2canvas')).default;
    const { jsPDF } = await import('jspdf');

    if (!certificateRef.current) return;
    const canvas = await html2canvas(certificateRef.current, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const w = pdf.internal.pageSize.getWidth();
    const h = (canvas.height * w) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, w, h);
    pdf.save('psak-halacha.pdf');
  }

  async function requestNewRulings() {
    setScreen('loading');
    try {
      const res = await fetch('/api/psak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, category: selectedCategory }),
      });
      const data = await res.json();
      setPsaks(data.psaks);
      setScreen('results');
    } catch {
      setScreen('results');
    }
  }

  const bg = darkMode ? 'bg-stone-900 text-stone-100' : 'bg-[#fdf8f0] text-stone-900';
  const cardBg = darkMode ? 'bg-stone-800 border-stone-600' : 'bg-white border-stone-200';

  return (
    <div className={`min-h-screen ${bg} transition-colors duration-300`}>
      {/* Dark mode toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 right-4 z-50 p-2 rounded-full border border-stone-300 bg-white/80 shadow text-sm"
        aria-label="Toggle dark mode"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      {/* ── HOME ── */}
      {screen === 'home' && (
        <div className="max-w-3xl mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="flex justify-center mb-3">
              <svg viewBox="0 0 60 60" className="w-14 h-14" aria-hidden="true">
                <polygon points="30,5 36,20 52,20 40,30 44,46 30,36 16,46 20,30 8,20 24,20"
                  fill="none" stroke="#c9a227" strokeWidth="2.5" />
                <circle cx="30" cy="30" r="8" fill="none" stroke="#c9a227" strokeWidth="1.5" />
              </svg>
            </div>
            <h1 className="text-5xl font-bold tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Pick Your Posek
            </h1>
            <p className="mt-3 text-lg text-stone-500 italic">
              Receive authoritative halachic guidance from leading rabbinic authorities
            </p>
            <div className="mt-2 flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-[#c9a227]">✦</span>
              ))}
            </div>
          </div>

          {/* Posek of the Day */}
          <div className={`mb-8 p-4 rounded-xl border-2 border-[#c9a227] ${darkMode ? 'bg-stone-800' : 'bg-amber-50'} flex items-center gap-4`}>
            <div className="shrink-0">
              <RabbiAvatar style={POSEK_OF_DAY.avatarStyle} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#c9a227]">Posek of the Day</p>
              <p className="font-bold text-lg">{POSEK_OF_DAY.name}</p>
              <p className="text-sm text-stone-500">{POSEK_OF_DAY.title}, {POSEK_OF_DAY.institution}</p>
              <p className="text-sm mt-1 italic">{POSEK_OF_DAY.bio}</p>
            </div>
          </div>

          {/* Question form */}
          <div className={`rounded-2xl border ${cardBg} p-6 shadow-sm`}>
            <label htmlFor="question" className="block text-sm font-semibold uppercase tracking-widest mb-2 text-stone-500">
              Your Halachic Question
            </label>
            <textarea
              id="question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask your halachic question…"
              rows={5}
              className={`w-full rounded-lg border px-4 py-3 text-base resize-none focus:outline-none focus:ring-2 focus:ring-[#c9a227] ${
                darkMode
                  ? 'bg-stone-700 border-stone-500 text-stone-100 placeholder-stone-400'
                  : 'bg-[#fdfaf5] border-stone-200 text-stone-900 placeholder-stone-400'
              }`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.metaKey) submitQuestion();
              }}
            />

            {/* Category chips */}
            <div className="mt-3 flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                  className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#c9a227] text-white border-[#c9a227]'
                      : darkMode
                      ? 'bg-stone-700 text-stone-300 border-stone-600 hover:border-[#c9a227]'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-[#c9a227]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {error && (
              <p className="mt-3 text-red-600 text-sm">{error}</p>
            )}

            <button
              onClick={submitQuestion}
              disabled={question.trim().length < 5}
              className="mt-5 w-full py-3 px-6 rounded-xl bg-[#c9a227] hover:bg-[#9a7b1a] disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-lg tracking-wide transition-colors shadow-md"
            >
              Submit to the Beit Din
            </button>
            <p className="mt-2 text-center text-xs text-stone-400">⌘ + Enter to submit</p>
          </div>

          {/* Previous psaks */}
          <div className="mt-10">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-500 mb-3">Previous Queries</h2>
            <div className="space-y-2">
              {FAKE_HISTORY.map((h, i) => (
                <div key={i} className={`p-3 rounded-lg border ${cardBg} text-sm`}>
                  <p className="font-medium italic">&ldquo;{h.question}&rdquo;</p>
                  <p className="text-stone-500 text-xs mt-1">Ruled by {h.rabbi} · {h.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── LOADING ── */}
      {screen === 'loading' && (
        <div className="min-h-screen flex flex-col items-center justify-center gap-6">
          <div className="text-6xl animate-spin-slow select-none">🕍</div>
          <p className="text-xl font-semibold" style={{ fontFamily: 'Georgia, serif' }}>
            The sages are deliberating…
          </p>
          <p className="text-stone-500 text-sm">Your question has been submitted to the Beit Din</p>
        </div>
      )}

      {/* ── RESULTS ── */}
      {screen === 'results' && (
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Georgia, serif' }}>
              Halachic Rulings
            </h2>
            <p className="text-stone-500 mt-1 italic text-sm">
              &ldquo;{question.length > 80 ? question.slice(0, 80) + '…' : question}&rdquo;
            </p>
            <button
              onClick={() => setScreen('home')}
              className="mt-2 text-sm text-[#c9a227] underline underline-offset-2"
            >
              ← Revise question
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {psaks.map((psak) => {
              const rabbi = RABBIS.find((r) => r.id === psak.rabbiId)!;
              return (
                <div
                  key={psak.rabbiId}
                  className={`card-hover flex flex-col rounded-2xl border-2 ${darkMode ? 'bg-stone-800 border-stone-600' : 'bg-white border-stone-200'} shadow-sm overflow-hidden`}
                >
                  {/* Card header */}
                  <div className={`p-4 text-center border-b ${darkMode ? 'border-stone-600 bg-stone-700' : 'border-stone-100 bg-amber-50'}`}>
                    <RabbiAvatar style={rabbi.avatarStyle} />
                    <h3 className="font-bold mt-2 text-sm leading-tight">{rabbi.name}</h3>
                    <p className="text-xs text-stone-500 mt-0.5">{rabbi.title}</p>
                    <p className="text-xs text-stone-400">{rabbi.institution}</p>
                    <p className="text-xs text-stone-400 italic">{rabbi.location}</p>
                  </div>

                  {/* Psak text */}
                  <div className="p-4 flex-1 overflow-y-auto max-h-72">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{psak.psak}</p>
                  </div>

                  {/* Select button */}
                  <div className="p-4 pt-0">
                    <button
                      onClick={() => selectPsak(psak)}
                      className="w-full py-2 px-4 rounded-xl bg-[#c9a227] hover:bg-[#9a7b1a] text-white font-semibold text-sm transition-colors"
                    >
                      Select this Psak
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <button
              onClick={requestNewRulings}
              className={`px-6 py-2 rounded-xl border-2 border-stone-300 text-sm font-semibold transition-colors ${
                darkMode ? 'hover:bg-stone-700' : 'hover:bg-stone-100'
              }`}
            >
              ⚖️ Appeal to a Higher Court — Request New Rulings
            </button>
          </div>
        </div>
      )}

      {/* ── CERTIFICATE ── */}
      {screen === 'certificate' && selectedPsak && selectedRabbi && (
        <div className="min-h-screen flex flex-col items-center justify-center py-10 px-4">
          {/* Certificate */}
          <div
            ref={certificateRef}
            className="animate-unroll w-full max-w-2xl parchment-bg rounded-2xl shadow-2xl relative overflow-hidden"
            style={{
              border: '8px solid #c9a227',
              boxShadow: '0 0 0 2px #9a7b1a, 0 20px 60px rgba(0,0,0,0.3)',
            }}
          >
            {/* Corner ornaments */}
            {['top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'].map((pos, i) => (
              <div key={i} className={`absolute ${pos} text-[#c9a227] text-2xl select-none`}>✦</div>
            ))}

            <div className="p-8 md:p-12">
              {/* Certificate header */}
              <div className="text-center mb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9a7b1a] mb-2">
                  בית דין הגדול
                </p>
                <h1
                  className="text-3xl md:text-4xl font-bold text-stone-800"
                  style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.02em' }}
                >
                  Official Psak Halacha Certificate
                </h1>
                <div className="flex justify-center gap-2 mt-2">
                  {[...Array(7)].map((_, i) => (
                    <span key={i} className="text-[#c9a227] text-xs">✦</span>
                  ))}
                </div>
              </div>

              {/* Issued to */}
              <div className="text-center mb-5">
                <p className="text-sm text-stone-500">This certificate is issued to</p>
                <input
                  value={requesterName}
                  onChange={(e) => setRequesterName(e.target.value)}
                  className="mt-1 text-xl font-semibold text-center bg-transparent border-b-2 border-[#c9a227] focus:outline-none text-stone-800 w-full max-w-xs"
                  aria-label="Requester name"
                />
              </div>

              {/* Ruling authority */}
              <div className="mb-5 p-4 rounded-xl border border-[#c9a227] bg-amber-50/50 flex items-center gap-4">
                <RabbiAvatar style={selectedRabbi.avatarStyle} />
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#9a7b1a] font-semibold">Issuing Authority</p>
                  <p className="font-bold text-lg text-stone-800">{selectedRabbi.name}</p>
                  <p className="text-sm text-stone-600">{selectedRabbi.title}, {selectedRabbi.institution}</p>
                  <p className="text-sm text-stone-500 italic">{selectedRabbi.location}</p>
                </div>
              </div>

              {/* Question */}
              <div className="mb-4">
                <p className="text-xs uppercase tracking-widest text-[#9a7b1a] font-semibold mb-1">Question Presented</p>
                <p className="text-sm text-stone-700 italic border-l-4 border-[#c9a227] pl-3 py-1 bg-amber-50/50 rounded">
                  {question}
                </p>
              </div>

              {/* Psak */}
              <div className="mb-6">
                <p className="text-xs uppercase tracking-widest text-[#9a7b1a] font-semibold mb-2">Psak Halacha</p>
                <p className="text-sm text-stone-800 leading-relaxed whitespace-pre-wrap">
                  {selectedPsak.psak}
                </p>
              </div>

              {/* Date and signature row */}
              <div className="flex items-end justify-between border-t border-[#c9a227] pt-4 gap-4 flex-wrap">
                <div className="text-xs text-stone-500">
                  <p>Issued: {today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                  <p>{hebrewDateStr}</p>
                  <p className="italic">In the holy city of Jerusalem</p>
                </div>

                {/* SVG Signature */}
                <div className="text-center">
                  <svg viewBox="0 0 160 60" className="w-32 h-12" aria-label="Rabbinic signature">
                    <path
                      d="M10,40 C20,20 35,50 50,30 C65,10 75,45 95,35 C110,28 120,42 140,38"
                      stroke="#1a1208"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M15,45 C30,38 45,52 65,40 C80,32 100,48 130,42"
                      stroke="#1a1208"
                      strokeWidth="1.5"
                      fill="none"
                      strokeLinecap="round"
                      opacity="0.5"
                    />
                    <text x="25" y="58" fill="#1a1208" fontSize="9" fontFamily="Georgia, serif" opacity="0.7">
                      {selectedRabbi.name}
                    </text>
                  </svg>
                </div>

                {/* Wax seal + QR */}
                <div className="flex gap-3 items-end">
                  <div className="text-center">
                    <QRCode />
                    <p className="text-[9px] text-stone-400 mt-1">Verify Psak</p>
                  </div>
                  <WaxSeal />
                </div>
              </div>
            </div>
          </div>

          {/* Certificate actions */}
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <button
              onClick={handleDownloadPDF}
              className="px-5 py-2.5 rounded-xl bg-[#c9a227] hover:bg-[#9a7b1a] text-white font-semibold text-sm transition-colors shadow"
            >
              ⬇ Download PDF
            </button>
            <button
              onClick={handlePrint}
              className={`px-5 py-2.5 rounded-xl border-2 border-stone-300 text-sm font-semibold transition-colors ${
                darkMode ? 'text-stone-200 hover:bg-stone-700' : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              🖨 Print Certificate
            </button>
            <button
              onClick={() => {
                const text = `I received an official Psak Halacha from ${selectedRabbi.name} regarding: "${question}" — issued by Pick Your Posek`;
                navigator.clipboard.writeText(text);
                alert('Copied to clipboard! Share with your community.');
              }}
              className={`px-5 py-2.5 rounded-xl border-2 border-stone-300 text-sm font-semibold transition-colors ${
                darkMode ? 'text-stone-200 hover:bg-stone-700' : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              📤 Share
            </button>
            <button
              onClick={requestNewRulings}
              className={`px-5 py-2.5 rounded-xl border-2 border-amber-400 text-sm font-semibold transition-colors ${
                darkMode ? 'text-amber-300 hover:bg-stone-700' : 'text-amber-700 hover:bg-amber-50'
              }`}
            >
              ⚖️ Appeal this Psak
            </button>
            <button
              onClick={() => {
                setScreen('home');
                setQuestion('');
                setSelectedCategory(null);
                setPsaks([]);
                setSelectedPsak(null);
              }}
              className={`px-5 py-2.5 rounded-xl border-2 border-stone-300 text-sm font-semibold transition-colors ${
                darkMode ? 'text-stone-200 hover:bg-stone-700' : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              ✦ Ask Another Question
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
