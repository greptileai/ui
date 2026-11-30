// Studio's agent patterns, imported from "@greptile/ui/studio". They live apart from the library proper ("@greptile/ui")
// until Studio has a home of its own. Each component is exported here when it lands.
export { Composer, type ComposerProps } from "./composer/composer";
export * as ComposerSurface from "./composer-surface/composer-surface";
export { VoiceComposer, type VoiceComposerProps } from "./voice-composer/voice-composer";
export { AgentCard, type AgentCardProps } from "./agent-card/agent-card";
export { ApprovalCard, type ApprovalCardProps } from "./approval-card/approval-card";
export { QuestionCard, type QuestionCardProps } from "./question-card/question-card";
export { StatusVisual, type StatusTone, type StatusVisualProps } from "./status-visual/status-visual";
