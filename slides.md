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
  ogDescription: Jenis baterai di bidang pertanian dan prospek sumber energi pertanian masa depan, disertai halaman materi dan sumber terverifikasi.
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
**Pesan utama: Pertanian modern tidak hanya soal tanah dan air, tapi soal bagaimana energi disimpan dan dipakai di lahan.**

Selamat pagi Pak Aldon dan teman-teman. Hari ini kelompok kami membahas peran baterai di bidang pertanian dan arah sumber energi pertanian ke depannya. Fokusnya langsung ke dua hal yang Bapak minta: baterai apa saja yang dipakai di lapangan, lalu energi apa yang realistis menggantikan solar di masa depan.

Transisi: Sebelum masuk ke jenis baterainya, mari lihat dulu seberapa besar energi yang sebenarnya dipakai oleh sektor pangan.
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
        <div class="font-display font-bold text-lg">Menyimpan energi lokal saat matahari atau angin tidak stabil.</div>
      </div>
    </div>
  </div>
</div>

<SlideFooter section="Konteks" />

<!--
**Pesan utama: Rantai pangan dunia menyerap sekitar 30 persen energi global, dan baterai menjadi jembatan supaya lahan bisa lepas dari solar.**

Menurut laporan gabungan FAO dan IRENA, sekitar sepertiga energi dunia dipakai untuk memproduksi, mengolah, sampai mendistribusikan pangan. Di lapangan, beban terbesarnya ada di pompa irigasi, mesin traktor, dan pendingin pascapanen yang mayoritas masih memakai solar. Padahal di sekitar lahan ada matahari dan limbah organik; masalahnya cuma satu, energi itu butuh disimpan dengan baterai yang tepat.

Transisi: Karena itu, pembahasan kita hari ini terbagi jadi dua alur yang saling terhubung.
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-center pb-10">
  <div class="kicker">
    <span class="cell-stamp" aria-hidden="true"><i /><i /><i class="dim" /><i class="dim" /></span>
    <span>Alur Pembahasan</span>
  </div>
  <h2 class="mb-10">Dua pertanyaan inti yang kita bedah hari ini.</h2>
  <div class="grid grid-cols-11 gap-4 items-center">
    <div v-click class="col-span-5 surface-card border-t-4 !border-t-[#173225]">
      <div class="font-mono-num text-xs text-muted mb-2">BAGIAN 01</div>
      <h3 class="text-2xl font-bold mb-2">Jenis Baterai di Pertanian</h3>
      <p class="text-sm text-muted">
        Timbal-asam, Lithium-ion, Nikel, Flow, Sodium-ion, Solid-state, plus superkapasitor.
      </p>
    </div>
    <div v-after class="col-span-1 flex justify-center">
      <svg viewBox="0 0 60 24" width="52" height="24" aria-hidden="true">
        <path d="M4 12 L48 12" stroke="#8E4D04" stroke-width="3" class="flow-line" />
        <polyline points="42,6 50,12 42,18" fill="none" stroke="#8E4D04" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>
    <div v-click class="col-span-5 surface-card border-t-4 !border-t-[#8E4D04]">
      <div class="font-mono-num text-xs text-muted mb-2">BAGIAN 02</div>
      <h3 class="text-2xl font-bold mb-2">Energi Pertanian Masa Depan</h3>
      <p class="text-sm text-muted">
        Surya &amp; agrivoltaik, biogas, angin, mikrohidro, hidrogen, hingga mikrogrid hibrida.
      </p>
    </div>
  </div>
</div>

<SlideFooter section="Peta Materi" />

<!--
**Pesan utama: Kita mulai dari teknologi penyimpanan baterainya dulu, baru melihat sumber energi masa depan yang mengisinya.**

Supaya gampang diingat, alurnya dibagi dua. Pertama, kita urutkan semua jenis baterai yang dipakai di lahan, dari aki paling umum sampai teknologi baru, lengkap dengan kecocokan alatnya. Kedua, kita lihat sumber energi masa depan yang masuk akal untuk mengisi baterai tersebut, termasuk data potensi di Indonesia.

Transisi: Langsung masuk ke bagian pertama: jenis baterai yang digunakan di bidang pertanian.
-->

---
class: slide-forest
transition: fade-out
---

<div class="h-full flex flex-col justify-center pb-8">
  <div class="kicker">
    <span class="cell-stamp" aria-hidden="true"><i /><i /><i /><i class="dim" /></span>
    <span>Bagian 01</span>
  </div>
  <h1
    v-motion
    :initial="{ opacity: 0, x: -20 }"
    :enter="{ opacity: 1, x: 0, transition: { duration: 480 } }"
    class="!text-6xl mb-4"
  >
    Jenis Baterai<br />di Pertanian
  </h1>
  <p class="text-xl text-muted max-w-xl">
    Tidak ada satu baterai untuk semua alat tani.
  </p>
</div>

<SlideFooter section="Bagian 01" />

<!--
**Pesan utama: Pemilihan baterai di pertanian bergantung pada bobot alat, frekuensi pakai, dan biaya per siklus.**

Masuk ke bagian pertama. Di bengkel dan lahan pertanian, setiap alat punya tuntutan berbeda: ada yang butuh arus start besar sebentar, ada yang butuh bobot sangat ringan supaya bisa terbang, dan ada yang diam di gudang bertahun-tahun. Kita mulai dari baterai yang paling sering ditemui di desa: timbal-asam.

