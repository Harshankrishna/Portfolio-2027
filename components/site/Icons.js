// The few icons the main pages need, inline — so those pages don't have to
// download the whole icon font (case studies still use Phosphor icons).
// Same shapes as Phosphor "regular", sized like the icon font (1em).
const base = { width: '1em', height: '1em', viewBox: '0 0 256 256', fill: 'currentColor', 'aria-hidden': true, style: { display: 'inline-block', verticalAlign: '-0.125em' } };

export const ArrowUpRight = (p) => (
  <svg {...base} {...p}><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" /></svg>
);
export const List = (p) => (
  <svg {...base} {...p}><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" /></svg>
);
export const X = (p) => (
  <svg {...base} {...p}><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" /></svg>
);
