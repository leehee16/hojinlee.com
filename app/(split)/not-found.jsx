import Link from 'next/link';
import Pane from './Pane';

export default function NotFound() {
  return <Pane><div className="reading"><h1>찾는 페이지가 없습니다</h1><p>주소가 바뀌었거나 더는 공개하지 않습니다.</p><p><Link href="/">목록으로</Link></p></div></Pane>;
}