Transisi: Jenis pertama adalah aki timbal-asam.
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
      <div class="kicker"><span>01 / BATERAI KONVENSIONAL</span></div>
      <h2>Murah di awal, tapi berat dan cepat aus.</h2>
    </div>
    <div class="grid grid-cols-12 gap-3 items-stretch">
      <div class="col-span-6 flex flex-col gap-3">
        <div v-click class="surface-card py-3">
          <div class="font-mono-num text-2xl font-bold text-accent">30-50 <span class="text-sm font-normal">Wh/kg</span></div>
          <div class="text-xs text-muted mt-0.5">Densitas rendah, fisik berat</div>
        </div>
        <div v-click class="surface-card py-3">
          <div class="font-mono-num text-2xl font-bold">500-1.000</div>
          <div class="text-xs text-muted mt-0.5">Siklus hidup, daur ulang &gt;95%</div>
        </div>
      </div>
      <figure class="col-span-6 photo-frame flex flex-col justify-between m-0">
        <img src="/images/batteries/lead-acid-agm.jpg" width="960" height="640" alt="Contoh fisik baterai timbal-asam AGM 12 volt 100 Ah" class="h-[132px]" />
        <figcaption class="photo-caption">Contoh fisik: aki AGM 12V 100Ah (Wikimedia, CC BY 2.0)</figcaption>
      </figure>
    </div>
    <div v-click class="text-sm border-l-2 border-[#173225] pl-4">
      <strong>Pemakaian nyata:</strong> starter traktor, pompa surya skala kecil, cadangan listrik kandang.
    </div>
  </div>
</div>

<SlideFooter section="Bagian 01 · Timbal-Asam" />

<!--
**Pesan utama: Timbal-asam masih dominan untuk starter mesin dan pompa kecil karena murah di awal, tapi batas pakai aman hanya separuh kapasitas.**

Timbal-asam ada tiga tipe utama: flooded atau aki basah yang perlu tambah air suling, lalu AGM dan Gel yang tertutup rapat sehingga minim perawatan. Kelebihannya jelas: harga beli murah, mudah dicari di kecamatan, dan tingkat daur ulang timbalnya di atas 95 persen. Kelemahannya: berat dengan densitas 30 sampai 50 Wh/kg, efisiensi sekitar 75 sampai 80 persen, dan jangan sering dikuras di bawah 50 persen DoD agar tidak cepat soak.

Transisi: Kalau ingin baterai yang lebih ringan, awet, dan bisa dikuras lebih dalam, industri pertanian kini beralih ke Lithium-ion.
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>02 / LITHIUM-ION</span></div>
    <h2>Dua kimia utama: LFP untuk awet, NMC untuk ringan.</h2>
  </div>
  <div class="grid grid-cols-2 gap-6 my-auto">
    <div v-click class="surface-card flex flex-col gap-2.5 py-3">
      <div class="flex justify-between items-baseline">
        <h3 class="text-xl font-bold">LFP (LiFePO4)</h3>
        <span class="font-mono-num text-xs text-accent font-semibold">80% pangsa BESS baru</span>
      </div>
      <figure class="photo-frame m-0">
        <img src="/images/batteries/lfp-prismatic.jpg" width="960" height="720" alt="Deretan sel prismatik LiFePO4 warna kuning untuk bank baterai" class="h-[88px]" />
        <figcaption class="photo-caption">Sel prismatik LiFePO4 (Wikimedia, CC BY-SA 4.0)</figcaption>
      </figure>
      <SpecBar label="Densitas energi" value-text="hingga 220 Wh/kg" :percent="74" tone="green" />
      <SpecBar label="Siklus hidup" value-text="2.000-7.000 siklus" :percent="90" tone="green" :delay-ms="120" />
      <SpecBar label="Biaya paket relatif" value-text="$90-120/kWh" :percent="44" tone="amber" :delay-ms="220" />
      <div class="text-xs text-muted">
        Tahan panas, tanpa kobalt. Cocok untuk pompa surya, traktor, dan penyimpanan lahan.
      </div>
    </div>
    <div v-click class="surface-card flex flex-col gap-2.5 py-3">
      <div class="flex justify-between items-baseline">
        <h3 class="text-xl font-bold">NMC (Li-Ni-Mn-Co)</h3>
        <span class="font-mono-num text-xs text-muted font-semibold">Energi paling padat</span>
      </div>
      <figure class="photo-frame m-0">
        <img src="/images/batteries/li-ion-18650.jpg" width="960" height="888" alt="Sel silinder Lithium-ion 18650 sebelum disegel" class="h-[88px]" />
        <figcaption class="photo-caption">Sel silinder Li-ion 18650 (Wikimedia, CC BY-SA 3.0)</figcaption>
      </figure>
      <SpecBar label="Densitas energi" value-text="150-280 Wh/kg" :percent="96" tone="amber" />
      <SpecBar label="Siklus hidup" value-text="1.500-3.000 siklus" :percent="50" tone="soil" :delay-ms="120" />
      <SpecBar label="Biaya paket relatif" value-text="$220-250/kWh" :percent="82" tone="soil" :delay-ms="220" />
      <div class="text-xs text-muted">
        Ringan untuk muatan tinggi. Cocok untuk drone penyemprot dan robot panen.
      </div>
    </div>
  </div>
</div>

<SlideFooter section="Bagian 01 · Lithium-Ion" />

<!--
**Pesan utama: Di pertanian, LFP menang di keawetan dan keamanan panas, sedangkan NMC dipilih saat bobot alat menjadi batas utama.**

Harga baterai Lithium-ion sudah turun sekitar 90 persen sejak 2010 menurut IEA, dengan efisiensi pengisian bolak-balik di kisaran 90 sampai 95 persen. Kita wajib membedakan dua kimianya. Pertama, LFP tidak memakai nikel atau kobalt, lebih stabil di suhu panas lapangan, dan umurnya bisa 2.000 sampai 7.000 siklus, sehingga menguasai 80 persen penyimpanan energi baru. Kedua, NMC jauh lebih padat energi hingga 280 Wh/kg, jadi dipakai ketika alat harus ringan meski lebih mahal dan sensitif panas.

Transisi: Supaya tidak hanya teori, mari lihat dua alat pertanian nyata yang sudah diproduksi memakai baterai ini.
-->

