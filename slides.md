---
theme: default
title: Baterai & Energi Pertanian
titleTemplate: '%s'
favicon: '/favicon.svg'
download: false
exportFilename: baterai-pertanian
colorSchema: light
transition: slide-left
mdc: true
drawings:
  persist: false
fonts:
  sans: Plus Jakarta Sans
  mono: IBM Plex Mono
  provider: none
seoMeta:
  ogTitle: Baterai & Energi Pertanian
  ogDescription: Ringkasan 12 slide tentang jenis baterai di pertanian, rumus dasar baterai, dan sumber energi pertanian masa depan.
  ogImage: /og-card.svg
class: slide-forest
---

<div class="h-full grid grid-cols-12 gap-8 items-center pb-8">
  <div class="col-span-7 flex flex-col justify-center">
    <div
      v-motion
      :initial="{ opacity: 0, y: 12 }"
      :enter="{ opacity: 1, y: 0, transition: { duration: 420 } }"
      class="kicker"
    >
      <span class="cell-stamp" aria-hidden="true">
        <i /><i /><i /><i class="dim" />
      </span>
      <span>Presentasi Kuliah Teknologi Pertanian</span>
    </div>
    <h1
      v-motion
      :initial="{ opacity: 0, y: 18 }"
      :enter="{ opacity: 1, y: 0, transition: { duration: 520, delay: 80 } }"
      class="!text-5xl !leading-[1.04] mb-4"
    >
      Baterai &amp; Energi<br />
      <span class="text-accent">untuk Pertanian</span>
    </h1>
    <p
      v-motion
      :initial="{ opacity: 0, y: 14 }"
      :enter="{ opacity: 1, y: 0, transition: { duration: 480, delay: 180 } }"
      class="text-lg text-muted max-w-md mb-8"
    >
      Dari aki traktor sampai mikrogrid lahan.
    </p>
    <div class="flex items-center gap-6 text-sm font-mono-num text-muted">
      <span>Kelompok &lt;isi nanti&gt;</span>
    </div>
  </div>
  <div
    v-motion
    :initial="{ opacity: 0, scale: 0.94 }"
    :enter="{ opacity: 1, scale: 1, transition: { duration: 580, delay: 140 } }"
    class="col-span-5 flex justify-center"
  >
    <svg viewBox="0 0 320 340" width="300" height="320" role="img" aria-label="Ilustrasi sel baterai terisi di atas garis lahan pertanian">
      <rect x="116" y="16" width="88" height="20" rx="5" fill="#C5D1C8" />
      <rect x="52" y="36" width="216" height="240" rx="18" fill="#1D3A2C" stroke="#F4EFE6" stroke-width="3.5" />
      <rect x="72" y="182" width="176" height="74" rx="8" fill="#5AB074" />
      <rect x="72" y="114" width="176" height="58" rx="8" fill="#F0AD3C" />
      <rect x="72" y="56" width="176" height="48" rx="8" fill="#2A513E" stroke="#5AB074" stroke-width="1.5" stroke-dasharray="6 5" />
      <path d="M126 234 Q158 190 198 188 Q186 226 126 234 Z" fill="#142B20" />
      <path d="M126 234 Q154 214 186 196" fill="none" stroke="#F4EFE6" stroke-width="2.5" stroke-linecap="round" />
      <path d="M26 306 Q160 282 294 306" fill="none" stroke="#F0AD3C" stroke-width="3" />
      <path d="M48 322 Q160 302 272 322" fill="none" stroke="#5AB074" stroke-width="2" opacity="0.7" />
    </svg>
  </div>
</div>

<!--
**Pesan utama: Pertanian modern tidak hanya soal tanah dan air, tapi soal cara menyimpan dan memanen energi lokal di lahan.**

Selamat pagi Pak Aldon dan teman-teman. Hari ini kelompok kami membahas tiga hal yang saling terhubung: jenis baterai apa saja yang dipakai di pertanian, rumus cepat menghitung kemampuan baterai, lalu sumber energi masa depan yang realistis menggantikan solar di lahan.

Transisi: Sebelum masuk ke jenis baterainya, mari lihat seberapa besar energi yang sebenarnya dipakai oleh sektor pangan.
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker">
      <span class="cell-stamp" aria-hidden="true"><i /><i class="dim" /><i class="dim" /><i class="dim" /></span>
      <span>Konteks Energi Pangan</span>
    </div>
    <h2 class="!text-3xl max-w-2xl">Pertanian masih sangat bergantung pada bahan bakar fosil.</h2>
  </div>
  <div class="grid grid-cols-12 gap-8 items-end my-auto">
    <div class="col-span-5">
      <div class="big-figure text-8xl text-accent">
        <CountUp :to="30" suffix="%" :duration="650" />
      </div>
      <p class="mt-3 text-base font-medium">
        Konsumsi energi dunia terserap di rantai pangan dan pertanian.
      </p>
      <p class="text-xs font-mono-num text-muted mt-1">Sumber: FAO &amp; IRENA (2021)</p>
    </div>
    <div class="col-span-7 flex flex-col gap-4">
      <div v-click class="surface-card">
        <div class="font-mono-num text-xs text-accent font-semibold mb-1">MASALAH DI LAHAN</div>
        <div class="font-display font-bold text-lg">Pompa, traktor, dan gudang dingin masih boros solar.</div>
      </div>
      <div v-click class="surface-card">
        <div class="font-mono-num text-xs text-accent font-semibold mb-1">PERAN BATERAI</div>
        <div class="font-display font-bold text-lg">Menyimpan energi lokal saat matahari atau angin redup.</div>
      </div>
    </div>
  </div>
