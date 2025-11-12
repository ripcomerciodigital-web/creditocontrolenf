
export enum ClientStatus {
  Ativo = 'ativo',
  Expirado = 'Expirado',
  Concluido = 'Concluido',
}

export interface Client {
  id: string;
  cliente: string;
  planoMensal: number;
  utilizado: number;
  validade: string; // Stored as YYYY-MM-DD for input compatibility
  status: ClientStatus;
}
