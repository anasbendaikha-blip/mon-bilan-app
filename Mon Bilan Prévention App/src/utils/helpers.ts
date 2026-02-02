export function calculerAge(dateNaissance: Date): number {
  const today = new Date();
  let age = today.getFullYear() - dateNaissance.getFullYear();
  const m = today.getMonth() - dateNaissance.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dateNaissance.getDate())) {
    age--;
  }
  return age;
}

export function calculerIMC(poids: number, taille: number): number {
  return parseFloat((poids / (taille * taille)).toFixed(1));
}

export function interpreterIMC(imc: number): string {
  if (imc < 18.5) return 'Insuffisance pondérale';
  if (imc < 25) return 'Poids normal';
  if (imc < 30) return 'Surpoids';
  if (imc < 35) return 'Obésité modérée';
  if (imc < 40) return 'Obésité sévère';
  return 'Obésité morbide';
}

export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePhoneNumber(phone: string): boolean {
  const re = /^[0-9\s\-\+\(\)]{10,}$/;
  return re.test(phone);
}

export function generateQRCodeUrl(patientId: string): string {
  return `https://monbilanprevention.fr/ppp/${patientId}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function formatDateTime(date: Date): string {
  return date.toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