</div>

<SlideFooter section="Konteks" />

<!--
**Pesan utama: Sekitar 30 persen energi dunia terserap rantai pangan, dan baterai menjadi penyangga agar lahan bisa beralih dari solar.**

Menurut laporan gabungan FAO dan IRENA, hampir sepertiga energi global dipakai untuk memproduksi hingga mengolah pangan. Di lapangan, beban terbesar ada pada pompa irigasi, traktor, dan pendingin pascapanen yang mayoritas masih memakai solar. Padahal energi matahari dan limbah organik melimpah di sekitar lahan; kuncinya adalah menyimpan energi itu dengan baterai yang tepat.

Transisi: Karena tiap alat tani punya tuntutan berbeda, mari lihat peta seluruh jenis baterai yang dipakai di pertanian.
-->

---
class: slide-forest
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker">
      <span class="cell-stamp" aria-hidden="true"><i /><i /><i class="dim" /><i class="dim" /></span>
      <span>Peta Jenis Baterai Pertanian</span>
    </div>
    <h2>Tidak ada satu baterai untuk semua alat tani.</h2>
  </div>
  <div class="flex flex-col gap-3 my-auto">
    <div v-click class="grid grid-cols-12 gap-3 items-center surface-card border-l-4 !border-l-[#F0AD3C] py-3">
      <div class="col-span-3 font-mono-num text-xs text-accent font-semibold">KONVENSIONAL</div>
      <div class="col-span-4 font-display font-bold text-lg">Timbal-Asam</div>
      <div class="col-span-5 text-sm text-muted">Murah di awal; starter traktor &amp; pompa kecil.</div>
    </div>
    <div v-click class="grid grid-cols-12 gap-3 items-center surface-card border-l-4 !border-l-[#5AB074] py-3">
      <div class="col-span-3 font-mono-num text-xs text-[#66C784] font-semibold">UTAMA HARI INI</div>
      <div class="col-span-4 font-display font-bold text-lg">Lithium-Ion (LFP &amp; NMC)</div>
      <div class="col-span-5 text-sm text-muted">LFP awet harian; NMC ringan untuk drone &amp; robot.</div>
    </div>
    <div v-click class="grid grid-cols-12 gap-3 items-center surface-card border-l-4 !border-l-[#8CC5ED] py-3">
      <div class="col-span-3 font-mono-num text-xs text-[#8CC5ED] font-semibold">STASIONER &amp; TRANSISI</div>
      <div class="col-span-4 font-display font-bold text-lg">Flow · Sodium-Ion · Nikel</div>
      <div class="col-span-5 text-sm text-muted">VRFB &amp; Na-ion untuk desa; NiCd/NiMH ditinggalkan.</div>
    </div>
    <div v-click class="grid grid-cols-12 gap-3 items-center surface-card border-l-4 !border-l-[#F7926A] py-3">
      <div class="col-span-3 font-mono-num text-xs text-[#F7926A] font-semibold">RISET &amp; PELENGKAP</div>
      <div class="col-span-4 font-display font-bold text-lg">Solid-State &amp; Superkapasitor</div>
      <div class="col-span-5 text-sm text-muted">Solid-state pasca-2030; superkapasitor peredam start.</div>
    </div>
  </div>
</div>

<SlideFooter section="Jenis Baterai · Peta" />

<!--
**Pesan utama: Baterai pertanian terbagi empat kelompok peran: konvensional, andalan utama hari ini, stasioner-transisi, serta riset dan pelengkap.**

Ini gambaran sekali lihat seluruh jenis baterai yang kita bahas. Di lapisan konvensional ada timbal-asam yang masih akrab di desa. Andalan utama hari ini adalah Lithium-ion, terbagi antara LFP yang awet dan NMC yang ringan. Untuk skala stasioner desa dan masa transisi ada Flow battery dan Sodium-ion sementara baterai nikel mulai ditinggalkan. Terakhir ada solid-state yang masih riset, plus superkapasitor sebagai pelindung lonjakan arus start.

Transisi: Kita bedah mulai dari yang paling umum ditemui di lahan: baterai timbal-asam.
-->

---
class: slide-paper
---

<div class="h-full grid grid-cols-12 gap-6 items-center pb-10">
  <div class="col-span-4 flex flex-col items-center gap-3">
    <BatteryGauge
      :start-level="92"
      :end-level="50"
      :safe-floor="50"
      label="Timbal-Asam (Pb-Acid)"
      sublabel="Flooded, AGM, dan Gel"
    />
  </div>
  <div class="col-span-8 flex flex-col gap-4">
    <div>
      <div class="kicker"><span>01 / TIMBAL-ASAM</span></div>
      <h2>Murah di awal, tapi berat dan dibatasi 50% DoD.</h2>
    </div>
    <div class="grid grid-cols-12 gap-3 items-stretch">
      <div class="col-span-6 flex flex-col gap-3">
        <div v-click class="surface-card py-3">
          <div class="font-mono-num text-2xl font-bold text-accent">30-50 <span class="text-sm font-normal">Wh/kg</span></div>
          <div class="text-xs text-muted mt-0.5">Fisik berat · efisiensi 75-80%</div>
        </div>
        <div v-click class="surface-card py-3">
          <div class="font-mono-num text-2xl font-bold">500-1.000</div>
          <div class="text-xs text-muted mt-0.5">Siklus hidup · daur ulang &gt;95%</div>
        </div>
      </div>
      <figure class="col-span-6 photo-frame flex flex-col justify-between m-0">
        <img src="/images/batteries/lead-acid-agm.jpg" width="960" height="640" alt="Contoh fisik baterai timbal-asam AGM 12 volt 100 Ah" class="h-[132px]" />
        <figcaption class="photo-caption">Aki AGM 12V 100Ah (Wikimedia, CC BY 2.0)</figcaption>
      </figure>
    </div>
    <div v-click class="text-sm border-l-2 border-[#173225] pl-4">
      <strong>Dipakai di:</strong> starter traktor, pompa surya kecil, cadangan kandang.
    </div>
  </div>