---
class: slide-forest
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>02B / CONTOH NYATA DI LAPANGAN</span></div>
    <h2>Dua mesin listrik yang sudah beroperasi di lahan.</h2>
  </div>
  <div class="grid grid-cols-12 gap-6 my-auto">
    <div v-click class="col-span-7 surface-card flex flex-col justify-between gap-4">
      <div class="flex justify-between items-start">
        <div>
          <div class="font-mono-num text-xs text-accent">TRAKTOR LISTRIK</div>
          <h3 class="text-2xl font-bold mt-1">Fendt e100 Vario</h3>
        </div>
        <div class="big-figure text-5xl text-accent">
          <CountUp :to="100" suffix=" kWh" :duration="650" />
        </div>
      </div>
      <div class="grid grid-cols-3 gap-3 pt-2 border-t border-[#F4EFE6]/15 font-mono-num text-xs">
        <div>
          <div class="text-muted">Daya kontinu</div>
          <div class="text-base font-semibold mt-0.5">55 kW (75 hp)</div>
        </div>
        <div>
          <div class="text-muted">Torsi puncak</div>
          <div class="text-base font-semibold mt-0.5">347 Nm</div>
        </div>
        <div>
          <div class="text-muted">Fast charge DC</div>
          <div class="text-base font-semibold mt-0.5">80 kW CCS</div>
        </div>
      </div>
    </div>
    <div v-click class="col-span-5 surface-card flex flex-col justify-between gap-4">
      <div>
        <div class="font-mono-num text-xs text-accent">DRONE SEMPROT</div>
        <h3 class="text-2xl font-bold mt-1">DJI Agras T50</h3>
      </div>
      <div class="flex items-baseline gap-3">
        <div class="big-figure text-5xl text-accent">
          <CountUp :to="1.57" :decimals="2" suffix=" kWh" :duration="650" />
        </div>
        <span class="font-mono-num text-xs text-muted">bobot 12,1 kg</span>
      </div>
      <div class="pt-2 border-t border-[#F4EFE6]/15 font-mono-num text-xs flex justify-between">
        <span class="text-muted">Isi ulang cepat (9 kW)</span>
        <span class="font-semibold text-[#F4EFE6]">9-12 menit</span>
      </div>
    </div>
  </div>
</div>

<SlideFooter section="Bagian 01 · Studi Alat" />

<!--
**Pesan utama: Traktor butuh kapasitas besar dan torsi tinggi, sedangkan drone penyemprot mengejar bobot ringan dan isi ulang super cepat.**

Ini dua contoh spesifikasi pabrikan asli. Di kiri ada traktor listrik Fendt e107 Vario dengan paket baterai 100 kWh, torsi puncak 347 Nm, dan bisa diisi cepat DC hingga 80 kW. Di kanan ada drone semprot DJI Agras T50 yang banyak dipakai di perkebunan sawit dan padi: baterai DB1560-nya berkapasitas 30.000 mAh pada 52,22 volt atau sekitar 1,57 kWh dengan bobot 12,1 kg, bisa diisi ulang 9 sampai 12 menit memakai charger 9 kW. Keduanya menunjukkan kenapa kimia Lithium-ion sangat krusial untuk alat bergerak.

Transisi: Lalu bagaimana nasib baterai lama berbasis nikel seperti NiCd dan NiMH?
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>03 / BATERAI NIKEL (NiMH &amp; NiCd)</span></div>
    <h2>Makin ditinggalkan di pertanian modern.</h2>
  </div>
  <div class="grid grid-cols-12 gap-6 items-center my-auto">
    <div class="col-span-7 flex flex-col gap-3">
      <div v-click class="surface-card opacity-95">
        <div class="font-display font-bold text-lg">1. Kalah densitas &amp; self-discharge tinggi</div>
        <div class="text-sm text-muted mt-1">60-120 Wh/kg; muatan cepat habis sendiri saat disimpan di gudang.</div>
      </div>
      <div v-click class="surface-card opacity-85">
        <div class="font-display font-bold text-lg">2. Efek memori pada NiCd</div>
        <div class="text-sm text-muted mt-1">Kapasitas semu menyusut jika sering dicas sebelum kosong.</div>
      </div>
      <div v-click class="surface-card opacity-75">
        <div class="font-display font-bold text-lg">3. Kadmium beracun dibatasi regulasi</div>
        <div class="text-sm text-muted mt-1">Regulasi Baterai EU 2023/1542 memperketat limbah logam berat.</div>
      </div>
    </div>
    <div class="col-span-5 flex flex-col items-center gap-3">
      <figure class="photo-frame w-full m-0">
        <img src="/images/batteries/nickel-nimh-nicd.jpg" width="960" height="960" alt="Contoh fisik baterai isi ulang Ni-Cd berwarna merah dan Ni-MH berwarna hijau" class="h-[238px] bg-white" style="object-fit: contain;" />
        <figcaption class="photo-caption">Fisik sel Ni-Cd (kiri) &amp; Ni-MH (tengah). Wikimedia, CC BY-SA 4.0</figcaption>
      </figure>
      <div class="w-full px-1">
        <SpecBar label="Posisi di alat tani baru" value-text="Tergeser Li-ion" :percent="22" tone="muted" />
      </div>
    </div>
  </div>
</div>

<SlideFooter section="Bagian 01 · Baterai Nikel" />

<!--
**Pesan utama: Baterai NiCd dan NiMH makin ditinggalkan karena kalah efisien dari Lithium-ion dan terbentur aturan lingkungan soal kadmium.**

Dulu baterai berbasis nikel seperti NiCd dan NiMH sering ada di perkakas kebun nirkabel dan instrumen ukur lapangan. Sekarang posisinya tergeser. Densitasnya cuma 60 sampai 120 Wh/kg, tingkat pengosongan sendiri lebih cepat, dan NiCd punya efek memori serta logam kadmium yang sangat beracun bagi tanah. Regulasi seperti EU Battery Regulation 2023/1542 makin menekan pemakaian kadmium, sehingga alat tani portabel baru praktis beralih ke Lithium-ion.

