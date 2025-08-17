import { format, parse, isValid, subDays, startOfDay } from 'date-fns';

export function parseDate(dateString: string): Date | null {
  if (!dateString) return null;
  
  // Handle ISO timestamp format (from JSON data)
  if (dateString.includes('T') || dateString.includes('+')) {
    const date = new Date(dateString);
    return isValid(date) ? date : null;
  }
  
  // Try yyyy-mm-dd format
  let date = parse(dateString, 'yyyy-MM-dd', new Date());
  if (isValid(date)) return date;
  
  // Try dd-mm-yyyy format
  date = parse(dateString, 'dd-MM-yyyy', new Date());
  if (isValid(date)) return date;
  
  // Try mm/dd/yyyy format
  date = parse(dateString, 'MM/dd/yyyy', new Date());
  if (isValid(date)) return date;
  
  // Try dd/mm/yyyy format
  date = parse(dateString, 'dd/MM/yyyy', new Date());
  if (isValid(date)) return date;
  
  return null;
}

export function formatDate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function formatDateTime(date: Date): string {
  return format(date, 'yyyy-MM-dd HH:mm');
}

export function isDateInRange(date: Date, from?: Date, to?: Date): boolean {
  if (from && date < from) return false;
  if (to && date > to) return false;
  return true;
}

export function getDateRange(days: number): { from: string; to: string } {
  const to = new Date();
  const from = subDays(to, days);
  
  return {
    from: formatDate(startOfDay(from)),
    to: formatDate(startOfDay(to)),
  };
}

export function calculateAge(birthDate: string): number {
  const birth = parseDate(birthDate);
  if (!birth) return 0;
  
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
}
