import React, { useState, useRef, useEffect, useMemo } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const INITIAL_MESSAGES = [
  {
    from: 'bot',
    text: "Hey, I'm your NeuroAudit assistant. Ask me things like:\n\n- \"Show me high-risk actions\"\n- \"What needs human review?\"\n- \"Simulate the refund policy\"\n- \"Take me to the agents list\"",
  },
]

const FLOWS = {
  tighten_refunds: {
    id: 'tighten_refunds',
    label: 'Tighten refund policy',
    steps: [
      {
        id: 'policies',
        message:
          "Okay, let's tighten your refund policy together.\n\nStep 1/3 – I'll open the *Policy builder* so you can see the current refund guardrail.",
        navigateTo: '/policies',
        delay: 0,
      },
      {
        id: 'simulation',
        message:
          'Step 2/3 – now let’s *simulate* the impact of a stricter refund threshold in the Simulator.',
        navigateTo: '/simulation',
        delay: 1600,
      },
      {
        id: 'sliders',
        message: [
          'Step 3/3 – on this Simulation page:',
          '',
          '• Lower the refund threshold (e.g. from $800 → $500)',
          '• Increase block aggression slightly',
          '',
          'Watch the tiles and risk bar update – that’s the before/after story your ops and risk teams care about.',
        ].join('\n'),
        navigateTo: null,
        delay: 3200,
      },
    ],
  },
}

const BASE_MACROS = [
  {
    id: 'review_high_risk',
    label: 'Review high-risk today',
    hint: 'Jump to Activity Log and focus on risky events.',
    intent: 'high_risk',
  },
  {
    id: 'work_approvals',
    label: 'Work my approvals',
    hint: 'Go straight into the approvals queue.',
    intent: 'approvals',
  },
  {
    id: 'tighten_refunds',
    label: 'Tighten refund policy (guided)',
    hint: 'Multi-step: Policies → Simulation.',
    intent: 'flow_tighten_refunds',
  },
  {
    id: 'agent_health',
    label: 'Agent health snapshot',
    hint: 'Quick synthetic status summary.',
    intent: 'status',
  },
]

