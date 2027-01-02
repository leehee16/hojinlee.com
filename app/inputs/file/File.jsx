'use client';
import {useEffect, useState} from 'react';
import './file.css';

const sizeOf = bytes => bytes < 1024 ** 2 ? Math.max(1, Math.round(bytes / 1024)) + 'KB' : (bytes / 1024 ** 2).toFixed(1) + 'MB';

// value는 고른 File. 끌어다 놓거나 눌러서 고른다.
export default function File({value, onChange}) {
  const [over, setOver] = useState(false);
  const take = files => { if (files?.[0]) onChange(files[0]); };
  return <label className="file-drop" data-over={over || undefined}
    onDragOver={event => { event.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
    onDrop={event => { event.preventDefault(); setOver(false); take(event.dataTransfer.files); }}>
    <input type="file" className="sr" onChange={event => { take(event.target.files); event.target.value = ''; }}/>
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M12 15V4M7 9l5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/></svg>
    <span>{value ? value.name : '파일 놓기'}</span>
  </label>;
}

export function FileShown({value}) {
  const [url, setUrl] = useState(null);
  useEffect(() => {
    if (!value.type.startsWith('image/')) { setUrl(null); return; }
    const made = URL.createObjectURL(value);
    setUrl(made);
    return () => URL.revokeObjectURL(made);
  }, [value]);
  return <figure className="file-shown">
    {url ? <img src={url} alt=""/> : <b aria-hidden="true">{value.name.includes('.') ? value.name.split('.').pop().slice(0, 5) : '파일'}</b>}
    <figcaption>{value.name}<small>{sizeOf(value.size)}</small></figcaption>
  </figure>;
}
