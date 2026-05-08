// ======================== DATA LENGKAP ANGGOTA ========================

const defaultMembers = [
  {
    code: "26.01.001",
    name: "Agung Ubaidillah",
    gender: "L",
    division: "Badan Pengawas Harian",
    role: "Ketua Umum",
    isActive: true,
  },
  {
    code: "26.01.002",
    name: "Nalendra Maheswara",
    gender: "L",
    division: "Badan Pengawas Harian",
    role: "Wakil Ketua Umum",
    isActive: true,
  },
  {
    code: "26.01.003",
    name: "Tasya Amelia Putri",
    gender: "P",
    division: "Badan Pengawas Harian",
    role: "Sekretaris I",
    isActive: true,
  },
  {
    code: "26.01.004",
    name: "Lidya Febrianti",
    gender: "P",
    division: "Badan Pengawas Harian",
    role: "Sekretaris II",
    isActive: true,
  },
  {
    code: "26.01.005",
    name: "Nursiva Salsabila",
    gender: "P",
    division: "Badan Pengawas Harian",
    role: "Bendahara I",
    isActive: true,
  },
  {
    code: "26.01.006",
    name: "Fahri Maulana",
    gender: "L",
    division: "Badan Pengawas Harian",
    role: "Bendahara II",
    isActive: true,
  },
  {
    code: "26.02.001",
    name: "Moldi Trio Ringgo Hervavi",
    gender: "L",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Ketua Divisi",
    isActive: true,
  },
  {
    code: "26.02.002",
    name: "Tsany Lukmanul Hakim",
    gender: "L",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.02.003",
    name: "Ilyas Sahbi",
    gender: "L",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.02.004",
    name: "Galank",
    gender: "L",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.02.005",
    name: "Putri Dwi Rahayu",
    gender: "P",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.02.006",
    name: "Iim Indiyani",
    gender: "P",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.02.007",
    name: "Sarah",
    gender: "P",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.02.008",
    name: "Muhamad Abdul fatah cahya Putrawan",
    gender: "L",
    division: "Divisi Keagamaan & Kemasjidan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.001",
    name: "Muhammad Fahri",
    gender: "L",
    division: "Divisi Hubungan Masyarakat",
    role: "Plt. Ketua Umum",
    isActive: true,
  },
  {
    code: "26.03.002",
    name: "Yoga Ady Lesmana",
    gender: "L",
    division: "Divisi Hubungan Masyarakat",
    role: "Ketua Divisi Humas",
    isActive: true,
  },
  {
    code: "26.03.003",
    name: "M Yasin",
    gender: "L",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.004",
    name: "Abdullah Fardani",
    gender: "L",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.005",
    name: "Bhita Andini",
    gender: "P",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.006",
    name: "Aliend Nur Zahra",
    gender: "P",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.007",
    name: "Wiji Astuti",
    gender: "P",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.008",
    name: "Rizkia Meliani Safitri",
    gender: "P",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.03.009",
    name: "Faiz Rahardika Chandra",
    gender: "L",
    division: "Divisi Hubungan Masyarakat",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.04.001",
    name: "Akhmad Fauzi Hanafi",
    gender: "L",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Ketua Divisi",
    isActive: true,
  },
  {
    code: "26.04.002",
    name: "Rizky Pratama",
    gender: "L",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.04.003",
    name: "Baats Jauhari",
    gender: "L",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.04.004",
    name: "Reza Firman Maulana",
    gender: "L",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.04.005",
    name: "Wafiq Azizah",
    gender: "P",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.04.006",
    name: "Siska Komalasari",
    gender: "P",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.04.007",
    name: "Arya Agung Fadilah",
    gender: "L",
    division: "Divisi Peringatan Hari Besar Islam",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.001",
    name: "Dwi Fathi Malika Lubna",
    gender: "P",
    division: "Divisi Pengembangan SDM",
    role: "Ketua Divisi",
    isActive: true,
  },
  {
    code: "26.05.002",
    name: "Zahwa Andiyah Putri",
    gender: "P",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.003",
    name: "Anisa Ramadhani",
    gender: "P",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.004",
    name: "Aisyah Fitriani",
    gender: "P",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.005",
    name: "Danis Fahrudin",
    gender: "L",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.006",
    name: "Habib Maulana Azizi",
    gender: "L",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.007",
    name: "Faturrochman",
    gender: "L",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.05.008",
    name: "Agung Saputra",
    gender: "L",
    division: "Divisi Pengembangan SDM",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.001",
    name: "Chindy Kharisya Putri",
    gender: "P",
    division: "Divisi Kesekretariatan",
    role: "Ketua Divisi",
    isActive: true,
  },
  {
    code: "26.06.002",
    name: "Siti Aisyah",
    gender: "P",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.003",
    name: "Ranti Puspita Sari",
    gender: "P",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.004",
    name: "Kareena",
    gender: "P",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.005",
    name: "Faqih Guntur Samudra",
    gender: "L",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.006",
    name: "Rayhan Satriawan",
    gender: "L",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.007",
    name: "Ikhwan Nurfadilah",
    gender: "L",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.06.008",
    name: "Aditya Saputra",
    gender: "L",
    division: "Divisi Kesekretariatan",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.001",
    name: "Daffina Hardiyanti Putri",
    gender: "P",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Ketua Divisi",
    isActive: true,
  },
  {
    code: "26.07.002",
    name: "Caskia Dwi Pratiwi",
    gender: "P",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.003",
    name: "Hafizzah",
    gender: "P",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.004",
    name: "Laila Mukarromah",
    gender: "P",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.005",
    name: "Hikaru Rian Putra",
    gender: "L",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.006",
    name: "Rizky Akbar",
    gender: "L",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.007",
    name: "Fazril Januar",
    gender: "L",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.07.008",
    name: "Rizky Arya Widani",
    gender: "L",
    division: "Divisi Publikasi Dekorasi & Dokumentasi",
    role: "Anggota",
    isActive: true,
  },
  {
    code: "26.08.001",
    name: "Dedi Juwanto",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.002",
    name: "Salwa Revtiani",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.003",
    name: "Tuti Apriyani",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.004",
    name: "Indana Zulfa",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.005",
    name: "Sariati Nurfadilah",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.006",
    name: "Rafa Reita",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.007",
    name: "Maryatul Qibitiyah",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.008",
    name: "Rayhan Nadi Agung Wijaya",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.009",
    name: "Dinar Hamzah Azzayat",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.010",
    name: "Sarinih",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.011",
    name: "Linda Permata",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.012",
    name: "Fathan Abid Hafizh",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.013",
    name: "Muhammad Rizky",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.014",
    name: "Mawar",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.015",
    name: "Nazwa Aulia Rahmania Ruhli Syahputri",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.016",
    name: "Izza Jazirah",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.017",
    name: "Gally Cahya Putrawan",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.018",
    name: "M Soni Arsadi",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.019",
    name: "Devita Agustin",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.020",
    name: "M Syuja Aqil",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.021",
    name: "Putri Nabila",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.022",
    name: "Farid Alita",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.023",
    name: "Gadis Apriyani",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.024",
    name: "Putri Nirmala",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.025",
    name: "M Arif Hidayat",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.026",
    name: "Yovanda Alfa Reza",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.027",
    name: "Siti Hajizah",
    gender: "P",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.028",
    name: "Abdurachman Iskandar",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.029",
    name: "Angga Brhamntyo",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.030",
    name: "Rifqi Maulana",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.031",
    name: "Rizky Hardiansyah",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.032",
    name: "Adi Wibowo",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
  {
    code: "26.08.033",
    name: "Rafiq Wahid Alifudin",
    gender: "L",
    division: "Anggota Pasif",
    role: "Anggota Pasif",
    isActive: false,
  },
];

// ======================== KONSTANTA ========================
const IURAN_PER_MINGGU = 2000;
const TANGGAL_MULAI_TUNGGAKAN = new Date(2026, 4, 8); // 8 Mei 2026

// ======================== VARIABEL GLOBAL ========================
let members = [];
let transactions = [];
let payments = [];
let chartInstance = null;
let selectedMemberForPayment = null;

// ======================== CEK APAKAH ANGGOTA AKTIF ========================
function isMemberActive(member) {
  return member.isActive === true;
}

// ======================== CEK STATUS TUNGGAKAN AKTIF ========================
function isArrearsActive() {
  const today = new Date();
  const todayDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  const startDate = new Date(
    TANGGAL_MULAI_TUNGGAKAN.getFullYear(),
    TANGGAL_MULAI_TUNGGAKAN.getMonth(),
    TANGGAL_MULAI_TUNGGAKAN.getDate(),
  );
  return todayDate >= startDate;
}

// ======================== FUNGSI TUNGGAKAN ========================

function getWeekNumber(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const firstJan = new Date(year, 0, 1);
  const days = Math.floor((d - firstJan) / (24 * 60 * 60 * 1000));
  return Math.ceil((days + firstJan.getDay() + 1) / 7);
}

/**
 * Mendapatkan Jumat yang sudah LEWAT (tanggal < hari ini)
 * Agar hari ini tidak dihitung tunggakan
 */
function getPassedFridays() {
  const today = new Date();
  const fridays = [];
  let currentFriday = new Date(TANGGAL_MULAI_TUNGGAKAN);

  // Hanya Jumat yang sudah LEWAT (tanggal < hari ini)
  while (currentFriday < today) {
    fridays.push({
      date: new Date(currentFriday),
      weekNumber: getWeekNumber(currentFriday),
      year: currentFriday.getFullYear(),
      month: currentFriday.getMonth(),
    });
    currentFriday.setDate(currentFriday.getDate() + 7);
  }

  return fridays;
}

/**
 * Menghitung tunggakan seorang anggota
 * - Hanya anggota AKTIF yang dihitung
 * - Tunggakan untuk Jumat yang sudah LEWAT (bukan hari ini)
 */
function calculateArrears(memberCode) {
  const member = members.find((m) => m.code === memberCode);

  // Anggota tidak aktif (pasif) tidak punya tunggakan
  if (!member || !isMemberActive(member)) {
    return {
      totalOwed: 0,
      weeksCount: 0,
      isFullyPaid: true,
      recommendedPayment: IURAN_PER_MINGGU,
    };
  }

  // Jika sistem tunggakan belum aktif
  if (!isArrearsActive()) {
    return {
      totalOwed: 0,
      weeksCount: 0,
      isFullyPaid: true,
      recommendedPayment: IURAN_PER_MINGGU,
    };
  }

  // Catat pembayaran per minggu
  const paidWeeks = new Map();

  const memberPayments = payments
    .filter((p) => p.memberCode === memberCode)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  for (const payment of memberPayments) {
    const paymentDate = new Date(payment.date);
    if (paymentDate < TANGGAL_MULAI_TUNGGAKAN) continue;

    const weekNumber = getWeekNumber(paymentDate);
    const weekKey = `${paymentDate.getFullYear()}-W${weekNumber}`;
    const currentPaid = paidWeeks.get(weekKey) || 0;
    paidWeeks.set(weekKey, currentPaid + payment.amount);
  }

  // Ambil Jumat yang sudah LEWAT
  const passedFridays = getPassedFridays();
  let totalOwed = 0;
  let weeksOwedCount = 0;

  for (const friday of passedFridays) {
    const weekKey = `${friday.year}-W${friday.weekNumber}`;
    const paid = paidWeeks.get(weekKey) || 0;

    if (paid < IURAN_PER_MINGGU) {
      weeksOwedCount++;
      totalOwed += IURAN_PER_MINGGU - paid;
    }
  }

  // Rekomendasi bayar = total tunggakan + iuran minggu ini
  const recommendedPayment = totalOwed + IURAN_PER_MINGGU;

  return {
    totalOwed: totalOwed,
    weeksCount: weeksOwedCount,
    isFullyPaid: totalOwed === 0,
    recommendedPayment: recommendedPayment,
  };
}

function getAllArrearsStatus() {
  return members.map((member) => {
    const arrears = calculateArrears(member.code);
    const lastPayment = payments
      .filter((p) => p.memberCode === member.code)
      .sort((a, b) => new Date(b.date) - new Date(a.date))[0];

    return {
      ...member,
      totalOwed: arrears.totalOwed,
      weeksOwedCount: arrears.weeksCount,
      isFullyPaid: arrears.isFullyPaid,
      recommendedPayment: arrears.recommendedPayment,
      lastPaymentDate: lastPayment ? lastPayment.date : null,
      lastPaymentAmount: lastPayment ? lastPayment.amount : 0,
    };
  });
}

function getTotalArrears() {
  if (!isArrearsActive()) return 0;
  return getAllArrearsStatus()
    .filter((m) => m.isActive)
    .reduce((sum, m) => sum + m.totalOwed, 0);
}

function getMembersWithArrearsCount() {
  if (!isArrearsActive()) return 0;
  return getAllArrearsStatus().filter((m) => m.isActive && m.totalOwed > 0)
    .length;
}

function getAverageArrears() {
  if (!isArrearsActive()) return 0;
  const membersWithArrears = getAllArrearsStatus().filter(
    (m) => m.isActive && m.totalOwed > 0,
  );
  if (membersWithArrears.length === 0) return 0;
  const total = membersWithArrears.reduce((sum, m) => sum + m.totalOwed, 0);
  return total / membersWithArrears.length;
}

function processPaymentWithArrears(memberCode, amount, note = "") {
  const member = members.find((m) => m.code === memberCode);
  if (!member) return false;

  const dateTime = getCurrentDateTime();
  const currentArrears = calculateArrears(memberCode);

  let weeksText = "";
  let remainingText = "";

  if (isArrearsActive() && isMemberActive(member)) {
    const weeksCovered = Math.floor(amount / IURAN_PER_MINGGU);
    if (currentArrears.totalOwed > 0) {
      weeksText =
        weeksCovered > 1
          ? ` (lunas ${weeksCovered} minggu tunggakan)`
          : weeksCovered === 1
            ? " (lunas 1 minggu tunggakan)"
            : "";
    }

    const remainingOwed = currentArrears.totalOwed - amount;
    if (remainingOwed > 0) {
      remainingText = ` Sisa tunggakan: ${formatRupiah(remainingOwed)}`;
    } else if (remainingOwed < 0) {
      remainingText = ` (kelebihan ${formatRupiah(Math.abs(remainingOwed))})`;
    }
  } else if (!isActiveMember) {
    weeksText = " (anggota pasif)";
  }

  payments.push({
    id: Date.now(),
    memberCode: memberCode,
    amount: amount,
    date: dateTime,
    note: note,
  });

  transactions.push({
    id: Date.now() + Math.random(),
    type: "income",
    amount: amount,
    description: `Pembayaran kas dari ${member.name} sebesar ${formatRupiah(amount)}${weeksText}.${remainingText} ${note ? `(${note})` : ""}`,
    date: dateTime,
    memberCode: memberCode,
  });

  saveAll();
  return true;
}

// ======================== NOTIFICATION FUNCTIONS ========================
function showToast(message, type = "success") {
  const toastContainer = document.getElementById("toastNotification");
  if (!toastContainer) return;
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  let icon = "";
  if (type === "success") icon = '<i class="fas fa-check-circle"></i>';
  else if (type === "error") icon = '<i class="fas fa-exclamation-circle"></i>';
  else icon = '<i class="fas fa-info-circle"></i>';
  toast.innerHTML = `${icon}<span>${message}</span>`;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = "slideOutToast 0.3s ease forwards";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function showConfirm(title, message, onConfirm, onCancel = null) {
  const modal = document.getElementById("notificationModal");
  const titleEl = document.getElementById("notificationTitle");
  const messageEl = document.getElementById("notificationMessage");
  const iconEl = document.getElementById("notificationIcon");
  const confirmBtn = document.getElementById("notificationConfirm");
  const cancelBtn = document.getElementById("notificationCancel");

  titleEl.innerText = title;
  messageEl.innerText = message;
  iconEl.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
  iconEl.style.background = "#fee2e2";
  iconEl.querySelector("i").style.color = "#dc2626";
  modal.classList.add("show");

  const handleConfirm = () => {
    modal.classList.remove("show");
    confirmBtn.removeEventListener("click", handleConfirm);
    cancelBtn.removeEventListener("click", handleCancel);
    if (onConfirm) onConfirm();
  };
  const handleCancel = () => {
    modal.classList.remove("show");
    confirmBtn.removeEventListener("click", handleConfirm);
    cancelBtn.removeEventListener("click", handleCancel);
    if (onCancel) onCancel();
  };
  confirmBtn.addEventListener("click", handleConfirm);
  cancelBtn.addEventListener("click", handleCancel);
}

// ======================== HELPER ========================
function formatRupiah(amount) {
  return "Rp " + amount.toLocaleString("id-ID");
}

function getCurrentDateTime() {
  const now = new Date();
  return now.toISOString().slice(0, 19).replace("T", " ");
}

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

function getCurrentYearMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

// ======================== LOAD & SAVE ========================
function loadData() {
  const savedMembers = localStorage.getItem("irmanufa_members_v6");
  if (savedMembers) {
    members = JSON.parse(savedMembers);
  } else {
    // Coba migrasi dari versi lama
    const oldMembers = localStorage.getItem("irmanufa_members_v5");
    if (oldMembers) {
      const oldData = JSON.parse(oldMembers);
      members = oldData;
    } else {
      members = JSON.parse(JSON.stringify(defaultMembers));
    }
  }

  const savedTransactions = localStorage.getItem("irmanufa_transactions_v6");
  transactions = savedTransactions ? JSON.parse(savedTransactions) : [];

  const savedPayments = localStorage.getItem("irmanufa_payments_v6");
  payments = savedPayments ? JSON.parse(savedPayments) : [];

  // Pastikan semua anggota punya properti isActive
  let needSave = false;
  members.forEach((m) => {
    if (m.isActive === undefined) {
      m.isActive = m.division !== "Anggota Pasif";
      needSave = true;
    }
  });
  if (needSave) saveAll();
}

function saveAll() {
  localStorage.setItem("irmanufa_members_v6", JSON.stringify(members));
  localStorage.setItem(
    "irmanufa_transactions_v6",
    JSON.stringify(transactions),
  );
  localStorage.setItem("irmanufa_payments_v6", JSON.stringify(payments));
}

function resetAllData() {
  members = JSON.parse(JSON.stringify(defaultMembers));
  transactions = [];
  payments = [];
  saveAll();
}

// ======================== DASHBOARD ========================
function totalIncome() {
  return transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
}

function totalExpense() {
  return transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
}

function activePayingCount() {
  const activeMembersCode = members
    .filter((m) => isMemberActive(m))
    .map((m) => m.code);
  return new Set(
    payments
      .filter((p) => activeMembersCode.includes(p.memberCode))
      .map((p) => p.memberCode),
  ).size;
}

function getMostCompliant() {
  if (payments.length === 0) return { name: "-", count: 0 };
  const countMap = new Map();
  payments.forEach((p) =>
    countMap.set(p.memberCode, (countMap.get(p.memberCode) || 0) + 1),
  );
  let maxCode = null,
    maxCount = 0;
  for (let [code, cnt] of countMap) {
    if (cnt > maxCount) {
      maxCount = cnt;
      maxCode = code;
    }
  }
  const member = members.find((m) => m.code === maxCode);
  return { name: member ? member.name : "Unknown", count: maxCount };
}

function getMonthSummary() {
  const currentYearMonth = getCurrentYearMonth();
  const monthTransactions = transactions.filter((t) =>
    t.date.startsWith(currentYearMonth),
  );
  const monthIncome = monthTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const monthExpense = monthTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const maxVal = Math.max(monthIncome, monthExpense, 1);
  return {
    income: monthIncome,
    expense: monthExpense,
    balance: monthIncome - monthExpense,
    incomePercent: (monthIncome / maxVal) * 100,
    expensePercent: (monthExpense / maxVal) * 100,
  };
}

function updateMonthSummary() {
  const summary = getMonthSummary();
  document.getElementById("monthIncome").innerText = formatRupiah(
    summary.income,
  );
  document.getElementById("monthExpense").innerText = formatRupiah(
    summary.expense,
  );
  document.getElementById("monthBalance").innerText = formatRupiah(
    summary.balance,
  );
  const incomeProgress = document.querySelector(".income-progress");
  const expenseProgress = document.querySelector(".expense-progress");
  if (incomeProgress) incomeProgress.style.width = `${summary.incomePercent}%`;
  if (expenseProgress)
    expenseProgress.style.width = `${summary.expensePercent}%`;
}

function updateArrearsSummary() {
  document.getElementById("totalArrears").innerText =
    formatRupiah(getTotalArrears());
  document.getElementById("membersWithArrears").innerText =
    getMembersWithArrearsCount();
  document.getElementById("avgArrears").innerText =
    formatRupiah(getAverageArrears());
}

function updateDashboard() {
  document.getElementById("totalIncome").innerText =
    formatRupiah(totalIncome());
  document.getElementById("totalExpense").innerText =
    formatRupiah(totalExpense());
  document.getElementById("activeCount").innerText = activePayingCount();
  const compliant = getMostCompliant();
  document.getElementById("topMemberName").innerHTML =
    compliant.name.length > 20
      ? compliant.name.slice(0, 18) + "..."
      : compliant.name;
  document.getElementById("topMemberCount").innerText =
    compliant.count > 0 ? `${compliant.count}x bayar` : "";
  updateMonthSummary();
  updateArrearsSummary();
  updateChart();
}

function updateChart() {
  const last7 = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayStr = d.toISOString().slice(0, 10);
    let inc = transactions
      .filter((t) => t.type === "income" && t.date.startsWith(dayStr))
      .reduce((s, t) => s + t.amount, 0);
    let exp = transactions
      .filter((t) => t.type === "expense" && t.date.startsWith(dayStr))
      .reduce((s, t) => s + t.amount, 0);
    last7.push({ day: dayStr.slice(5), inc, exp });
  }
  const ctx = document.getElementById("trendChart").getContext("2d");
  if (chartInstance) chartInstance.destroy();
  chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: last7.map((d) => d.day),
      datasets: [
        {
          label: "Pemasukan",
          data: last7.map((d) => d.inc),
          borderColor: "#00ffff",
          backgroundColor: "rgba(0, 255, 255, 0.1)",
          tension: 0.3,
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: "#00ffff",
          pointBorderColor: "#fff",
        },
        {
          label: "Pengeluaran",
          data: last7.map((d) => d.exp),
          borderColor: "#ef4444",
          backgroundColor: "rgba(239, 68, 68, 0.1)",
          tension: 0.3,
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: "#ef4444",
          pointBorderColor: "#fff",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: "top",
          labels: { font: { size: 12, color: "#a0a0c0" } },
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return context.dataset.label + ": " + formatRupiah(context.raw);
            },
          },
        },
      },
      scales: {
        y: {
          ticks: {
            callback: function (value) {
              return "Rp " + value.toLocaleString("id-ID");
            },
            color: "#a0a0c0",
          },
          grid: { color: "rgba(255, 255, 255, 0.05)" },
        },
        x: {
          ticks: { color: "#a0a0c0" },
          grid: { color: "rgba(255, 255, 255, 0.05)" },
        },
      },
    },
  });
  window.addEventListener("resize", () => {
    if (chartInstance) chartInstance.resize();
  });
}

