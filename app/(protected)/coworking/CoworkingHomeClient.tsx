'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { coworkingService } from '@/lib/coworkingService';
import type { CoworkingSpace, Reservation } from '@/types';
import CoworkingSpaceModal from './CoworkingSpaceModal';
import ReservationModal from './ReservationModal';
import styles from './CoworkingHomeClient.module.css';


const formatTime = (iso?: string) => {
  if (!iso) return '';
  return new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
};

type Props = { userId: number };

export default function CoworkingHomeClient({ userId }: Props) {
  const t = useTranslations('coworking');
  const CURRENT_USER_ID = userId;
  const [spaces, setSpaces] = useState<CoworkingSpace[]>([]);
  const [myReservations, setMyReservations] = useState<Reservation[]>([]);
  const [loadingSpaces, setLoadingSpaces] = useState(true);
  const [loadingReservations, setLoadingReservations] = useState(true);
  const [selectedSpace, setSelectedSpace] = useState<CoworkingSpace | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [editingReservation, setEditingReservation] = useState<Reservation | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [reservationToDelete, setReservationToDelete] = useState<Reservation | null>(null);
  const [saving, setSaving] = useState(false);
  const [operationError, setOperationError] = useState('');

  const fetchSpaces = async () => {
    setLoadingSpaces(true);
    try { setSpaces(await coworkingService.getSpaces()); }
    catch (e) { console.error(e); }
    finally { setLoadingSpaces(false); }
  };

  const fetchReservations = async () => {
    setLoadingReservations(true);
    try { setMyReservations(await coworkingService.getReservations(CURRENT_USER_ID)); }
    catch (e) { console.error(e); }
    finally { setLoadingReservations(false); }
  };

  useEffect(() => {
    void fetchSpaces();
    void fetchReservations();
  }, []);

  const refreshAll = () => Promise.all([fetchSpaces(), fetchReservations()]);

  const handleConfirmDelete = async () => {
    if (!reservationToDelete) return;
    setSaving(true);
    setOperationError('');
    try {
      await coworkingService.deleteReservation(reservationToDelete.id);
      await refreshAll();
      setDeleteOpen(false);
      setReservationToDelete(null);
    } catch {
      setOperationError(t('confirm.error'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className={styles.hero}>
        <div className={styles.heroHeader}>
          <div>
            <h2 className={styles.heroTitle}>{t('title')}</h2>
            <p className={styles.heroText}>{t('subtitle')}</p>
          </div>
          <div className={styles.heroBadge}>
            <p className={styles.heroBadgeTitle}>{t('badge.title')}</p>
            <p className={styles.heroBadgeText}>{t('badge.text')}</p>
          </div>
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <h3 className={styles.sectionTitle}>{t('spaces.title')}</h3>
            <p className={styles.sectionSubtitle}>{t('spaces.subtitle')}</p>
          </div>
          {loadingSpaces && <span className={styles.loadingBadge}>{t('spaces.loading')}</span>}
        </div>

        <div className={styles.grid}>
          {spaces.map((space) => (
            <article
              key={space.id}
              className={[styles.card, space.occupied ? styles.cardOccupied : styles.cardAvailable].join(' ')}
              onClick={() => { setSelectedSpace(space); setDetailOpen(true); }}
            >
              <div>
                <div className={styles.cardHeader}>
                  <div>
                    <h4 className={styles.cardTitle}>{space.name}</h4>
                    <p className={styles.cardMetadata}>{t('capacity', { n: space.capacity })}</p>
                  </div>
                  <span className={[styles.statusBadge, space.occupied ? styles.statusOccupied : styles.statusAvailable].join(' ')}>
                    {space.occupied ? t('occupied') : t('available')}
                  </span>
                </div>

                <p className={styles.cardText}>{space.description}</p>

                {space.occupied && (
                  <div className={styles.cardDetails}>
                    <p className={styles.cardDetailsTitle}>{t('reservedBy', { name: space.reservedBy ?? '' })}</p>
                    <p className={styles.cardDetailsText}>{formatTime(space.startTime)} → {formatTime(space.endTime)}</p>
                  </div>
                )}
              </div>

              {!space.occupied && (
                <button
                  type="button"
                  className={styles.reserveButton}
                  onClick={(e) => { e.stopPropagation(); setSelectedSpace(space); setEditingReservation(null); setOperationError(''); setReservationOpen(true); }}
                >
                  {t('reserve')}
                </button>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <h3 className={styles.sectionTitle}>{t('myReservations.title')}</h3>
            <p className={styles.sectionSubtitle}>{t('myReservations.subtitle')}</p>
          </div>
          {loadingReservations && <span className={styles.loadingBadge}>{t('myReservations.loading')}</span>}
        </div>

        {!loadingReservations && myReservations.length === 0 && (
          <div className={styles.noResults}>{t('myReservations.empty')}</div>
        )}

        <div className={styles.reservationsList}>
          {myReservations.map((r) => (
            <article key={r.id} className={styles.reservationCard}>
              <div className={styles.reservationTop}>
                <div>
                  <p className={styles.reservationTitle}>{r.spaceName}</p>
                  <p className={styles.reservationTime}>{formatTime(r.startTime)} → {formatTime(r.endTime)}</p>
                </div>
                <div className={styles.reservationActions}>
                  <button type="button" className={styles.buttonSecondary} onClick={() => { const s = spaces.find((sp) => sp.id === r.spaceId) ?? null; setSelectedSpace(s); setEditingReservation(r); setOperationError(''); setReservationOpen(true); }}>
                    {t('edit')}
                  </button>
                  <button type="button" className={styles.buttonDanger} onClick={() => { setReservationToDelete(r); setDeleteOpen(true); }}>
                    {t('delete')}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CoworkingSpaceModal open={detailOpen} space={selectedSpace} onClose={() => { setDetailOpen(false); setSelectedSpace(null); }} />

      {selectedSpace && (
        <ReservationModal
          open={reservationOpen}
          onClose={() => { setReservationOpen(false); setEditingReservation(null); setSelectedSpace(null); }}
          spaceId={selectedSpace.id}
          userId={CURRENT_USER_ID}
          existingReservation={editingReservation ?? undefined}
          onSaved={refreshAll}
        />
      )}

      {deleteOpen && reservationToDelete && (
        <div className={styles.confirmOverlay}>
          <div className={styles.confirmCard}>
            <div className={styles.confirmHeader}>
              <h4 className={styles.confirmTitle}>{t('confirm.title')}</h4>
              <p className={styles.confirmText}>{t('confirm.message')}</p>
            </div>
            <div className={styles.confirmBody}>
              <p className={styles.cardText}>{reservationToDelete.spaceName} · {formatTime(reservationToDelete.startTime)} → {formatTime(reservationToDelete.endTime)}</p>
              {operationError && <p className={styles.errorText}>{operationError}</p>}
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button type="button" className={styles.buttonSecondary} onClick={() => { setDeleteOpen(false); setReservationToDelete(null); }}>{t('confirm.cancel')}</button>
                <button type="button" className={styles.buttonDanger} onClick={handleConfirmDelete} disabled={saving}>{t('confirm.confirm')}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
