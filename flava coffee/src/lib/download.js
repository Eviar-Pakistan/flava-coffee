export function downloadBlob(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}
export function downloadCsv(filename, rows) {
    const csv = rows
        .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        .join('\n');
    downloadBlob(filename, csv, 'text/csv;charset=utf-8');
}
export function downloadPdf(filename, lines) {
    const safe = lines.slice(0, 42).map((line) => line.replace(/[^\x20-\x7E]/g, ' ').replace(/[()\\]/g, ' ').slice(0, 90));
    let y = 750;
    const commands = ['BT', '/F1 11 Tf'];
    for (const line of safe) {
        commands.push(`1 0 0 1 48 ${y} Tm (${line}) Tj`);
        y -= 16;
    }
    commands.push('ET');
    const stream = commands.join('\n');
    const objects = [
        '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
        '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
        '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj',
        `4 0 obj << /Length ${stream.length} >> stream\n${stream}\nendstream endobj`,
        '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    ];
    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    for (const object of objects) {
        offsets.push(pdf.length);
        pdf += `${object}\n`;
    }
    const xref = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let index = 1; index <= objects.length; index += 1) {
        pdf += `${String(offsets[index]).padStart(10, '0')} 00000 n \n`;
    }
    pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
    downloadBlob(filename, pdf, 'application/pdf');
}
export async function shareText(title, text) {
    if (typeof navigator.share === 'function') {
        await navigator.share({ title, text });
        return 'shared';
    }
    await navigator.clipboard.writeText(text);
    return 'copied';
}
