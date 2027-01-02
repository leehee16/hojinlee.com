'use client';
import {filled} from '../inputs/index.js';
import {useExhibit} from './Exhibit';

export default function SendButton() {
  const {entry, state} = useExhibit();
  return <button type="submit" className="send" aria-label="보내기" disabled={!filled(entry) || state === 'waiting'}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>;
}
