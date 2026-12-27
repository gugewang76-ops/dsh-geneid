import React from 'react'
const paths = {
  card: 'M2 5h20v14H2zM5 8c0 4 5 4 5 8M10 8c0 4-5 4-5 8M14 10h5M14 14h4',
  list: 'M4 5h1M4 12h1M4 19h1M9 5h11M9 12h11M9 19h11',
  graph: 'M2 9.5h5v5H2zM17 3h5v5h-5zM17 16h5v5h-5zM7 12h5V5.5h5M12 12v6.5h5',
  undo: 'M3 10l6-6M3 10l6 6M3 10h12a6 6 0 0 1 0 12',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  upload: 'M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5',
  search: 'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5',
  close: 'm6 6 12 12M6 18 18 6',
  check: 'M4 12.5l5 5L20 6',
  right: 'M9 6l6 6-6 6',
  left: 'm15 6-6 6 6 6',
  down: 'm6 9 6 6 6-6',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  copy: 'M8 8h12v13H8zM4 16H3V3h12v1',
  disk: 'M3.5 6v12c0 4.1 17 4.1 17 0V6M3.5 6a8.5 3 0 1 1 17 0 8.5 3 0 0 1-17 0ZM4 12c0 4 16 4 16 0',
  help: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM9 9.5a3 3 0 1 1 4.5 2.6C12 13 12 13 12 14.3M12 17h.01',
  table: 'M4 4h16v16H4zM4 9h16M4 14.5h16M10 9v11',
  link: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  text: 'M5 5h14M5 10h11M5 15h14M5 20h9',
  guard: 'M12 2 4 5v6c0 6 5 9 8 11 3-2 8-5 8-11V5zM9 11.5l2 2 4-4',
  redo: 'M5 5v6h6M5 11a7.5 7.5 0 1 1 1 6',
  template: 'M4 3h11l5 5v13H4zM15 3v6h5M8 12h8M8 16h3',
  filter: 'M4 6h16M7 12h10m-7 6h4',
  dots: 'M5 12h.1M12 12h.1M19 12h.1',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 11v5M12 8h.01',
  pause: 'M8 8h8v8H8zM21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z',
}
export function I({ n, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[n]} />
    </svg>
  )
}
