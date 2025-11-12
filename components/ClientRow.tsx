
import React from 'react';
import { Client } from '../types';
import StatusBadge from './StatusBadge';
import { EditIcon, DeleteIcon } from './Icons';

interface ClientRowProps {
  client: Client;
  onEdit: (client: Client) => void;
  onDelete: (clientId: string) => void;
}

const ClientRow: React.FC<ClientRowProps> = ({ client, onEdit, onDelete }) => {
  const { cliente, planoMensal, utilizado, validade, status } = client;
  const restante = planoMensal - utilizado;
  const usagePercentage = planoMensal > 0 ? (utilizado / planoMensal) * 100 : 0;

  const formatDate = (dateString: string) => {
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <tr className="bg-gray-800 border-b border-gray-700 hover:bg-gray-700/50 transition-colors duration-200">
      <td className="px-6 py-4 font-medium text-white whitespace-nowrap">
        {cliente}
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-full bg-gray-600 rounded-full h-2.5">
            <div
              className="bg-indigo-500 h-2.5 rounded-full"
              style={{ width: `${usagePercentage}%` }}
            ></div>
          </div>
          <span className="font-semibold text-gray-300 w-28 text-right">
            {utilizado} / {planoMensal}
          </span>
        </div>
        <div className="text-xs text-gray-400 mt-1">Restante: {restante}</div>
      </td>
      <td className="px-6 py-4">
        {formatDate(validade)}
      </td>
      <td className="px-6 py-4">
        <StatusBadge status={status} />
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-4">
          <button onClick={() => onEdit(client)} className="text-blue-400 hover:text-blue-300 transition-colors">
            <EditIcon />
          </button>
          <button onClick={() => onDelete(client.id)} className="text-red-500 hover:text-red-400 transition-colors">
            <DeleteIcon />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ClientRow;
