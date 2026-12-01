export const SITE = 'https://www.f4partners.com.br';
export const WHATSAPP = '5511999999999'; // TODO: número oficial (DDI + DDD + número)
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || 'SUA_ACCESS_KEY_WEB3FORMS';
export const LANGS = ['pt', 'en', 'es', 'fr', 'id'] as const;
export type Lang = (typeof LANGS)[number];
export const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=70`;
export const IMGS = {
  city: 'photo-1486406146926-c627a92ad1ab',
  tower: 'photo-1477959858617-67f85cf4f1df',
  sky: 'photo-1480714378408-67cf0d13bc1b',
  glass: 'photo-1449824913935-59a10b8d2000',
  office: 'photo-1497366216548-37526070297c'
};