// ======================== BAYAR KAS ========================
function renderMemberList() {
  const search =
    document.getElementById("searchInput")?.value.toLowerCase() || "";
  const division = document.getElementById("divisionSelect")?.value || "";
  let filtered = members.filter(
    (m) =>
      (m.name.toLowerCase().includes(search) ||
        m.code.toLowerCase().includes(search) ||
        m.division.toLowerCase().includes(search)) &&
      (division === "" || m.division === division),
  );
  const container = document.getElementById("memberList");
  if (!container) return;
  if (filtered.length === 0) {
    container.innerHTML =
      '<div style="text-align:center;padding:40px;color:#a0a0c0;">Tidak ada anggota</div>';
    return;
  }

  const isActive = isArrearsActive();
  container.innerHTML = filtered
    .map((m) => {
      const isActiveMember = isMemberActive(m);
      const arrears = calculateArrears(m.code);
      const hasArrears = isActive && isActiveMember && arrears.totalOwed > 0;

      let arrearsText = "";
      let statusInfo = "";

      if (!isActiveMember) {
        arrearsText =
          '<span style="background:#6b7280; color:white; padding:4px 10px; border-radius:20px; font-size:11px;"><i class="fas fa-bed"></i> Pasif</span>';
        statusInfo = `<small style="color:#9ca3af;"><i class="fas fa-info-circle"></i> Anggota pasif - tidak dihitung tunggakan</small>`;
      } else if (!isActive) {
        arrearsText =
          '<span style="background:rgba(0,255,255,0.2); color:#00ffff; padding:4px 10px; border-radius:20px; font-size:11px;"><i class="fas fa-hourglass-half"></i> Tenggang</span>';
        statusInfo = `<small style="color:#00ffff;"><i class="fas fa-hourglass-half"></i> Masa tenggang sampai 8 Mei 2026</small>`;
      } else if (hasArrears) {
        arrearsText = `<span style="background:rgba(239,68,68,0.2); color:#ef4444; padding:4px 10px; border-radius:20px; font-size:11px;"><i class="fas fa-exclamation-triangle"></i> Tunggak ${formatRupiah(arrears.totalOwed)}</span>`;
        statusInfo = `<small style="color:#ef4444;"><i class="fas fa-clock"></i> Rekomendasi: ${formatRupiah(arrears.recommendedPayment)} (tunggakan + minggu ini)</small>`;
      } else {
        arrearsText =
          '<span style="background:rgba(0,255,255,0.2); color:#00ffff; padding:4px 10px; border-radius:20px; font-size:11px;"><i class="fas fa-check-circle"></i> Lunas</span>';
        statusInfo = `<small style="color:#00ffff;"><i class="fas fa-check"></i> Sudah lunas</small>`;
      }

      return `
    <div class="member-item">
      <div class="member-info" style="flex:1;">
        <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
          <strong>${m.name}</strong> <span style="color:#00ffff;">(${m.code})</span> ${arrearsText}
        </div>
        <small>${m.division} - ${m.role || "Anggota"}</small><br>
        ${statusInfo}
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        ${isActiveMember ? `<button class="btn-pay" data-code="${m.code}" data-amount="2000"><i class="fas fa-money-bill-wave"></i> Rp2.000</button>` : ""}
        ${isActiveMember ? `<button class="btn-pay-custom" data-code="${m.code}"><i class="fas fa-pen"></i> Lain</button>` : ""}
        ${hasArrears ? `<button class="btn-pay-arrears" data-code="${m.code}" data-amount="${arrears.recommendedPayment}"><i class="fas fa-forward"></i> Bayar Semua</button>` : ""}
        ${!isActiveMember ? `<button class="btn-activate" data-code="${m.code}"><i class="fas fa-play-circle"></i> Aktifkan</button>` : `<button class="btn-deactivate" data-code="${m.code}" style="background:#f59e0b;"><i class="fas fa-bed"></i> Nonaktifkan</button>`}
      </div>
    </div>`;
    })
    .join("");

  document.querySelectorAll(".btn-pay").forEach((btn) =>
    btn.addEventListener("click", () => {
      const amount = parseInt(btn.dataset.amount);
      const member = members.find((m) => m.code === btn.dataset.code);
      if (member)
        showConfirm(
          "Konfirmasi",
          `Bayar ${formatRupiah(amount)} untuk ${member.name}?`,
          () => {
            processPaymentWithArrears(btn.dataset.code, amount, "");
            renderMemberList();
            updateDashboard();
            renderTransactions();
            showToast(
              `${member.name} berhasil bayar ${formatRupiah(amount)}!`,
              "success",
            );
          },
        );
    }),
  );

  document
    .querySelectorAll(".btn-pay-custom")
    .forEach((btn) =>
      btn.addEventListener("click", () =>
        openCustomPaymentModal(btn.dataset.code),
      ),
    );

  document.querySelectorAll(".btn-pay-arrears").forEach((btn) =>
    btn.addEventListener("click", () => {
      const amount = parseInt(btn.dataset.amount);
      const member = members.find((m) => m.code === btn.dataset.code);
      if (member)
        showConfirm(
          "Bayar Tunggakan",
          `Bayar lunas tunggakan ${member.name} sebesar ${formatRupiah(amount)}?`,
          () => {
            processPaymentWithArrears(
              btn.dataset.code,
              amount,
              "Lunas tunggakan",
            );
            renderMemberList();
            updateDashboard();
            renderTransactions();
            showToast(`${member.name} lunas!`, "success");
          },
        );
    }),
  );

  document.querySelectorAll(".btn-activate").forEach((btn) =>
    btn.addEventListener("click", () => {
      const member = members.find((m) => m.code === btn.dataset.code);
      if (member) {
        showConfirm(
          "Aktifkan Anggota",
          `Aktifkan ${member.name} sebagai anggota aktif?`,
          () => {
            member.isActive = true;
            member.division = "Divisi Aktif";
            member.role = "Anggota Aktif";
            saveAll();
            renderMemberList();
            renderMembersCrud();
            updateDashboard();
            showToast(`${member.name} telah diaktifkan!`, "success");
          },
        );
      }
    }),
  );

  document.querySelectorAll(".btn-deactivate").forEach((btn) =>
    btn.addEventListener("click", () => {
      const member = members.find((m) => m.code === btn.dataset.code);
      if (member) {
        showConfirm(
          "Nonaktifkan Anggota",
          `Nonaktifkan ${member.name} menjadi anggota pasif?`,
          () => {
            member.isActive = false;
            member.division = "Anggota Pasif";
            member.role = "Anggota Pasif";
            saveAll();
            renderMemberList();
            renderMembersCrud();
            updateDashboard();
            showToast(`${member.name} telah dinonaktifkan!`, "success");
          },
        );
      }
    }),
  );
}

