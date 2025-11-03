import React from 'react';
import { SparklesIcon } from './icons/Icons';

interface DietInputFormProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const DietInputForm: React.FC<DietInputFormProps> = ({ value, onChange, onSubmit }) => {
  return (
    <form onSubmit={onSubmit} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <label htmlFor="diet-input" className="block text-lg font-semibold text-gray-800 mb-2">
        What did you eat?
      </label>
      <textarea
        id="diet-input"
        rows={4}
        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
        placeholder="e.g., A bowl of cereal with milk and a banana for breakfast."
        value={value}
        onChange={onChange}
      />
      <button
        type="submit"
        className="mt-4 w-full flex items-center justify-center bg-emerald-500 text-white font-bold py-3 px-4 rounded-md hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition duration-200"
      >
        <SparklesIcon className="h-5 w-5 mr-2"/>
        Analyze & Create Plan
      </button>
    </form>
  );
};

export default DietInputForm;