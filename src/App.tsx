import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  FlaskConical, 
  Zap, 
  Printer, 
  Eye, 
  EyeOff, 
  Filter, 
  Menu, 
  X, 
  ChevronRight,
  Calculator,
  MessageSquare,
  ClipboardList,
  Flame,
  Target,
  Search,
  HelpCircle,
  CheckCircle2,
  Sparkles,
  Send,
  LayoutDashboard,
  Home,
  Info
} from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { biologyPapers } from './data/biology';
import { chemistryPapers } from './data/chemistry';
import { physicsPapers } from './data/physics';
import { allPracticals } from './data/practicals';
import { workbookQuestions } from './data/workbooks';
import { glossaryTerms } from './data/glossary';
import { Paper, Topic, ExamQuestion, Flashcard, Practical, Tier, Stream, GradeLevel } from './types';
import { cn } from './lib/utils';

type Page = 'welcome' | 'paper' | 'practicals' | 'maths' | 'commands' | 'quiz' | 'workbooks' | 'exam-technique' | 'glossary' | 'dashboard';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('dashboard');
  const [activePaperId, setActivePaperId] = useState<string | null>(null);
  const [isPrintMode, setIsPrintMode] = useState(false);
  const [tierFilter, setTierFilter] = useState<Tier | 'both'>('both');
  const [streamFilter, setStreamFilter] = useState<Stream | 'both'>('both');
  const [gradeFilter, setGradeFilter] = useState<GradeLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [masteredTopics, setMasteredTopics] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('masteredTopics');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isBuddyOpen, setIsBuddyOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('masteredTopics', JSON.stringify(Array.from(masteredTopics)));
  }, [masteredTopics]);

  const allPapers = [...biologyPapers, ...chemistryPapers, ...physicsPapers];
  const activePaper = allPapers.find(p => p.id === activePaperId);

  // Collect all flashcards for the quiz
  const allFlashcards = allPapers.flatMap(p => 
    p.topics.flatMap(t => t.flashcards.map(f => ({ ...f, topic: t.title, subject: p.subject })))
  );

  useEffect(() => {
    if (isPrintMode) {
      document.body.classList.add('print-mode');
    } else {
      document.body.classList.remove('print-mode');
    }
  }, [isPrintMode]);

  const toggleReveal = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.toggle('hidden');
    }
  };

  const toggleMastery = (topicId: string) => {
    setMasteredTopics(prev => {
      const next = new Set(prev);
      if (next.has(topicId)) next.delete(topicId);
      else next.add(topicId);
      return next;
    });
  };

  const filteredTopics = activePaper?.topics.filter(topic => {
    const tierMatch = tierFilter === 'both' || topic.tier === tierFilter;
    const streamMatch = streamFilter === 'both' || topic.stream === streamFilter;
    return tierMatch && streamMatch;
  });

  return (
    <div className="min-h-screen flex text-[var(--color-doodle-ink)]">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 0, opacity: isSidebarOpen ? 1 : 0 }}
        className="fixed left-4 top-4 bottom-4 bg-white border-4 border-black rounded-2xl z-50 overflow-hidden flex flex-col shadow-[var(--shadow-hard-lg)]"
      >
        <div className="p-6 border-b-4 border-black flex justify-between items-center bg-pink-100/30">
          <h2 className="text-2xl font-bold tracking-tight text-pink-600">Revision Labs</h2>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
          <NavItem 
            icon={<LayoutDashboard size={18} className="text-blue-600" />} 
            label="My Progress" 
            active={activePage === 'dashboard'} 
            onClick={() => { setActivePage('dashboard'); setActivePaperId(null); }} 
          />
          <NavItem 
            icon={<Home size={18} />} 
            label="Welcome" 
            active={activePage === 'welcome'} 
            onClick={() => { setActivePage('welcome'); setActivePaperId(null); }} 
          />
          
          <div className="pt-4 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider opacity-60 px-4">Biology</span>
            {biologyPapers.map(p => (
              <NavItem 
                key={p.id}
                icon={<Flame size={16} className="text-green-600" />} 
                label={p.title} 
                active={activePaperId === p.id} 
                onClick={() => { setActivePage('paper'); setActivePaperId(p.id); }} 
              />
            ))}
          </div>

          <div className="pt-2 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider opacity-60 px-4">Chemistry</span>
            {chemistryPapers.map(p => (
              <NavItem 
                key={p.id}
                icon={<FlaskConical size={16} className="text-blue-600" />} 
                label={p.title} 
                active={activePaperId === p.id} 
                onClick={() => { setActivePage('paper'); setActivePaperId(p.id); }} 
              />
            ))}
          </div>

          <div className="pt-2 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider opacity-60 px-4">Physics</span>
            {physicsPapers.map(p => (
              <NavItem 
                key={p.id}
                icon={<Zap size={16} className="text-yellow-600" />} 
                label={p.title} 
                active={activePaperId === p.id} 
                onClick={() => { setActivePage('paper'); setActivePaperId(p.id); }} 
              />
            ))}
          </div>

          <div className="pt-4 space-y-1 border-t border-[var(--color-doodle-ink)]/10">
            <NavItem 
              icon={<Flame size={18} className="text-red-600" />} 
              label="Quick Recall Quiz" 
              active={activePage === 'quiz'} 
              onClick={() => { setActivePage('quiz'); setActivePaperId(null); }} 
            />
            <NavItem 
              icon={<ClipboardList size={18} />} 
              label="Core Practicals" 
              active={activePage === 'practicals'} 
              onClick={() => { setActivePage('practicals'); setActivePaperId(null); }} 
            />
            <NavItem 
              icon={<Calculator size={18} />} 
              label="Maths Bank" 
              active={activePage === 'maths'} 
              onClick={() => { setActivePage('maths'); setActivePaperId(null); }} 
            />
            <NavItem 
              icon={<MessageSquare size={18} />} 
              label="Command Words" 
              active={activePage === 'commands'} 
              onClick={() => { setActivePage('commands'); setActivePaperId(null); }} 
            />
            <NavItem 
              icon={<BookOpen size={18} className="text-purple-600" />} 
              label="Workbook Bank" 
              active={activePage === 'workbooks'} 
              onClick={() => { setActivePage('workbooks'); setActivePaperId(null); }} 
            />
            <NavItem 
              icon={<Target size={18} className="text-red-500" />} 
              label="Exam Technique" 
              active={activePage === 'exam-technique'} 
              onClick={() => { setActivePage('exam-technique'); setActivePaperId(null); }} 
            />
            <NavItem 
              icon={<HelpCircle size={18} className="text-indigo-500" />} 
              label="A-Z Glossary" 
              active={activePage === 'glossary'} 
              onClick={() => { setActivePage('glossary'); setActivePaperId(null); }} 
            />
          </div>
        </nav>
      </motion.aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 transition-all duration-300 min-h-screen p-4",
        isSidebarOpen ? "md:ml-[280px]" : "ml-0"
      )}>
        {/* Top bar */}
        <header className="sticky top-4 bg-white border-4 border-black rounded-2xl z-40 p-5 shadow-[var(--shadow-hard-lg)] mb-8">
          <div className="max-w-5xl mx-auto flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className={cn("p-2 border-2 border-black rounded-lg bg-yellow-50 shadow-[var(--shadow-hard)]", isSidebarOpen && "hidden md:hidden")}
              >
                <Menu size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-black text-pink-600 leading-none">Science Scribbles</h1>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mt-1">Master Suite • Edexcel GCSE</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              <div className="relative mr-4 print:hidden">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search topics or terms..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-gray-100 border-2 border-transparent focus:border-black rounded-xl text-xs font-bold w-48 focus:w-64 transition-all outline-none"
                />
              </div>
              {activePage === 'workbooks' && (
                <div className="flex gap-1 mr-2 border-r-2 border-black pr-2">
                  {(['4-5', '5-7', '7+'] as GradeLevel[]).map(g => (
                    <button 
                      key={g}
                      onClick={() => setGradeFilter(g)}
                      className={cn(
                        "px-2 py-1 text-[10px] font-black border-2 border-black rounded",
                        gradeFilter === g ? "bg-purple-100 shadow-[2px_2px_0_0_rgba(0,0,0,1)]" : "bg-white opacity-50"
                      )}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              )}
              <button 
                onClick={() => setIsPrintMode(!isPrintMode)}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 border-2 border-[var(--color-doodle-ink)] rounded-lg text-sm font-bold transition-all",
                  isPrintMode ? "bg-[var(--color-doodle-ink)] text-white" : "bg-white hover:translate-y-[-2px]"
                )}
              >
                <Printer size={16} />
                <span className="hidden lg:inline">{isPrintMode ? 'Color Mode' : 'Print Mode'}</span>
              </button>

              <div className="h-8 w-[2px] bg-[var(--color-doodle-ink)]/20 mx-1 hidden sm:block" />

              <div className="flex gap-1">
                <FilterButton 
                  label="HT" 
                  active={tierFilter === 'higher'} 
                  onClick={() => setTierFilter(tierFilter === 'higher' ? 'both' : 'higher')} 
                  color="pink"
                />
                <FilterButton 
                  label="Triple" 
                  active={streamFilter === 'triple'} 
                  onClick={() => setStreamFilter(streamFilter === 'triple' ? 'both' : 'triple')} 
                  color="green"
                />
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-5xl mx-auto p-6 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage + (activePaperId || '') + (searchQuery ? 'search' : '')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {searchQuery ? (
                <SearchView 
                  query={searchQuery} 
                  papers={allPapers} 
                  practicals={allPracticals}
                  glossary={glossaryTerms}
                  onNavigate={(page, id) => { 
                    setSearchQuery(''); 
                    setActivePage(page); 
                    setActivePaperId(id); 
                  }}
                />
              ) : (
                <>
                  {activePage === 'dashboard' && (
                    <DashboardView 
                      papers={allPapers}
                      masteredTopics={masteredTopics}
                      onNavigate={(page, id) => { setActivePage(page); setActivePaperId(id); }}
                    />
                  )}
                  {activePage === 'welcome' && <WelcomeView />}
                  {activePage === 'paper' && activePaper && (
                    <PaperView 
                      paper={activePaper} 
                      topics={filteredTopics || []}
                      onReveal={toggleReveal}
                      masteredTopics={masteredTopics}
                      onToggleMastery={toggleMastery}
                    />
                  )}
                  {activePage === 'practicals' && <PracticalsView />}
                  {activePage === 'maths' && <MathsView />}
                  {activePage === 'commands' && <CommandsView />}
                  {activePage === 'quiz' && <QuizView flashcards={allFlashcards} />}
                  {activePage === 'workbooks' && (
                    <WorkbookView 
                      questions={workbookQuestions.filter(q => {
                        const gradeMatch = gradeFilter === 'all' || q.grade === gradeFilter;
                        const streamMatch = streamFilter === 'both' || q.stream === streamFilter || q.stream === 'combined';
                        return gradeMatch && streamMatch;
                      })} 
                      isPrintMode={isPrintMode}
                      onReveal={toggleReveal}
                    />
                  )}
                  {activePage === 'exam-technique' && <TechniqueView />}
                  {activePage === 'glossary' && <GlossaryView />}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* AI Study Buddy Trigger */}
        <button 
          onClick={() => setIsBuddyOpen(true)}
          className="fixed bottom-8 right-8 w-16 h-16 bg-black text-white rounded-2xl shadow-[var(--shadow-hard-lg)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-[60] border-2 border-white group"
        >
          <Sparkles className="group-hover:animate-pulse" size={28} />
          <div className="absolute -top-2 -right-2 bg-pink-500 text-white text-[8px] font-black px-2 py-1 rounded-full border-2 border-black">AI BUDDY</div>
        </button>

        {/* AI Buddy Window */}
        <AnimatePresence>
          {isBuddyOpen && (
            <RevisionBuddy onClose={() => setIsBuddyOpen(false)} />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void, key?: string | number }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-bold transition-all border-2",
        active 
          ? "bg-pink-50 border-black shadow-[var(--shadow-hard)] translate-y-[-2px]" 
          : "border-transparent hover:bg-gray-50 hover:border-black"
      )}
    >
      {icon}
      <span className={cn(active ? "text-pink-600" : "text-gray-600")}>{label}</span>
      {active && <ChevronRight size={16} className="ml-auto text-pink-600" />}
    </button>
  );
}

