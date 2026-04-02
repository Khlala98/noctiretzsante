'use client';

import { useForm } from 'react-hook-form';
import { Send } from 'lucide-react';
import Button from '@/components/ui/Button';

interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  commune: string;
  requestType: string;
  message: string;
}

const requestTypes = [
  'Demande de prise en charge',
  'Renseignements sur nos soins',
  'Je suis un professionnel de santé',
  'Autre',
] as const;

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-border bg-white text-text-dark placeholder:text-text-muted/60 focus:outline-none focus:ring-2 focus:ring-teal focus:ring-offset-2 transition-all duration-200';
const errorClass = 'text-sm text-red-500 mt-1';
const labelClass = 'block text-sm font-medium text-text-dark mb-1.5';

export default function ContactFormFields({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>();

  function onSubmit(_data: ContactFormData) {
    // Pas d'envoi réel — simulation
    onSuccess();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-white rounded-2xl shadow-xl p-8 space-y-5"
    >
      {/* Nom */}
      <div>
        <label htmlFor="fullName" className={labelClass}>
          Nom complet <span className="text-red-500">*</span>
        </label>
        <input
          id="fullName"
          type="text"
          className={inputClass}
          placeholder="Votre nom et prénom"
          {...register('fullName', { required: 'Le nom est requis' })}
        />
        {errors.fullName && (
          <p className={errorClass}>{errors.fullName.message}</p>
        )}
      </div>

      {/* Téléphone */}
      <div>
        <label htmlFor="phone" className={labelClass}>
          Téléphone <span className="text-red-500">*</span>
        </label>
        <input
          id="phone"
          type="tel"
          className={inputClass}
          placeholder="06 12 34 56 78"
          {...register('phone', {
            required: 'Le téléphone est requis',
            pattern: {
              value: /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/,
              message: 'Numéro de téléphone invalide',
            },
          })}
        />
        {errors.phone && (
          <p className={errorClass}>{errors.phone.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          type="email"
          className={inputClass}
          placeholder="votre@email.fr (optionnel)"
          {...register('email', {
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Adresse email invalide',
            },
          })}
        />
        {errors.email && (
          <p className={errorClass}>{errors.email.message}</p>
        )}
      </div>

      {/* Commune */}
      <div>
        <label htmlFor="commune" className={labelClass}>
          Commune <span className="text-red-500">*</span>
        </label>
        <input
          id="commune"
          type="text"
          className={inputClass}
          placeholder="Ex : Arthon-en-Retz"
          {...register('commune', { required: 'La commune est requise' })}
        />
        {errors.commune && (
          <p className={errorClass}>{errors.commune.message}</p>
        )}
      </div>

      {/* Type de demande */}
      <div>
        <label htmlFor="requestType" className={labelClass}>
          Type de demande <span className="text-red-500">*</span>
        </label>
        <select
          id="requestType"
          className={inputClass}
          {...register('requestType', {
            required: 'Veuillez sélectionner un type de demande',
          })}
          defaultValue=""
        >
          <option value="" disabled>
            Sélectionnez…
          </option>
          {requestTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.requestType && (
          <p className={errorClass}>{errors.requestType.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          className={inputClass}
          placeholder="Décrivez brièvement votre situation ou votre besoin…"
          {...register('message')}
        />
      </div>

      {/* Submit */}
      <Button
        type="submit"
        variant="gold"
        size="lg"
        className="w-full"
        data-track="contact_submit"
        disabled={isSubmitting}
      >
        <Send className="w-5 h-5" />
        {isSubmitting ? 'Envoi en cours…' : 'Envoyer ma demande'}
      </Button>
    </form>
  );
}
