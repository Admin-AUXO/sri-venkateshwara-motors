const escape = (v: string) => v.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]!);

const unit = /(\d)( ?)(kW|PS|bhp|Nm|kg|mm|cc|kWh|km\/h|km\/l|kmpl|km|L|h|m)(?![A-Za-z/])/g;

export const specHtml = (value: string) => {
  const at = value.indexOf(' @ ');
  const head = at < 0 ? value : value.slice(0, at);
  const tail = at < 0 ? '' : value.slice(at);
  const lead = escape(head)
    .replace(unit, '$1 <span class="u">$3</span>')
    .replace(/\(([^)]*)\)/g, '<span class="at">($1)</span>');
  return lead + (tail ? `<span class="at">${escape(tail)}</span>` : '');
};
