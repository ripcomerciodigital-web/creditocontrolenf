
import React, { useState } from 'react';
import { Client, ClientStatus } from './types';
import Header from './components/Header';
import ClientTable from './components/ClientTable';
import AddClientModal from './components/AddClientModal';
import { PlusIcon } from './components/Icons';

const initialClients: Client[] = [
  { id: '1', cliente: 'Wellington', planoMensal: 10, utilizado: 2, validade: '2025-11-21', status: ClientStatus.Ativo },
  { id: '2', cliente: 'Junior Intec', planoMensal: 30, utilizado: 13, validade: '2025-11-22', status: ClientStatus.Ativo },
  { id: '3', cliente: 'Lucas Oliveira', planoMensal: 5, utilizado: 4, validade: '2025-11-14', status: ClientStatus.Ativo },
  { id: '4', cliente: 'Caldas', planoMensal: 10, utilizado: 4, validade: '2025-12-07', status: ClientStatus.Ativo },
  { id: '5', cliente: 'Cavalo', planoMensal: 10, utilizado: 7, validade: '2025-11-15', status: ClientStatus.Ativo },
  { id: '6', cliente: 'DG', planoMensal: 10, utilizado: 9, validade: '2025-11-07', status: ClientStatus.Expirado },
  { id: '7', cliente: 'Daniel Panda', planoMensal: 10, utilizado: 10, validade: '2025-12-07', status: ClientStatus.Concluido },
  { id: '8', cliente: 'Lustoza', planoMensal: 5, utilizado: 5, validade: '2025-11-27', status: ClientStatus.Concluido },
  { id: '9', cliente: 'Alexandre', planoMensal: 20, utilizado: 10, validade: '2025-11-14', status: ClientStatus.Ativo },
];

function App() {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  const handleOpenAddModal = () => {
    setEditingClient(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (client: Client) => {
    setEditingClient(client);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingClient(null);
  };

  const handleSaveClient = (clientData: Omit<Client, 'id'>) => {
    if (editingClient) {
      // Update
      const updatedClient: Client = { ...clientData, id: editingClient.id };
      setClients(clients.map(c => c.id === editingClient.id ? updatedClient : c));
    } else {
      // Add new
      const newClient: Client = { ...clientData, id: crypto.randomUUID() };
      setClients([...clients, newClient]);
    }
    handleCloseModal();
  };

  const handleDeleteClient = (clientId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      setClients(clients.filter(c => c.id !== clientId));
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-7xl">
        <Header />
        <div className="flex justify-end mb-6">
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-colors duration-200"
          >
            <PlusIcon />
            Adicionar Cliente
          </button>
        </div>
        <main>
          <ClientTable
            clients={clients}
            onEdit={handleOpenEditModal}
            onDelete={handleDeleteClient}
          />
        </main>
      </div>
      {isModalOpen && (
        <AddClientModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveClient}
          clientToEdit={editingClient}
        />
      )}
    </div>
  );
}

export default App;
