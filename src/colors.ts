/** The main colours a visitor can pick. The first is the site's own, set in global.css. Black text must stay readable on each. */
export const colors = [
  { id: 'yellow', name: 'Yellow', value: '#ffc400' },
  { id: 'orange', name: 'Orange', value: '#ff9100' },
  { id: 'red', name: 'Red', value: '#ff6456' },
  { id: 'pink', name: 'Pink', value: '#ff70b0' },
  { id: 'purple', name: 'Purple', value: '#b06cff' },
  { id: 'blue', name: 'Blue', value: '#4a9dff' },
  { id: 'teal', name: 'Teal', value: '#14bdb0' },
  { id: 'green', name: 'Green', value: '#2fc46c' },
];

export const colorRules = colors
  .slice(1)
  .map(({ id, value }) => `html[data-color=${id}]{--color-accent:${value};--color-mark:${value}}`)
  .join('');
