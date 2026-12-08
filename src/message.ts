import { type AgentMessage } from "@earendil-works/pi-agent-core";
import { type SystemMessage } from "@earendil-works/pi-ai";

export function stripSystemMessages(messages: AgentMessage[]): Exclude<AgentMessage, SystemMessage>[] {
  return messages.filter(
    (msg): msg is Exclude<AgentMessage, SystemMessage> => msg.role !== "system"
  );
}
