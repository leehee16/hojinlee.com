'use client';
// 입력칸에 그리는 것(InputView)과, 넣은 것을 무대의 카드에 거는 것(EntryView)
import {TextShown} from './text/Text';
import Secret, {SecretShown} from './secret/Secret';
import Days from './days/Days';
import Pen, {PenShown} from './pen/Pen';
import File, {FileShown} from './file/File';

const views = {secret:Secret, days:Days, pen:Pen, file:File};
const shown = {text:TextShown, secret:SecretShown, days:TextShown, pen:PenShown, file:FileShown};

export default function InputView({input, data, value, onChange}) {
  const View = views[input];
  return <div className={'input input-' + input}><View data={data} value={value} onChange={onChange}/></div>;
}
export function EntryView({entry:{input, value}}) {
  const Shown = shown[input];
  return <Shown value={value}/>;
}
