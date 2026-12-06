
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const halaman = [
  { nama: 'Beranda', url: 'http://localhost:5173/' },
  { nama: 'Layanan', url: 'http://localhost:5173/layanan' },
  { nama: 'Pengumuman', url: 'http://localhost:5173/pengumuman' },
  { nama: 'Kontak', url: 'http://localhost:5173/kontak' },
  { nama: 'Login', url: 'http://localhost:5173/login' },
  { nama: 'Lupa Kata Sandi', url: 'http://localhost:5173/lupa-kata-sandi' },
  { nama: 'Cek Status', url: 'http://localhost:5173/cek-status' },
];

for (const item of halaman) {
  test(`Audit aksesibilitas: ${item.nama}`, async ({ page }) => {
    await page.goto(item.url);
    await page.waitForLoadState('networkidle');

    const hasil = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    const jumlah = hasil.violations.length;
    const daftar = hasil.violations.map(v => v.id).join(', ');

    console.log(
      `\n${item.nama}: ${jumlah === 0 ? 'LOLOS' : `${jumlah} TEMUAN`}` +
      (jumlah > 0 ? ` (${daftar})` : '')
    );

    expect(
      jumlah,
      `${item.nama} memiliki temuan: ${daftar}`
    ).toBe(0);
  });
}
