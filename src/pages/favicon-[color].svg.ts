import { readFileSync } from 'node:fs';
import { colors } from '../colors';

export const getStaticPaths = () => colors.map(({ id, value }) => ({ params: { color: id }, props: { value } }));

export const GET = ({ props }: { props: { value: string } }) =>
  new Response(readFileSync('public/favicon.svg', 'utf8').replace(colors[0].value, props.value), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