function FilterButton({ label, active, onClick, color }: { label: string, active: boolean, onClick: () => void, color: 'pink' | 'green' }) {
  const colorMap = {
    pink: 'bg-pink-100',
    green: 'bg-green-100'
  };
  
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 text-xs font-black border-2 border-black rounded-lg transition-all",
        active ? `${colorMap[color]} shadow-[var(--shadow-hard)]` : "bg-white opacity-40 grayscale"
      )}
    >
      {label}
    </button>
  );
}

function WelcomeView() {
  return (
    <div className="space-y-8">
      <div className="doodle-box p-8 bg-pink-100/20 shadow-[var(--shadow-hard-lg)] relative overflow-hidden border-4 border-black rounded-3xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-400/10 rounded-full translate-x-20 translate-y-[-20px]" />
        <span className="inline-block px-3 py-1 bg-pink-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-4">Edition 2024</span>
        <h1 className="text-5xl font-black mb-4 relative z-10 text-pink-600">Science Scribbles <span className="text-gray-400 font-normal italic font-hand text-4xl">Revision</span></h1>
        <p className="text-xl opacity-80 max-w-2xl relative z-10 leading-relaxed font-bold">
          High-density, professional revision suite mapped to the Edexcel specification. 
          Master the exam with scribbled strategies and model drifts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <DoodleCard title="Equation Drills" icon={<Flame className="text-red-500" />}>
          Master the maths bank. 40% of physics marks come from calculation. Don't leave them on the table.
        </DoodleCard>
        <DoodleCard title="Print Ready" icon={<Printer className="text-blue-500" />}>
          One-click B&W mode for printable handouts. Perfect for class-wide distribution.
        </DoodleCard>
        <DoodleCard title="6-Mark Practicals" icon={<Info className="text-green-500" />}>
          Step-by-step method banks for every core practical in the Edexcel spec.
        </DoodleCard>
      </div>

      <div className="doodle-box border-4 border-black p-8 bg-yellow-50 shadow-[var(--shadow-hard-lg)]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black uppercase text-yellow-600 flex items-center gap-2">
            <MessageSquare size={24} />
            Teacher Strategy
          </h2>
          <span className="text-xs font-black bg-black text-white px-2 py-1">SUITE 1.0</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 font-bold text-lg">
          <div className="space-y-2">
            <span className="text-4xl text-yellow-400/50 block">01</span>
            <p><span className="underline decoration-yellow-400 decoration-4">Filter Tiers</span>: Instant differentiation for Higher/Foundation sets.</p>
          </div>
          <div className="space-y-2">
            <span className="text-4xl text-yellow-400/50 block">02</span>
            <p><span className="underline decoration-yellow-400 decoration-4">Reveal Modes</span>: Use the reveal buttons for active retrieval practice.</p>
          </div>
          <div className="space-y-2">
            <span className="text-4xl text-yellow-400/50 block">03</span>
            <p><span className="underline decoration-yellow-400 decoration-4">B&W Print</span>: Generate clean handouts for homework or assessments.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DoodleCard({ title, icon, children, className }: { title: string, icon?: React.ReactNode, children: React.ReactNode, className?: string }) {
  return (
    <div className={cn(
      "doodle-box border-2 border-[var(--color-doodle-ink)] p-6 bg-white hover:shadow-[4px_4px_0_var(--color-doodle-ink)] transition-shadow duration-300",
      className
    )}>
      <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
        {icon}
        {title}
      </h3>
      <div className="font-hand text-lg leading-snug">
        {children}
      </div>
    </div>
  );
}

function PaperView({ paper, topics, onReveal, masteredTopics, onToggleMastery }: { paper: Paper, topics: Topic[], onReveal: (id: string) => void, masteredTopics: Set<string>, onToggleMastery: (id: string) => void }) {
  return (
    <div className="space-y-12">
      <div className="border-b-4 border-black pb-4 mb-8 flex justify-between items-end">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-pink-600">Current Paper</span>
          <h1 className="text-5xl font-black uppercase tracking-tighter">{paper.title}</h1>
        </div>
        <div className="text-right">
           <p className="font-bold opacity-40 text-lg uppercase pb-1 tracking-widest">{paper.subject}</p>
           <div className="text-[10px] font-black uppercase bg-gray-100 px-2 py-0.5 rounded">
             Progress: {Math.round((topics.filter(t => masteredTopics.has(t.id)).length / topics.length) * 100 || 0)}%
           </div>
        </div>
      </div>

      {topics.length === 0 ? (
        <div className="doodle-box p-20 text-center bg-gray-50/50">
          <Filter size={48} className="mx-auto mb-4 text-gray-300" />
          <p className="text-xl font-bold text-gray-400 italic">No topics match your current high-density filters.</p>
        </div>
      ) : (
        topics.map((topic, i) => (
          <div key={topic.id} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${i * 100}ms` }}>
            <div className="flex flex-wrap items-center gap-4">
              <button 
                onClick={() => onToggleMastery(topic.id)}
                className={cn(
                  "w-10 h-10 rounded-xl border-4 border-black flex items-center justify-center transition-all",
                  masteredTopics.has(topic.id) ? "bg-green-400 rotate-3 scale-110 shadow-[4px_4px_0_0_rgba(0,0,0,1)]" : "bg-white hover:bg-gray-50"
                )}
              >
                {masteredTopics.has(topic.id) ? <CheckCircle2 size={24} className="text-black" /> : <div className="w-4 h-4 rounded-full border-2 border-dashed border-gray-300" />}
              </button>
              <div className="flex flex-col">
                <span className="text-[8px] font-black bg-black text-white px-2 py-0.5 rounded w-fit mb-1">UNIT {topic.id}</span>
                <h2 className={cn("text-4xl font-bold leading-none", masteredTopics.has(topic.id) && "opacity-40 italic line-through")}>{topic.title}</h2>
              </div>
              <div className="flex gap-2">
                {topic.tier === 'higher' && <span className="badge bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-[10px] border-2 border-pink-600 font-black">HT ONLY</span>}
                {topic.stream === 'triple' && <span className="badge bg-green-100 text-green-600 px-3 py-1 rounded-full text-[10px] border-2 border-green-600 font-black">TRIPLE ONLY</span>}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Notes */}
              <div className="doodle-box p-8 bg-white border-4 border-black">
                <div className="flex items-center gap-2 mb-6 border-b-2 border-gray-100 pb-2">
                   <div className="w-4 h-4 bg-yellow-400 rounded-sm"></div>
                   <h3 className="text-xl font-black uppercase tracking-tighter">Scribble Notes</h3>
                </div>
                <ul className="space-y-4 font-hand text-2xl list-none pl-0">
                  {topic.notes.map((note, ni) => (
                    <li key={ni} className="flex gap-3">
                      <span className="text-gray-300">✎</span>
                      {note}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exam Questions */}
              <div className="space-y-6">
                <h3 className="text-xl font-black uppercase tracking-tighter border-b-2 border-black pb-1 inline-block">Exam Drill</h3>
                {topic.examQuestions.map((q, qi) => (
                  <div key={qi} className="doodle-box p-6 bg-blue-50/50 border-2 border-black space-y-4">
                    <div className="flex justify-between items-start">
                      <p className="font-bold text-xl leading-tight flex-1 pr-6 tracking-tight text-gray-800">{q.question}</p>
                      <span className="text-[10px] bg-white border-2 border-black px-2 py-1 rounded-lg font-black shrink-0">{q.marks} MARKS</span>
                    </div>
                    {q.tip && (
                      <div className="text-[11px] bg-red-50 text-red-600 p-3 rounded-lg border-l-4 border-red-500 font-bold uppercase tracking-tight flex gap-2">
                        <span>🚨 CRITICAL TIP:</span>
                        <span>{q.tip}</span>
                      </div>
                    )}
                    
                    <button 
                      onClick={() => onReveal(`ans-${topic.id}-${qi}`)}
                      className="px-4 py-2 bg-black text-white text-[10px] font-black uppercase rounded hover:bg-pink-600 transition-colors"
                    >
                      Reveal Model Answer
                    </button>
                    <div id={`ans-${topic.id}-${qi}`} className="hidden font-hand text-2xl p-4 bg-white border-4 border-black rounded-2xl shadow-[var(--shadow-hard)] text-blue-600">
                      {q.answer}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Flashcards */}
            <div className="pt-4">
              <h3 className="text-xl font-black uppercase tracking-tighter mb-6 underline decoration-pink-500 decoration-4 underline-offset-4">Rapid Fire Recall</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {topic.flashcards.map((card, ci) => (
                  <div key={ci} className="doodle-box p-6 bg-white border-2 border-black text-center flex flex-col justify-between min-h-[200px]">
                    <div className="font-bold italic text-xl tracking-tight text-gray-700">{card.question}</div>
                    <div className="space-y-4 mt-6">
                      <button 
                        onClick={() => onReveal(`flash-${topic.id}-${ci}`)}
                        className="w-full text-[10px] bg-yellow-400 border-2 border-black px-4 py-2 rounded-lg font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[1px] hover:shadow-none transition-all"
                      >
                        Check Answer
                      </button>
                      <div id={`flash-${topic.id}-${ci}`} className="hidden pt-4 border-t-2 border-dashed border-gray-100 font-hand text-2xl text-pink-600 italic">
                        {card.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="h-px bg-gray-200 w-full my-12" />
          </div>
        ))
      )}
    </div>
  );
}

function PracticalsView() {
  return (
    <div className="space-y-12">
      <div className="border-b-4 border-black pb-4 mb-10">
        <h1 className="text-5xl font-black uppercase tracking-tighter">Core Practicals <span className="text-blue-600 italic font-hand font-normal text-4xl">Explorer</span></h1>
        <p className="font-bold opacity-60 text-lg uppercase tracking-widest">The 6-Mark Experimentation Bank</p>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {allPracticals.map((p, i) => (
          <div key={i} className="doodle-box p-10 bg-white border-4 border-black shadow-[var(--shadow-hard-lg)]">
            <div className="flex flex-wrap items-center justify-between gap-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center font-black rounded-lg border-2 border-black transform rotate-2">P{i+1}</div>
                <h2 className="text-4xl font-black tracking-tight">{p.title}</h2>
              </div>
              <span className="bg-blue-100 text-blue-600 text-xs px-4 py-1.5 rounded-full border-2 border-blue-600 font-extrabold uppercase tracking-widest">{p.subject} • Paper {p.paper}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-10">
                <div className="p-6 bg-gray-50 border-2 border-black rounded-2xl">
                  <h3 className="text-lg font-black uppercase tracking-tighter mb-4 flex items-center gap-2 border-b-2 border-gray-200 pb-2">
                    <Filter size={18} className="text-blue-600" />
                    Experiment Variables
                  </h3>
                  <div className="grid grid-cols-1 gap-4 font-bold">
                    <div className="bg-white p-3 border border-gray-200 rounded-lg">
                      <span className="text-[10px] text-pink-600 block uppercase mb-1">Independent Variable</span>
                      <p className="text-xl tracking-tight leading-none">{p.variables.iv}</p>
                    </div>
                    <div className="bg-white p-3 border border-gray-200 rounded-lg">
                      <span className="text-[10px] text-green-600 block uppercase mb-1">Dependent Variable</span>
                      <p className="text-xl tracking-tight leading-none">{p.variables.dv}</p>
                    </div>
                    <div className="bg-white p-3 border border-gray-200 rounded-lg">
                      <span className="text-[10px] text-blue-600 block uppercase mb-1">Control Variables</span>
                      <p className="text-sm italic opacity-70">{p.variables.cv.join(' • ')}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-black uppercase tracking-tighter flex items-center gap-2">
                    <Info size={18} className="text-yellow-600" />
                    Examiner's Tips
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {p.tips.map((tip, ti) => (
                      <div key={ti} className="bg-yellow-50 p-4 border-2 border-black rounded-xl font-hand text-2xl italic shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        "{tip}"
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 bg-blue-50/20 border-4 border-black rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full translate-x-10 translate-y-[-10px]" />
                <h3 className="text-2xl font-black uppercase tracking-tighter mb-6 relative z-10 underline decoration-blue-500 decoration-4 underline-offset-8">Step-by-Step Method</h3>
                <ol className="space-y-6 font-hand text-3xl relative z-10">
                  {p.method.map((step, si) => (
                    <li key={si} className="flex gap-4 items-start">
                      <span className="text-blue-500 font-sans font-black text-xl italic">{si + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                {p.diagram === 'photosynthesis' && (
                  <div className="mt-12 p-6 bg-white border-2 border-dashed border-black rounded-2xl relative z-10">
                    <p className="text-[10px] font-black uppercase mb-6 text-center text-blue-600">Schematic Doodle Diagram</p>
                    <div className="flex items-center justify-between px-4 h-40">
                      {/* Light Source */}
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-yellow-100 border-2 border-black rounded-lg flex items-center justify-center text-3xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                          💡
                        </div>
                        <span className="text-[10px] font-bold mt-2">Light Source</span>
                      </div>
                      
                      {/* Distance line */}
                      <div className="flex-1 px-4 flex flex-col items-center">
                        <div className="w-full h-1 border-b-4 border-dashed border-black relative">
                          <span className="absolute -top-6 w-full text-center text-[10px] font-black italic tracking-widest">dist (IV)</span>
                        </div>
                      </div>

                      {/* Beaker with pondweed */}
                      <div className="flex flex-col items-center">
                        <div className="w-24 h-28 border-x-4 border-b-4 border-black rounded-b-xl relative bg-blue-100/30 overflow-hidden">
                          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-6 h-20 bg-green-500 border-2 border-black rounded-t-full">
                            {/* Plant details */}
                            <div className="w-3 h-3 bg-green-700 rounded-full absolute top-4 left-0" />
                            <div className="w-3 h-3 bg-green-700 rounded-full absolute top-10 right-0" />
                          </div>
                          {/* Bubbles */}
                          <div className="absolute bottom-12 left-14 w-3 h-3 border-2 border-black rounded-full animate-bounce" />
                          <div className="absolute bottom-16 left-10 w-2 h-2 border-2 border-black rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
                        </div>
                        <span className="text-[10px] font-bold mt-2 whitespace-nowrap">Pondweed + H2O (DV)</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MathsView() {
  const formulas = [
    { name: 'Magnification', formula: 'I = A x M', notes: 'Multiply actual size by magnification to get image size.' },
    { name: 'Wave Speed', formula: 'v = f x λ', notes: 'Frequency (Hz) x Wavelength (m).' },
    { 
      name: 'Newtons 2nd Law', 
      formula: 'F = m x a', 
      notes: 'Force (N) = Mass (kg) x Acceleration (m/s²). Ensure mass is in kg!',
      triangle: true
    },
    { 
      name: 'Kinetic Energy', 
      formula: 'KE = 0.5 x m x v²', 
      notes: 'Mass (kg) must be in kilograms. Velocity (m/s) must be squared BEFORE multiplying.',
      pitfall: 'Calculator Trap: Only square the velocity, NOT the mass or the 0.5!',
      triangle: true
    },
    { name: 'Molar Calculation (HT)', formula: 'n = m / Mr', notes: 'Moles = Mass / Relative Formula Mass.' },
    { name: 'Ohm’s Law', formula: 'V = I x R', notes: 'Voltage = Current x Resistance.' },
  ];

  return (
    <div className="space-y-12">
      <div className="border-b-4 border-black pb-4 mb-8">
        <h1 className="text-4xl font-black uppercase tracking-tighter">Formula Master-Bank</h1>
        <p className="font-bold opacity-60 text-lg uppercase tracking-widest leading-none">The 40% Calculation Advantage</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {formulas.map((f, i) => (
          <div key={i} className="doodle-box p-10 bg-yellow-50 text-center shadow-[var(--shadow-hard-lg)] border-4 border-black hover:scale-[1.02] transition-transform flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-yellow-600 mb-2 block">Standard / HT</span>
              <h3 className="text-2xl font-black mb-6 border-b-2 border-black pb-2 leading-none uppercase">{f.name}</h3>
              <div className="text-4xl font-black mb-6 bg-white border-2 border-black py-6 rounded-2xl shadow-[var(--shadow-hard)]">
                {f.formula}
              </div>
            </div>
            
            <div className="space-y-4 text-left">
              <p className="font-hand text-2xl italic leading-tight text-gray-600">"{f.notes}"</p>
              
              {f.triangle && (
                <div className="bg-white/50 border-2 border-dashed border-black p-4 rounded-xl">
                  <p className="text-[10px] font-black uppercase mb-2">Formula Triangle Layout</p>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-10 border-2 border-black flex items-center justify-center font-black bg-pink-100 rounded-t-lg">
                      {f.formula.split('=')[0].trim()}
                    </div>
                    <div className="flex gap-1 mt-1">
                      <div className="w-12 h-10 border-2 border-black flex items-center justify-center font-black bg-blue-100 rounded-bl-lg">
                        {f.formula.includes('0.5') ? '0.5' : f.formula.split('=')[1].split('x')[0].trim()}
                      </div>
                      <div className="w-12 h-10 border-2 border-black flex items-center justify-center font-black bg-green-100 rounded-br-lg">
                        {f.formula.includes('0.5') ? 'mv²' : f.formula.split('=')[1].split('x')[1]?.trim() || '?'}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {('pitfall' in f) && (
                <div className="bg-red-50 p-3 rounded border-l-4 border-red-500 text-[11px] font-bold text-red-700">
                  ⚠️ CALC PITFALL: {String(f.pitfall)}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CommandsView() {
  const commands = [
    { 
      word: 'Describe', 
      definition: 'State the points of a topic; say what happens.', 
      task: 'Describe the test for hydrogen gas.' 
    },
    { 
      word: 'Explain', 
      definition: 'Say WHY something happens; provide reasons and scientific mechanisms.', 
      task: 'Explain why evaporation from a liquid causes cooling.',
      mistake: 'Just describing what happens (e.g. "liquid turns to gas") without giving the reason (e.g. "high energy particles escape, leaving lower energy particles behind").',
      starts: ['This happens because...', 'The reason for this is...', 'This leads to...']
    },
    { word: 'Evaluate', definition: 'Give pros and cons, and a final conclusion supported by evidence.', task: 'Evaluate the use of biofuels compared to fossil fuels.' },
    { word: 'State/Name', definition: 'Provide a simple, factual answer. No detail needed.', task: 'State the unit of potential difference.' },
    { word: 'Compare', definition: 'Describe the similarities and differences between two or more things.', task: 'Compare the structure of eukaryotes and prokaryotes.' },
  ];

  return (
    <div className="space-y-12">
      <div className="border-b-4 border-black pb-4 mb-10">
        <h1 className="text-5xl font-black uppercase tracking-tighter">Command Word <span className="text-pink-600 italic font-hand font-normal text-4xl">Mastery</span></h1>
        <p className="font-bold opacity-60 text-lg uppercase tracking-widest">Decoding the Examination Verbs</p>
      </div>

      <div className="space-y-8">
        {commands.map((c, i) => (
          <div key={i} className="doodle-box p-8 bg-white flex flex-col md:flex-row gap-8 hover:shadow-[var(--shadow-hard-lg)] transition-all border-4 border-black group">
            <div className="md:w-1/4 border-b-4 md:border-b-0 md:border-r-4 border-black pb-6 md:pb-0 md:pr-8 flex flex-col justify-center">
              <span className="text-[10px] font-black uppercase text-pink-600 mb-1">Verb</span>
              <h3 className="text-4xl font-black uppercase text-gray-900 group-hover:text-pink-600 transition-colors">{c.word}</h3>
            </div>
            <div className="flex-1 space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase text-gray-400">Definition</span>
                <p className="text-xl font-bold leading-tight tracking-tight">{c.definition}</p>
              </div>

              {c.mistake && (
                <div className="bg-red-50 p-4 border-2 border-dashed border-red-200 rounded-xl">
                  <span className="text-[10px] font-black uppercase text-red-600 block mb-1">Common Student Slip-up</span>
                  <p className="text-xs font-bold text-red-800 italic">" {c.mistake} "</p>
                </div>
              )}

              {c.starts && (
                <div className="flex flex-wrap gap-2">
                  {c.starts.map((start, si) => (
                    <span key={si} className="px-3 py-1 bg-blue-100 text-blue-600 border border-blue-600 rounded-full text-[10px] font-black">
                      {start}
                    </span>
                  ))}
                </div>
              )}

              <div className="bg-green-50 p-6 rounded-2xl border-2 border-black shadow-[var(--shadow-hard)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-green-200/50 rounded-full translate-x-8 translate-y-[-8px]" />
                <span className="text-[10px] font-black uppercase text-green-600 block mb-2 relative z-10">Application Example</span>
                <p className="font-hand text-3xl italic text-gray-800 relative z-10">"{c.task}"</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuizView({ flashcards }: { flashcards: any[] }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [sessionQuestions, setSessionQuestions] = useState<any[]>([]);

  useEffect(() => {
    // Shuffle and pick 10
    const shuffled = [...flashcards].sort(() => 0.5 - Math.random()).slice(0, 10);
    setSessionQuestions(shuffled);
  }, [flashcards]);

  const handleNext = () => {
    if (currentIdx < sessionQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setRevealed(false);
    } else {
      // Reset
      const shuffled = [...flashcards].sort(() => 0.5 - Math.random()).slice(0, 10);
      setSessionQuestions(shuffled);
      setCurrentIdx(0);
      setRevealed(false);
    }
  };

  if (sessionQuestions.length === 0) return null;

  const current = sessionQuestions[currentIdx];

  return (
    <div className="space-y-12">
      <div className="border-b-4 border-black pb-4 mb-10">
        <h1 className="text-5xl font-black uppercase tracking-tighter">Low Level <span className="text-yellow-600 italic font-hand font-normal text-4xl">Recall Drill</span></h1>
        <p className="font-bold opacity-60 text-lg uppercase tracking-widest leading-none">Fast-fire knowledge check session</p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <span className="px-4 py-1 bg-black text-white rounded-full font-black text-sm uppercase">Question {currentIdx + 1} of 10</span>
        </div>

        <div className="doodle-box p-12 bg-white border-4 border-black shadow-[var(--shadow-hard-lg)] min-h-[400px] flex flex-col justify-between text-center relative overflow-hidden">
          <div className="absolute top-4 left-4">
             <span className={cn(
               "px-3 py-1 text-[10px] font-black uppercase rounded border-2 border-black",
               current.subject === 'biology' ? 'bg-green-100 text-green-700' :
               current.subject === 'chemistry' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
             )}>
               {current.subject} • {current.topic}
             </span>
          </div>

          <div className="my-12">
            <h2 className="text-4xl font-black tracking-tight leading-tight">{current.question}</h2>
          </div>

          <div className="space-y-6">
            <AnimatePresence mode="wait">
              {revealed ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key="answer"
                  className="p-6 bg-pink-50 border-2 border-black rounded-3xl"
                >
                  <span className="text-[10px] font-black uppercase text-pink-600 block mb-2">Model Answer</span>
                  <p className="font-hand text-4xl text-gray-800 italic leading-snug">{current.answer}</p>
                </motion.div>
              ) : (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key="button"
                  onClick={() => setRevealed(true)}
                  className="w-full py-6 bg-yellow-400 border-4 border-black rounded-3xl text-2xl font-black uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all"
                >
                  Reveal Answer
                </motion.button>
              )}
            </AnimatePresence>

            {revealed && (
              <button 
                onClick={handleNext}
                className="w-full py-4 border-4 border-black rounded-3xl text-xl font-black uppercase hover:bg-black hover:text-white transition-colors"
              >
                {currentIdx < 9 ? 'Next Question' : 'Start New Session'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkbookView({ questions, isPrintMode, onReveal }: { questions: any[], isPrintMode: boolean, onReveal: (id: string) => void }) {
  const subjects = ['biology', 'chemistry', 'physics'];

  return (
    <div className="space-y-12">
      <div className="border-b-4 border-black pb-4 mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-black uppercase tracking-tighter">Workbook Bank</h1>
          <p className="font-bold opacity-60 text-lg uppercase tracking-widest leading-none">Leveled Exam Practice Questions</p>
        </div>
        {isPrintMode && <span className="text-xs font-black uppercase border-2 border-black px-2 py-1 bg-yellow-100 mb-2">PRINTABLE HANDOUT</span>}
      </div>

      <div className="space-y-16">
        {subjects.map(subject => {
          const subjectQuestions = questions.filter(q => q.subject === subject);
          if (subjectQuestions.length === 0) return null;

          return (
            <div key={subject} className="space-y-8">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-3 h-10 rounded-full",
                  subject === 'biology' ? 'bg-green-500' :
                  subject === 'chemistry' ? 'bg-blue-500' : 'bg-yellow-500'
                )} />
                <h2 className="text-4xl font-black uppercase tracking-tighter italic">{subject} Workbook</h2>
              </div>

              <div className="grid grid-cols-1 gap-12">
                {subjectQuestions.map((q) => (
                  <div key={q.id} className="space-y-6 print:break-inside-avoid">
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <span className={cn(
                            "px-2 py-0.5 text-[8px] font-black border border-black rounded uppercase",
                            q.grade === '4-5' ? 'bg-orange-100' :
                            q.grade === '5-7' ? 'bg-green-100' : 'bg-purple-100'
                          )}>
                            Grade {q.grade}
                          </span>
                          <span className="text-[10px] font-black uppercase opacity-40">Topic: {q.topic}</span>
                        </div>
                        <h3 className="text-2xl font-bold leading-tight tracking-tight">{q.question}</h3>
                      </div>
                      <div className="bg-black text-white px-3 py-2 rounded-xl flex items-center gap-1 shadow-[4px_4px_0px_0px_rgba(236,72,153,1)]">
                        <span className="text-lg font-black">{q.marks}</span>
                        <span className="text-[10px] font-bold uppercase leading-none">Marks</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {isPrintMode ? (
                        <div className="space-y-6">
                          <div className="space-y-4 pl-4">
                            {Array.from({ length: Math.min(q.marks + 1, 6) }).map((_, i) => (
                              <div key={i} className="h-10 border-b-2 border-dotted border-gray-300" />
                            ))}
                          </div>
                          <div className="mt-12 p-6 bg-gray-50 border-4 border-dashed border-gray-200 rounded-3xl relative overflow-hidden">
                            <span className="text-[10px] font-black uppercase text-gray-400 absolute top-4 left-6 italic">Model Solution (Fold or check after)</span>
                            <p className="font-hand text-2xl text-gray-400 mt-8 leading-relaxed italic">{q.answer}</p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-6">
                           <div className="h-32 bg-gray-50 border-2 border-dashed border-black/10 rounded-2xl flex items-center justify-center">
                              <p className="text-gray-300 font-hand text-xl">Student workspace - visualize your answer here...</p>
                           </div>
                          <button 
                            onClick={() => onReveal(`wb-ans-${q.id}`)}
                            className="text-xs font-black uppercase bg-pink-100 text-pink-600 px-6 py-3 rounded-full border-2 border-black shadow-[var(--shadow-hard)] hover:translate-y-1 hover:shadow-none transition-all active:scale-95"
                          >
                            Show Marking Scheme
                          </button>
                          <div id={`wb-ans-${q.id}`} className="hidden p-8 bg-black text-white rounded-3xl shadow-[var(--shadow-hard-lg)] border-4 border-pink-500 animate-in fade-in zoom-in duration-300">
                             <div className="flex items-center gap-2 mb-4 border-b border-white/20 pb-2">
                               <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse" />
                               <span className="text-[10px] font-black uppercase tracking-widest text-pink-500">Examiner Approved Answer</span>
                             </div>
                             <p className="font-hand text-4xl text-white italic leading-snug">"{q.answer}"</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TechniqueView() {
  const strategies = [
    {
      title: "The 6-Marker Strategy (BUG)",
      steps: [
        { name: "Box", desc: "Box the command word (e.g., Explain, Evaluate)." },
        { name: "Underline", desc: "Underline the scientific keywords in the question." },
        { name: "Go!", desc: "Draft a quick 3-point plan before writing." }
      ],
      tips: ["Use bullet points if you are stuck.", "Check if you have used all the keywords you underlined."]
    },
    {
      title: "Bio/Chem: Data Interpretation",
      steps: [
        { name: "Trend", desc: "Describe the overall pattern (e.g., 'As X increases, Y decreases')." },
        { name: "Numbers", desc: "Quote specific values from the graph with units." },
        { name: "Anomalies", desc: "Identify any points that don't fit the line of best fit." }
      ],
      tips: ["Always read the axis labels and units first.", "Calculate ranges or differences to show depth."]
    },
    {
      title: "Physics: Calculation Workflow",
      steps: [
        { name: "Formula", desc: "Write down the correct formula immediately." },
        { name: "Rearrange", desc: "Rearrange if necessary BEFORE plugging in numbers." },
        { name: "Units", desc: "Check for prefixes (kJ -> J, ms -> s, cm -> m)." }
      ],
      tips: ["Show all stages of working - marks are given for process!", "Check if the answer makes sense physically."]
    }
  ];

  return (
    <div className="space-y-12">
      <div className="border-b-4 border-black pb-4 mb-10">
        <h1 className="text-5xl font-black uppercase tracking-tighter">Exam <span className="text-red-600 italic font-hand font-normal text-4xl">Hacks</span></h1>
        <p className="font-bold opacity-60 text-lg uppercase tracking-widest leading-none">Strategies for Top Grade Performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {strategies.map((s, i) => (
          <div key={i} className="doodle-box p-8 bg-white border-4 border-black shadow-[var(--shadow-hard-lg)] hover:rotate-1 transition-transform">
             <h3 className="text-2xl font-black mb-6 uppercase border-b-2 border-black pb-2">{s.title}</h3>
             <div className="space-y-6">
                {s.steps.map((step, si) => (
                  <div key={si} className="flex gap-4">
                    <div className="w-10 h-10 shrink-0 bg-black text-white rounded-lg flex items-center justify-center font-black">
                      {si + 1}
                    </div>
                    <div>
                      <h4 className="font-black uppercase text-sm leading-none mb-1">{step.name}</h4>
                      <p className="text-xs font-bold text-gray-500 italic">{step.desc}</p>
                    </div>
                  </div>
                ))}
             </div>
             <div className="mt-8 pt-6 border-t-2 border-dashed border-black">
                <span className="text-[10px] font-black uppercase text-pink-600 mb-2 block">Pro Tip</span>
                <ul className="space-y-2">
                   {s.tips.map((t, ti) => (
                     <li key={ti} className="text-xs font-bold leading-tight flex gap-2">
                       <span className="text-pink-600">★</span>
                       {t}
                     </li>
                   ))}
                </ul>
             </div>
          </div>
        ))}
      </div>

      <div className="bg-yellow-50 p-12 border-4 border-black rounded-[40px] shadow-[var(--shadow-hard-lg)] relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-200 rounded-full blur-3xl opacity-50" />
        <h3 className="text-3xl font-black uppercase mb-6 flex items-center gap-3">
          <Zap className="fill-yellow-400 stroke-black stroke-[3px]" size={32} />
          Common Mark-Losers
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
             <div className="bg-white p-6 border-2 border-black rounded-2xl">
                <h4 className="font-black uppercase text-red-600 mb-2">Vague Language</h4>
                <p className="text-sm font-bold">Avoid words like "it", "thing", or "stuff". Instead of "it gets faster", say "the rate of reaction increases".</p>
             </div>
             <div className="bg-white p-6 border-2 border-black rounded-2xl">
                <h4 className="font-black uppercase text-red-600 mb-2">Units!</h4>
                <p className="text-sm font-bold">Losing a mark at the end of a long calculation because you forgot "kg" or "J" is the most common mistake.</p>
             </div>
          </div>
          <div className="space-y-4">
             <div className="bg-white p-6 border-2 border-black rounded-2xl">
                <h4 className="font-black uppercase text-red-600 mb-2">Command Drift</h4>
                <p className="text-sm font-bold">Check if the question said "Describe" or "Explain". If you describe when asked to explain, you lose 50%+ of the marks.</p>
             </div>
             <div className="bg-white p-6 border-2 border-black rounded-2xl">
                <h4 className="font-black uppercase text-red-600 mb-2">The "Stop" Point</h4>
                <p className="text-sm font-bold">For 4-mark questions, make sure you have made 4 distinct points. Use connectives like "Therefore," or "As a result," to link them.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardView({ papers, masteredTopics, onNavigate }: { papers: Paper[], masteredTopics: Set<string>, onNavigate: (page: any, id: string | null) => void }) {
  const subjects = ['biology', 'chemistry', 'physics'];
  
  const stats = subjects.map(s => {
    const subjectPapers = papers.filter(p => p.subject === s);
    const allSubjectTopics = subjectPapers.flatMap(p => p.topics);
    const mastered = allSubjectTopics.filter(t => masteredTopics.has(t.id));
    return {
      subject: s,
      total: allSubjectTopics.length,
      mastered: mastered.length,
      percent: Math.round((mastered.length / allSubjectTopics.length) * 100) || 0
    };
  });

  const totalTopics = stats.reduce((acc, current) => acc + current.total, 0);
  const totalMastered = stats.reduce((acc, current) => acc + current.mastered, 0);
  const totalPercent = Math.round((totalMastered / totalTopics) * 100) || 0;

  const lowestSubject = [...stats].sort((a,b) => a.percent - b.percent)[0];
  const nextTargetSubject = lowestSubject?.subject;

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-6xl font-black uppercase tracking-tighter">My <span className="text-blue-600 italic">Progress</span></h1>
          <p className="font-bold opacity-60 text-lg uppercase tracking-widest leading-none">Global Mastery Dashboard</p>
        </div>
        <div className="bg-black text-white px-8 py-4 rounded-[2rem] shadow-[8px_8px_0_0_rgba(37,99,235,1)] flex items-center gap-6">
          <div className="text-center">
            <span className="block text-4xl font-black">{totalPercent}%</span>
            <span className="text-[8px] font-black uppercase tracking-widest opacity-60">Total Mastery</span>
          </div>
          <div className="w-px h-10 bg-white/20" />
          <div className="text-center">
            <span className="block text-4xl font-black">{totalMastered}<span className="text-xs opacity-40 ml-1">/{totalTopics}</span></span>
            <span className="text-[8px] font-black uppercase tracking-widest opacity-60">Topics Done</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map(s => (
          <div key={s.subject} className="doodle-box p-8 bg-white border-4 border-black shadow-[var(--shadow-hard-lg)] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-3xl font-black uppercase italic tracking-tighter">{s.subject}</h3>
                <span className={cn(
                  "px-3 py-1 text-[10px] font-black rounded-full border-2 border-black",
                  s.subject === 'biology' ? 'bg-green-100' : s.subject === 'chemistry' ? 'bg-blue-100' : 'bg-yellow-100'
                )}>
                  {s.percent}%
                </span>
              </div>
              <div className="w-full h-4 bg-gray-100 border-2 border-black rounded-full overflow-hidden mb-6">
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${s.percent}%` }}
                   transition={{ duration: 1, ease: "circOut" }}
                   className={cn(
                     "h-full",
                     s.subject === 'biology' ? 'bg-green-400' : s.subject === 'chemistry' ? 'bg-blue-400' : 'bg-yellow-400'
                   )}
                />
              </div>
            </div>
            <button 
              onClick={() => {
                const firstPaper = papers.find(p => p.subject === s.subject);
                if (firstPaper) onNavigate('paper', firstPaper.id);
              }}
              className="mt-4 text-xs font-black uppercase py-2 border-2 border-dashed border-black hover:bg-black hover:text-white transition-all rounded-lg"
            >
              Continue Revision
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-pink-100 p-10 border-4 border-black rounded-[3rem] shadow-[var(--shadow-hard-lg)] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Target size={120} />
          </div>
          <h3 className="text-3xl font-black uppercase mb-4 tracking-tighter">Your Next Target</h3>
          <p className="text-lg font-bold mb-8 opacity-80 leading-snug">
            You've made the least progress in <span className="bg-white px-2 py-0.5 rounded border border-black uppercase">{nextTargetSubject}</span>. 
            Focusing on your weakest area is the fastest way to jump a grade boundary!
          </p>
          <button 
            onClick={() => {
              const firstPaper = papers.find(p => p.subject === nextTargetSubject);
              if (firstPaper) onNavigate('paper', firstPaper.id);
            }}
            className="group flex items-center gap-3 bg-black text-white px-6 py-4 rounded-2xl font-black uppercase text-sm shadow-[4px_4px_0_0_rgba(236,72,153,1)] hover:translate-x-1 transition-all"
          >
            Start {nextTargetSubject} Now
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="bg-white p-10 border-4 border-black rounded-[3rem] shadow-[var(--shadow-hard-lg)] border-dashed">
          <h3 className="text-3xl font-black uppercase mb-6 tracking-tighter">Achievement Rank</h3>
          <div className="space-y-6">
            {[
              { rank: "White Belt", req: 0, icon: "🥚" },
              { rank: "Study Apprentice", req: 25, icon: "📖" },
              { rank: "Science Specialist", req: 50, icon: "🔬" },
              { rank: "Master of Theory", req: 75, icon: "🧙‍♂️" },
              { rank: "Science Ninja", req: 95, icon: "🥷" },
            ].map((r, i) => (
              <div key={i} className={cn(
                "flex items-center gap-4 transition-all",
                totalPercent >= r.req ? "opacity-100" : "opacity-20 grayscale"
              )}>
                <div className="text-3xl">{r.icon}</div>
                <div className="flex-1">
                  <h4 className="font-black uppercase tracking-tight text-xl">{r.rank}</h4>
                  <div className="text-[10px] font-bold opacity-60">Unlock at {r.req}% Mastery</div>
                </div>
                {totalPercent >= r.req && <CheckCircle2 className="text-green-500" size={24} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function GlossaryView() {
  const [filter, setFilter] = useState<'all' | 'biology' | 'chemistry' | 'physics'>('all');
  const filtered = glossaryTerms.filter(t => filter === 'all' || t.subject === filter).sort((a,b) => a.term.localeCompare(b.term));

  return (
    <div className="space-y-12">
      <div className="border-b-4 border-black pb-4 mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-black uppercase tracking-tighter">Scientific A-Z</h1>
          <p className="font-bold opacity-60 text-lg uppercase tracking-widest leading-none">The Complete Glossary of Terms</p>
        </div>
        <div className="flex gap-1 pb-2">
           {(['all', 'biology', 'chemistry', 'physics'] as const).map(s => (
             <button 
               key={s} 
               onClick={() => setFilter(s)}
               className={cn(
                 "px-3 py-1 text-[10px] font-black uppercase border-2 border-black rounded-lg transition-all",
                 filter === s ? "bg-indigo-600 text-white shadow-[2px_2px_0_0_rgba(0,0,0,1)]" : "bg-white hover:bg-gray-50"
               )}
              >
               {s}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((t, i) => (
          <div key={i} className="doodle-box p-6 bg-white border-2 border-black hover:rotate-1 transition-transform group">
             <div className="flex justify-between items-start mb-3">
               <h3 className="text-2xl font-black uppercase tracking-tighter text-indigo-600 group-hover:underline italic">{t.term}</h3>
               <span className={cn(
                 "text-[8px] font-black uppercase px-2 py-0.5 rounded border border-black",
                 t.subject === 'biology' ? 'bg-green-100' : 
                 t.subject === 'chemistry' ? 'bg-blue-100' : 
                 t.subject === 'physics' ? 'bg-yellow-100' : 'bg-gray-100'
               )}>
                 {t.subject}
               </span>
             </div>
             <p className="font-bold text-sm leading-tight text-gray-700">{t.definition}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SearchView({ query, papers, practicals, glossary, onNavigate }: { 
  query: string, 
  papers: Paper[], 
  practicals: Practical[], 
  glossary: any[],
  onNavigate: (page: any, id: string | null) => void 
}) {
  const q = query.toLowerCase();
  
  const topicHits = papers.flatMap(p => 
    p.topics.filter(t => t.title.toLowerCase().includes(q) || t.notes.some(n => n.toLowerCase().includes(q)))
      .map(t => ({ ...t, paper: p }))
  );

  const practicalHits = practicals.filter(p => 
    p.title.toLowerCase().includes(q) || p.method.some(m => m.toLowerCase().includes(q))
  );

  const glossaryHits = glossary.filter(t => 
    t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q)
  );

  const total = topicHits.length + practicalHits.length + glossaryHits.length;

  return (
    <div className="space-y-12">
      <div className="border-b-4 border-black pb-4 mb-10">
        <h1 className="text-5xl font-black uppercase tracking-tighter">Search Results</h1>
        <p className="font-bold opacity-60 text-lg uppercase tracking-widest leading-none">
          Found {total} matches for "{query}"
        </p>
      </div>

      {total === 0 ? (
        <div className="py-20 text-center">
          <Search size={64} className="mx-auto text-gray-200 mb-4" />
          <p className="text-2xl font-black text-gray-300 italic uppercase">No doodles found for that query.</p>
          <p className="text-gray-400 font-bold">Try searching for "Electrolysis", "Mitosis", or "Waves".</p>
        </div>
      ) : (
        <div className="space-y-16">
          {topicHits.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-black uppercase italic border-l-8 border-pink-500 pl-4 tracking-tighter">Topic Matches</h2>
              <div className="grid gap-4">
                {topicHits.map(t => (
                  <button 
                    key={t.id}
                    onClick={() => onNavigate('paper', t.paper.id)}
                    className="flex justify-between items-center p-6 bg-white border-4 border-black rounded-2xl hover:translate-x-2 transition-transform text-left group"
                  >
                    <div>
                      <span className="text-[10px] font-black text-pink-600 uppercase">{t.paper.title}</span>
                      <h3 className="text-2xl font-black uppercase group-hover:underline">{t.title}</h3>
                    </div>
                    <ChevronRight className="text-pink-600" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {practicalHits.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-black uppercase italic border-l-8 border-blue-500 pl-4 tracking-tighter">Practical Matches</h2>
              <div className="grid gap-4">
                {practicalHits.map((p, i) => (
                  <button 
                    key={i}
                    onClick={() => onNavigate('practicals', null)}
                    className="flex justify-between items-center p-6 bg-white border-4 border-black rounded-2xl hover:translate-x-2 transition-transform text-left group"
                  >
                    <div>
                      <span className="text-[10px] font-black text-blue-600 uppercase">Core Practical</span>
                      <h3 className="text-2xl font-black uppercase group-hover:underline">{p.title}</h3>
                    </div>
                    <ChevronRight className="text-blue-600" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {glossaryHits.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-black uppercase italic border-l-8 border-indigo-500 pl-4 tracking-tighter">Glossary Hits</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {glossaryHits.map((t, i) => (
                  <div key={i} className="p-6 bg-indigo-50 border-2 border-black rounded-2xl">
                    <h3 className="text-xl font-black text-indigo-600 uppercase mb-1">{t.term}</h3>
                    <p className="text-sm font-bold opacity-80">{t.definition}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function RevisionBuddy({ onClose }: { onClose: () => void }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) throw new Error('API Key missing');

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        systemInstruction: "You are the 'Doodle Revision Buddy', a friendly and creative science tutor for GCSE Edexcel students. Use analogies, draw text-based diagrams if helpful, and keep explanations high-density but energetic. You help with Biology, Chemistry, and Physics. Be encouraging but rigorous with scientific terms."
      });

      const chat = model.startChat({
        history: messages.map(m => ({ 
          role: m.role === 'user' ? 'user' : 'model', 
          parts: [{ text: m.content }] 
        })),
      });

      const result = await chat.sendMessage(userMsg);
      const response = await result.response;
      const text = response.text();

      setMessages(prev => [...prev, { role: 'assistant', content: text }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry! My brain is a bit scrambled. Please check your connection or try again later." }]);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 100, scale: 0.9 }}
      className="fixed bottom-28 right-8 w-[380px] h-[550px] bg-white border-4 border-black rounded-[2.5rem] shadow-[var(--shadow-hard-lg)] z-[70] flex flex-col overflow-hidden"
    >
      <div className="p-6 bg-pink-100/50 border-b-4 border-black flex justify-between items-center">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center rotate-3">
             <Sparkles size={20} />
           </div>
           <div>
             <h3 className="font-black uppercase text-sm leading-none">Doodle Buddy</h3>
             <span className="text-[10px] font-bold text-pink-600">Revision AI active</span>
           </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full outline-none">
          <X size={20} />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')]">
        {messages.length === 0 && (
          <div className="text-center py-10 space-y-4">
             <p className="font-hand text-3xl leading-snug">"Hey! Need help summarizing Mitosis? Or maybe a mnemonic for the Reactivity Series?"</p>
             <div className="flex flex-wrap justify-center gap-2">
                {['Explain Electrolysis', 'Test me on Waves', 'Glycerol?'].map(q => (
                  <button 
                    key={q} 
                    onClick={() => setInput(q)}
                    className="text-[10px] font-black uppercase bg-white border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-y-px hover:shadow-none transition-all"
                  >
                    {q}
                  </button>
                ))}
             </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={cn(
            "max-w-[85%] p-4 rounded-2xl border-2 border-black font-bold text-sm",
            m.role === 'user' ? "ml-auto bg-yellow-100" : "mr-auto bg-white"
          )}>
            {m.content}
          </div>
        ))}
        {isLoading && (
          <div className="mr-auto p-4 bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl flex gap-2">
             <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
             <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
             <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t-4 border-black">
        <div className="flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask anything..."
            className="flex-1 bg-gray-100 border-2 border-transparent focus:border-black rounded-xl px-4 py-3 font-bold text-sm outline-none transition-all"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 disabled:opacity-50 transition-all"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
