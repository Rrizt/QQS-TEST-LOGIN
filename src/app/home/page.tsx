import { Metadata } from 'next';
import HomePage from './HomePage';

export const metadata: Metadata = {
  title: "ALL BENEFIT PT QQS SILENCE - Download Source Code",
  description: "Download source kode silence. Dibuat oleh omhc, kode ini cocok untuk pemula maupun developer.",
  keywords: ["Functions", "Base Bot", "Source Kode", "PT QQS", "Silence", "Omhc"],
  authors: [{ name: "Omhc / Pawang janda" }],
  openGraph: {
    title: "Benefit PT QQS",
    description: "Usahakan Pakai Untuk kepentingan pribadi saja.",
    url: "https://area-qqs.vercel.app",
    siteName: "QQS Silence",
    type: "website",
    images: [
      {
        url: "https://area-qqs.vercel.app/logo.jpg",
        width: 1200,
        height: 630,
        alt: "QQS Silence Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Benefit PT QQS",
    description: "Usahakan Patuhi Rules Yang Ada.",
    images: ["https://area-qqs.vercel.app/logo.jpg"],
  },
  icons: {
    icon: "https://area-qqs.vercel.app/logo.jpg",
    shortcut: "https://area-qqs.vercel.app/logo.jpg",
    apple: "https://area-qqs.vercel.app/logo.jpg",
  },
};

export default function Home() {
  return <HomePage />;
}