</div>

<SlideFooter section="Jenis Baterai · Timbal-Asam" />

<!--
**Pesan utama: Timbal-asam masih dominan untuk starter mesin dan pompa kecil karena murah di awal, tapi batas aman pakainya cuma separuh kapasitas.**

Aki timbal-asam terdiri dari tipe basah flooded, AGM, dan Gel yang minim perawatan. Keunggulannya harga beli rendah, suku cadang ada sampai kecamatan, dan tingkat daur ulang timbalnya di atas 95 persen. Namun densitasnya hanya 30 sampai 50 Wh/kg, umurnya pendek di 500 sampai 1.000 siklus, dan tidak boleh sering dikuras melebihi 50 persen DoD agar tidak cepat sulfasi.

Transisi: Untuk alat harian yang butuh lebih ringan, awet, dan bisa dikuras dalam, pertanian modern beralih ke Lithium-ion.
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>02 / LITHIUM-ION &amp; CONTOH ALAT NYATA</span></div>
    <h2>LFP unggul awet &amp; aman panas; NMC unggul ringan.</h2>
  </div>
  <div class="grid grid-cols-2 gap-6 my-auto">
    <div v-click class="surface-card flex flex-col gap-2.5 py-3">
      <div class="flex justify-between items-baseline">
        <h3 class="text-xl font-bold">LFP (LiFePO4)</h3>
        <span class="font-mono-num text-xs text-accent font-semibold">80% pangsa BESS baru</span>
      </div>
      <figure class="photo-frame m-0">
        <img src="/images/batteries/lfp-prismatic.jpg" width="960" height="720" alt="Deretan sel prismatik LiFePO4 warna kuning untuk bank baterai" class="h-[82px]" />
        <figcaption class="photo-caption">Sel prismatik LFP (Wikimedia, CC BY-SA 4.0)</figcaption>
      </figure>
      <SpecBar label="Densitas" value-text="hingga 220 Wh/kg" :percent="74" tone="green" />
      <SpecBar label="Siklus hidup" value-text="2.000-7.000 siklus" :percent="90" tone="green" :delay-ms="120" />
      <div class="pt-2 border-t border-[#1C231D]/15 font-mono-num text-xs flex justify-between">
        <span class="text-muted">Traktor Fendt e100</span>
        <strong class="text-accent">100 kWh · DC 80 kW</strong>
      </div>
    </div>
    <div v-click class="surface-card flex flex-col gap-2.5 py-3">
      <div class="flex justify-between items-baseline">
        <h3 class="text-xl font-bold">NMC (Li-Ni-Mn-Co)</h3>
        <span class="font-mono-num text-xs text-muted font-semibold">Energi paling padat</span>
      </div>
      <figure class="photo-frame m-0">
        <img src="/images/batteries/li-ion-18650.jpg" width="960" height="888" alt="Sel silinder Lithium-ion 18650 sebelum disegel" class="h-[82px]" />
        <figcaption class="photo-caption">Sel silinder Li-ion 18650 (Wikimedia, CC BY-SA 3.0)</figcaption>
      </figure>
      <SpecBar label="Densitas" value-text="150-280 Wh/kg" :percent="96" tone="amber" />
      <SpecBar label="Siklus hidup" value-text="1.500-3.000 siklus" :percent="50" tone="soil" :delay-ms="120" />
      <div class="pt-2 border-t border-[#1C231D]/15 font-mono-num text-xs flex justify-between">
        <span class="text-muted">Drone DJI Agras T50</span>
        <strong class="text-accent">1,57 kWh · cas 9-12 mnt</strong>
      </div>
    </div>
  </div>
</div>

<SlideFooter section="Jenis Baterai · Lithium-Ion" />

<!--
**Pesan utama: Pilih LFP saat mengejar keawetan harian dan aman panas, pilih NMC saat bobot ringan menentukan muatan alat.**

Harga Lithium-ion sudah turun 90 persen sejak 2010 dengan efisiensi 90 sampai 95 persen. Di kiri, LFP bebas kobalt, tahan suhu sawah yang panas, dan awet hingga 7.000 siklus sehingga menguasai 80 persen penyimpanan energi baru, contohnya di pompa surya dan traktor listrik seperti Fendt e100 Vario berkapasitas 100 kWh. Di kanan, NMC lebih padat hingga 280 Wh/kg jadi cocok untuk alat terbang seperti drone semprot DJI Agras T50 berkapasitas 1,57 kWh yang bisa diisi ulang 9 sampai 12 menit.

Transisi: Selain timbal-asam dan Lithium-ion, bagaimana posisi baterai nikel, flow battery, sodium-ion, solid-state, dan superkapasitor?
-->

