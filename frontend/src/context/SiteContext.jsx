import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../services/api';

const SiteContext = createContext(null);

const DEFAULT_CONTACT = {
  address:
    'Padukuhan Tritis, Kalurahan Ngargosari, Kapanewon Samigaluh, Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta',
  postal_code: '55673 (Contoh — perlu verifikasi)',
  phone: '0812-0000-0000',
  whatsapp: '6281200000000',
  email: 'pengelola@jelajahtritis.id',
  hours: 'Setiap hari, 08.00 – 16.00 WIB (Contoh — perlu verifikasi)',
  maps_embed_url:
    'https://www.google.com/maps?q=Dusun+Tritis,Ngargosari,Samigaluh,Kulon+Progo,Yogyakarta&output=embed',
  maps_link_url:
    'https://www.google.com/maps/search/?api=1&query=Dusun+Tritis+Ngargosari+Samigaluh+Kulon+Progo+Yogyakarta',
  instagram: '@jelajahtritis',
  manager_name: 'Pengelola Digital Padukuhan Tritis (Placeholder)',
  is_placeholder: true,
};

export function SiteProvider({ children }) {
  const [contact, setContact] = useState(DEFAULT_CONTACT);
  const [contactLoading, setContactLoading] = useState(true);

  const refreshContact = useCallback(async () => {
    try {
      const res = await api.getContact();
      if (res?.data) {
        setContact(res.data);
      }
    } catch {
      // Tetap gunakan default contact apabila backend belum aktif
    } finally {
      setContactLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshContact();
  }, [refreshContact]);

  return (
    <SiteContext.Provider value={{ contact, contactLoading, refreshContact }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite harus digunakan di dalam SiteProvider');
  }
  return ctx;
}
