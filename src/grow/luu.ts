// Lưu người nhận quà: hàm grow_signup trong Supabase (bảng grow_leads). Khoá dưới đây là khoá công khai:
// chỉ gọi được hàm ghi, không đọc được danh sách. Thông tin người điền cũng giữ trong máy họ để lần sau khỏi điền lại.
const url = 'https://dsipklawvncczaywdikc.supabase.co/rest/v1/rpc/grow_signup';
const key = 'sb_publishable_8hputXgDw-gKxxgiHK5PEg_XmX_Qs6y';
const slot = 'evad-grow';

export type Lead = { id: string; name: string; email: string; subject: string; format: string[]; source: string };

export function readLead(): Lead | null {
  try { return JSON.parse(localStorage.getItem(slot) || 'null'); } catch { return null; }
}
export function keepLead(lead: Lead) {
  try { localStorage.setItem(slot, JSON.stringify(lead)); return true; } catch { return false; }
}
export const newId = () => crypto.randomUUID?.() ??
  '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16));

/** Gửi lại nhiều lần vẫn chỉ có một dòng cho mỗi người (theo id). Trả về false nếu không lưu được. */
export async function saveLead(lead: Lead, extra: { gift?: string; trial?: Record<string, unknown> } = {}): Promise<boolean> {
  const body = JSON.stringify({
    p_id: lead.id, p_name: lead.name, p_email: lead.email, p_subject: lead.subject, p_format: lead.format,
    p_source: lead.source || null, p_gift: extra.gift ?? null, p_trial: extra.trial ?? null,
  });
  try {
    const r = await fetch(url, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: key }, body });
    return r.ok;
  } catch { return false; }
}