function openCustomPaymentModal(memberCode) {
  selectedMemberForPayment = memberCode;
  const member = members.find((m) => m.code === memberCode);
  const arrears = calculateArrears(memberCode);
  const isActive = isArrearsActive();
  const isActiveMember = isMemberActive(member);

  document.getElementById("customPaymentModal").style.display = "flex";
  document.getElementById("customAmount").value = "";
  document.getElementById("paymentNote").value = "";
  const modalDesc = document.getElementById("paymentModalDesc");
  if (modalDesc) {
    if (!isActiveMember) {
      modalDesc.innerHTML = `<div style="background:#374151; padding:10px; border-radius:12px; margin-bottom:15px;"><i class="fas fa-bed" style="color:#9ca3af"></i> <strong>Anggota Pasif</strong><br><small>Anggota pasif tidak dihitung tunggakan</small></div>`;
      modalDesc.style.display = "block";
    } else if (!isActive) {
      modalDesc.innerHTML = `<div style="background:rgba(0,255,255,0.1); padding:10px; border-radius:12px; margin-bottom:15px;"><i class="fas fa-hourglass-half" style="color:#00ffff"></i> <strong>Masa Tenggang</strong><br><small>Sampai 8 Mei 2026</small></div>`;
      modalDesc.style.display = "block";
    } else if (arrears.totalOwed > 0) {
      modalDesc.innerHTML = `<div style="background:rgba(239,68,68,0.1); padding:10px; border-radius:12px; margin-bottom:15px;"><i class="fas fa-exclamation-triangle" style="color:#ef4444"></i> <strong>Tunggakan ${formatRupiah(arrears.totalOwed)} (${arrears.weeksCount} minggu)</strong><br><small>Rekomendasi bayar: ${formatRupiah(arrears.recommendedPayment)}</small></div>`;
      modalDesc.style.display = "block";
    } else {
      modalDesc.style.display = "none";
    }
  }
}

