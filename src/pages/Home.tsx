import { useEffect, useRef, useState } from 'react'

import {
  ArrowDown,
  ...
} from 'lucide-react'

let speechVoice = 'us'
let speechRate = 1.0
/**  
 * 雅思词汇与口语练习首页，提供词汇复习、场景对话和语音练习入口。  
 *  
 * 功能模块：  
 * - VocabularyCard：按听力场景刷词 + 语音朗读；  
 * - ConversationCard：围绕当前单词的多轮口语练习，支持文字输入 + 语音输入；  
 * - PronunciationCard：录音跟读练习，可回放自我纠音；  
 * - 右侧进度与复习提示模块。  
 */  
import { useEffect, useRef, useState } from 'react'
import { juniorWords } from '../data/junior'

let speechVoice = 'us'
let speechRate = 1.0
import {  
  ArrowDown,  
  ArrowLeft,  
  ArrowRight,  
  AudioLines,  
  BookOpen,  
  Check,  
  ChevronDown,  
  CircleHelp,  
  Clock3,  
  Flame,  
  Headphones,  
  Mic,  
  Pause,  
  Play,  
  RotateCcw,  
  Sparkles,  
  Volume2,  
} from 'lucide-react'  

/** 单词结构：包含词形、音标、释义与中英例句。 */  
type Word = {  
  word: string  
  phonetic: string  
  type: string  
  meaning: string  
  example: string  
  translation: string  
}  

/** 场景对话中一条消息（用户或「AI」本地规则回复）。 */  
interface ConversationMessage {  
  /** 唯一标识。 */  
  id: number  
  /** 说话人角色。 */  
  role: 'ai' | 'user'  
  /** 消息正文。 */  
  text: string  
}  

import { juniorWords } from '../data/junior'
'L1 家庭与日常起居': [
  {
    word: 'family',
    phonetic: '/ˈfæməli/',
    type: 'NOUN',
    meaning: '家庭',
    example: 'I love my family.',
    translation: '我爱我的家庭。',
  },
],
const vocabularyByScene = juniorWords
/** 当前选中的单词回调参数，用于让其他模块与词汇卡联动。 */  
interface ActiveWordPayload {  
  /** 当前选中的单词对象。 */  
  word: Word  
  /** 当前所在的听力场景键。 */  
  scene: keyof typeof vocabularyByScene  
}  

/** 首页中的顶部导航与学习进度。 */  
function TopBar() {  
  return (  
    <header className="flex items-center justify-between gap-5 border-b border-[#e9e8e2] px-6 py-4 sm:px-10">  
      <a href="#home" className="flex items-center gap-2.5 text-[#1e312c]">  
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#1c3c33] text-[#f3d594]">  
          <AudioLines size={19} />  
        </span>  
        <span className="text-[17px] font-bold tracking-tight">  
          fluent<span className="text-[#90a583]">ly</span>  
        </span>  
      </a>  
      <nav className="hidden items-center gap-8 text-[13px] font-medium text-[#777a72] md:flex">  
        <a href="#vocabulary" className="text-[#263c33]">  
          今日学习  
        </a>  
        <a href="#conversation" className="transition hover:text-[#263c33]">  
          情景对话  
        </a>  
        <a href="#practice" className="transition hover:text-[#263c33]">  
          发音练习  
        </a>  
      </nav>  
     <div className="flex items-center gap-3">

  <select
    onChange={(e) => {
      speechVoice = e.target.value
    }}
    className="rounded border px-2 py-1 text-xs"
  >
    <option value="us">🇺🇸 美音</option>
    <option value="uk">🇬🇧 英音</option>
  </select>

  <select
    onChange={(e) => {
      speechRate = parseFloat(e.target.value)
    }}
    className="rounded border px-2 py-1 text-xs"
  >
    <option value="0.85">慢速</option>
    <option value="1.0" selected>标准</option>
    <option value="1.15">IELTS</option>
    <option value="1.3">Native</option>
  </select>

  <div className="hidden items-center gap-1.5 rounded-full bg-[#f4efe2] px-3 py-1.5 text-xs font-semibold text-[#846c38] sm:flex">
    <Flame size={14} /> 7 天连学
  </div>

  <button
    aria-label="查看个人资料"
    className="grid h-9 w-9 place-items-center rounded-full bg-[#e5e9df] text-xs font-bold text-[#415648]"
  >
    L
  </button>

</div>
    </header>  
  )  
}  

