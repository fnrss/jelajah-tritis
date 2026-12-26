import { useState } from 'react';
import {
  Clock,
  ExternalLink,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../services/api';
import { buildWhatsAppLink } from '../../utils/formatters';

export function ContactPage() {
  const { contact } = useSite();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Nama lengkap wajib diisi (minimal 2 karakter).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Masukkan alamat email yang valid.';
    }
    if (!form.subject.trim()) {
      next.subject = 'Subjek pertanyaan wajib diisi.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Pesan wajib diisi (minimal 10 karakter).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await api.sendMessage(form);
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setErrors({});
      showToast('Pesan Anda berhasil dikirim. Terima kasih telah menghubungi kami!');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const waUrl = buildWhatsAppLink(
    contact.whatsapp || contact.phone,
    'Halo Pengelola Jelajah Tritis, saya ingin bertanya mengenai informasi Padukuhan Tritis.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Hubungi Kami"
        title="Kontak & Lokasi Tritis"
        subtitle="Silakan hubungi pengelola website untuk pertanyaan seputar kunjungan, potensi UMKM, wisata, maupun kegiatan budaya."
        image="/images/profil-landscape.jpg"
      />

      <section className="py-14 sm:py-20">
        <div className="container-page space-y-12">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Info Kontak */}
            <div className="space-y-6 lg:col-span-5">
              <div className="card-surface p-6 sm:p-8">
                <span className="section-eyebrow">Informasi Pengelola</span>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-forest-950">
                  {contact.manager_name || 'Pengelola Jelajah Tritis'}
                </h2>
                {contact.is_placeholder && (
                  <span className="badge-placeholder mt-2">Kontak contoh — dapat diubah admin</span>
                )}

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                        Alamat Wilayah
                      </dt>
                      <dd className="mt-0.5 leading-relaxed text-forest-950">
                        {contact.address}
                        {contact.postal_code ? ` · ${contact.postal_code}` : ''}
                      </dd>
                    </div>
                  </div>

                  {contact.phone && (
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                          Telepon / WhatsApp
                        </dt>
                        <dd className="mt-0.5 font-medium text-forest-950">{contact.phone}</dd>
                      </div>
                    </div>
                  )}

                  {contact.email && (
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                          Email
                        </dt>
                        <dd className="mt-0.5 font-medium text-forest-950">{contact.email}</dd>
                      </div>
                    </div>
                  )}

                  {contact.hours && (
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream-200 text-earth-800">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                          Jam Layanan Informasi
                        </dt>
                        <dd className="mt-0.5 text-forest-950">{contact.hours}</dd>
                      </div>
                    </div>
                  )}

                  {contact.instagram && (
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream-200 text-earth-800">
                        <Instagram className="h-5 w-5" />
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                          Instagram
                        </dt>
                        <dd className="mt-0.5 font-medium text-forest-950">{contact.instagram}</dd>
                      </div>
                    </div>
                  )}
                </dl>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat via WhatsApp
                  </a>
                  {contact.maps_link_url && (
                    <a
                      href={contact.maps_link_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary w-full sm:w-auto"
                    >
                      Buka Google Maps
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Form Pesan */}
            <div className="lg:col-span-7">
              <div className="card-surface p-6 sm:p-8">
                <span className="section-eyebrow">Kirim Pesan</span>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-forest-950">
                  Formulir Pertanyaan Pengunjung
                </h2>
                <p className="mt-2 text-sm text-earth-600">
                  Sampaikan pertanyaan, saran, atau informasi kerja sama. Pesan Anda akan tersimpan
                  di kotak masuk Dashboard Admin.
                </p>

                {submitted && (
                  <div className="mt-5 rounded-2xl border border-forest-200 bg-forest-50 p-4 text-sm text-forest-900">
                    Terima kasih! Pesan Anda telah diterima dan akan segera ditinjau oleh pengelola.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="label-field">
                        Nama Lengkap <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Masukkan nama Anda"
                        className={`input-field ${errors.name ? 'border-red-400 focus:border-red-500' : ''}`}
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="label-field">
                        Alamat Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="nama@email.com"
                        className={`input-field ${errors.email ? 'border-red-400 focus:border-red-500' : ''}`}
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="label-field">
                        Nomor WhatsApp / Telepon (Opsional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="08xxxxxxxxxx"
                        className="input-field"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="label-field">
                        Subjek <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="Contoh: Tanya kunjungan wisata"
                        className={`input-field ${errors.subject ? 'border-red-400 focus:border-red-500' : ''}`}
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="label-field">
                      Pesan <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tuliskan pertanyaan atau pesan Anda secara lengkap..."
                      className={`input-field resize-y ${errors.message ? 'border-red-400 focus:border-red-500' : ''}`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button type="submit" disabled={submitting} className="btn-primary">
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    {submitting ? 'Mengirim Pesan...' : 'Kirim Pesan'}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="overflow-hidden rounded-3xl border border-earth-200/80 bg-white shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-earth-100 px-6 py-4">
              <div>
                <h3 className="font-serif text-lg font-semibold text-forest-950">
                  Peta Lokasi Wilayah
                </h3>
                <p className="text-xs text-earth-600">
                  Referensi area Padukuhan Tritis, Kalurahan Ngargosari, Kapanewon Samigaluh, Kulon Progo
                </p>
              </div>
              {contact.maps_link_url && (
                <a
                  href={contact.maps_link_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-950"
                >
                  Lihat Rute
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
            <iframe
              title="Peta Lokasi Padukuhan Tritis, Ngargosari, Samigaluh"
              src={
                contact.maps_embed_url ||
                'https://www.google.com/maps?q=Dusun+Tritis,Ngargosari,Samigaluh,Kulon+Progo,Yogyakarta&output=embed'
              }
              className="h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
