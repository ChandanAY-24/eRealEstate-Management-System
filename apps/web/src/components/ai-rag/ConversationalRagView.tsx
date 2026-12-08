import { Bot, Send, ShieldCheck, Sparkles } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import {
  NeuBadge,
  NeuButton,
  NeuCard,
  NeuDotWaves,
  NeuInput,
} from '@/components/ui/NeuPrimitives'
import {
  fetchRagAnswerFromFastApi,
  type CopilotRole,
  type RagCitation,
} from '@/repositories/ragAssistantRepository'
import { usePropertyStore } from '@/stores/usePropertyStore'

interface ChatTurn {
  id: string
  sender: 'user' | 'assistant'
  text: string
  citations?: RagCitation[]
}

const SUGGESTED_PROMPTS = [
  'Show 3 BHK options in Bengaluru',
  'What are the DPDP Act 2023 consent rules?',
  'Explain RERA Act 2016 listing compliance',
  'Show properties in Mumbai under 5 Cr',
]

export function ConversationalRagView() {
  const { properties } = usePropertyStore()
  const [mode, setMode] = useState<CopilotRole>('Customer')
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [turns, setTurns] = useState<ChatTurn[]>([
    {
      id: 'TURN-INIT',
      sender: 'assistant',
      text: 'Hello! I am your grounded eRealEstateMS RAG Copilot. Ask about live Active listings by city/BHK, or RERA 2016 / DPDP Act 2023 / GST policies.',
    },
  ])

  const sendQuery = async (queryText: string) => {
    const trimmed = queryText.trim()
    if (!trimmed) return

    const userTurn: ChatTurn = {
      id: `U-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    }
    setTurns((prev) => [...prev, userTurn])
    setInput('')
    setThinking(true)

    const answer = await fetchRagAnswerFromFastApi(
      'ORG-BLR-01',
      trimmed,
      properties,
      mode,
    )
    setTurns((prev) => [
      ...prev,
      {
        id: `A-${Date.now()}`,
        sender: 'assistant',
        text: answer.text,
        citations: answer.citations,
      },
    ])
    setThinking(false)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    void sendQuery(input)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <NeuBadge tone="teal">FEAT-016 · Conversational AI &amp; RAG</NeuBadge>
          <h2 className="font-display text-xl sm:text-2xl font-bold">
            Grounded Customer, Agent &amp; Admin Copilot
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Answers strictly from live Active inventory and verified RERA/DPDP
            policies with source citations.
          </p>
        </div>

        <div className="neu-inset inline-flex rounded-xl p-1 gap-1">
          {(['Customer', 'Agent', 'Admin'] as CopilotRole[]).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setMode(role)}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-all cursor-pointer ${
                mode === role
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] shadow-[var(--shadow-sm)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <NeuCard className="neu-glow-border space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary)]">
            <ShieldCheck className="h-4 w-4" />
            NIST AI RMF · Zero Hallucination Guard Active
          </span>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendQuery(prompt)}
                className="neu-btn rounded-lg px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] cursor-pointer"
              >
                <Sparkles className="inline h-3 w-3 mr-1 text-[var(--accent-primary)]" />
                {prompt}
              </button>
            ))}
          </div>
        </div>

        <div className="neu-inset rounded-2xl p-4 space-y-3 max-h-[360px] overflow-y-auto">
          {turns.map((turn) => (
            <div
              key={turn.id}
              className={`rounded-xl p-3 text-xs sm:text-sm space-y-2 ${
                turn.sender === 'user'
                  ? 'bg-[var(--accent-primary)]/12 ml-auto max-w-xl'
                  : 'neu-sm max-w-2xl'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--text-muted)]">
                {turn.sender === 'assistant' && (
                  <Bot className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                )}
                <span>{turn.sender === 'user' ? 'You' : `${mode} Copilot`}</span>
              </div>
              <p className="whitespace-pre-line text-[var(--text-primary)] leading-relaxed">
                {turn.text}
              </p>
              {turn.citations && turn.citations.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {turn.citations.map((c) => (
                    <NeuBadge
                      key={c.id}
                      tone={c.sourceType === 'Property' ? 'teal' : 'amber'}
                    >
                      {c.sourceType}: {c.label}
                    </NeuBadge>
                  ))}
                </div>
              )}
            </div>
          ))}
          {thinking && (
            <div className="neu-sm rounded-xl p-3 max-w-xs flex items-center gap-2 text-xs text-[var(--text-secondary)]">
              <NeuDotWaves label="Retrieving grounded sources" />
              <span>Checking verified inventory &amp; policy...</span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <NeuInput
            aria-label="Ask the grounded real estate assistant"
            placeholder={`Ask ${mode} Copilot (e.g., "Show 3 BHK in Bengaluru" or "DPDP rules")...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <NeuButton type="submit" variant="primary" disabled={thinking}>
            <Send className="h-4 w-4" />
            Ask
          </NeuButton>
        </form>
      </NeuCard>
    </div>
  )
}
