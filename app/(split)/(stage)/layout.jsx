import Pane from '../Pane';
import Stage from './Stage';

// 홈과 기능이 같이 쓰는 무대. 둘 사이를 오가도 카드는 이어서 돈다.
export default function StageLayout({children}) {
  return <Pane home><Stage>{children}</Stage></Pane>;
}
