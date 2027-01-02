// 홈의 오른쪽 칸에 보일 글의 앞부분. articleBody의 결과에서 글자가 든 보통 문단만 앞에서부터 고른다.
// 표·그림·코드·수식은 따로 움직이는 코드나 스타일이 있어야 해서 건너뛴다.
export const leadCount = 4;
const words = html => html.replace(/<[^>]*>/g, '').trim();

export function leadOf(body) {
  const html = body.html ?? body.paragraphs.map(part => part.html ?? '').join('\n');
  return [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(match => match[1]).filter(text => words(text) && !/<img|katex/.test(text)).slice(0, leadCount);
}