function closeCustomPaymentModal() {
  document.getElementById("customPaymentModal").style.display = "none";
  selectedMemberForPayment = null;
}

function processCustomPayment() {
  if (!selectedMemberForPayment) return;
  const customAmount = document.getElementById("customAmount").value;
  const paymentNote = document.getElementById("paymentNote").value;
  let amount = null;
  if (
    customAmount &&
    !isNaN(parseInt(customAmount)) &&
    parseInt(customAmount) > 0
  )
    amount = parseInt(customAmount);
  if (!amount) {
    showToast("Masukkan nominal valid!", "error");
    return;
  }
  const member = members.find((m) => m.code === selectedMemberForPayment);
  if (!member) return;
  processPaymentWithArrears(selectedMemberForPayment, amount, paymentNote);
  showToast(
    `${member.name} berhasil bayar ${formatRupiah(amount)}!`,
    "success",
  );
  closeCustomPaymentModal();
  renderMemberList();
  updateDashboard();
  renderTransactions();
}

// ======================== PENGELUARAN ========================
function setupExpenseForm() {
  const form = document.getElementById("expenseForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const desc = document.getElementById("expenseDesc").value;
    const amount = parseInt(document.getElementById("expenseAmount").value);
    const recipient = document.getElementById("expenseRecipient").value || "-";
    if (!desc || amount <= 0) {
      showToast("Isi keterangan dan nominal!", "error");
      return;
    }
    transactions.push({
      id: Date.now() + Math.random(),
      type: "expense",
      amount,
      description: `${desc} (Penerima: ${recipient})`,
      date: getCurrentDateTime(),
    });
    saveAll();
    showToast(`Pengeluaran ${formatRupiah(amount)} dicatat!`, "success");
    form.reset();
    updateDashboard();
    renderTransactions();
  });
}

