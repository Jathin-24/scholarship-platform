export function dateLabel(value: string | null) { if (!value) return 'Not specified'; return new Date(value + (value.length === 10 ? 'T00:00:00' : '')).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }); }
export function isExpired(value: string | null) { return !!value && new Date(value + 'T23:59:59') < new Date(); }
