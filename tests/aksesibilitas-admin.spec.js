
import { test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const halaman = [
  { nama: 'Dashboard TU', url: '/tu' },
  { nama: 'Kelola Layanan', url: '/tu/layanan' },
  { nama: 'Kelola SK dan SOP', url: '/tu/sk' },
  { nama: 'Kelola Pegawai', url: '/tu/pegawai' },
  { nama: 'Kelola Siswa', url: '/tu/siswa' },
  { nama: 'Kelola Anggaran', url: '/tu/anggaran' },
  { nama: 'Kelola Pengumuman', url: '/tu/pengumuman' },
  { nama: 'Kelola Banner', url: '/tu/banner' },
  { nama: 'Kelola Kontak', url: '/tu/kontak' },
  { nama: 'Kelola Aset', url: '/tu/aset' },
  { nama: 'Kelola Dokumentasi', url: '/tu/dokumentasi' },
  { nama: 'Dashboard Admin', url: '/admin' },
  { nama: 'Kelola Akun', url: '/admin/akun' },
  { nama: 'Permintaan Reset', url: '/admin/permintaan-reset' },
  { nama: 'Log Audit', url: '/admin/audit' },
];

test('Audit aksesibilitas halaman Staf TU dan Admin', async ({ page }) => {
  await page.goto('http://localhost:5173/login');

  console.log('\nSilakan login manual menggunakan akun admin dan selesaikan CAPTCHA.');
  await page.pause();

  const sesi = await page.evaluate(() => ({
    user: sessionStorage.getItem('sman104-demo-v2'),
    token: sessionStorage.getItem('sman104-token'),
  }));

  if (!sesi.user || !sesi.token) {
    throw new Error('Sesi login tidak ditemukan. Silakan ulangi login.');
  }

  for (const item of halaman) {
    await page.goto(`http://localhost:5173${item.url}`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1000);

    const hasil = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    const jumlah = hasil.violations.length;

    console.log(
      `\n${item.nama}: ${jumlah === 0 ? 'LOLOS' : `${jumlah} TEMUAN`}`
    );

    for (const v of hasil.violations) {
      console.log(`  Masalah: ${v.id}`);

      for (const node of v.nodes) {
        console.log(`  Elemen: ${node.target.join(', ')}`);
        console.log(`  Penyebab: ${node.failureSummary}`);
      }
    }
  }
});
