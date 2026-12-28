/* Data tim konsultan: cadangan bila CMS tidak terjangkau.
   Sumber utama tetap koleksi "Anggota Tim" di CMS. */

export interface AnggotaTim {
  nama: string;
  jabatan: string;
  foto: string;
  bio?: string;
}

export const timKonsultan: AnggotaTim[] = [
  {
    nama: "Agung Nugroho, A.Md",
    jabatan: "Tax Officer",
    foto: "/images/tim/agung-nugroho.webp",
  },
  {
    nama: "Salman Aryana, S.Ak.",
    jabatan: "Tax Officer",
    foto: "/images/tim/salman-aryana.webp",
  },
  {
    nama: "Annisa Agustin Fatimah, S.E",
    jabatan: "Personal Tax Assistant",
    foto: "/images/tim/annisa-agustin-fatimah.webp",
  },
  {
    nama: "Amnila Hanisah Rifainy, S.Ak.",
    jabatan: "Tax Officer",
    foto: "/images/tim/amnila-hanisah-rifainy.webp",
  },
];
