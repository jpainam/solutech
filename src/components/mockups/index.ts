import type { Tone } from "@/content/solutions"
import { AiAssistant } from "./ai-assistant"
import { CloudConsole } from "./cloud-console"
import { DroneMission } from "./drone-mission"
import { PatientRecord } from "./patient-record"
import { SchoolDashboard } from "./school-dashboard"

export const mockups: Record<Tone, () => React.ReactNode> = {
  agri: DroneMission,
  edu: SchoolDashboard,
  health: PatientRecord,
  ai: AiAssistant,
  cloud: CloudConsole,
}
