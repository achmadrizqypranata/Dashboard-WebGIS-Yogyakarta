// Heritage Data
const heritageData = [
    { name: "Hotel Toegoe", category: "Bangunan", city: "Kota Yogyakarta", province: "D.I Yogyakarta", description: "Hotel Toegoe terdiri dari 1 (satu) Bangunan Induk yang diapit oleh bangunan yang lebih kecil di kanan kirinya. Ketiga bangunan yang berdenah persegi panjang menghadap ke barat. Bangunan ini bergaya kolonial." },
    { name: "Gedung Societet Militer", category: "Bangunan", city: "Kota Yogyakarta", province: "D.I Yogyakarta", description: "Gedung Societet Militer merupakan salah satu bangunan bersejarah di Yogyakarta yang dibangun pada masa kolonial Belanda. Dahulu digunakan sebagai tempat pertemuan, hiburan, dan kegiatan sosial kalangan militer Belanda." },
    { name: "Candi Ngempon", category: "Bangunan", city: "Kabupaten Semarang", province: "Jawa Tengah", description: "Candi Ngempon merupakan kompleks candi Hindu yang terletak di Desa Ngempon, Kecamatan Bergas, Kabupaten Semarang, Jawa Tengah. Diperkirakan dibangun pada masa Mataram Kuno sekitar abad ke-9 hingga ke-10 Masehi." },
    { name: "Keraton Kasunanan Surakarta", category: "Situs", city: "Kota Surakarta", province: "Jawa Tengah", description: "Situs Cagar Budaya Keraton Kasunanan memiliki dua alun-alun yang berada di utara dan selatan keraton. Masjid Agung terletak di sebelah barat alun-alun, dan pendopo utama menghadap ke timur." },
    { name: "Rumah Dinas Bupati Purbalingga", category: "Bangunan", city: "Kabupaten Purbalingga", province: "Jawa Tengah", description: "Rumah Dinas Bupati Purbalingga terletak di Kelurahan Purbalingga lor, Kecamatan Purbalingga, Kabupaten Purbalingga." },
    { name: "Masjid Al Wustho Mangkunegaran", category: "Bangunan", city: "Kota Surakarta", province: "Jawa Tengah", description: "Komplek Masjid terdiri dari 2 bagian yaitu masjid dan bangunan pendukung yaitu, maligi, menara, kantor pengurus masjid beserta tempat tinggal mereka dan perpustakaan." },
    { name: "Benteng Vastenburg", category: "Situs", city: "Kota Surakarta", province: "Jawa Tengah", description: "Benteng Vastenburg merupakan benteng peninggalan Belanda yang dibangun pada abad ke-18 di pusat Kota Surakarta, Jawa Tengah. Dulunya berfungsi sebagai markas militer dan pusat pengawasan pemerintahan kolonial." },
    { name: "Candi Lawang", category: "Situs", city: "Kabupaten Boyolali", province: "Jawa Tengah", description: "Kompleks Candi Lawang terdapat lima struktur bangunan. Kelima struktur tersebut diberi kodifikasi untuk mempermudah penyebutan, yaitu Candi Induk, Candi Perwara I, II, III, dan IV." },
    { name: "Benteng Van Der Wijck", category: "Bangunan", city: "Kabupaten Kebumen", province: "Jawa Tengah", description: "Bangunan benteng peninggalan Belanda ini berdenah segi delapan, berlantai 2 dengan tinggi 10 meter, dan memiliki empat pintu masuk yang terletak pada keempat penjuru mata angin." },
    { name: "Gedung Pengadilan Negeri", category: "Bangunan", city: "Kabupaten Purbalingga", province: "Jawa Tengah", description: "Bangunan berdiri di atas batur setinggi lebih kurang 50cm dari muka tanah. Atap berbentuk pelana di tutup dengan genteng." },
    { name: "Kawasan Laweyan", category: "Kawasan", city: "Kota Surakarta", province: "Jawa Tengah", description: "Wilayah Kota Surakarta dapat dibagi secara makro ke dalam enam satuan ruang spesifik, yaitu: Kawasan Pecinan, Kawasan Arab, Kawasan Santri, Kawasan Ningrat, Kawasan Pejagalan, dan Kawasan Pengrajin." },
    { name: "Gardu Belanda Desa Tlahab Lor", category: "Bangunan", city: "Kabupaten Purbalingga", province: "Jawa Tengah", description: "Bangunan berbentuk seperti rumah dengan ukuran lebih kecil. Seluruh komponen bangunan terbuat dari beton." },
    { name: "Masjid Jami Wali Perkasa", category: "Bangunan", city: "Kabupaten Purbalingga", province: "Jawa Tengah", description: "Bangunan masjid sudah merupakan bangunan baru namun konstruksi bagian soko dan struktur atap masih asli meskipun dilapisi cat warna abu abu." },
    { name: "Eks. Stasiun Lasem", category: "Bangunan", city: "Kabupaten Rembang", province: "Jawa Tengah", description: "Bangunan Eks. Stasiun Lasem merupakan bangunan bekas stasiun kereta api yang sekarang sudah dinon-aktifkan." },
    { name: "Masjid R. Sayyid Kuning", category: "Bangunan", city: "Kabupaten Purbalingga", province: "Jawa Tengah", description: "Masjid R. Sayyid Kuning merupakan salah satu masjid bersejarah di Kabupaten Purbalingga yang menjadi bukti perkembangan Islam di wilayah Banyumas pada masa lampau." },
    { name: "Pesanggrahan Langenharjo", category: "Bangunan", city: "Kabupaten Sukoharjo", province: "Jawa Tengah", description: "Bangunan Berarsiktektur Jawa Menghadap timur (Sungai Bengawan Solo), berada di tengah perkampungan." },
    { name: "Benteng Vredeburg", category: "Bangunan", city: "Kota Yogyakarta", province: "D.I Yogyakarta", description: "Bangunan Benteng Vredeburg bergaya arsitektur Indische, dibangun menggunakan bata dan kayu. Pada masing-masing sudut terdapat bastion." },
    { name: "Lawang Sewu", category: "Bangunan", city: "Kota Semarang", province: "Jawa Tengah", description: "Lawang Sewu adalah bangunan bersejarah peninggalan Belanda yang dibangun pada awal abad ke-20 sebagai kantor pusat Nederlandsch-Indische Spoorweg Maatschappij (NIS)." },
    { name: "Prambanan", category: "Kawasan", city: "Kabupaten Klaten", province: "Jawa Tengah", description: "Candi Prambanan adalah kompleks candi Hindu terbesar di Indonesia yang dibangun pada abad ke-9 Masehi, didedikasikan untuk Trimurti Brahma, Wisnu, dan Siwa." },
    { name: "Panggung Krapyak", category: "Bangunan", city: "Kabupaten Bantul", province: "D.I Yogyakarta", description: "Panggung krapyak merupakan bangunan yang terbuat dari batu bata dan spesi dengan bagian atas sebagai tempat untuk mengintai rusa." },
    { name: "Makopoltabes Yogyakarta", category: "Bangunan", city: "Kota Yogyakarta", province: "D.I Yogyakarta", description: "Bangunan ini menunjukkan perpaduan gaya arsitektur lokal dengan arsitektur Belanda yang sering disebut arsitektur gaya Indis." },
    { name: "Rumah Markas Sandi T.B. Simatupang", category: "Bangunan", city: "Kabupaten Kulon Progo", province: "D.I Yogyakarta", description: "Rumah ini pernah menjadi markas Sandi (intelijen) militer yang dipimpin oleh Letnan Jenderal T.B. Simatupang pada masa Revolusi Kemerdekaan Indonesia." },
    { name: "Sangiran", category: "Kawasan", city: "Kabupaten Sragen", province: "Jawa Tengah", description: "Satuan ruang geografis Sangiran merupakan salah satu situs manusia purba yang terpenting di dunia." },
    { name: "Pabrik Gula Gondang Baru", category: "Bangunan", city: "Kabupaten Klaten", province: "Jawa Tengah", description: "Pabrik Gula Gondang Baru terletak 4,5 km dari kota Klaten, tepatnya berada di Dusun Gondang Winangun, Desa Plawikan, Kecamatan Jogonalan." },
    { name: "Candi Merak", category: "Bangunan", city: "Kabupaten Klaten", province: "Jawa Tengah", description: "Candi Merak terdiri dari satu candi induk yang menghadap ke timur dan tiga candi perwara yang semua menghadap ke barat ke arah candi induk." },
    { name: "Kompleks Makam Imogiri", category: "Situs", city: "Kabupaten Bantul", province: "D.I Yogyakarta", description: "Kompleks Makam Imogiri ini terletak di atas sebuah bukit yaitu Bukit Merak. Di bawah bukit terdapat pemukiman para abdi dalem juru kunci." },
    { name: "Monumen Pers Nasional", category: "Bangunan", city: "Kota Surakarta", province: "Jawa Tengah", description: "Monumen Pers Nasional Surakarta terdiri atas bangunan lama dan bangunan baru yang didirikan kemudian untuk mengikuti fungsi Monumen Pers sebagai Unit Pelaksana Teknis." },
    { name: "Stasiun Kereta Api Tugu Yogyakarta", category: "Bangunan", city: "Kota Yogyakarta", province: "D.I Yogyakarta", description: "Bangunan Stasiun Kereta Api Tugu Yogyakarta merupakan stasiun pulau yang diapit oleh jalur-jalur kereta api." },
    { name: "Pesanggrahan Ngeksiganda", category: "Bangunan", city: "Kabupaten Sleman", province: "D.I Yogyakarta", description: "Bangunan cagar budaya pesanggrahan ngeksiganda memiliki dengan halaman yang cukup luas dan menghadap ke arah barat daya." },
    { name: "SMA & AKS Ibu Kartini", category: "Bangunan", city: "Kota Semarang", province: "Jawa Tengah", description: "Bangunan ini dahulu merupakan sekolah asrama (boarding school) dengan kompleks bangunan yang susunannya berpola tapal kuda." },
    { name: "Kompleks Percandian Gedongsongo", category: "Kawasan", city: "Kabupaten Semarang", province: "Jawa Tengah", description: "Kompleks Percandian Gedongsongo terletak di kaki Gunung Ungaran, pada ketinggian antara 1200 - 1400 m di atas permukaan laut." },
    { name: "Museum Dewantara Kirti Griya & Pendopo Agung Taman Siswa", category: "Situs", city: "Kota Yogyakarta", province: "D.I Yogyakarta", description: "Kompleks bangunan Tamansiswa terdiri dari beberapa bangunan, yaitu bangunan Pendopo Agung, Museum Dewantara Kirti Griya sebagai bangunan utama, bangunan perkantoran, dan bangunan sekolah." },
    { name: "Gereja Blenduk (GPIB Immanuel)", category: "Situs", city: "Kota Semarang", province: "Jawa Tengah", description: "Secara geografis, Gereja Blenduk (GPIB Immanuel) terletak di pusat kota Semarang. Gereja ini terletak di tengah Kawasan Kota Lama Semarang." },
    { name: "Masjid Agung Demak", category: "Situs", city: "Kabupaten Demak", province: "Jawa Tengah", description: "Masjid Agung Demak adalah salah satu masjid tertua di Indonesia yang didirikan pada abad ke-15 oleh Wali Songo, dipimpin oleh Raden Patah." },
    { name: "Candi Cetho", category: "Situs", city: "Kabupaten Karanganyar", province: "Jawa Tengah", description: "Candi Cetho merupakan candi Hindu yang terletak di lereng barat Gunung Lawu, Kabupaten Karanganyar, Jawa Tengah." },
    { name: "Stasiun Tawang", category: "Bangunan", city: "Kota Semarang", province: "Jawa Tengah", description: "Bangunan Cagar Budaya Stasiun Tawang merupakan salah satu stasiun besar yang terletak di Kota Semarang." },
    { name: "Loji Gandrung", category: "Bangunan", city: "Kota Surakarta", province: "Jawa Tengah", description: "Loji Gandrung adalah bangunan bersejarah peninggalan masa kolonial Belanda yang terletak di Kota Surakarta, Jawa Tengah." },
    { name: "Candi Sukuh", category: "Situs", city: "Kabupaten Karanganyar", province: "Jawa Tengah", description: "Candi Sukuh adalah candi Hindu yang terletak di lereng barat Gunung Lawu. Dibangun pada abad ke-15 Masehi, candi ini memiliki bentuk mirip piramida berundak yang unik." },
    { name: "Kompleks Masjid Gede Mataram di Kotagede", category: "Situs", city: "Kabupaten Bantul", province: "D.I Yogyakarta", description: "Kompleks Masjid Mataram Kuno Kotagede terletak di Desa Jagalan, Kecamatan Banguntapan, Kabupaten Bantul." },
    { name: "Museum TNI-AD Dharma Wiratama", category: "Bangunan", city: "Kota Yogyakarta", province: "D.I Yogyakarta", description: "Museum TNI AD Dharma Wiratama terletak di Jalan Jenderal Sudirman, Yogyakarta. Bangunan ini dulunya merupakan markas besar Tentara Keamanan Rakyat (TKR) Divisi III." },
    { name: "Kantor Kedaulatan Rakyat", category: "Bangunan", city: "Kota Yogyakarta", province: "D.I Yogyakarta", description: "Bangunan menghadap ke barat berarsitektur gaya Indis. Ada penambahan atap di atas jendela sebagai penahan hujan." },
    { name: "nDalem Suryaputran", category: "Bangunan", city: "Kota Yogyakarta", province: "D.I Yogyakarta", description: "Bangunan ini menghadap ke selatan dengan pintu gapura beratap kampung. daun pintu gerbang dari kayu terdiri dari dua buah pintu." },
    { name: "Monumen Bibis", category: "Bangunan", city: "Kabupaten Bantul", province: "D.I Yogyakarta", description: "Bangunan pendopo di dalam Monumen Bibis berbentuk rumah joglo. Bangunan tersebut masih mempunyai tata ruang lengkap yang terdiri dari emper, dalem, dan gandok." },
    { name: "Percandian Dieng", category: "Kawasan", city: "Kabupaten Wonosobo", province: "Jawa Tengah", description: "Kawasan Cagar Budaya Percandian Dieng merupakan kumpulan candi yang terletak di kaki pegunungan Dieng, pada ketinggian 2000 m di atas permukaan laut." },
    { name: "Kompleks Peninggalan Sunan Kudus", category: "Situs", city: "Kabupaten Kudus", province: "Jawa Tengah", description: "Kompleks Peninggalan Sunan Kudus terdiri atas masjid, menara, dan makam. Masjid Menara Kudus merupakan penggabungan Budaya Hindu dan Budaya Islam." },
    { name: "Kompleks Mantingan", category: "Situs", city: "Kabupaten Jepara", province: "Jawa Tengah", description: "Kompleks Mantingan merupakan kawasan bersejarah yang terdiri atas Masjid Mantingan dan makam-makam kuno yang dibangun pada abad ke-16." },
    { name: "Masjid Agung Surakarta Kauman", category: "Bangunan", city: "Kota Surakarta", province: "Jawa Tengah", description: "Masjid Agung Surakarta Kauman merupakan suatu komplek dengan luas keseluruhan 19.180 m2 yang dibatasi pagar keliling dengan daerah sekitarnya." },
    { name: "Candi Sambisari", category: "Situs", city: "Kabupaten Sleman", province: "D.I Yogyakarta", description: "Candi Sambisari merupakan kompleks percandian yang terdiri atas empat buah candi, yaitu satu candi induk dan tiga candi perwara." },
    { name: "Kompleks Makam Bayat", category: "Situs", city: "Kabupaten Purworejo", province: "Jawa Tengah", description: "Makam Tembayat berada di bukit Jabalkat, bangunan berada mulai kaki bukit dengan cungkup utama berada di puncak bukit." },
    { name: "Museum Kereta Api Ambarawa", category: "Situs", city: "Kabupaten Semarang", province: "Jawa Tengah", description: "Museum Kereta Api Ambarawa awalnya merupakan stasiun kereta api yang berada di jalur lintas Semarang-Kedungjati-Ambarawa-Magelang Yogyakarta." },
    { name: "Masjid Loano", category: "Bangunan", city: "Kabupaten Purworejo", province: "Jawa Tengah", description: "Masjid berdenah bujursangkar dilengkapi dengan serambi di bagian depan. Didalam ruangan terdapat mihrab dan sokoguru yang menopang atap Masjid." },
    { name: "Gereja Kyai Sadrah", category: "Bangunan", city: "Kabupaten Purworejo", province: "Jawa Tengah", description: "Bangunan Gereja yang dilengkapi bangunan rumah tinggal, bangunan rumah sebagai rumah tinggal terletak di sebelah selatan gereja dan pendopo." },
    { name: "Perahu Kuno Rembang", category: "Situs", city: "Kabupaten Rembang", province: "Jawa Tengah", description: "Situs Perahu kuna Punjulharjo berukuran besar dan relatif utuh, teknologi konstruksi perahu juga sangat unik dengan sistem ikat dan pasak." },
    { name: "Tugu Muda", category: "Struktur", city: "Kota Semarang", province: "Jawa Tengah", description: "Struktur Cagar Budaya Tugu Muda terletak di dekat Bangunan Cagar Budaya Lawang Sewu dan Museum Mandala Bhakti." },
    { name: "Rumah Tinggal Keluarga Tan Siang Swie", category: "Bangunan", city: "Kota Semarang", province: "Jawa Tengah", description: "Bangunan rumah tinggal model Indische dan berornamen Gothic, memiliki 3 ruangan. Merupakan bangunan setangkup dengan atap pelana." },
    { name: "Kawasan Keraton Kasunanan Surakarta Hadiningrat", category: "Kawasan", city: "Kota Surakarta", province: "Jawa Tengah", description: "Keraton Kasunanan Surakarta Hadiningrat merupakan istana resmi Kesunanan Surakarta yang didirikan oleh Pakubuwono II pada tahun 1745." },
    { name: "Tugu Kebangkitan Nasional (Tugu Lilin)", category: "Struktur", city: "Kota Surakarta", province: "Jawa Tengah", description: "Struktur Cagar Budaya Tugu Kebangkitan Nasional (Tugu Lilin) berada di daerah perkotaan, yang letaknya strategis." },
    { name: "Stasiun Radio AURI PC 2 Playen", category: "Situs", city: "Kabupaten Gunungkidul", province: "D.I Yogyakarta", description: "Stasiun Radio AURI PC 2 Playen terletak di Desa Banaran, Kecamatan Playen, Kabupaten Gunung Kidul." },
    { name: "Stadion Sriwedari", category: "Situs", city: "Kota Surakarta", province: "Jawa Tengah", description: "Stadion Sriwedari terletak di dalam kompleks Taman Sriwedari, Surakarta. Stadion ini berbentuk oval dan dilengkapi dengan trek untuk sarana olah raga atletik." },
    { name: "Kompleks Pendopo Agung TamanSiswa", category: "Bangunan", city: "Kota Yogyakarta", province: "D.I Yogyakarta", description: "Bangunan induk berdenah persegi panjang menghadap ke barat. Bangunan ini terdapat empat buah tiang penyangga sokoguru." },
    { name: "Museum Dewantara Kirti Griya", category: "Bangunan", city: "Kota Yogyakarta", province: "D.I Yogyakarta", description: "Konstruksi bangunan cukup kokoh karena bahan yang digunakan berkualitas tinggi. Kayu jati, tembok berukuran satu bata merah." },
    { name: "Petilasan Ki Kantharaga", category: "Struktur", city: "Kabupaten Purbalingga", province: "Jawa Tengah", description: "Berupa tatanan batu yang jika diamati seperti sebuah arca. Batu bagian atas membentuk kepala, dan batu yang bawah membentuk badan hingga kaki." },
    { name: "Tugu Lancip (sepasang)", category: "Struktur", city: "Kabupaten Purbalingga", province: "Jawa Tengah", description: "Terdiri dari dua buah tugu lancip yang mengapit jalan raya (provinsi) penghubung Purbalingga – Pemalang." },
    { name: "Jembatan Kudung Kemangkon", category: "Struktur", city: "Kabupaten Purbalingga", province: "Jawa Tengah", description: "Jembatan Kudung Kemangkon merupakan jembatan bersejarah yang melintasi Sungai Serayu di wilayah Kemangkon." },
    { name: "Rumah Joglo Arsawikrama", category: "Bangunan", city: "Kabupaten Purbalingga", province: "Jawa Tengah", description: "Rumah Joglo Arsawikrama merupakan prototype rumah tradisional Jawa. Bangunan berorientasi ke utara." },
    { name: "Gardu Belanda Desa Siwarak", category: "Bangunan", city: "Kabupaten Purbalingga", province: "Jawa Tengah", description: "Bangunan berbentuk seperti rumah dengan ukuran lebih kecil. Seluruh komponen bangunan terbuat dari beton." },
    { name: "Kerkop Purbalingga", category: "Situs", city: "Kabupaten Purbalingga", province: "Jawa Tengah", description: "Kerkop Purbalingga adalah kompleks pemakaman peninggalan masa kolonial Belanda yang terletak di pusat Kabupaten Purbalingga." },
    { name: "Masjid Wali", category: "Bangunan", city: "Kabupaten Pati", province: "Jawa Tengah", description: "Sejumlah benda yang berada di dalam masjid masih utuh seperti aslinya. Beberapa bagian masjid yang masih asli, yakni kayu jati yang utuh." },
    { name: "Struktur Regol Museum RA. Kartini", category: "Struktur", city: "Kabupaten Rembang", province: "Jawa Tengah", description: "Berbentuk Pintu Gerbang model paduraksa dengan arsitektur Indis. Ciri khas struktur ini mempunyai kolom model doria dan beratap tumpang susun dua." },
    { name: "Bangunan Ruang Mengajar RA. Kartini", category: "Bangunan", city: "Kabupaten Rembang", province: "Jawa Tengah", description: "Bangunan ini merupakan tempat Raden Ajeng Kartini mengajar dan menyebarkan gagasan pendidikan bagi kaum perempuan pada awal abad ke-20." },
    { name: "Bangunan Induk & Pendopo Museum RA. Kartini", category: "Bangunan", city: "Kabupaten Rembang", province: "Jawa Tengah", description: "Tata Bangunan berbentuk solid yaitu saling berkesinambungan. Terdiri dari bangunan Induk (utama) Museum dan Pendopo yang bergaya indische empire style." }
];