---
class: slide-forest
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>03 / BATERAI LAIN &amp; PELENGKAP</span></div>
    <h2>Nikel ditinggalkan; Flow, Sodium-ion &amp; HESS mengisi ceruk khusus.</h2>
  </div>
  <div class="grid grid-cols-2 gap-4 my-auto">
    <div v-click class="surface-card grid grid-cols-12 gap-3 items-center py-3">
      <figure class="col-span-4 photo-frame m-0">
        <img src="/images/batteries/nickel-nimh-nicd.jpg" width="960" height="960" alt="Sel baterai isi ulang Ni-Cd dan Ni-MH" class="h-[88px] bg-white" style="object-fit: contain;" />
      </figure>
      <div class="col-span-8">
        <div class="font-mono-num text-[11px] text-[#F7926A] font-semibold">MAKIN DITINGGALKAN</div>
        <h3 class="text-lg font-bold">Nikel (NiMH / NiCd)</h3>
        <div class="text-xs text-muted mt-1">60-120 Wh/kg, efek memori, kadmium dibatasi EU 2023/1542.</div>
      </div>
    </div>
    <div v-click class="surface-card grid grid-cols-12 gap-3 items-center py-3">
      <figure class="col-span-4 photo-frame m-0">
        <img src="/images/batteries/vrfb-unsw.jpg" width="960" height="720" alt="Unit fisik Vanadium Redox Flow Battery UNSW" class="h-[88px]" />
      </figure>
      <div class="col-span-8">
        <div class="font-mono-num text-[11px] text-[#8CC5ED] font-semibold">STASIONER 4-12+ JAM</div>
        <h3 class="text-lg font-bold">Flow Battery (VRFB)</h3>
        <div class="text-xs text-muted mt-1">Tangki cairan terpisah; 10.000-20.000 siklus elektrolit* (mikrogrid).</div>
      </div>
    </div>
    <div v-click class="surface-card grid grid-cols-12 gap-3 items-center py-3">
      <figure class="col-span-4 photo-frame m-0">
        <img src="/images/batteries/sodium-ion-cells.jpg" width="960" height="1057" alt="Sel silinder Sodium-ion 2,5 Ah" class="h-[88px]" />
      </figure>
      <div class="col-span-8">
        <div class="font-mono-num text-[11px] text-accent font-semibold">BARU &amp; RISET</div>
        <h3 class="text-lg font-bold">Sodium-Ion &amp; Solid-State</h3>
        <div class="text-xs text-muted mt-1">Na-ion target -30% biaya dari LFP; Solid-state riset &gt;2030.</div>
      </div>
    </div>
    <div v-click class="surface-card grid grid-cols-12 gap-3 items-center py-3">
      <figure class="col-span-4 photo-frame m-0">
        <img src="/images/batteries/supercapacitor-modules.jpg" width="960" height="541" alt="Modul superkapasitor industri" class="h-[88px] bg-white" style="object-fit: contain;" />
      </figure>
      <div class="col-span-8">
        <div class="font-mono-num text-[11px] text-[#66C784] font-semibold">PELENGKAP (HESS)</div>
        <h3 class="text-lg font-bold">Superkapasitor</h3>
        <div class="text-xs text-muted mt-1">&gt;100.000 siklus, 5-10 Wh/kg; redam lonjakan arus start motor.</div>
      </div>
    </div>
  </div>
</div>

<SlideFooter section="Jenis Baterai · Alternatif & Pelengkap" />

<!--
**Pesan utama: Baterai nikel makin tergeser, Flow dan Sodium-ion mengisi penyimpanan stasioner desa, solid-state masih riset, dan superkapasitor melindungi baterai utama.**

Kita bahas keempatnya secara ringkas dan jujur. Pertama, NiCd dan NiMH makin ditinggalkan karena kalah padat dan kadmium dibatasi Regulasi Baterai Eropa 2023/1542. Kedua, Vanadium Redox Flow Battery menyimpan energi di tangki cairan terpisah hingga 10.000 sampai 20.000 siklus elektrolit, cocok untuk gudang dingin dan mikrogrid durasi panjang 4 sampai 12 jam. Ketiga, Sodium-ion tanpa litium berpotensi 30 persen lebih murah dari LFP untuk desa, sementara solid-state baru realistis setelah 2030. Keempat, superkapasitor bukan baterai, tapi dipasangkan sebagai HESS untuk menyerap lonjakan start motor pompa dan traktor.

Transisi: Sekarang kita rangkum semua jenis baterai tadi sekaligus memasangkannya ke tiap alat pertanian.
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>PERBANDINGAN &amp; MATRIKS ALAT</span></div>
    <h2>Baterai mana cocok untuk alat pertanian apa?</h2>
  </div>
  <div class="my-auto">
    <table class="data-table">
      <thead>
        <tr>
          <th>Alat Pertanian</th>
          <th>Pilihan Baterai</th>
          <th>Densitas · Siklus · RTE</th>
          <th>Alasan Kunci</th>
        </tr>
      </thead>
      <tbody>
        <tr v-click>
          <td class="font-semibold">Pompa Irigasi Surya</td>
          <td class="font-mono-num font-semibold text-accent">LFP (atau Pb-Acid)</td>
          <td class="font-mono-num text-xs">140-220 Wh/kg · 2k-7k · 90-95%</td>
          <td>Awet harian, LCOS rendah</td>
        </tr>
        <tr v-click>
          <td class="font-semibold">Traktor Listrik</td>
          <td class="font-mono-num font-semibold text-accent">LFP / NMC + SC</td>
          <td class="font-mono-num text-xs">100 kWh + SC &gt;100k siklus</td>
          <td>Torsi tinggi, redam lonjakan</td>
        </tr>
        <tr v-click>
          <td class="font-semibold">Drone Semprot</td>
          <td class="font-mono-num font-semibold text-accent">Li-ion NMC</td>
          <td class="font-mono-num text-xs">150-280 Wh/kg · hingga 10C</td>
          <td>Ringan, arus buang tinggi</td>
        </tr>
        <tr v-click>
          <td class="font-semibold">Cold Storage / Mikrogrid</td>
          <td class="font-mono-num font-semibold text-accent">LFP / Flow (VRFB)</td>
          <td class="font-mono-num text-xs">VRFB 10k-20k* · 4-12+ jam</td>
          <td>Durasi panjang stasioner</td>
        </tr>
        <tr v-click>
          <td class="font-semibold">Sensor IoT Lahan</td>
          <td class="font-mono-num font-semibold text-accent">Li-SOCl2 / LFP mini</td>
          <td class="font-mono-num text-xs">Swa-lepas ~10% / 5 tahun</td>
          <td>Operasi bertahun-tahun</td>
        </tr>
      </tbody>
    </table>
    <p class="text-[11px] font-mono-num text-muted mt-2">
      *Rentang 10k-20k merujuk elektrolit VRFB; stack/membran butuh peremajaan lebih awal. Timbal-asam: 30-50 Wh/kg, 500-1.000 siklus, 75-80% RTE.
    </p>
  </div>
