// 카드가 쓰는 만큼의 JSON Schema 검사. 틀린 곳이 있으면 그 자리와 까닭을, 맞으면 null을 돌려준다.
const typeOf = value => Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value;

export function problemOf(schema, value, at) {
  const type = typeOf(value);
  if (type !== schema.type) return `${at}: ${schema.type}이어야 하는데 ${type}`;
  if (type === 'number' && !(value >= (schema.minimum ?? -Infinity) && value <= (schema.maximum ?? Infinity))) return at + ': 범위를 벗어난 수';
  if (type === 'string' && value.length > (schema.maxLength ?? Infinity)) return at + ': 너무 긴 글';
  if (type === 'array') {
    if (value.length < (schema.minItems ?? 0) || value.length > (schema.maxItems ?? Infinity)) return at + ': 개수가 맞지 않음';
    return first(value.map((item, i) => () => problemOf(schema.items, item, `${at}[${i}]`)));
  }
  if (type === 'object') {
    const missing = (schema.required ?? []).find(name => !Object.hasOwn(value, name));
    if (missing) return `${at}.${missing}: 빠짐`;
    return first(Object.entries(value).map(([name, item]) => () =>
      Object.hasOwn(schema.properties, name) ? problemOf(schema.properties[name], item, `${at}.${name}`) : `${at}.${name}: 모르는 이름`));
  }
  return null;
}
function first(checks) {
  for (const check of checks) { const problem = check(); if (problem) return problem; }
  return null;
}