// Count categories from data
const categoryCount = {
    Bangunan: heritageData.filter(item => item.category === 'Bangunan').length,
    Situs: heritageData.filter(item => item.category === 'Situs').length,
    Kawasan: heritageData.filter(item => item.category === 'Kawasan').length,
    Struktur: heritageData.filter(item => item.category === 'Struktur').length
};

const totalHeritage = heritageData.length;

console.log('📊 Data Cagar Budaya:', {
    Total: totalHeritage,
    Bangunan: categoryCount.Bangunan,
    Situs: categoryCount.Situs,
    Kawasan: categoryCount.Kawasan,
    Struktur: categoryCount.Struktur
});

// Counter Animation
function animateCounter() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Filter and Display Variables
let currentFilter = 'all';
let currentSearch = '';
let itemsPerPage = 9;
let currentPage = 1;

// Filter Heritage Data
function filterHeritageData() {
    let filtered = heritageData;
    
    // Apply category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(item => item.category === currentFilter);
    }
    
    // Apply search filter
    if (currentSearch) {
        filtered = filtered.filter(item => 
            item.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
            item.city.toLowerCase().includes(currentSearch.toLowerCase()) ||
            item.province.toLowerCase().includes(currentSearch.toLowerCase()) ||
            item.description.toLowerCase().includes(currentSearch.toLowerCase())
        );
    }
    
    return filtered;
}

