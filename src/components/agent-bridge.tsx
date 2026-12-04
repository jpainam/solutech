"use client"

import { createAgent, registerTools } from "@ui-sdk/react/agent"
import { useEffect } from "react"

let agent: ReturnType<typeof createAgent> | undefined

function getAgent() {
  agent ??= createAgent({
    allow: (step) =>
      !step.confirm ||
      window.confirm(`${step.confirm}\n\nAutoriser l'assistant à effectuer cette action ?`),
  })
  return agent
}

export function AgentBridge() {
  useEffect(() => registerTools(getAgent(), { allow: () => true }), [])
  return null
}