// ======================== CRUD ANGGOTA ========================
function renderMembersCrud() {
  const container = document.getElementById("membersList");
  if (!container) return;
  if (members.length === 0) {
    container.innerHTML =
      '<div style="text-align:center;padding:40px;">Belum ada anggota</div>';
    return;
  }
  const membersWithArrears = getAllArrearsStatus();
  const isActive = isArrearsActive();

  container.innerHTML = membersWithArrears
    .map(
      (m) => `
    <div class="crud-item">
      <div><strong>${m.name}</strong><br><small style="color:#00ffff;">${m.code}</small><br><small>${m.division} - ${m.role || "Anggota"}</small>
      ${!m.isActive ? '<br><small style="color:#9ca3af;"><i class="fas fa-bed"></i> Anggota Pasif - Tidak ada tunggakan</small>' : !isActive ? '<br><small style="color:#00ffff;"><i class="fas fa-hourglass-half"></i> Masa Tenggang</small>' : !m.isFullyPaid ? `<br><small style="color:#ef4444;"><i class="fas fa-exclamation-triangle"></i> Tunggak: ${formatRupiah(m.totalOwed)} (${m.weeksOwedCount} minggu)</small>` : '<br><small style="color:#00ffff;"><i class="fas fa-check"></i> Lunas</small>'}
      </div>
      <div>
        <button class="btn-edit" data-code="${m.code}"><i class="fas fa-edit"></i> Edit</button>
        <button class="btn-delete" data-code="${m.code}"><i class="fas fa-trash"></i> Hapus</button>
        ${!m.isActive ? `<button class="btn-activate-crud" data-code="${m.code}" style="background:#10b981; color:white; border:none; padding:8px 16px; border-radius:30px; margin-left:8px;"><i class="fas fa-play-circle"></i> Aktifkan</button>` : `<button class="btn-deactivate-crud" data-code="${m.code}" style="background:#f59e0b; color:white; border:none; padding:8px 16px; border-radius:30px; margin-left:8px;"><i class="fas fa-bed"></i> Nonaktifkan</button>`}
      </div>
    </div>
  `,
    )
    .join("");

  document
    .querySelectorAll(".btn-edit")
    .forEach((btn) =>
      btn.addEventListener("click", () => openEditModal(btn.dataset.code)),
    );
  document
    .querySelectorAll(".btn-delete")
    .forEach((btn) =>
      btn.addEventListener("click", () => deleteMember(btn.dataset.code)),
    );
  document.querySelectorAll(".btn-activate-crud").forEach((btn) =>
    btn.addEventListener("click", () => {
      const member = members.find((m) => m.code === btn.dataset.code);
      if (member) {
        showConfirm(
          "Aktifkan Anggota",
          `Aktifkan ${member.name} sebagai anggota aktif?`,
          () => {
            member.isActive = true;
            member.division = "Divisi Aktif";
            member.role = "Anggota Aktif";
            saveAll();
            renderMembersCrud();
            renderMemberList();
            updateDashboard();
            showToast(`${member.name} telah diaktifkan!`, "success");
          },
        );
      }
    }),
  );
  document.querySelectorAll(".btn-deactivate-crud").forEach((btn) =>
    btn.addEventListener("click", () => {
      const member = members.find((m) => m.code === btn.dataset.code);
      if (member) {
        showConfirm(
          "Nonaktifkan Anggota",
          `Nonaktifkan ${member.name} menjadi anggota pasif?`,
          () => {
            member.isActive = false;
            member.division = "Anggota Pasif";
            member.role = "Anggota Pasif";
            saveAll();
            renderMembersCrud();
            renderMemberList();
            updateDashboard();
            showToast(`${member.name} telah dinonaktifkan!`, "success");
          },
        );
      }
    }),
  );
}

function generateNewCode() {
  let maxNum = 0;
  members.forEach((m) => {
    const parts = m.code.split(".");
    const num = parseInt(parts[2]);
    if (num > maxNum) maxNum = num;
  });
  return `26.08.${String(maxNum + 1).padStart(3, "0")}`;
}

