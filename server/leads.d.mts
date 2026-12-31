import type { IncomingMessage, ServerResponse } from 'node:http'
export function createLeadHandler(options: { dataDir: string; webhookUrl?: string | undefined }): (req: IncomingMessage, res: ServerResponse) => Promise<void>