Transisi: Kalau tadi semua baterai menyatukan elektroda di dalam satu kotak, jenis berikutnya justru menyimpan energi dalam tangki cairan.
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>04 / FLOW BATTERY (VANADIUM REDOX)</span></div>
    <h2>Tangki cairan untuk penyimpanan lahan skala besar.</h2>
  </div>
  <div class="grid grid-cols-12 gap-4 items-center my-auto">
    <div class="col-span-8">
      <FlowBatteryDiagram />
    </div>
    <figure class="col-span-4 photo-frame m-0">
      <img src="/images/batteries/vrfb-unsw.jpg" width="960" height="720" alt="Instalasi fisik Vanadium Redox Flow Battery dengan jaringan pipa elektrolit di UNSW" class="h-[196px]" />
      <figcaption class="photo-caption">Unit nyata VRFB (stack &amp; pipa), UNSW (Wikimedia, CC BY-SA 4.0)</figcaption>
    </figure>
  </div>
  <div class="grid grid-cols-3 gap-4">
    <div v-click class="surface-card py-3">
      <div class="font-mono-num text-lg font-bold text-accent">10.000-20.000</div>
      <div class="text-xs text-muted">Siklus elektrolit (stack perlu perawatan)</div>
    </div>
    <div v-click class="surface-card py-3">
      <div class="font-mono-num text-lg font-bold">4-12+ jam</div>
      <div class="text-xs text-muted">Unggul untuk durasi panjang</div>
    </div>
    <div v-click class="surface-card py-3">
      <div class="font-mono-num text-lg font-bold">70-85% RTE</div>
      <div class="text-xs text-muted">Fisik besar, hanya untuk stasioner</div>
    </div>
  </div>
</div>

<SlideFooter section="Bagian 01 · Flow Battery" />

<!--
**Pesan utama: Keunggulan unik flow battery adalah daya dan kapasitasnya bisa diperbesar terpisah, cocok untuk mikrogrid pertanian besar.**

Pada Vanadium Redox Flow Battery, energi disimpan dalam dua tangki cairan elektrolit di luar sel. Jadi kalau butuh listrik tahan lebih lama, kita cukup memperbesar tangkinya tanpa mengganti stack di tengah. Umur elektrolitnya bisa mencapai 10.000 sampai 20.000 siklus dan tidak mudah terbakar. Memang ada perbedaan angka di beberapa studi yang mencatat 2.000 sampai 2.500 siklus untuk komponen stack, dan efisiensinya lebih rendah di 70 sampai 85 persen karena butuh pompa sirkulasi. Karena berat dan besar, baterai ini tidak untuk traktor, melainkan untuk gudang pendingin atau mikrogrid kawasan tani.

Transisi: Selain flow battery, ada dua teknologi yang ramai dibicarakan untuk masa depan: Sodium-ion dan Solid-state.
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>05 / TEKNOLOGI BARU &amp; RISET</span></div>
    <h2>Sodium-ion mulai hadir, Solid-state masih menunggu.</h2>
  </div>
  <div class="grid grid-cols-2 gap-8 my-auto">
    <div v-click class="surface-card border-t-4 !border-t-[#8E4D04] flex flex-col gap-3">
      <div class="flex justify-between items-center">
        <span class="font-mono-num text-xs font-semibold text-accent">TAHAP: KOMERSIALISASI AWAL</span>
        <span class="font-mono-num text-xs text-muted">2024-2030</span>
      </div>
      <h3 class="text-2xl font-bold">Sodium-Ion (Na-ion)</h3>
      <div class="grid grid-cols-12 gap-3 items-center">
        <div class="col-span-7">
          <div class="big-figure text-5xl text-accent">
            -<CountUp :to="30" suffix="%" :duration="600" />
          </div>
          <p class="text-xs text-muted mt-1.5">Potensi biaya produksi di bawah LFP tanpa litium.</p>
        </div>
        <figure class="col-span-5 photo-frame m-0">
          <img src="/images/batteries/sodium-ion-cells.jpg" width="960" height="1057" alt="Empat sel baterai Sodium-ion silinder 2,5 Ah" class="h-[112px]" />
          <figcaption class="photo-caption">Sel Na-ion 2,5 Ah</figcaption>
        </figure>
      </div>
      <p class="text-xs text-muted">
        Tantangan: densitas masih di bawah LFP; sangat menjanjikan untuk penyimpanan surya desa berbiaya rendah.
      </p>
    </div>
    <div v-click class="surface-card border-t-4 !border-t-[#4A544C] flex flex-col gap-3">
      <div class="flex justify-between items-center">
        <span class="font-mono-num text-xs font-semibold text-muted">TAHAP: RISET &amp; PROTOTIPE</span>
        <span class="font-mono-num text-xs text-muted">&gt;2030</span>
      </div>
      <h3 class="text-2xl font-bold">Solid-State</h3>
      <div class="big-figure text-5xl">
        &gt;2030
      </div>
      <p class="text-sm">
        Mengganti elektrolit cair yang mudah terbakar dengan elektrolit padat berdensitas lebih tinggi.
      </p>
      <p class="text-xs text-muted">
        Status jujur: masih terkendala biaya manufaktur dan resistansi antarmuka; belum siap untuk petani hari ini.
      </p>
    </div>
  </div>
</div>

<SlideFooter section="Bagian 01 · Teknologi Baru" />

<!--
**Pesan utama: Sodium-ion realistis masuk ke penyimpanan desa dalam beberapa tahun dekat, sedangkan solid-state masih di tahap riset menuju pasca-2030.**

Kita perlu jujur soal tingkat kesiapan teknologi baru. Pertama, Sodium-ion memakai natrium yang jauh lebih melimpah daripada litium. IEA mencatat biaya produksinya berpotensi sampai 30 persen lebih murah dari LFP, jadi sangat menarik untuk penyimpanan listrik desa dan pompa surya berbiaya rendah meski bobotnya masih agak lebih berat. Kedua, Solid-state sering dipromosikan sangat aman dan padat energi, tapi laporan IEA menegaskan komersialisasinya baru mengarah ke setelah 2030 karena masalah biaya produksi massal dan antarmuka elektrolit padat.

