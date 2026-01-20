
export interface Quote {
  day: number;
  content: string;
  source?: string;
}

export interface MonthData {
  id: number;
  name: string;
  image: string;
  quotes: Quote[];
}

export enum AppSection {
  HOME = 'HOME',
  MONTH_VIEW = 'MONTH_VIEW',
  QUOTE_DETAIL = 'QUOTE_DETAIL'
}
