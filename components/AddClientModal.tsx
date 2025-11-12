
import React, { useState, useEffect } from 'react';
import { Client, ClientStatus } from '../types';
import { CloseIcon } from './Icons';

interface AddClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (clientData: Omit<Client, 'id'>) => void;
  clientToEdit: Client | null;
}

const AddClientModal: React.FC<AddClientModalProps> = ({ isOpen, onClose, onSave, clientToEdit }) => {
  const [formData, setFormData] = useState({
    cliente: '',
    planoMensal: 10,
    utilizado: 0,
    validade: '',
    status: ClientStatus.Ativo,
  });

  useEffect(() => {
    if (clientToEdit) {
      setFormData({
        cliente: clientToEdit.cliente,
        planoMensal: clientToEdit.planoMensal,
        utilizado: clientToEdit.utilizado,
        validade: clientToEdit.validade,
        status: clientToEdit.status,
      });
    } else {
      setFormData({
        cliente: '',
        planoMensal: 10,
        utilizado: 0,
        validade: new Date().toISOString().split('T')[0],
        status: ClientStatus.Ativo,
      });
    }
  }, [clientToEdit, isOpen]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const isNumber = type === 'number';
    setFormData(prev => ({
      ...prev,
      [name]: isNumber ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.utilizado > formData.planoMensal) {
      alert("O valor utilizado não pode ser maior que o plano mensal.");
      return;
    }
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-gray-800 rounded-xl shadow-2xl w-full max-w-md" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-gray-700">
          <h3 className="text-xl font-semibold text-white">
            {clientToEdit ? 'Editar Cliente' : 'Adicionar Novo Cliente'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <CloseIcon />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="cliente" className="block mb-2 text-sm font-medium text-gray-300">Nome do Cliente</label>
              <input type="text" name="cliente" id="cliente" value={formData.cliente} onChange={handleChange} className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div>
                <label htmlFor="planoMensal" className="block mb-2 text-sm font-medium text-gray-300">Plano Mensal</label>
                <input type="number" name="planoMensal" id="planoMensal" value={formData.planoMensal} onChange={handleChange} className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5" min="0" required />
              </div>
               <div>
                <label htmlFor="utilizado" className="block mb-2 text-sm font-medium text-gray-300">Utilizado</label>
                <input type="number" name="utilizado" id="utilizado" value={formData.utilizado} onChange={handleChange} className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5" min="0" required />
              </div>
            </div>
             <div>
              <label htmlFor="validade" className="block mb-2 text-sm font-medium text-gray-300">Validade</label>
              <input type="date" name="validade" id="validade" value={formData.validade} onChange={handleChange} className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5" required />
            </div>
            <div>
              <label htmlFor="status" className="block mb-2 text-sm font-medium text-gray-300">Status</label>
              <select name="status" id="status" value={formData.status} onChange={handleChange} className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5">
                {Object.values(ClientStatus).map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
              </select>
            </div>
          </div>
          <div className="flex items-center justify-end p-5 border-t border-gray-700 rounded-b-xl space-x-3">
            <button type="button" onClick={onClose} className="text-gray-400 bg-transparent hover:bg-gray-700 rounded-lg text-sm px-5 py-2.5">Cancelar</button>
            <button type="submit" className="text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-4 focus:outline-none focus:ring-indigo-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center">
              {clientToEdit ? 'Salvar Alterações' : 'Adicionar Cliente'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddClientModal;
