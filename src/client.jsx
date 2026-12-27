import React from 'react'
import { App } from './app.jsx'
import zh from '../locale/zh.json'
import en from '../locale/en.json'
const id = 'geneid'
export const inject = ['slots', 'locale', 'layout']
function GeneCard() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <rect x="1.6" y="4" width="20.8" height="16" rx="3.4" />
      <path d="M6 7.5C6 12.5 11 11.5 11 16.5M11 7.5C11 12.5 6 11.5 6 16.5M15 9h3.5M15 12h3.5M15 15h2" />
    </svg>
  )
}
export function apply(ctx) {
  ctx.effect(
    () => ctx.locale.register(id, { zh: { panel: zh.meta.title }, en: { panel: en.meta.title } }),
    'geneid locale',
  )
  const t = ctx.locale.bind(id)
  ctx.slots.inject('main', () =>
    ctx.slots.register({ name: 'main', key: id, locale: id }, () => <App load={__GENEID_LOAD__} />),
  )
  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      { name: 'sidebar.panellist', id, locale: id, order: 19, label: () => t('panel') },
      GeneCard,
    ),
  )
}