function openAddModal() {
  document.getElementById("modalTitle").innerText = "Tambah Anggota";
  document.getElementById("editCode").value = "";
  document.getElementById("memberName").value = "";
  document.getElementById("memberGender").value = "L";
  document.getElementById("memberDivision").value = "";
  document.getElementById("memberRole").value = "";
  document.getElementById("memberModal").style.display = "flex";
}

function openEditModal(code) {
  const member = members.find((m) => m.code === code);
  if (!member) return;
  document.getElementById("modalTitle").innerText = "Edit Anggota";
  document.getElementById("editCode").value = member.code;
  document.getElementById("memberName").value = member.name;
  document.getElementById("memberGender").value = member.gender;
  document.getElementById("memberDivision").value = member.division;
  document.getElementById("memberRole").value = member.role || "";
  document.getElementById("memberModal").style.display = "flex";
}

function deleteMember(code) {
  showConfirm("Hapus Anggota", "Yakin ingin menghapus anggota ini?", () => {
    members = members.filter((m) => m.code !== code);
    saveAll();
    renderMembersCrud();
    renderMemberList();
    updateDashboard();
    showToast("Anggota dihapus!", "success");
  });
}

function setupMemberForm() {
  const form = document.getElementById("memberForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const editCode = document.getElementById("editCode").value;
    const name = document.getElementById("memberName").value;
    const gender = document.getElementById("memberGender").value;
    const division = document.getElementById("memberDivision").value;
    const role = document.getElementById("memberRole").value;
    if (!name || !division) {
      showToast("Nama dan Divisi wajib!", "error");
      return;
    }
    if (editCode) {
      const idx = members.findIndex((m) => m.code === editCode);
      if (idx !== -1)
        members[idx] = {
          ...members[idx],
          name,
          gender,
          division,
          role: role || "Anggota",
        };
    } else {
      members.push({
        code: generateNewCode(),
        name,
        gender,
        division,
        role: role || "Anggota",
        isActive: division !== "Anggota Pasif",
      });
    }
    saveAll();
    document.getElementById("memberModal").style.display = "none";
    renderMembersCrud();
    renderMemberList();
    updateDashboard();
    showToast(
      editCode ? "Anggota diupdate!" : "Anggota ditambahkan!",
      "success",
    );
  });
}

// ======================== TRANSAKSI ========================
function renderTransactions() {
  const container = document.getElementById("transactionsList");
  if (!container) return;
  if (transactions.length === 0) {
    container.innerHTML =
      '<div style="text-align:center;padding:40px;">Belum ada transaksi</div>';
    return;
  }
  container.innerHTML = [...transactions]
    .reverse()
    .map(
      (t) => `
    <div class="transaction-item" style="border-left-color: ${t.type === "income" ? "#00ffff" : "#ef4444"}">
      <div><strong style="color:${t.type === "income" ? "#00ffff" : "#ef4444"}">${t.type === "income" ? "💰 PEMASUKAN" : "📤 PENGELUARAN"}</strong><br><small>${t.description}</small><br><small>${t.date}</small></div>
      <div><div style="font-weight:700; color:${t.type === "income" ? "#00ffff" : "#ef4444"}">${t.type === "income" ? "+" : "-"} ${formatRupiah(t.amount)}</div><button class="delete-transaction-btn" data-id="${t.id}"><i class="fas fa-trash"></i> Hapus</button></div>
    </div>
  `,
    )
    .join("");
  document
    .querySelectorAll(".delete-transaction-btn")
    .forEach((btn) =>
      btn.addEventListener("click", () =>
        deleteTransaction(parseFloat(btn.dataset.id)),
      ),
    );
}

function deleteTransaction(id) {
  showConfirm("Hapus Transaksi", "Yakin ingin menghapus transaksi ini?", () => {
    const deletedTrans = transactions.find((t) => t.id === id);
    transactions = transactions.filter((t) => t.id !== id);
    if (
      deletedTrans &&
      deletedTrans.type === "income" &&
      deletedTrans.memberCode
    ) {
      payments = payments.filter(
        (p) =>
          !(
            p.memberCode === deletedTrans.memberCode &&
            p.date === deletedTrans.date &&
            p.amount === deletedTrans.amount
          ),
      );
    }
    saveAll();
    renderTransactions();
    updateDashboard();
    renderMemberList();
    showToast("Transaksi dihapus!", "success");
  });
}

// ======================== LAPORAN PDF ========================
function setupReport() {
  const monthSelect = document.getElementById("monthSelect");
  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  const currentYear = new Date().getFullYear();
  for (let i = 0; i < 12; i++) {
    const option = document.createElement("option");
    option.value = `${currentYear}-${String(i + 1).padStart(2, "0")}`;
    option.text = `${months[i]} ${currentYear}`;
    monthSelect.appendChild(option);
  }
  monthSelect.value = `${currentYear}-${String(new Date().getMonth() + 1).padStart(2, "0")}`;
  document
    .getElementById("printReportBtn")
    .addEventListener("click", () => generatePDF());
}

async function generatePDF() {
  const monthVal = document.getElementById("monthSelect").value;
  const [year, month] = monthVal.split("-");
  const monthNames = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  const monthName = monthNames[parseInt(month) - 1];
  const filtered = transactions.filter((t) =>
    t.date.startsWith(`${year}-${month}`),
  );
  const incomeTotal = filtered
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
  const expenseTotal = filtered
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);
  const balance = incomeTotal - expenseTotal;
  const arrearsStatus = getAllArrearsStatus();
  const totalOwed = arrearsStatus
    .filter((m) => m.isActive)
    .reduce((sum, m) => sum + m.totalOwed, 0);
  const membersWithArrears = arrearsStatus.filter(
    (m) => m.isActive && m.totalOwed > 0,
  );
  const isActive = isArrearsActive();
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  doc.setFontSize(18);
  doc.setTextColor(0, 255, 255);
  doc.text("LAPORAN KAS IRMANUFA", 105, 20, { align: "center" });
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.text(`Periode: ${monthName} ${year}`, 105, 30, { align: "center" });
  doc.text("Ikatan Remaja Masjid Jami Nurul Falah", 105, 38, {
    align: "center",
  });
  doc.setFontSize(11);
  doc.text(`Pemasukan: ${formatRupiah(incomeTotal)}`, 20, 55);
  doc.text(`Pengeluaran: ${formatRupiah(expenseTotal)}`, 20, 63);
  doc.text(`Saldo: ${formatRupiah(balance)}`, 20, 71);
  if (!isActive) doc.text(`Tunggakan: AKTIF MULAI 8 MEI 2026`, 20, 79);
  else {
    doc.text(`Total Tunggakan: ${formatRupiah(totalOwed)}`, 20, 79);
    doc.text(`Anggota Tunggakan: ${membersWithArrears.length} orang`, 20, 87);
  }
  doc.line(20, 94, 190, 94);
  doc.text("Rincian Transaksi:", 20, 104);
  let y = 114;
  filtered.slice(0, 18).forEach((t) => {
    if (y > 270) return;
    doc.text(
      `${t.date.slice(0, 10)} - ${t.type === "income" ? "Pemasukan" : "Pengeluaran"} - ${t.description.substring(0, 35)} - ${formatRupiah(t.amount)}`,
      20,
      y,
    );
    y += 7;
  });
  if (isActive && membersWithArrears.length > 0) {
    y += 10;
    doc.text("Daftar Tunggakan Anggota Aktif:", 20, y);
    y += 7;
    membersWithArrears.slice(0, 15).forEach((m) => {
      if (y > 270) return;
      doc.text(
        `${m.name} - ${formatRupiah(m.totalOwed)} (${m.weeksOwedCount} minggu)`,
        25,
        y,
      );
      y += 6;
    });
  }
  y += 10;
  doc.text(`Dicetak: ${getCurrentDateTime()}`, 20, y);
  doc.line(20, y + 10, 190, y + 10);
  doc.text("Mengetahui,", 140, y + 25);
  doc.text("Ketua Umum,", 140, y + 45);
  doc.text("Bendahara I,", 20, y + 45);
  doc.text("Bendahara II,", 80, y + 45);
  doc.text("(Agung Ubaidillah)", 140, y + 55);
  doc.text("(Nursiva Salsabila)", 20, y + 55);
  doc.text("(Fahri Maulana)", 80, y + 55);
  doc.save(`Laporan_Kas_IRMANUFA_${monthName}_${year}.pdf`);
  showToast("PDF berhasil diunduh!", "success");
}

