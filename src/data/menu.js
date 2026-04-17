import { IMG } from './images'

export const CATEGORIES = [
  { id: 'sushi', label: 'Sushi', jp: '寿司', subtitle: '8 pièces · 10€' },
  { id: 'makis', label: 'Makis', jp: '巻き', subtitle: '8 pièces · 8€' },
  { id: 'special', label: 'Spécial', jp: '特別', subtitle: '11€ — 12€' },
  { id: 'burger', label: 'Sushi Burger', jp: 'バーガー', subtitle: '13€' },
  { id: 'signature', label: 'Signature', jp: '極み', subtitle: 'Pièce unique' },
]

export const MENU = {
  sushi: [
    { name: 'California Saumon', detail: 'Saumon · Concombre · Cream cheese', price: '10€', image: IMG.california, tag: 'Signature maison' },
    { name: 'California Thon', detail: 'Thon · Avocat', price: '10€', image: IMG.california, tag: 'Classique' },
    { name: 'California Saumon Avocat', detail: 'Saumon · Avocat', price: '10€', image: IMG.california, tag: 'Fraîcheur' },
    { name: 'California Thon', detail: 'Thon · Concombre · Cream cheese', price: '10€', image: IMG.california, tag: 'Onctueux' },
  ],
  makis: [
    { name: 'Maki Thon', detail: 'Thon · Concombre', price: '8€', image: IMG.maki, tag: 'Épuré' },
    { name: 'Maki Saumon', detail: 'Saumon · Avocat', price: '8€', image: IMG.maki, tag: 'Iconique' },
    { name: 'Maki Thon Avocat', detail: 'Thon · Avocat', price: '8€', image: IMG.maki, tag: 'Équilibre' },
    { name: 'Maki Saumon Spicy', detail: 'Saumon spicy · Cream cheese', price: '8€', image: IMG.maki, tag: 'Relevé' },
  ],
  special: [
    { name: 'Crevette Tempura', detail: 'Crevette tempura · Sauce maison', price: '11€', image: IMG.special, tag: 'Croustillant' },
    { name: 'Crispy Chicken', detail: 'Poulet croustillant · Sauce sésame', price: '11€', image: IMG.special, tag: 'Gourmand' },
    { name: 'Crispy Roll Saumon', detail: 'Saumon · Tempura croustillante', price: '12€', image: IMG.special, tag: 'Premium' },
    { name: 'Crispy Roll Thon', detail: 'Thon · Tempura croustillante', price: '12€', image: IMG.special, tag: 'Premium' },
    { name: 'Uramaki Saumon', detail: 'Saumon · Sésame torréfié', price: '11€', image: IMG.special, tag: 'Tradition' },
    { name: 'Uramaki Avocat Épicé', detail: 'Avocat · Sauce spicy', price: '11€', image: IMG.special, tag: 'Végétal' },
  ],
  burger: [
    { name: 'Sushi Burger Saumon', detail: 'Pain de riz · Saumon · Avocat', price: '13€', image: IMG.burger, tag: 'Audacieux' },
    { name: 'Sushi Burger Thon', detail: 'Pain de riz · Thon · Sauce spicy', price: '13€', image: IMG.burger, tag: 'Audacieux' },
  ],
  signature: [
    { name: 'Smoky Salmon Nigiri', detail: 'Nigiri saumon fumé · Feuille d\'or', price: '8€', image: IMG.signature, tag: 'Pièce' },
    { name: 'Box Sakura', detail: 'Sélection premium — 2 à 3 convives', price: '70€', image: IMG.box, tag: 'Omakase' },
  ],
}