</div>

<SlideFooter section="Jenis Baterai · Cocok untuk Apa" />

<!--
**Pesan utama: Cara memilih baterai pertanian selalu dimulai dari karakter alatnya: diam, bergerak di tanah, terbang, atau ditinggal di sawah.**

Kalau ditanya dosen baterai mana paling bagus, jawabannya tergantung alat. Pompa irigasi surya paling hemat jangka panjang memakai LFP, atau timbal-asam bila modal awal terbatas. Traktor listrik memadukan paket besar LFP atau NMC dengan superkapasitor peredam lonjakan torsi. Drone semprot wajib NMC karena tiap kilogram mengurangi daya angkut tangki. Gudang dingin dan mikrogrid durasi panjang cocok memakai LFP atau Flow VRFB, sedangkan sensor IoT butuh baterai primer Li-SOCl2 atau LFP mini berswa-lepas amat rendah.

Transisi: Setelah tahu jenis dan kecocokan baterainya, bagaimana cara menghitung berapa jam alat bisa menyala dan berapa lama mengisinya?
-->

---
class: slide-forest
---

<div class="h-full flex flex-col justify-between pb-10">
<div>
  <div class="kicker">
    <span class="cell-stamp" aria-hidden="true"><i /><i /><i /><i class="dim" /></span>
    <span>RUMUS INTI BATERAI</span>
  </div>
  <h2>Empat rumus inti baterai di lapangan.</h2>
  <div class="var-legend mt-1">
    <span class="var-pill var-v"><span class="var-dot bg-[#F0AD3C]" />V Tegangan</span>
    <span class="var-pill var-i"><span class="var-dot bg-[#F7926A]" />I / C-rate Arus</span>
    <span class="var-pill var-e"><span class="var-dot bg-[#66C784]" />Ah / Wh Energi</span>
    <span class="var-pill var-t"><span class="var-dot bg-[#8CC5ED]" />t / DoD / η Faktor</span>
  </div>
</div>

<div class="grid grid-cols-12 gap-5 items-center my-auto">
<div class="col-span-8 flex flex-col gap-2">
<div class="formula-box formula-sm !py-2">

