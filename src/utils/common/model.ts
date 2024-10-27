export interface SecretSantaPair {
  giver: string;
  receiver: string;
}

export interface Restriction {
  weight: number;
  names: string[];
}

export interface SecretSantaPair {
  giver: string;
  receiver: string;
}

export interface ImportData {
  names: string[];
  restrictions: Restriction[];
}

export interface Result {
  names: string[];
  weight: number;
}