Transisi: Sebelum menutup bagian baterai, ada satu perangkat pelengkap yang bukan baterai tapi sering menyelamatkan umur baterai alat tani.
-->

---
class: slide-forest
---

<div class="h-full grid grid-cols-12 gap-8 items-center pb-10">
  <div class="col-span-7">
    <div class="kicker"><span>06 / PELENGKAP: SUPERKAPASITOR</span></div>
    <h2 class="mb-4">Bukan baterai, tapi pelindung lonjakan arus.</h2>
    <PowerSpikeChart />
  </div>
  <div class="col-span-5 flex flex-col gap-3">
    <figure class="photo-frame m-0">
      <img src="/images/batteries/supercapacitor-modules.jpg" width="960" height="541" alt="Sel dan modul superkapasitor industri Maxwell" class="h-[118px] bg-white" style="object-fit: contain;" />
      <figcaption class="photo-caption">Contoh sel &amp; modul superkapasitor (Wikimedia, CC BY-SA 3.0)</figcaption>
    </figure>
    <div class="grid grid-cols-2 gap-3">
      <div v-click class="surface-card py-2.5">
        <div class="font-mono-num text-xl font-bold text-accent">
          &gt;<CountUp :to="100000" :duration="700" />
        </div>
        <div class="text-[11px] text-muted mt-0.5">Siklus, respons detik</div>
      </div>
      <div v-click class="surface-card py-2.5">
        <div class="font-mono-num text-xl font-bold">5-10 Wh/kg</div>
        <div class="text-[11px] text-muted mt-0.5">Energi kecil (pelengkap)</div>
      </div>
    </div>
    <div v-click class="text-xs text-muted leading-relaxed">
      Dipasangkan sebagai <strong class="text-[#F4EFE6]">HESS</strong> pada pompa surya dan traktor listrik agar arus start tinggi tidak merusak sel Li-ion.
    </div>
  </div>
</div>

<SlideFooter section="Bagian 01 · Superkapasitor" />

<!--
**Pesan utama: Superkapasitor menyimpan energi sedikit, tapi daya sesaatnya sangat tinggi untuk menyerap lonjakan arus start motor.**

Superkapasitor bukan baterai karena menyimpan muatan secara elektrostatis, bukan reaksi kimia lambat. Densitas energinya memang kecil, hanya 5 sampai 10 Wh/kg, jadi tidak bisa menyalakan traktor sendirian. Tapi saat motor pompa irigasi baru dinyalakan atau traktor menanjak membajak tanah keras, terjadi lonjakan arus sesaat. Dalam sistem hibrida atau HESS, superkapasitor mengambil lonjakan itu sehingga arus dari baterai Li-ion tetap rata dan umur pakainya meningkat signifikan.

Transisi: Mari kita rangkum semua jenis baterai tadi dalam satu tabel perbandingan.
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>RINGKASAN BAGIAN 01</span></div>
    <h2>Perbandingan spesifikasi utama baterai pertanian.</h2>
  </div>
  <div class="my-auto">
    <table class="data-table">
      <thead>
        <tr>
          <th>Jenis Baterai</th>
          <th>Densitas (Wh/kg)</th>
          <th>Siklus Hidup</th>
          <th>Efisiensi (RTE)</th>
          <th>Biaya Relatif</th>
        </tr>
      </thead>
      <tbody>
        <tr v-click>
          <td class="font-semibold">Timbal-Asam</td>
          <td class="font-mono-num">30-50</td>
          <td class="font-mono-num">500-1.000</td>
          <td class="font-mono-num">75-80%</td>
          <td>Rendah di awal</td>
        </tr>
        <tr v-click>
          <td class="font-semibold text-accent">Li-ion LFP</td>
          <td class="font-mono-num">140-220</td>
          <td class="font-mono-num">2.000-7.000</td>
          <td class="font-mono-num">90-95%</td>
          <td>Menengah, LCOS rendah</td>
        </tr>
        <tr v-click>
          <td class="font-semibold">Li-ion NMC</td>
          <td class="font-mono-num">150-280</td>
          <td class="font-mono-num">1.500-3.000</td>
          <td class="font-mono-num">90-95%</td>
          <td>Tinggi ($220-250/kWh)</td>
        </tr>
        <tr v-click>
          <td class="font-semibold">NiMH / NiCd</td>
          <td class="font-mono-num">60-120</td>
          <td class="font-mono-num">500-3.000</td>
          <td class="font-mono-num">70-91%</td>
          <td>Tinggi &amp; makin terbatas</td>
        </tr>
        <tr v-click>
          <td class="font-semibold">Flow (VRFB)</td>
          <td class="font-mono-num">20-70</td>
          <td class="font-mono-num">10.000-20.000*</td>
          <td class="font-mono-num">70-85%</td>
          <td>Tinggi, hemat durasi panjang</td>
        </tr>
        <tr v-click>
          <td class="font-semibold">Sodium-Ion</td>
          <td class="font-mono-num">100-160</td>
          <td class="font-mono-num">3.000+</td>
          <td class="font-mono-num">85-90%</td>
          <td>Target ~30% &lt; LFP</td>
        </tr>
      </tbody>
    </table>
    <p class="text-[11px] font-mono-num text-muted mt-2">
      *Rentang 10.000-20.000 merujuk elektrolit VRFB; komponen stack/membran memerlukan peremajaan lebih awal.
    </p>
  </div>
</div>

<SlideFooter section="Bagian 01 · Perbandingan" />

<!--
**Pesan utama: Jika dihitung biaya per siklus jangka panjang, LFP unggul untuk pemakaian harian, sementara VRFB unggul di durasi panjang.**

Tabel ini memudahkan kita membandingkan keenam kimia secara cepat. Timbal-asam memang murah saat dibeli, tapi karena siklusnya pendek, biaya per kWh sepanjang umur pakai justru lebih tinggi daripada LFP. LFP punya keseimbangan terbaik antara efisiensi 90 sampai 95 persen, harga paket yang turun, dan umur panjang. NMC kita simpan khusus untuk alat yang wajib ringan, sedangkan Flow dan Sodium-ion mengisi kebutuhan penyimpanan stasioner skala besar atau berbiaya ekonomis.