/** 学习页面欢迎标题与当日目标。 */  
function getBestVoice(type: 'us' | 'uk' = 'us') {

  const voices =
    window.speechSynthesis.getVoices()

  if(type === 'uk') {

    return (
      voices.find(v =>
        v.name.includes('Google UK English')
      )
      ||
      voices.find(v =>
        v.lang === 'en-GB'
      )
    )

  }

  return (
    voices.find(v =>
      v.name.includes('Google US English')
    )
    ||
    voices.find(v =>
      v.lang === 'en-US'
    )
  )
}
function WelcomeSection() {  
  return (  
    <section className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">  
      <div>  
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[.19em] text-[#8c987e]">  
          TUESDAY, DECEMBER 9  
        </p>  
       <h1 className="text-[27px] font-semibold tracking-[-.04em] text-red-600 sm:text-[34px]">
  🚀 Fluently Junior TEST
</h1>
        <p className="mt-1.5 text-sm text-[#81837b]">每天一点进步，让流利成为习惯。</p>  
      </div>  
      <div className="flex items-center gap-3 rounded-2xl border border-[#ecebe5] bg-white px-4 py-3 sm:min-w-[215px]">  
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#f5f2e9] text-[#9b8555]">  
          <BookOpen size={19} />  
        </div>  
        <div className="flex-1">  
          <div className="flex items-center justify-between gap-4 text-xs">  
            <span className="font-semibold text-[#36463e]">今日学习目标</span>  
            <span className="text-[#8a8c84]">2 / 5</span>  
          </div>  
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#efeee8]">  
            <div className="h-full w-[40%] rounded-full bg-[#8a9b78]" />  
          </div>  
        </div>  
      </div>  
    </section>  
  )  
}  

/** 重点词汇卡片，支持按场景切换词汇与语音朗读，并把当前单词同步给其他模块。 */  
function VocabularyCard({ onWordChange }: { onWordChange?: (payload: ActiveWordPayload) => void }) {  
  const sceneKeys = Object.keys(vocabularyByScene) as (keyof typeof vocabularyByScene)[]  
  const [scene, setScene] = useState<keyof typeof vocabularyByScene>('S3 学术话题')  
  const [index, setIndex] = useState(0)  
  const [showTranslation, setShowTranslation] = useState(true)  
  const [isPlaying, setIsPlaying] = useState(false)  

  const words = vocabularyByScene[scene]  
  const word = words[index]  

  useEffect(() => {  
    // 切换场景时重置到第一个单词，并清除播放状态  
    setIndex(0)  
    setIsPlaying(false)  
  }, [scene])  

  useEffect(() => {  
    // 将当前选中的单词同步给外部（首页）  
    onWordChange?.({ word, scene })  
  }, [word, scene, onWordChange])  

  /** 使用浏览器内置语音朗读当前单词或例句。 */  
 function speak(text: string) {

  if (
    typeof window === 'undefined'
    ||
    !('speechSynthesis' in window)
  ) return

  window.speechSynthesis.cancel()

  const utterance =
    new SpeechSynthesisUtterance(text)

  const voice =
    getBestVoice(
      speechVoice as 'us' | 'uk'
    )

  if(voice){

    utterance.voice = voice

    utterance.lang =
      voice.lang

  }

  utterance.rate =
    speechRate

  utterance.pitch = 1.0

  utterance.onstart =
    () => setIsPlaying(true)

  utterance.onend =
    () => setIsPlaying(false)

  window.speechSynthesis
    .speak(utterance)
}
  {  
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return  
    window.speechSynthesis.cancel()  
    const utterance = new SpeechSynthesisUtterance(text)  
    utterance.lang = 'en-US'  
    utterance.rate = 0.84  
    utterance.onstart = () => setIsPlaying(true)  
    utterance.onend = () => setIsPlaying(false)  
    window.speechSynthesis.speak(utterance)  
  }  

  /** 切换到当前场景中的下一个复习词汇。 */  
  function nextWord() {  
    setIndex((current) => (current + 1) % words.length)  
    setIsPlaying(false)  
  }  

  const currentNumber = String(index + 1).padStart(2, '0')  
  const totalNumber = String(words.length).padStart(2, '0')  

  return (  
    <section  
      id="vocabulary"  
      className="rounded-[22px] border border-[#eae9e2] bg-white p-5 shadow-[0_6px_24px_rgba(39,48,37,.035)] sm:p-7"  
    >  
      <div className="flex items-center justify-between gap-3">  
        <div className="flex flex-col">  
          <div className="flex items-center gap-2 text-[11px] font-bold tracking-[.15em] text-[#8a927f]">  
            <span className="h-1.5 w-1.5 rounded-full bg-[#9da984]" /> TODAY’S VOCABULARY  
          </div>  
          <p className="mt-1 text-[11px] text-[#9a9b93]">按听力场景刷词，贴近真题语境。</p>  
        </div>  
        <div className="flex flex-col items-end gap-1 text-right">  
          <span className="inline-flex items-center rounded-full bg-[#edf2e9] px-3 py-1 text-[10px] font-semibold text-[#5b6f5c]">  
            {scene}  
          </span>  
          <span className="rounded-full bg-[#f5f3ec] px-3 py-1 text-[11px] font-medium text-[#85877e]">  
            词汇 {currentNumber} / {totalNumber}  
          </span>  
        </div>  
      </div>  

      <div className="mt-4 flex flex-wrap gap-2">  
        {sceneKeys.map((key) => (  
          <button  
            key={key}  
            type="button"  
            onClick={() => setScene(key)}  
            className={`rounded-full border px-3 py-1.5 text-[11px] ${  
              scene === key  
                ? 'border-[#26483c] bg-[#26483c] font-semibold text-white'  
                : 'border-[#e1e3da] bg-[#f6f7f2] text-[#677262] hover:bg-[#ecefe6]'  
            }`}  
          >  
            {key}  
          </button>  
        ))}  
      </div>  

      <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-start">  
        <div>  
          <div className="flex flex-wrap items-center gap-3">  
            <h2 className="text-[32px] font-semibold leading-none tracking-[-.045em] text-[#263c33] sm:text-[36px]">  
              {word.word}  
            </h2>  
            <button  
              onClick={() => speak(word.word)}  
              aria-label="听单词发音"  
              className="grid h-9 w-9 place-items-center rounded-full bg-[#eff2eb] text-[#536b56] transition hover:bg-[#e2e9dc]"  
            >  
              <Volume2 size={17} />  
            </button>  
            <span className="text-sm text-[#9a9b93]">{word.phonetic}</span>  
          </div>  
          <div className="mt-3 flex items-center gap-2">  
            <span className="rounded bg-[#f5f3ed] px-2 py-1 text-[9px] font-bold tracking-[.12em] text-[#9a8053]">  
              {word.type}  
            </span>  
            <span className="text-sm font-medium text-[#596459]">{word.meaning}</span>  
          </div>  
        </div>  
        <button  
          onClick={() => setShowTranslation((value) => !value)}  
          className="flex items-center gap-1.5 self-start text-xs text-[#888b82] transition hover:text-[#35493b]"  
        >  
          <CircleHelp size={14} /> {showTranslation ? '隐藏翻译' : '显示翻译'}  
        </button>  
      </div>  

      <div className="mt-6 rounded-2xl bg-[#f7f7f2] px-4 py-4 sm:px-5">  
        <p className="text-sm leading-relaxed text-[#405247]">“{word.example}”</p>  
        {showTranslation && (  
          <p className="mt-1.5 text-xs text-[#96978e]">{word.translation}</p>  
        )}  
      </div>  

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">  
        <div className="flex items-center gap-1.5 text-[11px] text-[#96978e]">  
          <Headphones size={14} /> 美式发音 · 跟读练习  
        </div>  
        <div className="flex gap-2">  
          <button  
            onClick={() => speak(word.example)}  
            className="flex items-center gap-2 rounded-xl border border-[#e8e8e1] px-3.5 py-2.5 text-xs font-semibold text-[#526153] transition hover:bg-[#f8f8f4]"  
          >  
            <Play size={14} fill="currentColor" /> 跟读例句  
          </button>  
          <button  
            onClick={nextWord}  
            className="flex items-center gap-2 rounded-xl bg-[#26483c] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1c392f]"  
          >  
            认识 <ArrowRight size={14} />  
          </button>  
        </div>  
      </div>  

      {isPlaying && (  
        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#829170]">  
          <AudioLines size={13} /> 正在朗读…  
        </p>  
      )}  
    </section>  
  )  
}  

/**  
 * 场景对话练习卡片：围绕当前词汇进行多轮口语练习。  
 *  
 * 新增：  
 * - 支持浏览器语音识别，将口语转成文字填入输入框；  
 * - 在 Edge / Chrome 等支持 Web Speech API 的浏览器上，可实现「说一句 → 识别成文字 → 点发送」的交互。  
 */  
function ConversationCard({ activeWord }: { activeWord?: Word | null }) {  
  const [playingLine, setPlayingLine] = useState(false)  
  /** 当前对话中的所有消息（AI 与用户）。 */  
  const [messages, setMessages] = useState<ConversationMessage[]>([])  
  /** 文本输入框草稿。 */  
  const [draft, setDraft] = useState('')  
  /** 用户已经回答了多少轮，用于简单控制 AI 回复节奏。 */  
  const [turnCount, setTurnCount] = useState(0)  
  /** 是否正在使用语音识别进行输入。 */  
  const [listening, setListening] = useState(false)  
  /** 是否检测到当前浏览器支持语音识别。 */  
  const [speechSupported, setSpeechSupported] = useState<boolean | null>(null)  
  /** 与语音识别相关的错误或提示信息。 */  
  const [speechHint, setSpeechHint] = useState<string | null>(null)  
  /** 语音识别实例引用，避免重复创建。 */  
  const recognitionRef = useRef<any | null>(null)  

  /** 当前话题与提示，根据是否有选中单词动态变化。 */  
  const topicTitle = activeWord ? `围绕 “${activeWord.word}” 说一段话` : '谈谈一个环保的选择'  
  const topicSubtitle = activeWord  
    ? `Try to describe a real situation where you would naturally use the word "${activeWord.word}".`  
    : 'Describe a positive change you have made to your lifestyle.'  

  const questionEnglish = activeWord  
    ? `Can you use the word "${activeWord.word}" in a sentence about your life?`  
    : 'What sustainable habits have you adopted recently?'  

  const practiceHint = activeWord ? `练习重点：${activeWord.word}` : '练习重点：sustainable · make a difference'  

  /** 初始化浏览器语音识别（若可用）。 */  
  useEffect(() => {  
    if (typeof window === 'undefined') return  
    const SpeechRecognitionClass =  
      // 不同浏览器前缀不同，这里使用 any 规避类型限制。  
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition  

    if (!SpeechRecognitionClass) {  
      setSpeechSupported(false)  
      return  
    }  

    const recognition = new SpeechRecognitionClass()  
    recognition.lang = 'en-US'  
    recognition.interimResults = false  
    recognition.maxAlternatives = 1  

    recognition.onresult = (event: any) => {  
      const transcript = Array.from(event.results)  
        .map((result: any) => result[0]?.transcript ?? '')  
        .join(' ')  
        .trim()  
      if (!transcript) return  
      // 将识别结果追加到当前输入框，方便用户再手动修正。  
      setDraft((previous) => (previous ? `${previous} ${transcript}` : transcript))  
    }  

    recognition.onerror = () => {  
      setListening(false)  
      setSpeechHint('语音识别发生错误，请稍后再试或改用键盘输入。')  
    }  

    recognition.onend = () => {  
      // 自然结束或被 stop()，统一视为停止监听。  
      setListening(false)  
    }  

    recognitionRef.current = recognition  
    setSpeechSupported(true)  

    return () => {  
      try {  
        recognition.stop()  
      } catch {  
        // 某些浏览器在未 start 时调用 stop 会抛错，忽略即可。  
      }  
      recognitionRef.current = null  
    }  
  }, [])  

  /** 开关语音输入，将用户语音转成文字填入输入框。 */  
  function toggleSpeechInput() {  
    if (!recognitionRef.current) {  
      setSpeechSupported(false)  
      setSpeechHint('当前浏览器不支持语音识别，请继续使用键盘输入。')  
      return  
    }  

    if (listening) {  
      // 正在识别时再次点击，主动停止。  
      try {  
        recognitionRef.current.stop()  
      } catch {  
        // 忽略 stop 抛出的轻微错误。  
      }  
      setListening(false)  
      return  
    }  

    // 新一轮语音输入开始前清空上一次的错误提示。  
    setSpeechHint(null)  
    try {  
      recognitionRef.current.start()  
      setListening(true)  
    } catch {  
      // 一些浏览器不允许短时间内频繁 start，这里给出友好提示。  
      setListening(false)  
      setSpeechHint('语音识别启动过于频繁，请稍等几秒再试一次。')  
    }  
  }  

  /** 根据轮次生成一个简单的「AI」回复（本地规则模板版）。 */  
  function buildAiReply(nextTurn: number): string {  
    if (activeWord) {  
      const w = activeWord.word  
      if (nextTurn === 1) {  
        return `Great start! Now explain why the word "${w}" is important in your story, and add one more detail.`  
      }  
      if (nextTurn === 2) {  
        return `Nice. Can you talk about a past experience where "${w}" played a key role? Try to use past tense.`  
      }  
      if (nextTurn === 3) {  
        return `Good job. Imagine an IELTS Part 2 topic where "${w}" would be useful. Give one example sentence.`  
      }  
      return `Keep going! You can continue your story or change the situation, but try to use "${w}" naturally at least once.`  
    }  

    // 没有关联词汇时的通用环保话题回复  
    if (nextTurn === 1) {  
      return 'That sounds like a meaningful change. How has this habit affected your daily routine?'  
    }  
    if (nextTurn === 2) {  
      return 'Great. Can you describe one challenge you faced when starting this habit, and how you solved it?'  
    }  
    if (nextTurn === 3) {  
      return 'Nice work. Now explain how this habit could help other people or the environment in the long term.'  
    }  
    return 'You are doing well. Feel free to keep talking, or pick another small habit and compare it with the first one.'  
  }  

  /** 朗读任意一句英文，提供语音示范。 */  
 function readLine(text: string) {

  window.speechSynthesis.cancel()

  const u =
    new SpeechSynthesisUtterance(text)

  const voice =
    getBestVoice(
      speechVoice as 'us' | 'uk'
    )

  if(voice){

    u.voice = voice

    u.lang =
      voice.lang

  }

  u.rate =
    speechRate

  u.onstart =
    () => setPlayingLine(true)

  u.onend =
    () => setPlayingLine(false)

  window.speechSynthesis
    .speak(u)
} {  
    if (!('speechSynthesis' in window)) return  
    window.speechSynthesis.cancel()  
    const utterance = new SpeechSynthesisUtterance(text)  
    utterance.lang = 'en-US'  
    utterance.rate = 0.9  
    utterance.onstart = () => setPlayingLine(true)  
    utterance.onend = () => setPlayingLine(false)  
    window.speechSynthesis.speak(utterance)  
  }  

  /** 重置对话，用当前话题的首个 AI 提问开启新一轮。 */  
  function resetConversation() {  
    setMessages([  
      {  
        id: Date.now(),  
        role: 'ai',  
        text: questionEnglish,  
      },  
    ])  
    setDraft('')  
    setTurnCount(0)  
    setPlayingLine(false)  
  }  

  useEffect(() => {  
    // 选中单词或话题变化时，自动重开一轮对话  
    resetConversation()  
    // eslint-disable-next-line react-hooks/exhaustive-deps  
  }, [questionEnglish])  

  /** 发送当前输入，并生成下一条 AI 回复。 */  
  function handleSend() {  
    const trimmed = draft.trim()  
    if (!trimmed) return  

    const userMsg: ConversationMessage = {  
      id: Date.now(),  
      role: 'user',  
      text: trimmed,  
    }  
    const nextTurn = turnCount + 1  
    const aiReply = buildAiReply(nextTurn)  
    const aiMsg: ConversationMessage = {  
      id: Date.now() + 1,  
      role: 'ai',  
      text: aiReply,  
    }  

    setMessages((prev) => [...prev, userMsg, aiMsg])  
    setDraft('')  
    setTurnCount(nextTurn)  
  }  

  return (  
    <section  
      id="conversation"  
      className="rounded-[22px] border border-[#eae9e2] bg-white p-5 shadow-[0_6px_24px_rgba(39,48,37,.035)] sm:p-6"  
    >  
      <div className="flex items-center justify-between">  
        <div className="flex items-center gap-2 text-[11px] font-bold tracking-[.13em] text-[#8a927f]">  
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#f1f1e9] text-[#788767]">  
            <AudioLines size={15} />  
          </span>{' '}  
          REAL-LIFE SPEAKING  
        </div>  
        <span className="rounded-full bg-[#edf2e9] px-2.5 py-1 text-[10px] font-semibold text-[#728361]">  
          PART 2  
        </span>  
      </div>  

      <h2 className="mt-4 text-lg font-semibold tracking-tight text-[#2d4035]">  
        {topicTitle}  
      </h2>  
      <p className="mt-1 text-xs text-[#92938b]">{topicSubtitle}</p>  

      <div className="mt-5 max-h-[260px] space-y-2 overflow-y-auto pr-1">  
        {messages.map((message) =>  
          message.role === 'ai' ? (  
            <div key={message.id} className="flex gap-3">  
              <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e9eee5] text-[10px] font-bold text-[#5c705b]">  
                AI  
              </div>  
              <div className="flex-1 rounded-2xl rounded-tl-sm bg-[#f5f6f1] px-3.5 py-3">  
                <p className="text-xs leading-relaxed text-[#46564a]">{message.text}</p>  
                <button  
                  type="button"  
                  onClick={() => readLine(message.text)}  
                  className="mt-2 inline-flex items-center gap-1 text-[10px] text-[#849177] hover:text-[#455b46]"  
                >  
                  <Volume2 size={12} /> 听这句发音  
                </button>  
              </div>  
            </div>  
          ) : (  
            <div key={message.id} className="flex justify-end">  
              <div className="max-w-[75%] rounded-2xl rounded-tr-sm bg-[#dfe9dd] px-3.5 py-2.5 text-xs leading-relaxed text-[#354638]">  
                {message.text}  
              </div>  
            </div>  
          ),  
        )}  
      </div>  

      <div className="mt-4 border-t border-[#f0efe9] pt-3">  
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">  
          <textarea  
            rows={2}  
            value={draft}  
            onChange={(event) => setDraft(event.target.value)}  
            className="w-full flex-1 resize-none rounded-xl border border-[#e4e5dd] bg-[#fafbf7] px-3 py-2 text-xs text-[#39493d] outline-none focus:border-[#7f9273]"  
            placeholder={  
              activeWord  
                ? `尝试用 “${activeWord.word}” 说 2–3 句完整的话（也可以点击右侧麦克风语音输入）。`  
                : '用 2–3 句英文回答上面的问题，或点击右侧麦克风语音输入。'  
            }  
          />  
          <div className="mt-1 flex shrink-0 items-end gap-2 sm:mt-0">  
            <button  
              type="button"  
              onClick={toggleSpeechInput}  
              className={`inline-flex items-center justify-center rounded-xl border px-3 py-2 text-xs font-semibold transition ${  
                listening  
                  ? 'border-[#dfb66b] bg-[#f7e0a4] text-[#3b402f]'  
                  : 'border-[#dfe5d8] bg-[#f6f7f2] text-[#4a5c4c] hover:bg-[#edf0e8]'  
              }`}  
            >  
              <Mic size={13} className="mr-1" />  
              {listening ? '正在语音输入…' : '语音输入'}  
            </button>  
            <button  
              type="button"  
              onClick={handleSend}  
              className="inline-flex items-center justify-center rounded-xl bg-[#26483c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1c392f]"  
            >  
              发送  
              <ArrowRight size={13} className="ml-1" />  
            </button>  
          </div>  
        </div>  
        <div className="mt-2 flex flex-col gap-1 text-[10px] text-[#9b9c94] sm:flex-row sm:items-center sm:justify-between">  
          <span>  
            {listening  
              ? '正在语音听写中，请清晰、自然地说 1–2 句英文。'  
              : playingLine  
              ? '正在播放 AI 示范发音…'  
              : practiceHint}  
          </span>  
          <div className="flex items-center justify-between gap-2 sm:justify-end">  
            {speechSupported === false && (  
              <span className="text-[10px] text-[#c07a3c]">  
                当前浏览器不支持语音识别，可在 Edge / Chrome 桌面或安卓端体验语音输入。  
              </span>  
            )}  
            {speechHint && speechSupported !== false && (  
              <span className="text-[10px] text-[#c07a3c]">{speechHint}</span>  
            )}  
            <button  
              type="button"  
              onClick={resetConversation}  
              className="ml-auto text-xs font-semibold text-[#47604d] hover:text-[#243e31]"  
            >  
              重置对话  
            </button>  
          </div>  
        </div>  
      </div>  
    </section>  
  )  
}  

/**  
 * 发音跟读区，提供浏览器录音能力与多句跟读及纠音示例。  
 * 会根据当前在词汇卡中选中的单词，动态把该单词的例句作为第一句跟读内容，  
 * 并允许你在本地回放刚才的录音，做自我纠音。  
 */  
function PronunciationCard({ activeWord }: { activeWord?: Word | null }) {  
  const [recording, setRecording] = useState(false)  
  const [notice, setNotice] = useState('')  
  const [recorder, setRecorder] = useState<MediaRecorder | null>(null)  
  const [currentIndex, setCurrentIndex] = useState(0)  
  const [hasRecorded, setHasRecorded] = useState(false)  
  /** 当前这次录音生成的可回放地址。 */  
  const [audioUrl, setAudioUrl] = useState<string | null>(null)  
  /** 暂存本次录音的音频数据块。 */  
  const chunksRef = useRef<BlobPart[]>([])  

  /** 固定示例句集合，每句包含重点词与纠音提示。 */  
  const baseSentences = [  
    {  
      text: 'We need to find more sustainable ways to travel.',  
      focus: 'sustainable',  
      phonetic: '/səˈsteɪnəbəl/',  
      tip: '注意 sustainable 的重音在第二音节 /steɪ/，结尾的 -able 弱读为 /əbəl/。',  
    },  
    {  
      text: 'This change has had a significant impact on my daily routine.',  
      focus: 'significant',  
      phonetic: '/sɪɡˈnɪfɪkənt/',  
      tip: 'significant 的重音在第二音节 /ˈnɪ/，中间的 g 几乎不发 /g/ 的爆破音。',  
    },  
    {  
      text: 'Travelling alone gave me a new perspective on life.',  
      focus: 'perspective',  
      phonetic: '/pərˈspektɪv/',  
      tip: 'perspective 中 per- 要弱读 /pər/，重音在第二音节 /ˈspek/。',  
    },  
  ]  

  /** 若有当前选中单词，则优先用它的例句作为第一句。 */  
  const dynamicSentence =  
    activeWord != null  
      ? {  
          text: activeWord.example,  
          focus: activeWord.word,  
          phonetic: activeWord.phonetic,  
          tip: `跟读这句例句，特别注意单词 “${activeWord.word}” 的重音与连读。`,  
        }  
      : null  

  const sentences = dynamicSentence ? [dynamicSentence, ...baseSentences] : baseSentences  

  const current = sentences[currentIndex]  
  const isFirst = currentIndex === 0  
  const isLast = currentIndex === sentences.length - 1  

  useEffect(() => {  
    // 当切换到新的词汇时，重置到第一句，并清理上一次录音  
    setCurrentIndex(0)  
    setRecording(false)  
    setNotice('')  
    setHasRecorded(false)  
    setAudioUrl((prev) => {  
      if (prev) URL.revokeObjectURL(prev)  
      return null  
    })  
  }, [activeWord])  

  useEffect(() => {  
    // 组件卸载时释放录音 URL  
    return () => {  
      if (audioUrl) {  
        URL.revokeObjectURL(audioUrl)  
      }  
    }  
  }, [audioUrl])  

  /** 开始或结束一次录音，并在结束时生成可回放音频。 */  
  async function toggleRecording() {  
    if (recording && recorder) {  
      recorder.stop()  
      setRecording(false)  
      setHasRecorded(true)  
      setNotice(`录音已完成。示例纠音：${current.tip}`)  
      return  
    }  

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {  
      setNotice('当前浏览器不支持录音，请尝试使用最新版 Chrome。')  
      return  
    }  

    try {  
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })  
      const mediaRecorder = new MediaRecorder(stream)  

      chunksRef.current = []  
      mediaRecorder.ondataavailable = (event: BlobEvent) => {  
        if (event.data && event.data.size > 0) {  
          chunksRef.current.push(event.data)  
        }  
      }  

      mediaRecorder.onstop = () => {  
        // 关闭麦克风流  
        stream.getTracks().forEach((track) => track.stop())  
        if (chunksRef.current.length > 0) {  
          const blob = new Blob(chunksRef.current, { type: 'audio/webm' })  
          const url = URL.createObjectURL(blob)  
          setAudioUrl((previous) => {  
            if (previous) URL.revokeObjectURL(previous)  
            return url  
          })  
        }  
      }  

      mediaRecorder.start()  
      setRecorder(mediaRecorder)  
      setRecording(true)  
      setHasRecorded(false)  
      setNotice('正在录音，请跟读下方句子…')  
    } catch {  
      setNotice('无法访问麦克风，请检查浏览器的麦克风权限。')  
    }  
  }  

  /** 播放当前这次录音，帮助自我检查发音。 */  
  function playRecording() {  
    if (!audioUrl) return  
    const audio = new Audio(audioUrl)  
    void audio.play()  
  }  

  /** 朗读当前示例句，提供标准发音参考。 */  
 function speakCurrentSentence() {

  window.speechSynthesis.cancel()

  const u =
    new SpeechSynthesisUtterance(
      current.text
    )

  const voice =
    getBestVoice(
      speechVoice as 'us' | 'uk'
    )

  if(voice){

    u.voice = voice

    u.lang =
      voice.lang

  }

  u.rate =
    speechRate

  window.speechSynthesis
    .speak(u)
} {  
    const utterance = new SpeechSynthesisUtterance(current.text)  
    utterance.lang = 'en-US'  
    window.speechSynthesis?.speak(utterance)  
  }  

  /** 切换到指定索引的句子，并重置提示及录音状态。 */  
  function goToSentence(index: number) {  
    setCurrentIndex(index)  
    setRecording(false)  
    setNotice('')  
    setHasRecorded(false)  
  }  

  return (  
    <section  
      id="practice"  
      className="rounded-[22px] border border-[#eae9e2] bg-[#29463b] p-5 text-white shadow-[0_8px_25px_rgba(30,55,43,.1)] sm:p-6"  
    >  
      <div className="flex items-center justify-between">  
        <div className="flex items-center gap-2 text-[11px] font-bold tracking-[.14em] text-[#c1cbb8]">  
          <Mic size={15} /> PRONUNCIATION STUDIO  
        </div>  
        <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] text-[#d1d9ca]">  
          跟读练习  
        </span>  
      </div>  

      <h2 className="mt-5 text-lg font-semibold">让每个音节都更清晰</h2>  
      <p className="mt-1 text-xs text-[#c2cec1]">  
        按顺序跟读每一句，也可以返回前面重复练习。  
      </p>  

      <div className="mt-5 rounded-2xl bg-white/10 px-4 py-3.5">  
        <p className="text-sm leading-relaxed text-white">“{current.text}”</p>  
        <p className="mt-1.5 text-[11px] text-[#c3cfbf]">  
          重点词：  
          <span className="font-semibold text-[#f0d28e]">{current.focus}</span>{' '}  
          {current.phonetic}  
        </p>  
      </div>  

      <div className="mt-4 flex gap-2">  
        <button  
          onClick={speakCurrentSentence}  
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"  
        >  
          <Volume2 size={14} /> 听标准发音  
        </button>  
        <button  
          onClick={toggleRecording}  
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${  
            recording  
              ? 'bg-[#dfb66b] text-[#26382f]'  
              : 'bg-[#e8c980] text-[#2b3b30] hover:bg-[#f0d692]'  
          }`}  
        >  
          {recording ? (  
            <>  
              <Pause size={14} /> 结束录音  
            </>  
          ) : (  
            <>  
              <Mic size={14} /> 开始跟读  
            </>  
          )}  
        </button>  
      </div>  

      {notice && (  
        <p  
          aria-live="polite"  
          className="mt-3 rounded-xl bg-white/10 px-3 py-2 text-[11px] leading-relaxed text-[#e7eadf]"  
        >  
          {notice}  
        </p>  
      )}  

      {audioUrl && (  
        <div className="mt-2 flex items-center gap-2 text-[11px] text-[#c2cec1]">  
          <button  
            type="button"  
            onClick={playRecording}  
            className="rounded-full border border-white/25 px-3 py-1.5 text-[11px] hover:bg-white/10"  
          >  
            回放我的跟读  
          </button>  
          <span>听一遍自己的发音，再对照上方提示做微调。</span>  
        </div>  
      )}  

      <div className="mt-3 flex items-center justify-between text-[11px] text-[#c2cec1]">  
        <span>  
          句子 {currentIndex + 1} / {sentences.length}  
          {hasRecorded ? ' · 已完成跟读，可再次练习或切换下一句' : ''}  
        </span>  
        <div className="flex gap-2">  
          <button  
            type="button"  
            disabled={isFirst}  
            onClick={() => !isFirst && goToSentence(currentIndex - 1)}  
            className={`rounded-full border border-white/20 px-2.5 py-1.5 text-[10px] ${  
              isFirst ? 'cursor-not-allowed opacity-40' : 'hover:bg-white/10'  
            }`}  
          >  
            <ArrowLeft size={11} className="inline-block" /> 上一句  
          </button>  
          <button  
            type="button"  
            disabled={isLast}  
            onClick={() => !isLast && goToSentence(currentIndex + 1)}  
            className={`rounded-full border border-white/20 px-2.5 py-1.5 text-[10px] ${  
              isLast ? 'cursor-not-allowed opacity-40' : 'hover:bg-white/10'  
            }`}  
          >  
            下一句 <ArrowRight size={11} className="inline-block" />  
          </button>  
        </div>  
      </div>  

      <p className="mt-3 text-[10px] leading-relaxed text-[#b8c5b6]">  
        发音识别与自动纠错需连接语音分析服务；当前提供录音入口、本地回放、标准发音参考和重点发音提示。  
      </p>  
    </section>  
  )  
}  

/** 页面右侧的学习进度摘要。 */  
function ProgressCard() {  
  return (  
    <section className="rounded-[22px] border border-[#eae9e2] bg-white p-5">  
      <div className="flex items-center justify-between">  
        <h2 className="text-sm font-semibold text-[#304338]">本周学习</h2>  
        <button aria-label="查看周学习详情" className="text-[#96988f]">  
          <ArrowDown size={15} />  
        </button>  
      </div>  
      <div className="mt-5 flex items-end justify-between gap-1.5">  
        {[  
          { day: '一', height: 42 },  
          { day: '二', height: 65 },  
          { day: '三', height: 35 },  
          { day: '四', height: 78 },  
          { day: '五', height: 50 },  
          { day: '六', height: 25 },  
          { day: '日', height: 17 },  
        ].map((item, index) => (  
          <div key={item.day} className="flex flex-1 flex-col items-center gap-2">  
            <div className="flex h-[70px] items-end">  
              <div  
                className={`w-5 rounded-full ${  
                  index === 1 ? 'bg-[#829475]' : 'bg-[#e8ebe3]'  
                }`}  
                style={{ height: `${item.height}%` }}  
              />  
            </div>  
            <span  
              className={`text-[10px] ${  
                index === 1 ? 'font-bold text-[#596e54]' : 'text-[#a2a39c]'  
              }`}  
            >  
              {item.day}  
            </span>  
          </div>  
        ))}  
      </div>  
      <div className="mt-4 flex items-center justify-between border-t border-[#f0efe9] pt-3 text-[11px]">  
        <span className="text-[#92948b]">本周累计学习</span>  
        <span className="font-semibold text-[#526653]">2.4 小时</span>  
      </div>  
    </section>  
  )  
}  

/** 学习提示与剩余复习数量。 */  
function ReviewNote() {  
  return (  
    <div className="flex items-start gap-3 rounded-2xl border border-[#eee9da] bg-[#f8f5ec] p-4">  
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#eee8d8] text-[#a18753]">  
        <Sparkles size={15} />  
      </span>  
      <div>  
        <p className="text-xs font-semibold text-[#64583d]">间隔复习正合适</p>  
        <p className="mt-1 text-[11px] leading-relaxed text-[#89816e]">  
          还有 8 个词汇即将进入复习时间，花几分钟巩固记忆吧。  
        </p>  
      </div>  
    </div>  
  )  
}  

/** 雅思学习工作台主页面。 */  
const vocabularyByScene = juniorWords
export default function HomePage() {

  const [activeWordPayload, setActiveWordPayload] =
    useState<ActiveWordPayload | null>(null)

  const [course, setCourse] =
    useState<'junior' | 'senior' | 'ielts'>('junior')

  return (
  const [activeWordPayload, setActiveWordPayload] = useState<ActiveWordPayload | null>(null)  

  return (  
    <main className="min-h-screen bg-[#f8f8f4] font-sans text-[#27382f]">  
      <TopBar />  
      <div className="mx-auto max-w-[1100px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">  
        <WelcomeSection />  
        <div className="mb-6 flex flex-wrap gap-2">

  <button
    onClick={() => setCourse('junior')}
    className={`rounded-xl px-4 py-2 text-sm font-semibold ${
      course === 'junior'
        ? 'bg-blue-600 text-white'
        : 'bg-white border'
    }`}
  >
    📘 初中英语
  </button>

  <button
    onClick={() => setCourse('senior')}
    className={`rounded-xl px-4 py-2 text-sm font-semibold ${
      course === 'senior'
        ? 'bg-green-600 text-white'
        : 'bg-white border'
    }`}
  >
    📗 高中英语
  </button>

  <button
    onClick={() => setCourse('ielts')}
    className={`rounded-xl px-4 py-2 text-sm font-semibold ${
      course === 'ielts'
        ? 'bg-purple-600 text-white'
        : 'bg-white border'
    }`}
  >
    📙 IELTS
  </button>

</div>
        <div className="grid items-start gap-5 lg:grid-cols-[1.55fr_1fr]">  
          <div className="space-y-5">  
            <VocabularyCard onWordChange={setActiveWordPayload} />  
            <PronunciationCard activeWord={activeWordPayload?.word} />  
          </div>  
          <div className="space-y-5">  
            <ConversationCard activeWord={activeWordPayload?.word} />  
            <ProgressCard />  
            <ReviewNote />  
          </div>  
        </div>  
        <footer className="mt-9 flex flex-wrap items-center justify-between gap-2 border-t border-[#e9e8e2] pt-5 text-[10px] text-[#a1a299]">  
          <span>每天 10 分钟，让英语自然发生。</span>  
          <span className="flex items-center gap-1">  
            <Clock3 size={12} /> 记得保持你的学习节奏  
          </span>  
        </footer>  
      </div>  
    </main>  
  )  
}  
