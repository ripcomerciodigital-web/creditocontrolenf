
import React from 'react';
import { Client } from '../types';
import ClientRow from './ClientRow';

interface ClientTableProps {
  clients: Client[];
  onEdit: (client: Client) => void;
  onDelete: (clientId: string) => void;
}

const ClientTable: React.FC<ClientTableProps> = ({ clients, onEdit, onDelete }) => {
  const tableHeaders = ["Cliente", "Uso de Crédito", "Validade", "Status", "Ações"];

  return (
    <div className="bg-gray-800 shadow-2xl rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-300">
          <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
            <tr>
              {tableHeaders.map(header => (
                <th key={header} scope="col" className="px-6 py-4">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clients.length > 0 ? (
              clients.map(client => (
                <ClientRow
                  key={client.id}
                  client={client}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))
            ) : (
              <tr>
                <td colSpan={tableHeaders.length} className="text-center py-10 px-6 text-gray-500">
                  Nenhum cliente encontrado. Adicione um novo cliente para começar.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClientTable;