Transisi: Sekarang kita terjemahkan angka tabel itu langsung ke alat pertanian di lapangan.
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>MATRIKS PEMILIHAN</span></div>
    <h2>Baterai mana cocok untuk alat pertanian apa?</h2>
  </div>
  <div class="flex flex-col gap-3.5 my-auto">
    <div v-click class="grid grid-cols-12 items-center surface-card py-3">
      <div class="col-span-4 font-display font-bold text-lg">Pompa Irigasi Surya</div>
      <div class="col-span-3 font-mono-num text-sm font-semibold text-accent">LFP (atau Pb-Acid)</div>
      <div class="col-span-5 text-sm text-muted">Siklus harian awet; tambah tangki air agar kapasitas baterai hemat.</div>
    </div>
    <div v-click class="grid grid-cols-12 items-center surface-card py-3">
      <div class="col-span-4 font-display font-bold text-lg">Traktor Listrik</div>
      <div class="col-span-3 font-mono-num text-sm font-semibold text-accent">LFP / NMC + SC</div>
      <div class="col-span-5 text-sm text-muted">Kapasitas besar (100 kWh), tahan getaran, dan sanggup isi ulang cepat.</div>
    </div>
    <div v-click class="grid grid-cols-12 items-center surface-card py-3">
      <div class="col-span-4 font-display font-bold text-lg">Drone Semprot</div>
      <div class="col-span-3 font-mono-num text-sm font-semibold text-accent">Li-ion NMC</div>
      <div class="col-span-5 text-sm text-muted">Wajib densitas tinggi (bobot ringan) dan sanggup discharge C-rate tinggi.</div>
    </div>
    <div v-click class="grid grid-cols-12 items-center surface-card py-3">
      <div class="col-span-4 font-display font-bold text-lg">Sensor IoT Lahan</div>
      <div class="col-span-3 font-mono-num text-sm font-semibold text-accent">Li-SOCl2 / LFP kecil</div>
      <div class="col-span-5 text-sm text-muted">Self-discharge amat rendah untuk operasi bertahun-tahun di cuaca ekstrem.</div>
    </div>
  </div>
</div>

<SlideFooter section="Bagian 01 · Cocok untuk Apa" />

<!--
**Pesan utama: Kuncinya sederhana: cek dulu apakah alatnya diam, berjalan di tanah, terbang, atau ditinggal di sawah bertahun-tahun.**

Kalau ditanya dosen baterai mana yang paling bagus, jawaban paling tepat adalah tergantung alatnya. Pompa irigasi surya cocok dengan LFP, atau timbal-asam kalau modal awal sangat terbatas, apalagi jika dikombinasikan dengan tandon air elevasi. Traktor listrik butuh LFP atau NMC berkapasitas besar plus superkapasitor untuk meredam lonjakan beban bajak. Drone penyemprot wajib NMC karena tiap gram bobot mengurangi muatan pestisida. Sedangkan sensor IoT kelembapan tanah cocok memakai Li-SOCl2 sekali pakai yang tahan bertahun-tahun atau LFP mini dengan panel surya kecil.

Transisi: Baterai hanyalah tempat menyimpan. Sekarang kita masuk ke pertanyaan kedua: dari mana sumber energi pertanian ke depannya?
-->

---
class: slide-forest
transition: fade-out
---

<div class="h-full flex flex-col justify-center pb-8">
  <div class="kicker">
    <span class="cell-stamp" aria-hidden="true"><i /><i /><i /><i /></span>
    <span>Bagian 02</span>
  </div>
  <h1
    v-motion
    :initial="{ opacity: 0, x: -20 }"
    :enter="{ opacity: 1, x: 0, transition: { duration: 480 } }"
    class="!text-6xl mb-4"
  >
    Sumber Energi<br />Pertanian ke Depan
  </h1>
  <p class="text-xl text-muted max-w-xl">
    Pembangkit lokal di sekitar lahan, dipadukan dengan penyimpanan baterai.
  </p>
</div>

<SlideFooter section="Bagian 02" />

<!--
**Pesan utama: Pertanian masa depan tidak membeli semua energi dari luar, tapi memanen energi langsung dari matahari, limbah, air, dan angin di sekitar lahan.**

Masuk ke bagian kedua. Karena sifat energi terbarukan tidak selalu mengalir 24 jam, pembahasan sumber energi masa depan ini selalu berpasangan dengan baterai yang tadi kita bahas. Kita mulai dari sumber paling melimpah di negara tropis: tenaga surya.

Transisi: Pertama, tenaga surya, agrivoltaik, dan pompa irigasi.
-->

---
class: slide-paper
---

<div class="h-full grid grid-cols-12 gap-6 items-center pb-10">
  <div class="col-span-7">
    <div class="kicker"><span>01 / TENAGA SURYA &amp; AGRIVOLTAIK</span></div>
    <h2 class="mb-3">Satu lahan untuk pangan sekaligus listrik.</h2>
    <AgrivoltaicScene />
  </div>
  <div class="col-span-5 flex flex-col gap-3">
    <figure class="photo-frame m-0">
      <img src="/images/batteries/agrivoltaics-heggelbach.jpg" width="960" height="540" alt="Foto udara lokasi pilot agrivoltaik Fraunhofer ISE di lahan Heggelbach Jerman" class="h-[116px]" />
      <figcaption class="photo-caption">Lokasi nyata pilot Heggelbach, Jerman (Wikimedia, CC BY-SA 4.0)</figcaption>
    </figure>
    <div v-click class="surface-card py-2.5">
      <div class="flex items-baseline gap-2.5">
        <div class="big-figure text-4xl text-accent">
          +<CountUp :to="60" suffix="%" :duration="620" />
        </div>
        <div class="text-xs font-semibold">Efisiensi lahan (Fraunhofer ISE)</div>
      </div>
      <div class="text-[11px] text-muted mt-1">Panen sebagian komoditas turun 5-19%, nilai total lahan jauh lebih tinggi.</div>
    </div>
    <div v-click class="surface-card py-2.5">
      <div class="flex items-baseline gap-2.5">
        <div class="big-figure text-4xl">
          +<CountUp :to="50" suffix="%" :duration="620" />
        </div>
        <div class="text-xs font-semibold">Pendapatan pompa surya India (FAO)</div>
      </div>
      <div class="text-[11px] text-muted mt-1">Baterai LFP menjaga irigasi jalan saat mendung atau malam.</div>
    </div>
  </div>