// ======================== WHATSAPP ========================
function setupWhatsApp() {
  const waPeriod = document.getElementById("waPeriod");
  const customDateGroup = document.getElementById("customDateGroup");
  waPeriod.addEventListener("change", () => {
    customDateGroup.style.display =
      waPeriod.value === "custom" ? "block" : "none";
  });
  document
    .getElementById("sendWABtn")
    .addEventListener("click", sendWhatsAppReport);
}

function getFilteredTransactionsByPeriod(period, customStart, customEnd) {
  const now = new Date();
  let startDate, endDate;
  switch (period) {
    case "today":
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      break;
    case "yesterday":
      startDate = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - 1,
      );
      endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      break;
    case "week":
      startDate = new Date(now);
      startDate.setDate(now.getDate() - now.getDay());
      startDate.setHours(0, 0, 0, 0);
      endDate = new Date(now);
      endDate.setDate(now.getDate() + (6 - now.getDay()));
      endDate.setHours(23, 59, 59, 999);
      break;
    case "month":
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      break;
    case "custom":
      startDate = new Date(customStart);
      endDate = new Date(customEnd);
      endDate.setHours(23, 59, 59, 999);
      break;
    default:
      return [];
  }
  return transactions.filter((t) => {
    const tDate = new Date(t.date);
    return tDate >= startDate && tDate <= endDate;
  });
}

function getPayersByPeriod(period, customStart, customEnd) {
  const now = new Date();
  let startDate, endDate;
  switch (period) {
    case "today":
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      break;
    case "yesterday":
      startDate = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - 1,
      );
      endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      break;
    case "week":
      startDate = new Date(now);
      startDate.setDate(now.getDate() - now.getDay());
      startDate.setHours(0, 0, 0, 0);
      endDate = new Date(now);
      endDate.setDate(now.getDate() + (6 - now.getDay()));
      endDate.setHours(23, 59, 59, 999);
      break;
    case "month":
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      break;
    case "custom":
      startDate = new Date(customStart);
      endDate = new Date(customEnd);
      endDate.setHours(23, 59, 59, 999);
      break;
    default:
      return [];
  }
  const periodPayments = payments.filter((p) => {
    const pDate = new Date(p.date);
    return pDate >= startDate && pDate <= endDate;
  });
  const payersMap = new Map();
  periodPayments.forEach((p) => {
    const member = members.find((m) => m.code === p.memberCode);
    if (member && isMemberActive(member)) {
      const existing = payersMap.get(p.memberCode) || {
        name: member.name,
        total: 0,
        count: 0,
      };
      existing.total += p.amount;
      existing.count++;
      payersMap.set(p.memberCode, existing);
    }
  });
  return Array.from(payersMap.values());
}

function sendWhatsAppReport() {
  const phoneNumber = document.getElementById("waNumber").value.trim();
  const period = document.getElementById("waPeriod").value;
  const reportType = document.getElementById("waReportType").value;
  const customStart = document.getElementById("customStartDate")?.value;
  const customEnd = document.getElementById("customEndDate")?.value;
  if (!phoneNumber) {
    showToast("Masukkan nomor WhatsApp!", "error");
    return;
  }
  let cleanNumber = phoneNumber.replace(/[^0-9]/g, "");
  if (cleanNumber.startsWith("0"))
    cleanNumber = "62" + cleanNumber.substring(1);
  if (!cleanNumber.startsWith("62")) cleanNumber = "62" + cleanNumber;
  const filteredTrans = getFilteredTransactionsByPeriod(
    period,
    customStart,
    customEnd,
  );
  const incomeTotal = filteredTrans
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
  const expenseTotal = filteredTrans
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);
  const balance = incomeTotal - expenseTotal;
  let periodText = "";
  switch (period) {
    case "today":
      periodText = "HARI INI";
      break;
    case "yesterday":
      periodText = "KEMARIN";
      break;
    case "week":
      periodText = "MINGGU INI";
      break;
    case "month":
      periodText = "BULAN INI";
      break;
    case "custom":
      periodText = `${customStart} s/d ${customEnd}`;
      break;
  }
  let message = `📊 *LAPORAN KAS IRMANUFA*\n📅 Periode: ${periodText}\n🏷️ Kabinet Golden Generation\n━━━━━━━━━━━━━━━━━━━━\n\n`;
  if (reportType === "summary" || reportType === "full") {
    message += `💰 *RINGKASAN KAS*\n├ Pemasukan: ${formatRupiah(incomeTotal)}\n├ Pengeluaran: ${formatRupiah(expenseTotal)}\n└ Saldo: ${formatRupiah(balance)}\n\n`;
  }
  if (reportType === "payers" || reportType === "full") {
    const payers = getPayersByPeriod(period, customStart, customEnd);
    message += `👥 *DAFTAR ANGGOTA YANG BAYAR*\n`;
    if (payers.length === 0) message += `└ Tidak ada pembayar\n\n`;
    else {
      payers.forEach((p, idx) => {
        message += `${idx + 1}. ${p.name} - ${formatRupiah(p.total)} (${p.count}x)\n`;
      });
      message += `\n`;
    }
  }
  if (reportType === "arrears") {
    const isActive = isArrearsActive();
    const arrearsStatus = getAllArrearsStatus();
    const membersWithArrears = arrearsStatus.filter(
      (m) => m.isActive && m.totalOwed > 0,
    );
    const totalOwed = membersWithArrears.reduce((s, m) => s + m.totalOwed, 0);
    if (!isActive) {
      message += `⚠️ *DATA TUNGGAKAN*\n└ Sistem tunggakan AKTIF MULAI 8 MEI 2026\n\n`;
    } else {
      message += `⚠️ *DATA TUNGGAKAN ANGGOTA AKTIF (Mulai 8 Mei 2026)*\n├ Total Tunggakan: ${formatRupiah(totalOwed)}\n├ Anggota Bermasalah: ${membersWithArrears.length} orang\n├ Rata-rata Tunggakan: ${formatRupiah(getAverageArrears())}\n\n`;
      if (membersWithArrears.length > 0) {
        message += `📋 *DETAIL TUNGGAKAN*\n`;
        membersWithArrears.forEach((m, idx) => {
          message += `${idx + 1}. ${m.name} - ${formatRupiah(m.totalOwed)} (${m.weeksOwedCount} minggu)\n`;
        });
        message += `\n`;
      }
    }
  }
  if (reportType === "full") {
    message += `📋 *RINCIAN TRANSAKSI*\n`;
    if (filteredTrans.length === 0) message += `└ Tidak ada transaksi\n`;
    else {
      filteredTrans.slice(0, 30).forEach((t) => {
        message += `└ ${t.date.slice(0, 10)} ${t.type === "income" ? "+" : "-"} ${formatRupiah(t.amount)} - ${t.description.substring(0, 40)}\n`;
      });
      if (filteredTrans.length > 30)
        message += `└ ... dan ${filteredTrans.length - 30} lainnya\n`;
    }
  }
  message += `\n━━━━━━━━━━━━━━━━━━━━\n📱 IRMANUFA Digital Treasury\n_Dicetak: ${getCurrentDateTime()}_`;
  window.open(
    `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`,
    "_blank",
  );
  showToast("Membuka WhatsApp...", "success");
}