// Display Heritage Cards
function displayHeritageCards() {
    const filtered = filterHeritageData();
    const grid = document.getElementById('heritageGrid');
    const noResults = document.getElementById('noResults');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    // Calculate items to show
    const itemsToShow = filtered.slice(0, currentPage * itemsPerPage);
    
    if (filtered.length === 0) {
        grid.innerHTML = '';
        noResults.classList.remove('hidden');
        loadMoreBtn.classList.add('hidden');
        return;
    }
    
    noResults.classList.add('hidden');
    
    // Generate cards HTML
    grid.innerHTML = itemsToShow.map((item, index) => `
        <div class="heritage-card-item" style="animation-delay: ${(index % itemsPerPage) * 0.1}s">
            <span class="category-badge category-${item.category.toLowerCase()}">${item.category}</span>
            <h3>${item.name}</h3>
            <div class="location">
                <i class="fas fa-map-marker-alt"></i>
                <span>${item.city}, ${item.province}</span>
            </div>
            <p class="description">${item.description}</p>
            <a href="#" class="read-more">
                Selengkapnya <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `).join('');
    
    // Show/hide load more button
    if (itemsToShow.length < filtered.length) {
        loadMoreBtn.classList.remove('hidden');
    } else {
        loadMoreBtn.classList.add('hidden');
    }
    
    // Update counts
    updateCounts(filtered);
}

