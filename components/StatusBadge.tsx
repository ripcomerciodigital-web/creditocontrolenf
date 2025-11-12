
import React from 'react';
import { ClientStatus } from '../types';

interface StatusBadgeProps {
  status: ClientStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const statusStyles: Record<ClientStatus, string> = {
    [ClientStatus.Ativo]: 'bg-green-900 text-green-300',
    [ClientStatus.Expirado]: 'bg-red-900 text-red-300',
    [ClientStatus.Concluido]: 'bg-blue-900 text-blue-300',
  };

  const statusText: Record<ClientStatus, string> = {
    [ClientStatus.Ativo]: 'Ativo',
    [ClientStatus.Expirado]: 'Expirado',
    [ClientStatus.Concluido]: 'Concluído',
  };

  return (
    <span
      className={`px-3 py-1 text-xs font-medium rounded-full inline-flex items-center ${statusStyles[status]}`}
    >
      {statusText[status]}
    </span>
  );
};

export default StatusBadge;
