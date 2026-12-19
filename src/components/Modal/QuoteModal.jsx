import { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const QuoteModal = ({ isOpen, onClose, productName }) => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
      return;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !agreed) return;
    setSubmitted(true);
    setName('');
    setPhone('');
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[460px] rounded-xl bg-white p-6 sm:p-8 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-1 text-gray-500 transition hover:bg-gray-100 hover:text-black"
        >
          <X size={22} />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto mb-4 text-green-600" size={48} />
            <h3 className="fira mb-2 text-2xl font-semibold text-black">
              {t('quoteSentTitle')}
            </h3>
            <p className="mb-6 text-sm text-gray-600">
              {t('quoteSentText')}
              {productName ? ` ${t('quoteSentFor')} ${productName}` : ''}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-md bg-[#FEC80B] py-3 fira font-medium text-black transition hover:bg-[#f0bc00]"
            >
              {t('close')}
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 text-center">
              <h3
                id="quote-modal-title"
                className="fira text-2xl font-semibold text-black"
              >
                {t('getQuote')}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {t('quoteSubtitle')}
              </p>
              {productName && (
                <p className="mt-2 rounded-md bg-gray-50 px-3 py-2 text-xs font-medium text-gray-700">
                  {productName}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="quote-name"
                  className="text-sm font-medium text-black"
                >
                  {t('yourName')} *
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('enterYourName')}
                  className="w-full rounded-md border border-[#bdbdbd] px-3.5 py-2.5 text-sm outline-none transition focus:border-[#FEC80B]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="quote-phone"
                  className="text-sm font-medium text-black"
                >
                  {t('phoneNumber')} *
                </label>
                <input
                  id="quote-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t('phoneNumberInput')}
                  className="w-full rounded-md border border-[#bdbdbd] px-3.5 py-2.5 text-sm outline-none transition focus:border-[#FEC80B]"
                />
              </div>

              <label className="mt-1 flex cursor-pointer items-center gap-2.5 text-xs text-gray-600">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="shrink-0"
                />
                <span>{t('agreeShort')}</span>
              </label>

              <button
                type="submit"
                disabled={!agreed}
                className="mt-2 w-full rounded-md bg-[#FEC80B] py-3 fira text-[15px] font-medium text-black transition hover:bg-[#f0bc00] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {t('submitRequest')}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default QuoteModal;