</div>

<SlideFooter section="Bagian 02 · Tenaga Surya" />

<!--
**Pesan utama: Tenaga surya menjadi tulang punggung paling cepat diterapkan lewat pompa irigasi dan agrivoltaik, dengan baterai sebagai penyeimbang siang-malam.**

Di sini kita melihat konsep agrivoltaik: panel surya dipasang tinggi di atas lahan agar traktor dan tanaman tetap leluasa di bawahnya. Uji coba Fraunhofer ISE di Jerman menunjukkan efisiensi lahan gabungan naik lebih dari 60 persen; jujurnya memang hasil panen kentang dan gandum sempat turun sekitar 18 persen karena naungan, tapi naungan itu justru menahan penguapan air di daerah panas. Untuk pompa irigasi surya, laporan FAO mencatat pendapatan petani di India naik minimal 50 persen. Tantangannya jelas: panel berhenti saat malam, jadi butuh baterai LFP atau tandon air.

Transisi: Kalau matahari hanya ada siang hari, bagaimana dengan energi yang bisa dinyalakan kapan saja dari limbah lahan sendiri?
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>02 / BIOGAS, BIOMASSA, ANGIN &amp; MIKROHIDRO</span></div>
    <h2>Sumber lokal pelengkap saat matahari redup.</h2>
  </div>
  <div class="grid grid-cols-12 gap-5 my-auto">
    <div v-click class="col-span-7 surface-card border-t-4 !border-t-[#173225] flex flex-col justify-between">
      <div>
        <div class="font-mono-num text-xs text-accent font-semibold">BIOGAS &amp; BIOMASSA (DISPATCHABLE)</div>
        <h3 class="text-2xl font-bold mt-1 mb-2">Kotoran ternak &amp; residu panen</h3>
        <p class="text-sm text-muted">
          Bisa menyala malam hari untuk generator dan pengering gabah, plus menghasilkan pupuk organik (digestate).
        </p>
      </div>
      <div class="mt-4 pt-3 border-t border-[#1C231D]/15 flex items-baseline gap-3">
        <span class="big-figure text-4xl text-accent">~<CountUp :to="1000" suffix=" bcme" :duration="650" /></span>
        <span class="text-xs text-muted">potensi berkelanjutan global (IEA 2025)</span>
      </div>
    </div>
    <div class="col-span-5 flex flex-col gap-4">
      <div v-click class="surface-card">
        <div class="font-mono-num text-xs text-accent font-semibold">ANGIN SKALA KECIL</div>
        <div class="font-display font-bold text-lg mt-0.5">Pesisir &amp; lahan terbuka</div>
        <div class="text-xs text-muted mt-1">Cocok untuk pompa dan pengisian baterai di wilayah berangin konsisten seperti NTT atau Sulsel.</div>
      </div>
      <div v-click class="surface-card">
        <div class="font-mono-num text-xs text-accent font-semibold">MIKROHIDRO IRIGASI</div>
        <div class="font-display font-bold text-lg mt-0.5">Saluran air &amp; sungai desa</div>
        <div class="text-xs text-muted mt-1">Suplai listrik kontinu 24 jam; kontrol variable-speed menjaga debit musim kemarau.</div>
      </div>
    </div>
  </div>
</div>

<SlideFooter section="Bagian 02 · Energi Lokal" />

<!--
**Pesan utama: Biogas, angin kecil, dan mikrohidro melengkapi tenaga surya karena bisa memasok listrik di malam hari atau terus-menerus.**

Pertanian punya limbah melimpah: kotoran sapi, jerami padi, sekam, dan limbah sawit. Lewat digester biogas, limbah itu diubah jadi gas dan listrik yang bisa dinyalakan sesuai kebutuhan, sekaligus memangkas emisi metana. IEA 2025 memperkirakan potensi biogas berkelanjutan dunia hampir 1.000 bcme tanpa mengganggu lahan pangan. Di daerah yang tepat secara geografis, turbin angin kecil efektif di pesisir terbuka, sedangkan mikrohidro bisa dipasang langsung di saluran irigasi desa untuk memberi daya kontinu sehingga ukuran baterai bisa diperkecil.

Transisi: Lalu bagaimana dengan hidrogen hijau dan amonia hijau yang sering muncul di berita? Mari lihat kelayakannya secara jujur.
-->

---
class: slide-forest
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>03 / HIDROGEN &amp; AMONIA HIJAU</span></div>
    <h2>Potensial untuk pupuk, belum ekonomis untuk petani kecil.</h2>
  </div>
  <div class="grid grid-cols-12 gap-6 items-center my-auto">
    <div class="col-span-6 flex flex-col gap-4">
      <div class="surface-card flex flex-col gap-4">
        <div class="font-mono-num text-xs text-accent">EFISIENSI LISTRIK KE LISTRIK</div>
        <SpecBar label="Baterai Lithium-ion" value-text="90-95%" :percent="93" tone="green" :dark="true" />
        <SpecBar label="Hidrogen (Elektroliser -> Fuel Cell)" value-text="30-40%" :percent="35" tone="amber" :dark="true" :delay-ms="160" />
        <p class="text-xs text-muted">
          Biaya penyimpanan hidrogen masih &gt;250 EUR/MWh (Stanchev &amp; Hinov, 2025).
        </p>
      </div>
    </div>
    <div class="col-span-6 flex flex-col gap-4">
      <div v-click class="surface-card">
        <div class="font-display font-bold text-lg text-accent">Peran paling masuk akal</div>
        <p class="text-sm text-muted mt-1">
          Bahan baku <strong class="text-[#F4EFE6]">pupuk nitrogen (amonia hijau)</strong> dan penyimpanan musiman antar-musim panen.
        </p>
      </div>
      <div v-click class="surface-card">
        <div class="font-display font-bold text-lg">Model bisnis yang realistis</div>
        <p class="text-sm text-muted mt-1">
          Bukan per satu lahan, melainkan <strong class="text-[#F4EFE6]">hub koperasi klaster tani</strong> karena biaya elektroliser tinggi (Mirzania et al., 2025).
        </p>
      </div>
    </div>
  </div>
