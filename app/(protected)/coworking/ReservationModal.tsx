'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { coworkingService } from '@/lib/coworkingService';
import type { Reservation } from '@/types';
import styles from './ReservationModal.module.css';

type Props = {
  open: boolean;
  onClose: () => void;
  spaceId: number;
  userId: number;
  existingReservation?: Reservation;
  onSaved?: () => void;
};

const toLocalInput = (iso: string) => {
  const date = new Date(iso);
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 16);
};

export default function ReservationModal({ open, onClose, spaceId, userId, existingReservation, onSaved }: Props) {
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) { setError(''); return; }

    if (existingReservation) {
      setStartTime(toLocalInput(existingReservation.startTime));
      setEndTime(toLocalInput(existingReservation.endTime));
    } else {
      const now = new Date();
      const later = new Date(now.getTime() + 60 * 60 * 1000);
      const offset = now.getTimezoneOffset();
      setStartTime(new Date(now.getTime() - offset * 60000).toISOString().slice(0, 16));
      setEndTime(new Date(later.getTime() - offset * 60000).toISOString().slice(0, 16));
    }
    setError('');
  }, [open, existingReservation]);

  if (!open) return null;

  const handleSave = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!startTime || !endTime) { setError('Debes seleccionar hora de inicio y fin.'); return; }
    if (new Date(endTime) <= new Date(startTime)) { setError('La hora de fin debe ser posterior a la de inicio.'); return; }

    setLoading(true);
    try {
      const payload = { userId, spaceId, startTime: new Date(startTime).toISOString(), endTime: new Date(endTime).toISOString() };

      if (existingReservation?.id) {
        await coworkingService.updateReservation(existingReservation.id, payload);
      } else {
        await coworkingService.createReservation(payload);
      }

      onSaved?.();
      onClose();
    } catch {
      setError('Error al guardar la reserva. Vuelve a intentarlo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <div>
            <p className={styles.modalLabel}>{existingReservation ? 'Editar reserva' : 'Nueva reserva'}</p>
            <h2 className={styles.modalTitle}>{existingReservation ? 'Modificar reserva' : 'Crear reserva'}</h2>
          </div>
          <button type="button" className={styles.closeButton} onClick={onClose}>Cerrar</button>
        </div>

        <form className={styles.form} onSubmit={handleSave}>
          <div className={styles.fieldGrid}>
            <label className={styles.fieldGroup}>
              <span className={styles.labelText}>Hora de inicio</span>
              <input className={styles.input} type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
            </label>
            <label className={styles.fieldGroup}>
              <span className={styles.labelText}>Hora de fin</span>
              <input className={styles.input} type="datetime-local" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
            </label>
          </div>

          {error && <p className={styles.errorText}>{error}</p>}

          <div className={styles.actions}>
            <button type="button" className={styles.buttonCancel} onClick={onClose} disabled={loading}>Cancelar</button>
            <button type="submit" className={styles.buttonSubmit} disabled={loading}>
              {existingReservation ? 'Actualizar' : 'Reservar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