// ======================== RESET DATA ========================
function updateResetStats() {
  const todayDate = getTodayDate();
  const todayIncomes = transactions.filter(
    (t) => t.type === "income" && t.date.startsWith(todayDate),
  );
  const todayExpenses = transactions.filter(
    (t) => t.type === "expense" && t.date.startsWith(todayDate),
  );
  const todayIncomeTotal = todayIncomes.reduce((sum, t) => sum + t.amount, 0);
  const todayExpenseTotal = todayExpenses.reduce((sum, t) => sum + t.amount, 0);
  const todayPayers = new Set(
    payments
      .filter((p) => p.date.startsWith(todayDate))
      .map((p) => p.memberCode),
  ).size;
  document.getElementById("todayTransCount").innerText =
    todayIncomes.length + todayExpenses.length;
  document.getElementById("todayIncomeTotal").innerText =
    formatRupiah(todayIncomeTotal);
  document.getElementById("todayExpenseTotal").innerText =
    formatRupiah(todayExpenseTotal);
  document.getElementById("todayPayersCount").innerText = todayPayers;
}

function setupDailyReset() {
  const confirmReset = document.getElementById("confirmReset");
  const resetDailyBtn = document.getElementById("resetDailyBtn");
  const confirmResetAll = document.getElementById("confirmResetAll");
  const resetAllBtn = document.getElementById("resetAllBtn");
  if (confirmReset)
    confirmReset.addEventListener("change", () => {
      resetDailyBtn.disabled = !confirmReset.checked;
    });
  if (resetDailyBtn)
    resetDailyBtn.addEventListener("click", () => {
      const todayDate = getTodayDate();
      const todayIncomes = transactions.filter(
        (t) => t.type === "income" && t.date.startsWith(todayDate),
      );
      const todayExpenses = transactions.filter(
        (t) => t.type === "expense" && t.date.startsWith(todayDate),
      );
      const todayPayments = payments.filter((p) =>
        p.date.startsWith(todayDate),
      );
      if (
        todayIncomes.length === 0 &&
        todayExpenses.length === 0 &&
        todayPayments.length === 0
      ) {
        showToast("Tidak ada data hari ini!", "info");
        return;
      }
      showConfirm(
        "Reset Hari Ini",
        `Hapus ${todayIncomes.length} pemasukan, ${todayExpenses.length} pengeluaran, ${todayPayments.length} pembayaran?`,
        () => {
          transactions = transactions.filter(
            (t) => !t.date.startsWith(todayDate),
          );
          payments = payments.filter((p) => !p.date.startsWith(todayDate));
          saveAll();
          showToast("Data hari ini dihapus!", "success");
          confirmReset.checked = false;
          resetDailyBtn.disabled = true;
          updateResetStats();
          updateDashboard();
          renderTransactions();
          renderMemberList();
        },
      );
    });
  if (confirmResetAll)
    confirmResetAll.addEventListener("change", () => {
      resetAllBtn.disabled = !confirmResetAll.checked;
    });
  if (resetAllBtn)
    resetAllBtn.addEventListener("click", () => {
      showConfirm(
        "Reset Semua Data",
        "⚠️ SEMUA DATA AKAN DIHAPUS! Tidak bisa dikembalikan!",
        () => {
          resetAllData();
          showToast("Semua data dihapus!", "success");
          confirmResetAll.checked = false;
          resetAllBtn.disabled = true;
          updateResetStats();
          updateDashboard();
          renderTransactions();
          renderMemberList();
        },
      );
    });
}

// ======================== NAVIGATION & CLOCK ========================
function setupNavigation() {
  const navBtns = document.querySelectorAll(".nav-btn");
  const mobileHamburger = document.getElementById("mobileHamburger");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.style.display = "none";
  }
  function openSidebar() {
    sidebar.classList.add("open");
    overlay.style.display = "block";
  }
  if (mobileHamburger) mobileHamburger.addEventListener("click", openSidebar);
  if (overlay) overlay.addEventListener("click", closeSidebar);
  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const pageId = `page-${btn.dataset.page}`;
      document
        .querySelectorAll(".page")
        .forEach((p) => p.classList.remove("active"));
      document.getElementById(pageId).classList.add("active");
      navBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      closeSidebar();
      if (btn.dataset.page === "payment") renderMemberList();
      if (btn.dataset.page === "members") renderMembersCrud();
      if (btn.dataset.page === "transactions") renderTransactions();
      if (btn.dataset.page === "dashboard") updateDashboard();
      if (btn.dataset.page === "dailyreset") updateResetStats();
    });
  });
}

function updateClock() {
  const clock = document.getElementById("liveClock");
  if (clock) {
    const update = () => {
      clock.innerText =
        new Date().toLocaleDateString("id-ID") +
        " | " +
        new Date().toLocaleTimeString("id-ID");
    };
    update();
    setInterval(update, 1000);
  }
}

// ======================== INITIALIZATION ========================
document.addEventListener("DOMContentLoaded", () => {
  loadData();
  setupNavigation();
  setupExpenseForm();
  setupMemberForm();
  setupReport();
  setupWhatsApp();
  setupDailyReset();
  updateClock();
  updateDashboard();
  renderTransactions();
  updateResetStats();

  document
    .getElementById("addMemberBtn")
    ?.addEventListener("click", openAddModal);
  document
    .getElementById("searchInput")
    ?.addEventListener("input", renderMemberList);
  document
    .getElementById("divisionSelect")
    ?.addEventListener("change", renderMemberList);
  document
    .getElementById("closePaymentModal")
    ?.addEventListener("click", closeCustomPaymentModal);
  document
    .getElementById("confirmPaymentBtn")
    ?.addEventListener("click", processCustomPayment);
  document
    .getElementById("clearAllTransactionsBtn")
    ?.addEventListener("click", () => {
      if (transactions.length === 0) {
        showToast("Tidak ada transaksi!", "info");
        return;
      }
      showConfirm(
        "Hapus Semua",
        `Hapus ${transactions.length} transaksi?`,
        () => {
          transactions = [];
          payments = [];
          saveAll();
          renderTransactions();
          updateDashboard();
          renderMemberList();
          showToast("Semua transaksi dihapus!", "success");
        },
      );
    });
  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("customAmount").value = btn.dataset.amount;
    });
  });
  const modal = document.getElementById("memberModal");
  document
    .querySelector(".modal-close")
    ?.addEventListener("click", () => (modal.style.display = "none"));
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
    if (e.target === document.getElementById("customPaymentModal"))
      closeCustomPaymentModal();
  });
});

// ======================== FUNGSI CURSOR ========================
function initCursor() {
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorOutline = document.querySelector(".cursor-outline");
  if (!cursorDot || !cursorOutline) return;
  document.addEventListener("mousemove", (e) => {
    cursorDot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    cursorOutline.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
  });
  document.addEventListener("mousedown", () => {
    cursorOutline.style.transform += " scale(0.8)";
  });
  document.addEventListener("mouseup", () => {
    cursorOutline.style.transform = cursorOutline.style.transform.replace(
      " scale(0.8)",
      "",
    );
  });
}