</div>

<SlideFooter section="Bagian 02 · Hidrogen & Amonia" />

<!--
**Pesan utama: Untuk listrik harian di lahan, baterai jauh lebih efisien dari hidrogen; hidrogen dan amonia hijau lebih tepat untuk industri pupuk dan skala koperasi.**

Banyak artikel memuji hidrogen hijau seolah langsung menggantikan semua traktor besok. Faktanya, efisiensi bolak-balik listrik menjadi hidrogen lalu kembali jadi listrik baru sekitar 30 sampai 40 persen, jauh di bawah baterai Li-ion yang 90 sampai 95 persen. Studi kelayakan tahun 2025 juga menunjukkan elektroliser di satu kebun tunggal belum ekonomis karena alat menganggur di luar musim tanam. Jadi peran hidrogen dan amonia hijau yang realistis adalah menggantikan gas alam pada produksi pupuk nitrogen dan dibangun bersama lewat hub koperasi atau kawasan industri tani.

Transisi: Kalau bukan satu pembangkit tunggal, lalu sistem seperti apa yang paling mungkin berkembang di lapangan?
-->

---
class: slide-paper
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>04 / MIKROGRID HIBRIDA &amp; KONTEKS INDONESIA</span></div>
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

<SlideFooter section="Bagian 02 · Mikrogrid & Indonesia" />

<!--
**Pesan utama: Mikrogrid hibrida yang memadukan surya, biogas, dan baterai adalah arsitektur paling adaptif, apalagi potensi EBT Indonesia sangat besar.**

Ini gambaran utuh pertanian energi masa depan. Siang hari panel surya mengisi baterai LFP atau Flow; malam atau musim hujan biogas dan mikrohidro ikut menopang. Di sisi beban, listrik dipakai untuk pompa presisi, gudang dingin yang menekan susut panen, sensor IoT, sampai traktor listrik yang saat parkir di luar musim tanam bisa bertindak sebagai cadangan daya V2G ke mikrogrid. Lihat data Kementerian ESDM 2026 di bawah: potensi EBT Indonesia mencapai 3.687 GW, didominasi surya 3.294 GW, air 95 GW, dan bioenergi 57 GW, namun pemanfaatannya baru 16,28 GW atau kurang dari setengah persen. Ruangnya masih sangat luas.

Transisi: Sebagai penutup, apa kesimpulan paling realistis yang perlu kita bawa pulang hari ini?
-->

---
class: slide-forest
---

<div class="h-full flex flex-col justify-between pb-10">
  <div>
    <div class="kicker"><span>KESIMPULAN REALISTIS</span></div>
    <h2>Transisi bertahap, bukan satu teknologi ajaib.</h2>
  </div>
  <div class="grid grid-cols-12 gap-5 my-auto items-stretch">
    <div v-click class="col-span-5 surface-card border-l-4 !border-l-[#5AB074] flex flex-col justify-between">
      <div>
        <div class="font-mono-num text-xs text-[#5AB074] font-semibold mb-2">TAHAP 1 · SEKARANG (0-3 TAHUN)</div>
        <h3 class="text-2xl font-bold mb-2">Surya + LFP + Biogas</h3>
        <p class="text-sm text-muted">
          Pompa irigasi surya, cold storage desa, drone NMC, dan digester limbah ternak.
        </p>
      </div>
      <div class="font-mono-num text-xs text-[#5AB074] pt-4">Sudah terbukti &amp; ekonomis di lapangan</div>
    </div>
    <div class="col-span-7 flex flex-col gap-4 justify-between">
      <div v-click class="surface-card border-l-4 !border-l-[#F0AD3C]">
        <div class="flex justify-between items-baseline mb-1">
          <h3 class="text-xl font-bold">Mikrogrid Hibrida &amp; Sodium-Ion</h3>
          <span class="font-mono-num text-xs text-accent">MENENGAH (3-8 TAHUN)</span>
        </div>
        <p class="text-sm text-muted">
          Kombinasi surya-bioenergi-mikrohidro, baterai murah Sodium-ion, dan traktor listrik kecil.
        </p>
      </div>
      <div v-click class="rounded-[10px] border border-dashed border-[#F4EFE6]/35 px-5 py-4 bg-[#142B20]/40">
        <div class="flex justify-between items-baseline mb-1">
          <h3 class="text-xl font-bold">V2G, Solid-State &amp; Hub Amonia Hijau</h3>
          <span class="font-mono-num text-xs text-muted">PANJANG (&gt;2030)</span>
        </div>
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

Jadi kesimpulannya tidak muluk-muluk. Dalam jangka pendek, kombinasi paling realistis di lapangan adalah pompa irigasi surya, baterai LFP, drone NMC, dan biogas dari limbah ternak atau panen. Untuk jangka menengah, mikrogrid hibrida pedesaan dan baterai Sodium-ion akan menurunkan biaya investasi. Baru untuk jangka panjang pasca-2030 kita melihat peran solid-state, traktor V2G, dan hub koperasi pupuk amonia hijau. Semua tabel data, penjelasan lengkap, dan 20 daftar pustaka juga sudah kami rangkum lengkap sebagai bahan bacaan. Terima kasih Pak Aldon dan teman-teman, kami buka sesi tanya jawab.
-->
