import { WEB3FORMS_KEY } from './site';

export async function sendLead(payload: Record<string, string>) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, from_name: 'Site F4 Partners', botcheck: '', ...payload })
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) throw new Error(json.message || 'Falha no envio');
  return json;
}