// Update Counts
function updateCounts(filtered) {
    const total = filtered.length;
    const bangunan = filtered.filter(item => item.category === 'Bangunan').length;
    const situs = filtered.filter(item => item.category === 'Situs').length;
    const kawasan = filtered.filter(item => item.category === 'Kawasan').length;
    const struktur = filtered.filter(item => item.category === 'Struktur').length;
    
    document.getElementById('totalCount').textContent = total;
    document.getElementById('bangunanCount').textContent = bangunan;
    document.getElementById('situsCount').textContent = situs;
    document.getElementById('kawasanCount').textContent = kawasan;
    document.getElementById('strukturCount').textContent = struktur;
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Update counter data-target with actual counts
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        const label = card.querySelector('.text-sm').textContent.trim();
        const counter = card.querySelector('.counter');
        const progressBar = card.querySelector('.progress-fill');
        
        let count = 0;
        let percentage = 0;
        
        if (label === 'Bangunan') {
            count = categoryCount.Bangunan;
        } else if (label === 'Situs') {
            count = categoryCount.Situs;
        } else if (label === 'Kawasan') {
            count = categoryCount.Kawasan;
        } else if (label === 'Struktur') {
            count = categoryCount.Struktur;
        }
        
        percentage = (count / totalHeritage * 100).toFixed(1);
        
        if (counter) {
            counter.setAttribute('data-target', count);
        }
        
        if (progressBar) {
            setTimeout(() => {
                progressBar.style.width = percentage + '%';
            }, 500);
        }
    });
    
    // Update total badge
    const totalBadge = document.querySelector('.total-badge .pulse');
    if (totalBadge) {
        totalBadge.textContent = totalHeritage;
    }
    
    animateCounter();
    
    // Initialize Charts
    initializeCharts();
    
    // Initialize Heritage List
    displayHeritageCards();
    
    // Filter Button Event Listeners
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.getAttribute('data-filter');
            currentPage = 1;
            displayHeritageCards();
        });
    });
    
    // Search Input Event Listener
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentSearch = this.value;
            currentPage = 1;
            displayHeritageCards();
        });
    }
    
    // Load More Button Event Listener
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            currentPage++;
            displayHeritageCards();
            
            const grid = document.getElementById('heritageGrid');
            const newItems = grid.children[(currentPage - 1) * itemsPerPage];
            if (newItems) {
                newItems.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
    
    // Expand Map Button
    const expandBtn = document.querySelector('.expand-btn');
    if (expandBtn) {
        expandBtn.addEventListener('click', () => {
            const mapIframe = document.querySelector('.map-wrapper iframe');
            if (mapIframe) {
                if (!document.fullscreenElement) {
                    if (mapIframe.requestFullscreen) {
                        mapIframe.requestFullscreen();
                    } else if (mapIframe.webkitRequestFullscreen) {
                        mapIframe.webkitRequestFullscreen();
                    } else if (mapIframe.msRequestFullscreen) {
                        mapIframe.msRequestFullscreen();
                    }
                    expandBtn.innerHTML = '<i class="fas fa-compress-alt mr-2"></i>Perkecil';
                } else {
                    if (document.exitFullscreen) {
                        document.exitFullscreen();
                    } else if (document.webkitExitFullscreen) {
                        document.webkitExitFullscreen();
                    } else if (document.msExitFullscreen) {
                        document.msExitFullscreen();
                    }
                    expandBtn.innerHTML = '<i class="fas fa-expand-alt mr-2"></i>Perbesar';
                }
            }
        });
    }
    
    // Stat card ripple effect
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple-effect');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Initialize Charts Function
function initializeCharts() {
    // Category Distribution Chart
    const categoryCtx = document.getElementById('categoryChart');
    if (categoryCtx) {
        new Chart(categoryCtx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Bangunan', 'Situs', 'Kawasan', 'Struktur'],
                datasets: [{
                    data: [categoryCount.Bangunan, categoryCount.Situs, categoryCount.Kawasan, categoryCount.Struktur],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.9)',
                        'rgba(34, 197, 94, 0.9)',
                        'rgba(168, 85, 247, 0.9)',
                        'rgba(251, 146, 60, 0.9)'
                    ],
                    borderWidth: 3,
                    borderColor: '#fff',
                    hoverOffset: 15,
                    hoverBorderWidth: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            font: {
                                size: 13,
                                family: 'Poppins',
                                weight: '600'
                            },
                            usePointStyle: true,
                            pointStyle: 'circle',
                            color: '#4a5568'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        titleFont: {
                            size: 14,
                            family: 'Poppins',
                            weight: 'bold'
                        },
                        bodyFont: {
                            size: 13,
                            family: 'Poppins'
                        },
                        borderColor: '#667eea',
                        borderWidth: 2,
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: ${value} objek (${percentage}%)`;
                            }
                        }
                    }
                },
                animation: {
                    animateRotate: true,
                    animateScale: true,
                    duration: 2000,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    // Regional Distribution Chart - Count cities dynamically
    const cityCount = {};
    heritageData.forEach(item => {
        if (cityCount[item.city]) {
            cityCount[item.city]++;
        } else {
            cityCount[item.city] = 1;
        }
    });

    // Sort and get top 6 cities
    const sortedCities = Object.entries(cityCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6);

    const cityLabels = sortedCities.map(item => item[0]);
    const cityData = sortedCities.map(item => item[1]);

    const regionalCtx = document.getElementById('regionalChart');
    if (regionalCtx) {
        new Chart(regionalCtx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: cityLabels,
                datasets: [{
                    label: 'Jumlah Cagar Budaya',
                    data: cityData,
                    backgroundColor: [
                        'rgba(102, 126, 234, 0.9)',
                        'rgba(118, 75, 162, 0.9)',
                        'rgba(240, 147, 251, 0.9)',
                        'rgba(59, 130, 246, 0.9)',
                        'rgba(168, 85, 247, 0.9)',
                        'rgba(251, 146, 60, 0.9)'
                    ],
                    borderColor: [
                        'rgba(102, 126, 234, 1)',
                        'rgba(118, 75, 162, 1)',
                        'rgba(240, 147, 251, 1)',
                        'rgba(59, 130, 246, 1)',
                        'rgba(168, 85, 247, 1)',
                        'rgba(251, 146, 60, 1)'
                    ],
                    borderWidth: 2,
                    borderRadius: 12,
                    hoverBackgroundColor: [
                        'rgba(102, 126, 234, 1)',
                        'rgba(118, 75, 162, 1)',
                        'rgba(240, 147, 251, 1)',
                        'rgba(59, 130, 246, 1)',
                        'rgba(168, 85, 247, 1)',
                        'rgba(251, 146, 60, 1)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        titleFont: {
                            size: 14,
                            family: 'Poppins',
                            weight: 'bold'
                        },
                        bodyFont: {
                            size: 13,
                            family: 'Poppins'
                        },
                        borderColor: '#667eea',
                        borderWidth: 2,
                        callbacks: {
                            label: function(context) {
                                return `${context.parsed.y} objek cagar budaya`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 2,
                            font: {
                                family: 'Poppins',
                                weight: '600',
                                size: 12
                            },
                            color: '#4a5568'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.06)',
                            drawBorder: false
                        }
                    },
                    x: {
                        ticks: {
                            font: {
                                size: 11,
                                family: 'Poppins',
                                weight: '600'
                            },
                            color: '#4a5568',
                            maxRotation: 45,
                            minRotation: 45
                        },
                        grid: {
                            display: false
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    // Update Top Cities Rankings
    updateTopCities(sortedCities);
}

// Update Top Cities Function
function updateTopCities(sortedCities) {
    const topCitiesContainer = document.querySelector('.ranking-card');
    if (topCitiesContainer && sortedCities.length >= 5) {
        const parentContainer = topCitiesContainer.parentElement;
        parentContainer.innerHTML = '';
        
        const medals = ['🥇', '🥈', '🥉'];
        const rankClasses = ['rank-1', 'rank-2', 'rank-3'];
        const badgeClasses = ['rank-gold', 'rank-silver', 'rank-bronze'];
        const gradientColors = [
            'from-yellow-400 to-yellow-600',
            'from-gray-400 to-gray-600',
            'from-orange-400 to-orange-600'
        ];
        
        sortedCities.slice(0, 5).forEach((city, index) => {
            const [cityName, count] = city;
            const percentage = ((count / totalHeritage) * 100).toFixed(1);
            
            let cardHTML = '';
            
            if (index < 3) {
                cardHTML = `
                    <div class="ranking-card ${rankClasses[index]} p-4 rounded-xl hover-scale">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-4">
                                <div class="rank-badge ${badgeClasses[index]}">
                                    <span class="text-2xl">${medals[index]}</span>
                                </div>
                                <div>
                                    <span class="font-bold text-gray-800 text-lg">${cityName}</span>
                                    <div class="text-xs text-gray-500 mt-1">Jawa Tengah/DIY</div>
                                </div>
                            </div>
                            <div class="text-right">
                                <div class="badge bg-gradient-to-r ${gradientColors[index]} text-white shadow-lg">${count} objek</div>
                                <div class="text-xs text-gray-500 mt-1">${percentage}%</div>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                cardHTML = `
                    <div class="ranking-card p-3 rounded-xl hover-scale">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-4">
                                <div class="rank-number">${index + 1}</div>
                                <span class="font-semibold text-gray-700">${cityName}</span>
                            </div>
                            <span class="badge bg-gradient-to-r from-blue-400 to-blue-600 text-white">${count} objek</span>
                        </div>
                    </div>
                `;
            }
            
            parentContainer.innerHTML += cardHTML;
        });
    }
}

// Additional event listeners
document.addEventListener('fullscreenchange', () => {
    const expandBtn = document.querySelector('.expand-btn');
    if (!document.fullscreenElement && expandBtn) {
        expandBtn.innerHTML = '<i class="fas fa-expand-alt mr-2"></i>Perbesar';
    }
});

document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.focus();
        }
    }
    
    if (e.key === 'Escape' && document.fullscreenElement) {
        document.exitFullscreen();
    }
});

// Console welcome message
console.log('%c🏛️ Dashboard Cagar Budaya ', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cJawa Tengah & D.I. Yogyakarta', 'font-size: 14px; color: #764ba2;');
console.log('✅ Dashboard initialized successfully!');