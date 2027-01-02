import {cache} from 'react';
import {publicSettings} from './settings';

// 작업공간 홈 관리에서 고정한 줄(hojin-apps의 home 스키마). 못 읽으면 고정 없이 그린다.
// 홈의 목록과 오른쪽 칸이 같이 읽으므로 한 요청에 한 번만 묻는다.
const readPins = cache(async function readPins(table, column) {
  try {
    const settings = await publicSettings();
    const endpoint = new URL('/rest/v1/' + table, settings.url);
    endpoint.search = new URLSearchParams({select:column, order:'pinned_at.asc'});
    const response = await fetch(endpoint, {headers:{apikey:settings.publishable_key, 'Accept-Profile':'home'}, cache:'no-store'});
    return response.ok ? await response.json() : [];
  } catch {
    return [];
  }
});
export const pinnedSlugs = async () => (await readPins('post_pins', 'slug')).map(row => row.slug);
export const tilePins = () => readPins('tile_pins', 'tile_key');
