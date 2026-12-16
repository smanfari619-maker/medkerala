import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

export interface LeadRecord {
  referenceId: string;
  kind: 'enquiry' | 'chat';
  timestamp: string;
  name: string;
  email?: string;
  phone?: string;
  message?: string;
  [key: string]: unknown;
}

/**
 * Appends every lead to .data/leads.jsonl before any email is attempted, so a
 * submission is never lost when SMTP is slow or not configured. The folder is
 * temporary on a container host; point DATA_DIR at a mounted volume there.
 */
export async function storeLead(record: LeadRecord): Promise<void> {
  const dir = process.env.DATA_DIR || path.join(process.cwd(), '.data');
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, 'leads.jsonl'), `${JSON.stringify(record)}\n`, 'utf8');
}
