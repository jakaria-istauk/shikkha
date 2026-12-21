/** Downloads rows as a UTF-8 CSV file (with BOM so Excel reads Bangla and ৳). */
export function csv(name: string, rows: (string | number | null | undefined)[][]): void {
  const text = rows.map((r) => r.map((c) => {
    const s = String(c == null ? '' : c);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + text], { type: 'text/csv' }));
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
}