$$
\textcolor{#66C784}{E\,(\text{Wh})} = \textcolor{#F0AD3C}{V} \times \textcolor{#66C784}{Ah}
$$

</div>
<div v-click class="formula-box formula-sm !py-2">

$$
\textcolor{#F7926A}{\text{C-rate}} = \frac{\textcolor{#F7926A}{I}}{\textcolor{#66C784}{C_{\text{nom}}}} \qquad \left(\text{Pb } 0{,}2\text{C} \;\cdot\; \text{LFP } 1\text{C} \;\cdot\; \text{Drone } 10\text{C}\right)
$$

</div>
<div v-click class="formula-box formula-sm !py-2">

$$
\textcolor{#66C784}{E_{\text{usable}}} = \textcolor{#66C784}{E} \times \textcolor{#8CC5ED}{\text{DoD}_{\max}} \times \textcolor{#8CC5ED}{\eta}
$$

</div>
<div v-click class="formula-box formula-sm !py-2">

$$
\textcolor{#8CC5ED}{t\,(\text{jam})} = \frac{\textcolor{#66C784}{E_{\text{usable}}}}{P_{\text{beban}}} \qquad \textcolor{#8CC5ED}{t_{\text{cas}}} \approx \frac{\textcolor{#66C784}{Ah_{\text{diisi}}}}{\textcolor{#F7926A}{I_{\text{cas}}}} \times \textcolor{#8CC5ED}{f_{\text{rugi}}}
$$

</div>
</div>

<div class="col-span-4 flex flex-col items-center gap-1.5">
  <BatteryGauge :start-level="100" :end-level="50" :safe-floor="50" :dark="true" label="Batas DoD 50%" sublabel="Timbal-asam (LFP 80-90%)" />
  <div class="text-[11px] font-mono-num text-muted text-center">
    f_rugi: 1,1 (Li-ion) · 1,2-1,3 (Pb)
  </div>
</div>
</div>
</div>

<SlideFooter section="Rumus Baterai · Inti" />

<!--
**Pesan utama: Ingat urutan emasnya: hitung Wh dulu, cek C-rate aman, kalikan DoD dan efisiensi, lalu bagi Watt beban.**

Semua hitungan baterai di lapangan bertumpu pada empat rumus ini. Pertama, energi sebenarnya adalah Wh sama dengan V dikali Ah. [KLIK] Kedua, C-rate adalah arus dibagi kapasitas nominal untuk cek batas arus aman: timbal-asam di 0,05 sampai 0,2C, LFP 1C ke atas, dan drone NMC bisa 10C. [KLIK] Ketiga, energi yang aman dipakai harus dikali batas DoD dan efisiensi inverter-baterai. [KLIK] Keempat, bagi energi efektif dengan daya alat untuk dapat jam nyala; dan untuk waktu cas, bagi Ah yang diisi dengan arus charger lalu kali faktor rugi 1,1 sampai 1,3. Catatan: khusus aki timbal-asam berarus besar, berlaku efek Peukert yang menyusutkan kapasitas efektif.

Transisi: Mari langsung kita uji empat rumus tadi pada kasus nyata pompa irigasi tenaga surya.
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
<div>
  <div class="kicker"><span>CONTOH HITUNG PERTANIAN</span></div>
  <h2>Pompa irigasi surya 60 W dengan aki 12 V 100 Ah.</h2>
  <div class="flex flex-wrap gap-2 mt-2 mb-3 font-mono-num text-xs">
    <span class="px-2 py-0.5 rounded bg-[#ECE5D6] border border-[#1C231D]/15"><strong class="var-v">V = 12 V</strong></span>
    <span class="px-2 py-0.5 rounded bg-[#ECE5D6] border border-[#1C231D]/15"><strong class="var-e">C = 100 Ah</strong></span>
    <span class="px-2 py-0.5 rounded bg-[#ECE5D6] border border-[#1C231D]/15"><strong class="var-t">DoD = 50%</strong></span>
    <span class="px-2 py-0.5 rounded bg-[#ECE5D6] border border-[#1C231D]/15"><strong class="var-t">η = 85%</strong></span>
    <span class="px-2 py-0.5 rounded bg-[#ECE5D6] border border-[#1C231D]/15"><strong>P = 60 W</strong></span>
    <span class="px-2 py-0.5 rounded bg-[#ECE5D6] border border-[#1C231D]/15"><strong class="var-i">I_cas = 10 A (f = 1,2)</strong></span>
  </div>
</div>

<div class="grid grid-cols-12 gap-5 items-center my-auto">
<div class="col-span-7 flex flex-col gap-2">
<div v-click class="formula-step formula-sm !py-1.5">
  <span class="formula-step-num">1</span>
  <div>

$$
\textcolor{#1B5E3A}{E_{\text{nom}}} = \textcolor{#8E4D04}{12} \times \textcolor{#1B5E3A}{100} = \textcolor{#1B5E3A}{1.200\text{ Wh}}
$$

  </div>
</div>
<div v-click class="formula-step formula-sm !py-1.5">
  <span class="formula-step-num">2</span>
  <div>

$$
\textcolor{#1B5E3A}{E_{\text{usable}}} = 1.200 \times \textcolor{#234C6B}{0{,}50} \times \textcolor{#234C6B}{0{,}85} = \textcolor{#1B5E3A}{510\text{ Wh}}
$$

  </div>
</div>
<div v-click class="formula-step formula-sm !py-1.5">
  <span class="formula-step-num">3</span>
  <div>

$$
\textcolor{#234C6B}{t} = \frac{\textcolor{#1B5E3A}{510}}{60} = \textcolor{#234C6B}{8{,}50\text{ jam}}
$$

  </div>
</div>
<div v-click class="formula-step formula-sm !py-1.5">
  <span class="formula-step-num">4</span>
  <div>

$$
\textcolor{#234C6B}{t_{\text{cas}}} = \frac{\textcolor{#1B5E3A}{50}}{\textcolor{#A63414}{10}} \times \textcolor{#234C6B}{1{,}2} = \textcolor{#234C6B}{6{,}00\text{ jam}}
$$

  </div>
</div>
</div>

<div v-after class="col-span-5 flex flex-col gap-3">
  <div class="surface-card border-t-4 !border-t-[#173225] py-4">
    <div class="font-mono-num text-xs text-muted uppercase">Lama Pompa Menyala</div>
    <div class="big-figure text-5xl text-accent mt-1">
      <CountUp :to="8.5" :decimals="2" suffix=" jam" :duration="650" />
    </div>
  </div>
  <div class="surface-card border-t-4 !border-t-[#8E4D04] py-4">
    <div class="font-mono-num text-xs text-muted uppercase">Waktu Isi Ulang (50 Ah)</div>
    <div class="big-figure text-5xl mt-1">
      <CountUp :to="6" :decimals="2" suffix=" jam" :duration="650" />
    </div>
    <div class="text-xs font-mono-num text-muted mt-1">Ideal 5,00 jam × faktor rugi 1,2</div>
  </div>
</div>
</div>
</div>

<SlideFooter section="Rumus Baterai · Contoh Pompa Surya" />

<!--
**Pesan utama: Satu aki 12 V 100 Ah menghasilkan energi efektif 510 Wh untuk menyalakan pompa 60 W selama 8,50 jam, dan butuh 6,00 jam untuk diisi ulang.**

Kita praktikkan langsung pada pompa irigasi surya 60 Watt dengan aki timbal-asam 12 volt 100 Ah, DoD 50 persen, dan efisiensi 85 persen. [KLIK] Langkah satu, energi nominal 12 kali 100 sama dengan 1.200 Wh. [KLIK] Langkah dua, dikali DoD 0,50 dan efisiensi 0,85, energi yang aman dipakai tinggal 510 Wh. [KLIK] Langkah tiga, 510 Wh dibagi 60 Watt sama dengan 8,50 jam nyala. [KLIK] Langkah empat, untuk mengisi kembali 50 Ah yang terpakai memakai charger 10 Ampere dan faktor rugi 1,2, butuh tepat 6 jam penuh.

Transisi: Baterai dan cara menghitungnya sudah jelas. Sekarang kita masuk ke pertanyaan kedua: dari mana sumber energi pertanian ke depannya?
-->

---
class: slide-forest
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>SUMBER ENERGI PERTANIAN KE DEPAN</span></div>
    <h2>Surya di siang hari, sumber lokal lain di malam hari.</h2>
  </div>
  <div class="grid grid-cols-12 gap-5 items-stretch my-auto">
    <div v-click class="col-span-5 surface-card border-t-4 !border-t-[#F0AD3C] flex flex-col justify-between gap-2.5">
      <div>
        <div class="font-mono-num text-xs text-accent font-semibold">01 · TENAGA SURYA &amp; AGRIVOLTAIK</div>
        <h3 class="text-xl font-bold mt-1">Satu lahan: pangan + listrik</h3>
      </div>
      <figure class="photo-frame m-0">
        <img src="/images/batteries/agrivoltaics-heggelbach.jpg" width="960" height="540" alt="Pilot agrivoltaik Fraunhofer ISE Heggelbach Jerman" class="h-[104px]" />
        <figcaption class="photo-caption">Pilot Heggelbach (Wikimedia, CC BY-SA 4.0)</figcaption>
      </figure>
      <div class="grid grid-cols-2 gap-2 font-mono-num text-xs">
        <div class="rounded bg-[#142B20] px-2.5 py-2">
          <div class="text-lg font-bold text-accent">+<CountUp :to="60" suffix="%" :duration="600" /></div>
          <div class="text-[11px] text-muted">Efisiensi lahan (ISE)</div>
        </div>
        <div class="rounded bg-[#142B20] px-2.5 py-2">
          <div class="text-lg font-bold text-[#66C784]">+<CountUp :to="50" suffix="%" :duration="600" /></div>
          <div class="text-[11px] text-muted">Income pompa (FAO)</div>
        </div>
      </div>
    </div>
    <div class="col-span-7 flex flex-col justify-between gap-3">
      <div v-click class="surface-card border-l-4 !border-l-[#5AB074] py-3">
        <div class="flex justify-between items-baseline">
          <div class="font-display font-bold text-lg">02 · Biogas &amp; Biomassa</div>
          <span class="font-mono-num text-xs text-[#66C784] font-semibold">~1.000 bcme (IEA 2025)</span>
        </div>
        <div class="text-xs text-muted mt-1">Limbah ternak &amp; panen -> listrik malam hari + pupuk organik (digestate).</div>
      </div>
      <div v-click class="surface-card border-l-4 !border-l-[#8CC5ED] py-3">
        <div class="flex justify-between items-baseline">
          <div class="font-display font-bold text-lg">03 · Angin Kecil &amp; Mikrohidro Irigasi</div>
          <span class="font-mono-num text-xs text-[#8CC5ED] font-semibold">Suplai lokal 24 jam</span>
        </div>
        <div class="text-xs text-muted mt-1">Angin di pesisir NTT/Sulsel; mikrohidro saluran irigasi desa (variable-speed).</div>
      </div>
      <div v-click class="surface-card border-l-4 !border-l-[#F7926A] py-3">
        <div class="flex justify-between items-baseline mb-1.5">
          <div class="font-display font-bold text-lg">04 · Hidrogen &amp; Amonia Hijau</div>
          <span class="font-mono-num text-xs text-[#F7926A] font-semibold">Pupuk &amp; hub koperasi</span>
        </div>
        <SpecBar label="Efisiensi Hidrogen vs Li-ion (90-95%)" value-text="30-40% RTE" :percent="35" tone="amber" :dark="true" />
      </div>
    </div>
  </div>
</div>

<SlideFooter section="Energi Masa Depan · Sumber Lokal" />

<!--
**Pesan utama: Tenaga surya paling cepat diterapkan di lahan, dilengkapi biogas, angin, dan mikrohidro untuk malam hari, sementara hidrogen lebih realistis untuk pupuk dan skala koperasi.**

Di sisi sumber energi masa depan, semuanya bekerja saling melengkapi. [KLIK] Pertama, tenaga surya lewat pompa irigasi yang menaikkan pendapatan petani India lebih dari 50 persen menurut FAO, dan agrivoltaik Fraunhofer ISE yang menaikkan efisiensi lahan lebih dari 60 persen. [KLIK] Kedua, biogas dari kotoran ternak dan residu panen bisa menyala malam hari sekaligus menghasilkan pupuk digestate, dengan potensi global hampir 1.000 bcme. [KLIK] Ketiga, turbin angin kecil efektif di pesisir terbuka, sedangkan mikrohidro bisa dipasang langsung di saluran irigasi desa. [KLIK] Keempat, kita perlu jujur soal hidrogen hijau: efisiensi listriknya baru 30 sampai 40 persen, sehingga lebih realistis untuk bahan baku pupuk amonia hijau lewat hub koperasi.

Transisi: Lalu bagaimana semua pembangkit lokal dan baterai ini disatukan di lahan, khususnya untuk konteks Indonesia?
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>MIKROGRID HIBRIDA &amp; KONTEKS INDONESIA</span></div>
    <h2>Arah paling nyata: gabungkan sumber lokal + baterai.</h2>
  </div>
  <div class="my-auto">
    <EnergyFlow />
  </div>
  <div v-click class="grid grid-cols-12 gap-4 items-center surface-card py-3">
    <div class="col-span-4">
      <div class="font-mono-num text-xs text-accent font-semibold">POTENSI EBT INDONESIA (ESDM 2026)</div>
      <div class="big-figure text-3xl mt-0.5">
        <CountUp :to="3687" suffix=" GW" :duration="650" />
      </div>
    </div>
    <div class="col-span-5 font-mono-num text-xs text-muted leading-relaxed">
      Surya <strong class="text-[#1C231D]">3.294 GW</strong> · Angin 155 GW · Air <strong class="text-[#1C231D]">95 GW</strong> · Bioenergi <strong class="text-[#1C231D]">57 GW</strong>
    </div>
    <div class="col-span-3 text-right">
      <div class="font-mono-num text-xs text-muted">Terpasang baru</div>
      <div class="font-mono-num text-lg font-bold text-accent">16,28 GW (&lt;0,5%)</div>
    </div>
  </div>
</div>

<SlideFooter section="Energi Masa Depan · Mikrogrid & Indonesia" />

<!--
**Pesan utama: Mikrogrid hibrida yang memadukan surya, biogas, dan baterai adalah arsitektur paling adaptif, apalagi potensi EBT Indonesia sangat besar.**

Ini gambaran utuh pertanian energi masa depan. Siang hari panel surya mengisi baterai LFP atau Flow; malam atau musim hujan biogas dan mikrohidro ikut menopang. Listriknya menggerakkan pompa presisi, gudang dingin, sensor IoT, sampai traktor listrik yang saat parkir bisa menjadi cadangan daya V2G ke mikrogrid. [KLIK] Menurut data Kementerian ESDM 2026, potensi EBT Indonesia mencapai 3.687 GW didominasi surya 3.294 GW, air 95 GW, dan bioenergi 57 GW, namun pemanfaatannya baru 16,28 GW atau kurang dari 0,5 persen. Ruangnya masih amat besar.

Transisi: Sebagai penutup, apa tiga langkah paling realistis yang perlu kita bawa pulang hari ini?
-->

---
class: slide-forest
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>KESIMPULAN REALISTIS</span></div>
    <h2>Transisi bertahap, bukan satu teknologi ajaib.</h2>
  </div>
  <div class="grid grid-cols-12 gap-5 my-4 items-stretch">
    <div v-click class="col-span-5 surface-card border-l-4 !border-l-[#5AB074] flex flex-col justify-between">
      <div>
        <div class="font-mono-num text-xs text-[#5AB074] font-semibold mb-2">TAHAP 1 · SEKARANG (0-3 TAHUN)</div>
        <h3 class="text-2xl font-bold mb-2">Surya + LFP + Biogas</h3>
        <p class="text-sm text-muted">
          Pompa surya, cold storage desa, drone NMC, dan digester limbah ternak.
        </p>
      </div>
      <div class="font-mono-num text-xs text-[#5AB074] pt-4">Sudah terbukti &amp; ekonomis di lapangan</div>
    </div>
    <div class="col-span-7 flex flex-col gap-3.5 justify-between">
      <div v-click class="surface-card border-l-4 !border-l-[#F0AD3C] py-3.5">
        <div class="font-mono-num text-xs text-accent font-semibold mb-1">TAHAP 2 · MENENGAH (3-8 TAHUN)</div>
        <h3 class="text-xl font-bold mb-1">Mikrogrid Hibrida &amp; Sodium-Ion</h3>
        <p class="text-sm text-muted">
          Paduan surya-biogas-mikrohidro, baterai murah Sodium-ion, dan traktor listrik kecil.
        </p>
      </div>
      <div v-click class="rounded-[10px] border border-dashed border-[#F4EFE6]/35 px-5 py-3.5 bg-[#142B20]/40">
        <div class="font-mono-num text-xs text-muted font-semibold mb-1">TAHAP 3 · PANJANG (&gt;2030)</div>
        <h3 class="text-xl font-bold mb-1">V2G, Solid-State &amp; Hub Amonia Hijau</h3>
        <p class="text-sm text-muted">
          Baterai solid-state komersial, armada traktor V2G, dan pupuk amonia hijau skala koperasi.
        </p>
      </div>
    </div>
  </div>
  <div class="flex justify-between items-center pt-3 border-t border-[#F4EFE6]/15 text-sm">
    <span>Terima kasih. Silakan jika ada pertanyaan.</span>
    <span class="font-mono-num text-accent">Kelompok &lt;isi nanti&gt;</span>
  </div>
</div>

<!--
**Pesan utama: Strategi terbaik adalah memadukan teknologi yang sudah terbukti hari ini sambil menyiapkan infrastruktur untuk tahap berikutnya.**

Jadi kesimpulannya tiga tahap yang realistis. [KLIK] Jangka pendek sekarang, langsung fokus pada pompa surya, baterai LFP, drone NMC, dan biogas limbah ternak. [KLIK] Jangka menengah, mikrogrid hibrida desa, Sodium-ion yang lebih murah, dan traktor listrik kecil mulai masuk. [KLIK] Baru untuk jangka panjang pasca-2030 kita melihat peran solid-state, traktor V2G, dan hub koperasi pupuk amonia hijau. Semua data lengkap, rumus lanjutan, kalkulator mini, dan 30 daftar pustaka sudah kami rangkum lengkap sebagai bahan bacaan. Terima kasih Pak Aldon dan teman-teman, kami buka sesi tanya jawab.
-->
