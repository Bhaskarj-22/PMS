// Simple date formatting utilities to avoid external dependencies

export function format(date: Date, formatString: string): string {
  // Ensure we have a valid date
  if (!date || !(date instanceof Date) || isNaN(date.getTime())) {
    return 'Invalid Date';
  }
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][date.getDay()];
  const monthName = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][date.getMonth()];
  const monthNameShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][date.getMonth()];

  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'

  switch (formatString) {
    case 'yyyy-MM-dd':
      return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    case 'EEEE, MMMM d, yyyy':
      return `${dayName}, ${monthName} ${day}, ${year}`;
    case 'EEEE, MMMM d':
      return `${dayName}, ${monthName} ${day}`;
    case 'MMM d, yyyy h:mm a':
      return `${monthNameShort} ${day}, ${year} ${hours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    case 'MMM d, yyyy':
      return `${monthNameShort} ${day}, ${year}`;
    case 'MM/dd/yyyy':
      return `${month.toString().padStart(2, '0')}/${day.toString().padStart(2, '0')}/${year}`;
    case 'dd/MM/yyyy':
      return `${day.toString().padStart(2, '0')}/${month.toString().padStart(2, '0')}/${year}`;
    default:
      return date.toLocaleDateString();
  }
}