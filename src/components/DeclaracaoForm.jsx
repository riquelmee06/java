import { useState } from 'react';
import { FormField } from './FormField';

export function DeclaracaoForm({ teamNames }) {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    time: '',
    declaracao: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (formData.nome.length < 3) newErrors.nome = 'O nome deve ter pelo menos 3 caracteres.';
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = 'Por favor, insira um e-mail válido.';
    if (!formData.time) newErrors.time = 'Você precisa escolher um time.';
    if (formData.declaracao.length < 5) newErrors.declaracao = 'A declaração deve ter pelo menos 5 caracteres.';
    return newErrors;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      console.log('Formulário Válido! Enviando dados:', formData);
      setIsSubmitted(true);
    } else {
      console.log('Formulário inválido. Erros:', validationErrors);
      setIsSubmitted(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-lg text-center">
        <p className="font-bold">Declaração enviada com sucesso!</p>
        <p>Obrigado por compartilhar seu amor pelo {formData.time}!</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <FormField label="Seu Nome" id="nome" error={errors.nome}>
        <input
          type="text"
          id="nome"
          value={formData.nome}
          onChange={handleChange}
          className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-yellow-500"
          placeholder="Digite seu nome completo"
        />
      </FormField>

      <FormField label="Seu E-mail" id="email" error={errors.email}>
        <input
          type="email"
          id="email"
          value={formData.email}
          onChange={handleChange}
          className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-yellow-500"
          placeholder="voce@exemplo.com"
        />
      </FormField>

      <FormField label="Seu Time" id="time" error={errors.time}>
        <select
          id="time"
          value={formData.time}
          onChange={handleChange}
          className="block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-yellow-500"
        >
          <option value="">Selecione seu time</option>
          {teamNames.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </FormField>

      <FormField label="Sua Declaração" id="declaracao" error={errors.declaracao}>
        <textarea
          id="declaracao"
          rows={4}
          value={formData.declaracao}
          onChange={handleChange}
          className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-yellow-500"
          placeholder="Escreva sua mensagem de apoio..."
        />
      </FormField>

      <div>
        <button
          type="submit"
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-bold text-slate-900 bg-yellow-500 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors"
        >
          Enviar Declaração
        </button>
      </div>
    </form>
  );
}
