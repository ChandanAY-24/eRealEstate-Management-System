export type CommsChannel = 'WhatsApp' | 'Email' | 'SMS' | 'Call'

export interface CommsMessage {
  id: string
  organizationId: string
  leadId: string
  leadName: string
  channel: CommsChannel
  direction: 'Outbound' | 'Inbound'
  actor: string
  body: string
  timestamp: string
}

export interface SendMessageInput {
  organizationId: string
  leadId: string
  leadName: string
  channel: CommsChannel
  actor: string
  body: string
  optedOutChannels?: CommsChannel[]
}

export function sendCommsMessage(
  input: SendMessageInput,
): { ok: true; message: CommsMessage } | { ok: false; error: string } {
  if (input.optedOutChannels?.includes(input.channel)) {
    return {
      ok: false,
      error: `DPDP Opt-Out: ${input.leadName} has opted out of ${input.channel} outreach.`,
    }
  }
  if (!input.body.trim()) {
    return { ok: false, error: 'Message body cannot be empty.' }
  }

  return {
    ok: true,
    message: {
      id: `MSG-${Date.now().toString().slice(-6)}`,
      organizationId: input.organizationId,
      leadId: input.leadId,
      leadName: input.leadName,
      channel: input.channel,
      direction: 'Outbound',
      actor: input.actor,
      body: input.body.trim(),
      timestamp: new Date().toISOString(),
    },
  }
}

export function filterCommsByChannel(
  messages: CommsMessage[],
  channel: CommsChannel | 'All',
): CommsMessage[] {
  if (channel === 'All') return messages
  return messages.filter((m) => m.channel === channel)
}