function pageMacros(pathname) {
  const extras = []
  if (pathname.startsWith('/dashboard')) {
    extras.push({
      id: 'dashboard_exceptions',
      label: "Work today's exceptions",
      intent: 'approvals',
    })
  }
  if (pathname.startsWith('/activity')) {
    extras.push({
      id: 'activity_critical',
      label: 'Show only critical events',
      intent: 'explain_filters_activity',
    })
  }
  if (pathname.startsWith('/simulation')) {
    extras.push({
      id: 'simulation_refunds',
      label: 'Simulate refund policy',
      intent: 'simulation_refunds',
    })
  }
  if (pathname.startsWith('/agents')) {
    extras.push({
      id: 'agents_risky',
      label: 'Which agents are riskiest?',
      intent: 'agents_risky',
    })
  }
  return extras
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [currentFlow, setCurrentFlow] = useState(null)
  const bottomRef = useRef(null)
  const flowTimeoutsRef = useRef([])
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, open])

  useEffect(() => {
    return () => {
      flowTimeoutsRef.current.forEach((t) => clearTimeout(t))
    }
  }, [])

  const addMessage = (from, text) => {
    setMessages((prev) => [...prev, { from, text }])
  }

  const schedule = (fn, delay) => {
    const id = setTimeout(fn, delay)
    flowTimeoutsRef.current.push(id)
  }

  const startFlow = (flowId) => {
    const flow = FLOWS[flowId]
    if (!flow) return

    flowTimeoutsRef.current.forEach((t) => clearTimeout(t))
    flowTimeoutsRef.current = []

    const total = flow.steps.length
    setCurrentFlow({ id: flow.id, stepIndex: 1, total })

    flow.steps.forEach((step, index) => {
      schedule(() => {
        setCurrentFlow({ id: flow.id, stepIndex: index + 1, total })
        addMessage('bot', step.message)
        if (step.navigateTo) {
          navigate(step.navigateTo)
        }
        if (index === total - 1) {
          schedule(() => setCurrentFlow(null), 4000)
        }
      }, step.delay)
    })
  }

  const handleIntent = (normalized) => {
    if (
      normalized.includes('tighten refund') ||
      normalized.includes('tighten policy') ||
      normalized.includes('refund policy')
    ) {
      startFlow('tighten_refunds')
      return
    }

    if (
      normalized.includes('high-risk') ||
      normalized.includes('high risk') ||
      normalized.includes('activity')
    ) {
      addMessage(
        'bot',
        "Opening the *Activity log* to review high-risk events. In a real deployment I'd pre-apply filters; here I'm taking you to the Activity page."
      )
      navigate('/activity')
      return
    }

    if (
      normalized.includes('approval') ||
      normalized.includes('review') ||
      normalized.includes('needs human')
    ) {
      addMessage(
        'bot',
        'Showing you everything that *needs a human in the loop* in the Approvals queue.'
      )
      navigate('/approvals')
      return
    }

    if (
      normalized.includes('simulate') ||
      normalized.includes('what if') ||
      normalized.includes('simulation')
    ) {
      addMessage(
        'bot',
        'Jumping into the *Simulation* view so you can tune thresholds and see impact.'
      )
      navigate('/simulation')
      return
    }

    if (normalized.includes('policy')) {
      addMessage(
        'bot',
        'Opening the *Policy builder* so you can see and refine guardrails.'
      )
      navigate('/policies')
      return
    }

    if (normalized.includes('agent')) {
      addMessage(
        'bot',
        'Taking you to the *Agents* list — from there you can drill into specific agent profiles.'
      )
      navigate('/agents')
      return
    }

    if (
      normalized.includes('dashboard') ||
      normalized.includes('overview') ||
      normalized.includes('home')
    ) {
      addMessage(
        'bot',
        'Back to the *Overview dashboard* so you can see the big picture.'
      )
      navigate('/dashboard')
      return
    }

    if (
      normalized.includes('integrations') ||
      normalized.includes('system') ||
      normalized.includes('data source')
    ) {
      addMessage(
        'bot',
        'Opening *Integrations* so you can see which systems are connected to NeuroAudit.'
      )
      navigate('/integrations')
      return
    }

    if (
      normalized.includes('setting') ||
      normalized.includes('environment') ||
      normalized.includes('notification')
    ) {
      addMessage(
        'bot',
        'Routing you to *Settings* to adjust environments and notifications.'
      )
      navigate('/settings')
      return
    }

    if (
      normalized.includes('status') ||
      normalized.includes('summary') ||
      normalized.includes('how are things')
    ) {
      addMessage(
        'bot',
        [
          'Here’s a synthetic status snapshot for the last 24h:',
          '',
          '• 18,392 agent actions evaluated',
          '• 217 high-risk actions blocked before hitting core systems',
          '• 36 actions waiting for human approval',
          '• 45 agents active across 18 systems',
          '',
          'You can say things like “show me high-risk actions” or “work my approvals” and I\'ll route you to the relevant view.',
        ].join('\n')
      )
      return
    }

    if (normalized.includes('critical events')) {
      addMessage(
        'bot',
        "In a real deployment I'd toggle the Activity Log filters to show *Critical* only. In this prototype, imagine the table above updating to only show critical rows."
      )
      if (!location.pathname.startsWith('/activity')) {
        navigate('/activity')
      }
      return
    }

    addMessage(
      'bot',
      [
        "I don't have a scripted flow for that yet in this prototype,",
        "but in the real product I’d query your logs, events, and model outputs to answer it.",
        '',
        'Try things like:',
        '• \"Show me high-risk actions\"',
        '• \"What needs human review?\"',
        '• \"Tighten refund policy\"',
        '• \"Simulate the refund policy\"',
        '• \"Take me to the agents list\"',
      ].join('\n')
    )
  }

  const handleBotReply = (userText) => {
    const normalized = userText.toLowerCase()
    handleIntent(normalized)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return
    addMessage('user', trimmed)
    setInput('')
    setTimeout(() => handleBotReply(trimmed), 200)
  }

  const handleMacroClick = (macro) => {
    addMessage('user', macro.label)

    if (macro.intent === 'flow_tighten_refunds') {
      startFlow('tighten_refunds')
      return
    }
    if (macro.intent === 'high_risk') {
      setTimeout(() => handleIntent('show me high-risk actions'), 180)
      return
    }
    if (macro.intent === 'approvals') {
      setTimeout(() => handleIntent('what needs human review?'), 180)
      return
    }
    if (macro.intent === 'status') {
      setTimeout(() => handleIntent('give me a status summary'), 180)
      return
    }
    if (macro.intent === 'explain_filters_activity') {
      setTimeout(
        () => handleIntent('show only critical events in the activity log'),
        180
      )
      return
    }
    if (macro.intent === 'simulation_refunds') {
      setTimeout(() => handleIntent('simulate the refund policy'), 180)
      return
    }
    if (macro.intent === 'agents_risky') {
      addMessage(
        'bot',
        [
          'Right now this prototype just shows a static list,',
          'but in the real product I would calculate risk tiers per agent based on:',
          '',
          '• Volume and risk of actions',
          '• Systems they can touch',
          '• Recent policy violations',
          '',
          'For now, click into an agent to see a mocked profile.',
        ].join('\n')
      )
      if (!location.pathname.startsWith('/agents')) {
        navigate('/agents')
      }
      return
    }
  }

  const macros = useMemo(() => {
    const routeExtras = pageMacros(location.pathname)
    return [...BASE_MACROS, ...routeExtras]
  }, [location.pathname])

  if (location.pathname.startsWith('/login')) {
    return null
  }

  return (
    <>
      <button
        className="chatbot-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open NeuroAudit assistant"
      >
        {open ? '×' : 'NA'}
      </button>

      {open && (
        <div className="chatbot-panel">
          <div className="chatbot-header">
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>NeuroAudit assistant</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                Scripted demo agent – orchestrates this prototype UI
              </div>
              {currentFlow && (
                <div className="chatbot-flow-indicator">
                  Flow: {FLOWS[currentFlow.id]?.label} (step {currentFlow.stepIndex} of{' '}
                  {currentFlow.total})
                </div>
              )}
            </div>
          </div>

          <div className="chatbot-macros">
            {macros.map((m) => (
              <button
                key={m.id}
                type="button"
                className="chatbot-macro"
                onClick={() => handleMacroClick(m)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="chatbot-messages">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={m.from === 'bot' ? 'chatbot-msg-bot' : 'chatbot-msg-user'}
              >
                {m.text.split('\n').map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <form className="chatbot-input-row" onSubmit={handleSubmit}>
            <input
              className="chatbot-input"
              placeholder='Try "show me high-risk actions" or click a macro above'
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="btn" type="submit">
              Send
            </button>
          </form>
        </div>
      )}
    </>
  )
}
