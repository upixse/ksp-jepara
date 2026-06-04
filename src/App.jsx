import React, { useState, useMemo, useRef } from 'react';
import { 
  Calendar, MapPin, User, Search, X, BookOpen, CheckCircle, 
  Plus, Trash2, Printer, PenTool, BarChart3, LayoutDashboard,
  Filter, Image as ImageIcon, Download, Camera, FileText, Link as LinkIcon,
  ArrowLeft, ArrowRight, UserPlus, Lock, LogOut, Settings, Key, ChevronDown,
  FileCheck, Upload, FileSignature, CheckSquare, XCircle, AlertTriangle,
  Send, Eye, School, CalendarCheck, CheckCheck, FileDigit, ExternalLink,
  PlusCircle, Clock, Eraser
} from 'lucide-react';

// --- DATA ---
const PENGAWAS = [
  "Shofuan, S.Pd., M.Pd.", "Widodo, S.Pd., M.Pd.", "Sukmandari, S.Pd., M.Pd.",
  "Dra. Mariah, M.Pd.", "Rosita Pujiastuti, S.Pd., M.Pd.", "Kusharyadi, S.Pd, M.Pd.",
  "Tri Daryatni, S.Kom., M.Kom", "Upik Setyawan, S.Si., M.Pd."
];

const SEKOLAH = [
  "SMP NEGERI 1 BANGSRI", "SMP NEGERI 2 BANGSRI", "SMP NEGERI 1 BATEALIT", "SMP NEGERI 1 JEPARA",
  "SMP NEGERI 2 JEPARA", "SMP NEGERI 3 JEPARA", "SMP NEGERI 4 JEPARA", "SMP NEGERI 5 JEPARA",
  "SMP NEGERI 6 JEPARA", "SMP NEGERI 1 KALINYAMATAN", "SMP NEGERI 2 KALINYAMATAN", "SMP NEGERI 1 KARIMUNJAWA",
  "SMP NEGERI 1 KEDUNG", "SMP NEGERI 1 KELING", "SMP NEGERI 1 DONOROJO", "SMP NEGERI 2 DONOROJO",
  "SMP NEGERI 2 KELING", "SMP NEGERI 1 KEMBANG", "SMP NEGERI 2 KEMBANG", "SMP NEGERI 3 KEMBANG",
  "SMP NEGERI 1 MAYONG", "SMP NEGERI 2 MAYONG", "SMP NEGERI 1 MLONGGO", "SMP NEGERI 1 PAKIS AJI",
  "SMP NEGERI 2 PAKIS AJI", "SMP NEGERI 1 NALUMSARI", "SMP NEGERI 2 NALUMSARI", "SMP NEGERI 1 PECANGAAN",
  "SMP NEGERI 2 PECANGAAN", "SMP NEGERI 1 TAHUNAN", "SMP NEGERI 1 WELAHAN", "SMP NEGERI 2 WELAHAN",
  "SMP NEGERI 3 WELAHAN", "SMP AL MAARIF JEPARA", "SMP BOPKRI 04",
  "SMP BOPKRI 5 KEDUNGPENJALIN", "SMP BHAKTI PRAJA NALUMSARI", "SMP ISLAM AL HIKMAH MAYONG", "SMP ISLAM ASY-SYAFI IYAH BATEALIT",
  "SMP ISLAM DARURROHMAN KEDUNG", "SMP ISLAM DATUK SINGARAJA KEDUNG", "SMP ISLAM KEDUNG", "SMP ISLAM DONOROJO",
  "SMP ISLAM MAFATIHUL HUDA PECANGAAN", "SMP ISLAM PECANGAAN", "SMP ISLAM SULTAN AGUNG 3 KALINYAMATAN", "SMP IT TERPADU AL HAROMAIN",
  "SMP MAARIF BANGSRI", "SMP MA ARIF TEGALSAMBI", "SMP MASEHI JEPARA", "SMP MUHAMMADIYAH BANGSRI",
  "SMP MUHAMMADIYAH JEPARA", "SMP MUHAMMADIYAH 5 KALINYAMATAN", "SMP MUHAMMADIYAH KELING", "SMP MUHAMMADIYAH 1 MLONGGO",
  "SMP NU ASSALAM", "SMP NURUL AMAL KELING", "SMP PERKEBUNAN BALONG", "SMP TAKHASSUS AL QUR AN SADAMIYYAH BANGSRI",
  "SMP WALISONGO PECANGAAN", "SMP TERPADU HADZIQIYYAH NALUMSARI", "SMP ISLAM AL MADINA PECANGAAN", "SMP NEGERI 2 KARIMUNJAWA",
  "SMP AZ ZAHRA SEKURO MLONGGO", "SMP NEGERI 3 KEDUNG", "SMP NEGERI 4 KEMBANG", "SMP NEGERI 3 BATEALIT",
  "SMP NEGERI 2 BATEALIT", "SMP AL AZHAR KEDUNG", "SMP ISLAM TERPADU KHOLILIYAH", "SMP ISLAM MIFTAHUL HUDA SUWAWALTIMUR",
  "SMP ISLAM SUNAN KALIJAGA", "SMP TAQ AL HAMIDIYAH BATEALIT", "SMP AL ISHOM", "SMP ISLAM HIDAYATUL MUBTADIIN BATEALIT",
  "SMP ISLAM AR-RAIS", "SMP IT AMAL INSANI JEPARA", "SMP MODERN ISLAMIC SCHOOL BANDENGAN JEPARA", "SMP NURUL ISLAM",
  "SMP ISLAM DARUL ULUM", "SMP ISLAM UNGGULAN DARUL MUSYAWAROH", "SMP ISLAM MANBA`UL ULUM MAYONG", "SMP ISLAM AL-HIKMAH 2 WELAHAN",
  "SMP ISLAM TERPADU NUSANTARA", "SMP MUHAMMADIYAH ASY-SYIFA` BLIMBINGREJO", "SMP TAHFIDZ ZHILALUL QUR`AN", "SMP ISLAM RAUDLATUT THALIBIN JAMBUSARI",
  "SMP-UT BUMI KARTINI JEPARA", "SMP AL-KAHFI 017 BAWU", "SMP ILMU AL QUR`AN (IQ) AL HUSNA", "SMP AL-AMIN 1 BATEALIT",
  "SMP PLUS NURUL IKHLASH IBTIDAI", "SMP TAHFIDZ AL-HUDA KEDUNG", "SMP ISLAM NURUL HUDA SUKODONO", "SMP DARUN NAJAH SROBYONG",
  "SMP I PESANTREN NURUL ISHLAH AL-ANWAR", "SMP TAHFIDZ ANNUR TAHUNAN", "SMP AYASOFYA PECANGAAN"
];

const DAFTAR_KECAMATAN = [
  "BANGSRI", "BATEALIT", "JEPARA", "KALINYAMATAN", "KARIMUNJAWA", "KEDUNG", "KELING", 
  "DONOROJO", "KEMBANG", "MAYONG", "MLONGGO", "PAKIS AJI", "NALUMSARI", "PECANGAAN", "TAHUNAN", "WELAHAN"
];

// Pemetaan manual untuk sekolah yang namanya tidak mengandung nama kecamatan
const KECAMATAN_OVERRIDES = {
  "SMP AL ISHOM": "MAYONG",
  "SMP AL-KAHFI 017 BAWU": "BATEALIT",
  "SMP BOPKRI 04": "KELING",
  "SMP DARUN NAJAH SROBYONG": "MLONGGO",
  "SMP I PESANTREN NURUL ISHLAH AL-ANWAR": "MAYONG",
  "SMP ILMU AL QUR`AN (IQ) AL HUSNA": "MAYONG",
  "SMP ISLAM AR-RAIS": "TAHUNAN",
  "SMP ISLAM DARUL ULUM": "MLONGGO",
  "SMP ISLAM MIFTAHUL HUDA SUWAWALTIMUR": "PAKIS AJI",
  "SMP ISLAM NURUL HUDA SUKODONO": "TAHUNAN",
  "SMP ISLAM RAUDLATUT THALIBIN JAMBUSARI": "MLONGGO",
  "SMP ISLAM SUNAN KALIJAGA": "BATEALIT",
  "SMP ISLAM TERPADU KHOLILIYAH": "BANGSRI",
  "SMP ISLAM TERPADU NUSANTARA": "KEMBANG",
  "SMP IT TERPADU AL HAROMAIN": "MAYONG",
  "SMP MA ARIF TEGALSAMBI": "TAHUNAN",
  "SMP MUHAMMADIYAH ASY-SYIFA` BLIMBINGREJO": "NALUMSARI",
  "SMP NU ASSALAM": "NALUMSARI",
  "SMP NURUL ISLAM": "BATEALIT",
  "SMP PERKEBUNAN BALONG": "KELING",
  "SMP PLUS NURUL IKHLASH IBTIDAI": "TAHUNAN",
  "SMP TAHFIDZ ZHILALUL QUR`AN": "BATEALIT"
};

const getKecamatan = (schoolName) => {
  if (KECAMATAN_OVERRIDES[schoolName]) return KECAMATAN_OVERRIDES[schoolName];
  const nameUpper = schoolName.toUpperCase();
  const found = DAFTAR_KECAMATAN.find(kec => nameUpper.includes(kec));
  return found || "KECAMATAN LAINNYA";
};

const MONTHS_CONFIG = {
  6: { name: 'Juni', days: 30, startDay: 1 },    
  7: { name: 'Juli', days: 31, startDay: 3 },    
  8: { name: 'Agustus', days: 31, startDay: 6 }  
};

// --- INITIAL STATES ---
const INITIAL_SCHEDULES = [
  { id: 1, month: 6, date: 15, school: "SMP NEGERI 1 BATEALIT", pengawas: "Shofuan, S.Pd., M.Pd.", isAttended: true, signatureDate: "2026-06-15 08:15", photo: null, participants: [
      { id: 101, name: "Ahmad Fauzi, M.Pd", role: "Kepala Sekolah", signedDate: "2026-06-15 08:00", signatureData: null },
  ]},
  { id: 2, month: 7, date: 3, school: "SMP NEGERI 1 JEPARA", pengawas: "Shofuan, S.Pd., M.Pd.", isAttended: true, signatureDate: "2026-07-03 08:15", photo: null, participants: [
      { id: 102, name: "Budi Santoso, M.Pd", role: "Kepala Sekolah", signedDate: "2026-07-03 08:00", signatureData: null },
      { id: 103, name: "Siti Aminah, S.Pd", role: "Waka Kurikulum", signedDate: "2026-07-03 08:05", signatureData: null }
  ]},
  { id: 3, month: 7, date: 3, school: "SMP NEGERI 2 JEPARA", pengawas: "Widodo, S.Pd., M.Pd.", isAttended: false, signatureDate: null, photo: null, participants: [] },
  { id: 4, month: 7, date: 6, school: "SMP ISLAM AL HIKMAH MAYONG", pengawas: "Dra. Mariah, M.Pd.", isAttended: false, signatureDate: null, photo: null, participants: [] },
  { id: 5, month: 8, date: 10, school: "SMP NEGERI 1 BANGSRI", pengawas: "Sukmandari, S.Pd., M.Pd.", isAttended: false, signatureDate: null, photo: null, participants: [] },
];

const INITIAL_DOWNLOADS = [
  { id: 1, title: "Instrumen KSP SMP 2026", url: "#" },
  { id: 2, title: "Juknis Pelaksanaan Review", url: "#" },
  { id: 3, title: "Format Laporan Pengawas", url: "#" }
];

const INITIAL_KSP_DOCS = {
  "SMP NEGERI 1 JEPARA": { status: "Disetujui", gdriveLink: "https://drive.google.com/file/d/1A2B3C/view", uploadedAt: "2026-06-10 09:00", approvedAt: "2026-06-12 10:00", notes: "", pengawas: "Shofuan, S.Pd., M.Pd." },
  "SMP NEGERI 2 JEPARA": { status: "Menunggu", gdriveLink: "https://drive.google.com/file/d/4D5E6F/view", uploadedAt: "2026-06-14 08:30", approvedAt: null, notes: "", pengawas: "Widodo, S.Pd., M.Pd." },
  "SMP NEGERI 1 BATEALIT": { status: "Ditolak", gdriveLink: "https://drive.google.com/file/d/7G8H9I/view", uploadedAt: "2026-06-11 07:00", approvedAt: null, notes: "Visi dan Misi belum disesuaikan dengan regulasi kurikulum merdeka terbaru. Mohon direvisi pada Bab II.", pengawas: "Shofuan, S.Pd., M.Pd." }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('beranda'); 
  
  // Auth States
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState("admin123");
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  // Data States (Local Simulation)
  const [schedules, setSchedules] = useState(INITIAL_SCHEDULES);
  const [downloads, setDownloads] = useState(INITIAL_DOWNLOADS);
  const [kspDocs, setKspDocs] = useState(INITIAL_KSP_DOCS);
  
  const [currentMonthView, setCurrentMonthView] = useState(6); 
  const [selectedDate, setSelectedDate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeAttendanceId, setActiveAttendanceId] = useState(null);
  
  const [uploadModalSchool, setUploadModalSchool] = useState(null);
  const [approveModalSchool, setApproveModalSchool] = useState(null);
  const [printPengesahanSchool, setPrintPengesahanSchool] = useState(null);
  const [docNotes, setDocNotes] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [filterKecamatan, setFilterKecamatan] = useState("");
  const [filterPengawas, setFilterPengawas] = useState("");
  const [filterDocStatus, setFilterDocStatus] = useState("");

  const [newMonth, setNewMonth] = useState(6);
  const [newDate, setNewDate] = useState(1);
  const [newDownloadTitle, setNewDownloadTitle] = useState("");
  const [newDownloadUrl, setNewDownloadUrl] = useState("");

  const [inputPassword, setInputPassword] = useState("");
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // --- CONFIG BACKEND ---
  const GAS_URL = "https://script.google.com/macros/s/AKfycbxV0RdE5zCc_nKBZROn3lekbw_tS_GoUqkW_i78r1uV19fwR436LQy-IxekE7YO1bjm/exec";
  const [isLoading, setIsLoading] = useState(true);

  // States & Refs untuk Digital Signature (Daftar Hadir Mandiri)
  const [showFillAttendanceModal, setShowFillAttendanceModal] = useState(false);
  const [participantForm, setParticipantForm] = useState({ name: '', role: '' });
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // --- FETCH DATA DARI GOOGLE APPS SCRIPT ---
  useEffect(() => {
    if (GAS_URL === "MASUKKAN_URL_WEB_APP_GAS_ANDA_DISINI" || !GAS_URL) {
      console.warn("GAS URL belum diatur. Menjalankan simulasi lokal.");
      setIsLoading(false);
      return;
    }
    
    fetch(GAS_URL)
      .then(res => res.json())
      .then(data => {
        if(data.schedules) {
          setSchedules(data.schedules.map(s => ({
            ...s,
            isAttended: String(s.isAttended).toLowerCase() === 'true',
            participants: s.participants ? JSON.parse(s.participants) : []
          })));
        }
        if(data.kspDocs) {
          const docsObj = {};
          data.kspDocs.forEach(d => { docsObj[d.school] = d; });
          setKspDocs(docsObj);
        }
        if(data.downloads) setDownloads(data.downloads);
        if(data.config) {
          const passConfig = data.config.find(c => c.key === 'admin_password');
          if (passConfig) setAdminPassword(passConfig.value);
        }
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Gagal memuat data server:", err);
        setIsLoading(false);
      });
  }, []);

  const saveToCloud = async (action, data) => {
    if (GAS_URL === "MASUKKAN_URL_WEB_APP_GAS_ANDA_DISINI" || !GAS_URL) return;
    try {
      await fetch(GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' }, // Hindari CORS preflight
        body: JSON.stringify({ action, data })
      });
    } catch (err) {
      console.error("Gagal menyimpan:", err);
    }
  };

  const getCurrentTimestamp = () => {
    const now = new Date();
    return `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  };

  // Memos
  const calendarScheduleMap = useMemo(() => {
    const map = {};
    schedules.forEach(sch => {
      if (sch.month !== currentMonthView) return; 
      const matchKecamatan = filterKecamatan === "" || getKecamatan(sch.school) === filterKecamatan;
      const matchPengawas = filterPengawas === "" || sch.pengawas === filterPengawas;
      if (matchKecamatan && matchPengawas) {
        if (!map[sch.date]) map[sch.date] = [];
        map[sch.date].push(sch);
      }
    });
    return map;
  }, [schedules, filterKecamatan, filterPengawas, currentMonthView]);

  const filteredSchools = useMemo(() => {
    return SEKOLAH.filter(school => {
      const matchName = school.toLowerCase().includes(searchTerm.toLowerCase());
      const matchKecamatan = filterKecamatan === "" || getKecamatan(school) === filterKecamatan;
      return matchName && matchKecamatan;
    }).sort();
  }, [searchTerm, filterKecamatan]);

  const filteredKspDocsList = useMemo(() => {
    return SEKOLAH.map(school => ({
      name: school,
      kecamatan: getKecamatan(school),
      doc: kspDocs[school] || { status: "Belum Unggah" }
    })).filter(item => {
      const matchName = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchKecamatan = filterKecamatan === "" || item.kecamatan === filterKecamatan;
      const matchStatus = filterDocStatus === "" || item.doc.status === filterDocStatus;
      return matchName && matchKecamatan && matchStatus;
    }).sort((a,b) => a.name.localeCompare(b.name));
  }, [kspDocs, searchTerm, filterKecamatan, filterDocStatus]);

  // Handlers
  const handleLogin = (e) => {
    e.preventDefault(); 
    if (inputPassword === adminPassword) {
      setIsAdmin(true);
      setShowLoginModal(false);
      setInputPassword("");
    } else {
      alert("Password yang Anda masukkan salah!");
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (oldPassword === adminPassword) {
      setAdminPassword(newPassword);
      saveToCloud('saveConfig', [{key: 'admin_password', value: newPassword}]);
      setShowChangePasswordModal(false);
      setOldPassword("");
      setNewPassword("");
      alert("Password berhasil diubah!");
    } else {
      alert("Password lama salah!");
    }
  };

  const handleAddSchedule = (e) => {
    e.preventDefault();
    const newSch = { id: Date.now(), month: Number(newMonth), date: Number(newDate), school: newSchool, pengawas: newPengawas, isAttended: false, signatureDate: "", photo: "", participants: [] };
    const updated = [...schedules, newSch];
    setSchedules(updated);
    saveToCloud('saveSchedules', updated);
    alert("Jadwal berhasil ditambahkan!");
  };

  const handleDeleteSchedule = (id) => {
    if (confirm("Hapus jadwal ini?")) {
      const updated = schedules.filter(s => s.id !== id);
      setSchedules(updated);
      saveToCloud('saveSchedules', updated);
      if(activeAttendanceId === id) setActiveAttendanceId(null);
    }
  };

  const handleSignPengawas = (id) => {
    if(confirm("Tandatangani pengesahan review KSP?")) {
      const updated = schedules.map(s => s.id === id ? { ...s, isAttended: true, signatureDate: getCurrentTimestamp() } : s);
      setSchedules(updated);
      saveToCloud('saveSchedules', updated);
    }
  };

  const handleAddParticipant = (scheduleId, e) => {
    e.preventDefault();
    if(!newParticipantName || !newParticipantRole) return;
    const updated = schedules.map(sch => {
      if(sch.id === scheduleId) {
        return { ...sch, participants: [...(sch.participants || []), { id: Date.now(), name: newParticipantName, role: newParticipantRole, signedDate: "" }] };
      }
      return sch;
    });
    setSchedules(updated);
    saveToCloud('saveSchedules', updated);
    setNewParticipantName(""); setNewParticipantRole("");
  };

  const handleDeleteParticipant = (scheduleId, participantId) => {
    if(confirm("Hapus peserta ini?")) {
      const updated = schedules.map(sch => sch.id === scheduleId ? { ...sch, participants: sch.participants.filter(p => p.id !== participantId) } : sch);
      setSchedules(updated);
      saveToCloud('saveSchedules', updated);
    }
  };

  // --- DIGITAL SIGNATURE HANDLERS ---
  const getCoordinates = (event) => {
    if (!canvasRef.current) return null;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if (event.touches && event.touches.length > 0) {
      return {
        x: (event.touches[0].clientX - rect.left) * scaleX,
        y: (event.touches[0].clientY - rect.top) * scaleY
      };
    }
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY
    };
  };

  const startDrawing = (event) => {
    setIsDrawing(true);
    const coords = getCoordinates(event);
    if (!coords) return;
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#0B3B60';
  };

  const draw = (event) => {
    if (!isDrawing) return;
    if (event.cancelable) event.preventDefault();
    const coords = getCoordinates(event);
    if (!coords) return;
    const ctx = canvasRef.current.getContext('2d');
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleSaveAttendance = (e) => {
    e.preventDefault();
    if (!participantForm.name || !participantForm.role) {
      alert("Nama dan Jabatan wajib diisi.");
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const blank = document.createElement('canvas');
    blank.width = canvas.width;
    blank.height = canvas.height;
    if (canvas.toDataURL() === blank.toDataURL()) {
      alert("Tanda tangan wajib diisi.");
      return;
    }

    const signatureData = canvas.toDataURL('image/png');
    const updated = schedules.map(sch => {
      if(sch.id === activeAttendanceId) {
        return { 
          ...sch, 
          participants: [...(sch.participants || []), { 
            id: Date.now(), 
            name: participantForm.name, 
            role: participantForm.role, 
            signedDate: getCurrentTimestamp(),
            signatureData: signatureData
          }] 
        };
      }
      return sch;
    });
    setSchedules(updated);
    saveToCloud('saveSchedules', updated);

    setParticipantForm({ name: '', role: '' });
    setShowFillAttendanceModal(false);
    clearSignature();
  };

  const handlePhotoUpload = (id, event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const updated = schedules.map(s => s.id === id ? { ...s, photo: reader.result } : s);
        setSchedules(updated);
        saveToCloud('saveSchedules', updated);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadDocument = (e) => {
    e.preventDefault();
    const link = e.target.gdriveLink.value;
    const sch = schedules.find(s => s.school === uploadModalSchool);
    const pengawasName = sch ? sch.pengawas : PENGAWAS[0];
    
    const newDoc = {
      school: uploadModalSchool, status: "Menunggu", gdriveLink: link,
      uploadedAt: getCurrentTimestamp(), approvedAt: "", notes: "", pengawas: pengawasName
    };
    const updatedDocs = { ...kspDocs, [uploadModalSchool]: newDoc };
    
    setKspDocs(updatedDocs);
    saveToCloud('saveKspDocs', Object.values(updatedDocs));
    setUploadModalSchool(null);
    alert("Tautan KSP berhasil dikirim!");
  };

  const handleApproveDocument = (school, status, notes) => {
    const updatedDocs = {
      ...kspDocs,
      [school]: { ...kspDocs[school], status: status, notes: notes, approvedAt: status === "Disetujui" ? getCurrentTimestamp() : "" }
    };
    setKspDocs(updatedDocs);
    saveToCloud('saveKspDocs', Object.values(updatedDocs));
    setApproveModalSchool(null); setDocNotes("");
  };

  const handleAddDownload = (e) => {
    e.preventDefault();
    const updated = [...downloads, { id: Date.now(), title: newDownloadTitle, url: newDownloadUrl || "#" }];
    setDownloads(updated);
    saveToCloud('saveDownloads', updated);
    setNewDownloadTitle(""); setNewDownloadUrl("");
    alert("File berhasil ditambahkan ke menu Unduhan!");
  };

  const handleDeleteDownload = (id) => {
    if (confirm("Hapus file ini dari daftar unduhan?")) {
      const updated = downloads.filter(d => d.id !== id);
      setDownloads(updated);
      saveToCloud('saveDownloads', updated);
    }
  };

  // --- FULL PAGE PRINT VIEW (Lembar Rekomendasi) ---
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center font-jakarta">
        <div className="w-16 h-16 border-4 border-blue-200 border-t-[#0B3B60] rounded-full animate-spin mb-6"></div>
        <p className="text-xl font-bold text-[#0B3B60] tracking-wide">Memuat Data...</p>
        <p className="text-slate-500 mt-2 text-sm">Menyinkronkan dengan server</p>
      </div>
    );
  }

  if (printPengesahanSchool) {
    const docData = kspDocs[printPengesahanSchool];
    return (
      <div className="min-h-screen bg-slate-200 flex items-center justify-center p-8 print:p-0 print:bg-white animate-fade-in font-jakarta">
        <div className="bg-white w-full max-w-[210mm] min-h-[297mm] p-12 shadow-2xl print:shadow-none mx-auto relative text-black">
          <div className="print:hidden absolute top-4 right-4 flex space-x-3">
             <button onClick={() => setPrintPengesahanSchool(null)} className="bg-slate-200 text-slate-700 px-5 py-2.5 rounded-lg font-bold hover:bg-slate-300 transition-colors">Tutup</button>
             <button onClick={()=>window.print()} className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-md flex items-center"><Printer className="w-4 h-4 mr-2" /> Print Dokumen</button>
          </div>

          <div className="text-center border-b-[3px] border-black pb-4 mb-8">
            <h2 className="text-lg font-bold uppercase tracking-wide">PEMERINTAH KABUPATEN JEPARA</h2>
            <h1 className="text-2xl font-extrabold uppercase">DINAS PENDIDIKAN PEMUDA DAN OLAHRAGA</h1>
            <p className="text-sm mt-1">Jl. Ratu Kalinyamat No.1, Demaan VI, Demaan, Kec. Jepara, Kabupaten Jepara, Jawa Tengah 59419</p>
          </div>

          <div className="text-center mb-10">
            <h3 className="text-xl font-bold uppercase underline tracking-wider">REKOMENDASI PENGAWAS</h3>
            <p className="mt-2 font-semibold">DOKUMEN KURIKULUM SATUAN PENDIDIKAN (KSP)</p>
            <p className="font-semibold">TAHUN AJARAN 2026/2027</p>
          </div>

          <div className="text-justify leading-relaxed mb-10 space-y-4 text-base">
            <p>Berdasarkan hasil telaah dan validasi yang telah dilakukan terhadap Dokumen Kurikulum Satuan Pendidikan (KSP) yang diajukan, maka dengan ini Pengawas Pembina memberikan rekomendasi atas Dokumen KSP untuk:</p>
            <div className="pl-8 my-6">
              <table className="w-full">
                <tbody>
                  <tr><td className="w-48 py-1.5 font-semibold">Nama Sekolah</td><td>: <span className="font-bold text-lg">{printPengesahanSchool}</span></td></tr>
                  <tr><td className="w-48 py-1.5 font-semibold">Kecamatan</td><td>: {getKecamatan(printPengesahanSchool)}</td></tr>
                  <tr><td className="w-48 py-1.5 font-semibold">Tahun Ajaran</td><td>: 2026 / 2027</td></tr>
                </tbody>
              </table>
            </div>
            <p>Menyatakan bahwa naskah tersebut dapat disahkan dan diberlakukan sebagai pedoman penyelenggaraan kegiatan pembelajaran di satuan pendidikan tersebut sesuai dengan ketentuan Peraturan Perundang-undangan yang berlaku.</p>
          </div>

          <div className="flex justify-end mt-20 px-4">
            <div className="text-center">
              <p className="mb-2 text-base">Jepara, .............................. 2026</p>
              <p className="font-bold text-base">Pengawas Pembina</p>
              <div className="h-28 flex items-center justify-center mt-2 relative">
                <div className="flex flex-col items-center justify-center">
                  <div className="font-serif italic text-blue-800 text-2xl border-b border-dashed border-blue-300 print:text-black print:border-black px-6 py-2">Telah Diverifikasi</div>
                  <span className="text-xs text-slate-400 mt-2 print:text-black">{docData?.approvedAt}</span>
                </div>
              </div>
              <p className="font-bold underline mt-2 uppercase text-lg">{docData?.pengawas}</p>
              <p className="text-base">NIP. ........................................</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- MAIN LAYOUT ---
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-jakarta text-slate-800 overflow-x-hidden">
      {/* Global CSS Styles for smooth animations and Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
        
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.97); } to { opacity: 1; transform: scale(1); } }
        .animate-scale-in { animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>

      {/* Top Header - Kemendikdasmen Style Deep Blue */}
      <header className="bg-[#0B3B60] text-white shadow-md sticky top-0 z-40 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-2.5 rounded-xl backdrop-blur-sm border border-white/20">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">KSP Jepara</h1>
              <p className="text-[#93C5FD] text-xs font-semibold tracking-wide uppercase">Pengawas SMP Disdikpora</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="bg-[#F59E0B] text-white font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider shadow-sm hidden md:block">
              #KawalMutuPendidikan
            </span>
            {!isAdmin ? (
              <button onClick={() => setShowLoginModal(true)} className="flex items-center text-sm font-semibold bg-white/10 hover:bg-white/20 transition-colors px-4 py-2 rounded-lg">
                <Lock className="w-4 h-4 mr-2" /> Admin
              </button>
            ) : (
              <div className="flex gap-2">
                <button onClick={() => setShowChangePasswordModal(true)} className="flex items-center text-sm font-semibold bg-white/10 hover:bg-white/20 transition-colors px-4 py-2 rounded-lg">
                  <Settings className="w-4 h-4 mr-2" /> Password
                </button>
                <button onClick={() => setIsAdmin(false)} className="flex items-center text-sm font-semibold bg-red-500/20 text-red-100 hover:bg-red-500/40 transition-colors px-4 py-2 rounded-lg">
                  <LogOut className="w-4 h-4 mr-2" /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
        
        {/* Nav Tabs */}
        <div className="bg-[#072640] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 flex overflow-x-auto hide-scrollbar">
            {[
              { id: 'beranda', icon: <LayoutDashboard className="w-4 h-4 mr-2"/>, label: 'Beranda' },
              { id: 'ksp-doc', icon: <FileSignature className="w-4 h-4 mr-2"/>, label: 'Verifikasi KSP' },
              { id: 'admin', icon: <Calendar className="w-4 h-4 mr-2"/>, label: 'Jadwal' },
              { id: 'daftar-hadir', icon: <PenTool className="w-4 h-4 mr-2"/>, label: 'Kehadiran' },
              { id: 'rekap', icon: <BarChart3 className="w-4 h-4 mr-2"/>, label: 'Rekap' },
              { id: 'galeri', icon: <ImageIcon className="w-4 h-4 mr-2"/>, label: 'Galeri' },
              { id: 'unduhan', icon: <Download className="w-4 h-4 mr-2"/>, label: 'Unduhan' }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={()=>{setActiveTab(tab.id); setActiveAttendanceId(null);}} 
                className={`px-5 py-3.5 text-sm font-semibold whitespace-nowrap flex items-center transition-all duration-300 relative
                  ${activeTab === tab.id ? 'text-white' : 'text-blue-200 hover:text-white hover:bg-white/5'}`}
              >
                {tab.icon} {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#F59E0B] rounded-t-full shadow-[0_-2px_8px_rgba(245,158,11,0.5)] animate-fade-in"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Filter Bar Global */}
      {(activeTab === 'beranda' || activeTab === 'ksp-doc') && (
        <div className="bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm print:hidden sticky top-[125px] z-30 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center gap-3">
            <div className="flex items-center text-sm font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-md">
              <Filter className="w-4 h-4 mr-2 text-[#0B3B60]" /> Pencarian
            </div>
            <div className="relative flex-1 max-w-xs w-full">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input type="text" placeholder="Cari nama sekolah..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B3B60] focus:border-[#0B3B60] transition-all outline-none bg-slate-50"/>
            </div>
            <select value={filterKecamatan} onChange={(e) => setFilterKecamatan(e.target.value)} className="w-full sm:w-auto text-sm border border-slate-300 py-2 px-3 rounded-lg focus:ring-2 focus:ring-[#0B3B60] focus:border-[#0B3B60] outline-none bg-slate-50 transition-all">
              <option value="">Semua Kecamatan</option>
              {DAFTAR_KECAMATAN.map(kec => <option key={kec} value={kec}>{kec}</option>)}
            </select>
            {(searchTerm !== "" || filterKecamatan !== "" || filterDocStatus !== "") && (
              <button onClick={() => {setSearchTerm(""); setFilterKecamatan(""); setFilterDocStatus("");}} className="text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors">Reset</button>
            )}
          </div>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* --- TAB BERANDA --- */}
        {activeTab === 'beranda' && (
          <div className="space-y-10 animate-fade-in">
            <section>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-extrabold text-[#0B3B60] tracking-tight">Kalender Agenda</h3>
                  <p className="text-slate-500 mt-1 font-medium">Review KSP tingkat SMP Kabupaten Jepara</p>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden max-w-4xl mx-auto hover:shadow-md transition-shadow duration-300">
                <div className="bg-slate-50 px-6 py-5 border-b border-slate-200 flex justify-between items-center">
                  <div className="relative">
                    <select value={currentMonthView} onChange={(e) => setCurrentMonthView(Number(e.target.value))} className="appearance-none bg-white border border-slate-300 text-slate-800 font-bold text-lg py-2 pl-4 pr-10 rounded-lg cursor-pointer hover:border-[#0B3B60] focus:ring-2 focus:ring-[#0B3B60] transition-all shadow-sm outline-none">
                      <option value={6}>Juni 2026</option>
                      <option value={7}>Juli 2026</option>
                      <option value={8}>Agustus 2026</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
                  </div>
                  <div className="flex items-center space-x-2 text-sm font-medium text-slate-600 bg-white px-3 py-1.5 rounded-md border border-slate-200 shadow-sm">
                    <span className="w-3 h-3 rounded-full bg-[#0B3B60]"></span>
                    <span className="hidden sm:inline">Ada Agenda</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-7 bg-slate-200 gap-px">
                  {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((day, idx) => (
                    <div key={day} className={`bg-white py-3 text-center text-xs font-bold uppercase tracking-wider ${idx === 0 ? 'text-red-600' : 'text-slate-500'}`}>{day}</div>
                  ))}
                  
                  {Array.from({ length: MONTHS_CONFIG[currentMonthView].startDay }).map((_, i) => <div key={`p-${i}`} className="bg-slate-50/50 p-2 min-h-[100px]"></div>)}
                  
                  {Array.from({ length: MONTHS_CONFIG[currentMonthView].days }, (_, i) => i + 1).map(day => {
                    const daySchedules = calendarScheduleMap[day];
                    const hasSch = daySchedules && daySchedules.length > 0;
                    return (
                      <div key={day} onClick={() => { if(hasSch) { setSelectedDate(day); setIsModalOpen(true); } }} className={`bg-white p-2 min-h-[100px] flex flex-col items-center transition-all duration-200 ${hasSch ? 'cursor-pointer hover:bg-slate-50 hover:shadow-inner relative z-10' : ''}`}>
                        <span className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold transition-all duration-300 mb-1.5 ${hasSch ? 'bg-[#0B3B60] text-white shadow-md' : 'text-slate-400'}`}>{day}</span>
                        {hasSch && (
                          <div className="mt-auto w-full space-y-1">
                            {daySchedules.slice(0, 2).map(sch => (
                              <div key={sch.id} className="bg-blue-50 border border-blue-100 text-[#0B3B60] text-[10px] font-semibold px-1.5 py-1 rounded text-center truncate shadow-sm" title={sch.school}>
                                {sch.school.replace('SMP NEGERI', 'SMPN').replace('SMP ISLAM', 'SMPI')}
                              </div>
                            ))}
                            {daySchedules.length > 2 && (
                              <div className="text-[10px] text-slate-500 font-bold text-center">+{daySchedules.length - 2} lagi</div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* --- TAB KSP DOCS --- */}
        {activeTab === 'ksp-doc' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-fade-in hover:shadow-md transition-shadow duration-300">
            <div className="p-6 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-xl text-[#0B3B60]">Verifikasi Dokumen KSP</h3>
                <p className="text-sm text-slate-500 mt-1">Status dan Pengesahan Kurikulum Tingkat Satuan Pendidikan</p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead><tr className="bg-white border-b border-slate-200 text-slate-500 uppercase tracking-wider text-xs"><th className="text-left p-4 font-bold">Informasi Sekolah</th><th className="text-center p-4 font-bold">Status Dokumen</th><th className="text-center p-4 font-bold w-48">Tindakan</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredKspDocsList.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                      <td className="p-4">
                        <p className="font-bold text-slate-800 text-base">{item.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5 flex items-center"><MapPin className="w-3 h-3 mr-1" /> {item.kecamatan}</p>
                        {item.doc.gdriveLink && (
                           <a href={item.doc.gdriveLink} target="_blank" rel="noreferrer" className="inline-flex items-center mt-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-md text-[11px] font-semibold hover:bg-blue-100 transition-colors w-fit"><LinkIcon className="w-3 h-3 mr-1.5" /> Buka Dokumen Drive</a>
                        )}
                      </td>
                      <td className="p-4 text-center align-middle">
                        <span className={`inline-flex px-3 py-1.5 rounded-md text-xs font-bold shadow-sm items-center ${item.doc.status==='Disetujui'?'bg-emerald-100 text-emerald-800':item.doc.status==='Menunggu'?'bg-amber-100 text-amber-800':item.doc.status==='Ditolak'?'bg-rose-100 text-rose-800':'bg-slate-100 text-slate-600'}`}>
                           {item.doc.status==='Disetujui' && <CheckCircle className="w-4 h-4 mr-1.5"/>}
                           {item.doc.status==='Menunggu' && <Clock className="w-4 h-4 mr-1.5"/>}
                           {item.doc.status==='Ditolak' && <XCircle className="w-4 h-4 mr-1.5"/>}
                           {item.doc.status==='Belum Unggah' && <AlertTriangle className="w-4 h-4 mr-1.5"/>}
                           {item.doc.status}
                        </span>
                      </td>
                      <td className="p-4 text-center align-middle">
                        {!isAdmin ? (
                           item.doc.status === 'Disetujui' ? <button onClick={()=>setPrintPengesahanSchool(item.name)} className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-emerald-700 transition-all shadow-sm hover:-translate-y-0.5 active:scale-95 w-full flex items-center justify-center"><Printer className="w-4 h-4 mr-1.5" /> Cetak Rekomendasi</button>
                           : (item.doc.status === 'Belum Unggah' || item.doc.status === 'Ditolak') ? <button onClick={()=>setUploadModalSchool(item.name)} className="bg-[#0B3B60] text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-800 transition-all shadow-sm hover:-translate-y-0.5 active:scale-95 w-full flex items-center justify-center"><Send className="w-4 h-4 mr-1.5" /> Kirim Tautan</button>
                           : <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-2 rounded-md border border-amber-100 block">Sedang Ditinjau</span>
                        ) : (
                           item.doc.status === 'Menunggu' ? <button onClick={()=>setApproveModalSchool(item.name)} className="bg-[#0B3B60] text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-800 transition-all shadow-sm hover:-translate-y-0.5 active:scale-95 w-full flex items-center justify-center"><FileCheck className="w-4 h-4 mr-1.5" /> Periksa</button>
                           : item.doc.status === 'Disetujui' ? <button onClick={()=>setPrintPengesahanSchool(item.name)} className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-xs font-bold hover:bg-slate-300 transition-all hover:-translate-y-0.5 active:scale-95 w-full flex items-center justify-center"><Eye className="w-4 h-4 mr-1.5" /> Lihat Cetak</button>
                           : <span className="text-xs text-slate-400 italic">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- TAB ADMIN JADWAL --- */}
        {activeTab === 'admin' && isAdmin && (
           <div className="space-y-8 animate-fade-in">
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-extrabold text-[#0B3B60] mb-6 flex items-center"><span className="bg-blue-50 text-[#0B3B60] p-2 rounded-md mr-3 border border-blue-100"><Plus className="w-5 h-5"/></span> Tambah Agenda Baru</h3>
                <form onSubmit={handleAddSchedule} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-5 items-end">
                   <div className="flex flex-col">
                     <label className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Bulan</label>
                     <select value={newMonth} onChange={e=>{setNewMonth(Number(e.target.value)); setNewDate(1);}} className="border border-slate-300 p-2.5 rounded-lg font-medium focus:ring-2 focus:ring-[#0B3B60] outline-none transition-all bg-slate-50 hover:bg-white"><option value={6}>Juni 2026</option><option value={7}>Juli 2026</option><option value={8}>Agustus 2026</option></select>
                   </div>
                   <div className="flex flex-col">
                     <label className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Tgl</label>
                     <input type="number" min="1" max={MONTHS_CONFIG[newMonth].days} value={newDate} onChange={e=>setNewDate(e.target.value)} className="border border-slate-300 p-2.5 rounded-lg font-medium focus:ring-2 focus:ring-[#0B3B60] outline-none transition-all bg-slate-50 hover:bg-white" />
                   </div>
                   <div className="flex flex-col md:col-span-1">
                     <label className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Pengawas</label>
                     <select value={newPengawas} onChange={e=>setNewPengawas(e.target.value)} className="border border-slate-300 p-2.5 rounded-lg font-medium focus:ring-2 focus:ring-[#0B3B60] outline-none transition-all bg-slate-50 hover:bg-white truncate">{PENGAWAS.map(p=><option key={p}>{p}</option>)}</select>
                   </div>
                   <div className="flex flex-col md:col-span-1">
                     <label className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Sekolah</label>
                     <select value={newSchool} onChange={e=>setNewSchool(e.target.value)} className="border border-slate-300 p-2.5 rounded-lg font-medium focus:ring-2 focus:ring-[#0B3B60] outline-none transition-all bg-slate-50 hover:bg-white truncate">{SEKOLAH.map(s=><option key={s}>{s}</option>)}</select>
                   </div>
                   <button type="submit" className="bg-[#0B3B60] text-white font-bold rounded-lg p-2.5 hover:bg-blue-800 hover:-translate-y-0.5 active:scale-95 transition-all shadow-sm flex items-center justify-center"><CheckSquare className="w-4 h-4 mr-1.5" /> Simpan</button>
                </form>
             </div>
           </div>
        )}
        
        {activeTab === 'admin' && !isAdmin && (
          <div className="text-center py-24 bg-white rounded-2xl shadow-sm border border-slate-200 animate-fade-in max-w-2xl mx-auto mt-10">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-100">
              <Lock className="w-8 h-8 text-slate-400" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0B3B60]">Mode Administrator</h2>
            <p className="text-slate-500 mt-2 font-medium">Area ini dilindungi. Silakan login untuk mengelola sistem.</p>
            <button onClick={() => setShowLoginModal(true)} className="mt-8 bg-[#0B3B60] text-white font-bold px-8 py-3 rounded-lg hover:bg-blue-800 hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all">Masuk Sebagai Admin</button>
          </div>
        )}

        {/* TAB DAFTAR HADIR */}
        {activeTab === 'daftar-hadir' && activeAttendanceId === null && (
           <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-fade-in hover:shadow-md transition-shadow">
              <div className="p-6 border-b border-slate-200 bg-slate-50"><h3 className="font-extrabold text-xl text-[#0B3B60]">Manajemen Kehadiran Sekolah</h3></div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead><tr className="bg-white border-b border-slate-200 text-slate-500 uppercase tracking-wider text-xs"><th className="p-4 text-left font-bold w-40">Tanggal</th><th className="p-4 text-left font-bold">Sekolah & Pengawas</th><th className="p-4 text-center font-bold">Peserta</th><th className="p-4 text-center font-bold">Aksi</th></tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {schedules.map(sch => (
                      <tr key={sch.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 whitespace-nowrap"><span className="font-bold text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-md shadow-sm flex items-center w-fit"><Calendar className="w-4 h-4 text-[#0B3B60] mr-2" />{sch.date} {MONTHS_CONFIG[sch.month].name}</span></td>
                        <td className="p-4"><p className="font-bold text-slate-800 text-base">{sch.school}</p><p className="text-xs text-slate-500 mt-1 flex items-center"><User className="w-3 h-3 mr-1 text-slate-400" /> {sch.pengawas}</p></td>
                        <td className="p-4 text-center"><span className="bg-blue-50 text-blue-700 font-bold px-3 py-1 rounded-md border border-blue-100 text-xs">{(sch.participants || []).length} Orang</span></td>
                        <td className="p-4 text-center"><button onClick={()=>setActiveAttendanceId(sch.id)} className="bg-white border border-slate-300 text-slate-700 font-bold px-4 py-2 rounded-lg text-xs hover:border-[#0B3B60] hover:text-[#0B3B60] hover:-translate-y-0.5 transition-all shadow-sm active:scale-95 flex items-center mx-auto">Lihat / Isi Daftar Hadir <ArrowRight className="w-3 h-3 ml-1.5" /></button></td>
                      </tr>
                    ))}
                    {schedules.length === 0 && <tr><td colSpan="4" className="text-center py-10 text-slate-400 font-medium">Belum ada agenda jadwal</td></tr>}
                  </tbody>
                </table>
              </div>
           </div>
        )}

        {activeTab === 'daftar-hadir' && activeAttendanceId !== null && (() => {
          const schedule = schedules.find(s => s.id === activeAttendanceId);
          if(!schedule) return null;
          return (
            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-slate-200 animate-fade-in max-w-5xl mx-auto">
               <button onClick={()=>setActiveAttendanceId(null)} className="mb-6 flex items-center text-slate-500 hover:text-[#0B3B60] font-bold text-sm transition-colors print:hidden bg-slate-50 hover:bg-blue-50 w-fit px-4 py-2 rounded-lg border border-slate-200">
                  <ArrowLeft className="w-4 h-4 mr-2" /> Kembali ke Daftar
               </button>
               
               <div className="text-center border-b-2 border-slate-800 pb-5 mb-8">
                 <h2 className="text-xl md:text-2xl font-extrabold uppercase tracking-wide text-[#0B3B60]">Daftar Hadir Peserta Review KSP</h2>
                 <p className="text-lg font-bold mt-1 text-slate-700">{schedule.school}</p>
               </div>
               
               {/* AREA TOMBOL ISI DAFTAR HADIR (BISA DIAKSES SEMUA ORANG) */}
               <div className="flex justify-between items-center mb-6 print:hidden">
                 <p className="text-sm text-slate-500 font-medium">Silakan isi daftar hadir jika Anda adalah peserta review.</p>
                 <button onClick={() => setShowFillAttendanceModal(true)} className="bg-[#F59E0B] text-white font-bold px-6 py-2.5 rounded-lg hover:bg-amber-600 hover:-translate-y-0.5 transition-all shadow-sm active:scale-95 flex items-center">
                   <PenTool className="w-4 h-4 mr-2" /> Isi Daftar Hadir
                 </button>
               </div>

               <div className="overflow-hidden rounded-lg border border-slate-800 mb-10">
                 <table className="w-full text-sm">
                   <thead><tr className="bg-slate-100"><th className="border-b border-slate-800 p-3 text-left w-12 text-center">No</th><th className="border-b border-l border-slate-800 p-3 text-left">Nama Lengkap</th><th className="border-b border-l border-slate-800 p-3 text-left">Jabatan / Unsur</th><th className="border-b border-l border-slate-800 p-3 text-center w-48">Tanda Tangan</th>{isAdmin && <th className="border-b border-l border-slate-800 p-3 text-center print:hidden w-16">Aksi</th>}</tr></thead>
                   <tbody>
                     {(schedule.participants || []).map((p, idx) => (
                       <tr key={p.id} className="border-b border-slate-800 last:border-b-0">
                         <td className="p-4 font-bold text-slate-800 text-center">{idx+1}.</td>
                         <td className="border-l border-slate-800 p-4 font-bold text-slate-800">{p.name}</td>
                         <td className="border-l border-slate-800 p-4 text-slate-600">{p.role}</td>
                         <td className="border-l border-slate-800 p-2 text-center align-middle h-20">
                           {p.signatureData ? (
                              <img src={p.signatureData} alt="Tanda Tangan" className="max-h-16 mx-auto object-contain" />
                           ) : p.signedDate ? (
                             <div className="flex flex-col items-center justify-center"><div className="font-serif italic text-blue-800 text-lg border-b border-dashed border-blue-300 print:border-black print:text-black px-2">Tertanda</div><span className="text-[9px] text-slate-400 mt-1 print:text-black">{p.signedDate.split(' ')[1]}</span></div> 
                           ) : (
                             <span className="text-xs text-slate-300 italic print:hidden">Belum</span>
                           )}
                         </td>
                         {isAdmin && <td className="border-l border-slate-800 p-4 text-center align-middle print:hidden"><button onClick={()=>handleDeleteParticipant(schedule.id, p.id)} className="text-red-400 hover:text-red-600 bg-red-50 hover:bg-red-100 w-8 h-8 rounded-full flex items-center justify-center mx-auto transition-colors"><Trash2 className="w-4 h-4" /></button></td>}
                       </tr>
                     ))}
                     {(schedule.participants || []).length === 0 && <tr><td colSpan={isAdmin ? 5 : 4} className="text-center py-10 text-slate-400 font-medium italic">Daftar peserta masih kosong.</td></tr>}
                   </tbody>
                 </table>
               </div>
               
               {/* Lampiran Dokumentasi */}
               <div className="mb-12 border border-slate-300 p-6 rounded-xl bg-slate-50 print:border-black print:bg-white break-inside-avoid">
                  <h4 className="font-bold text-slate-700 mb-4 text-center uppercase tracking-widest text-sm">Dokumentasi Pelaksanaan</h4>
                  <div className="flex justify-center items-center h-48 border-2 border-dashed border-slate-300 rounded-lg bg-white print:border-solid print:border-black relative overflow-hidden group">
                    {schedule.photo ? (
                      <>
                        <img src={schedule.photo} className="w-full h-full object-contain" alt="Dokumentasi" />
                        {isAdmin && (
                          <label className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer text-white font-bold print:hidden">
                            <Camera className="w-6 h-6 mr-2" /> Ubah Foto
                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhotoUpload(schedule.id, e)} />
                          </label>
                        )}
                      </>
                    ) : isAdmin ? (
                       <label className="cursor-pointer text-slate-400 flex flex-col items-center hover:text-[#0B3B60] transition-colors print:hidden">
                         <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-3"><Upload className="w-5 h-5" /></div>
                         <span className="font-semibold text-sm">Klik untuk Unggah Dokumentasi</span>
                         <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhotoUpload(schedule.id, e)} />
                       </label>
                    ) : (
                       <div className="text-slate-300 text-sm font-medium italic print:hidden">Foto belum dilampirkan</div>
                    )}
                    {!schedule.photo && <div className="hidden print:block text-slate-300 uppercase tracking-widest text-xs">Ruang Foto</div>}
                  </div>
               </div>

               <div className="flex justify-end text-sm break-inside-avoid">
                 <div className="text-center w-64">
                   <p className="mb-2 text-base">Jepara, {schedule.date} {MONTHS_CONFIG[schedule.month].name} 2026</p>
                   <p className="font-bold text-base">Pengawas Pembina,</p>
                   <div className="h-28 flex items-center justify-center mt-2 relative">
                      {schedule.isAttended ? (
                        <div className="flex flex-col items-center justify-center animate-scale-in">
                          <div className="font-serif italic text-blue-800 text-2xl border-b border-dashed border-blue-300 print:border-black print:text-black px-6 py-2">Disahkan</div>
                          <span className="text-xs text-slate-400 mt-2 print:text-black">{schedule.signatureDate}</span>
                        </div>
                      ) : isAdmin ? (
                        <button onClick={()=>handleSignPengawas(schedule.id)} className="bg-[#0B3B60] text-white font-bold px-5 py-2.5 rounded-lg hover:bg-blue-800 hover:-translate-y-0.5 transition-all shadow-sm active:scale-95 print:hidden flex items-center justify-center"><FileSignature className="w-4 h-4 mr-2" /> Sahkan & TTD</button>
                      ) : (
                        <span className="text-xs text-slate-300 italic print:hidden">Belum Di TTD</span>
                      )}
                   </div>
                   <p className="font-bold underline uppercase text-lg mt-2">{schedule.pengawas}</p>
                   <p className="text-slate-500 print:text-black">NIP. ........................................</p>
                 </div>
               </div>
               
               <div className="mt-12 text-center print:hidden">
                  <button onClick={()=>window.print()} className="bg-slate-800 text-white font-bold px-8 py-3 rounded-lg hover:bg-slate-700 hover:-translate-y-0.5 transition-all shadow-md active:scale-95 flex items-center justify-center mx-auto"><Printer className="w-5 h-5 mr-2" /> Print Rekap Daftar Hadir</button>
               </div>
            </div>
          );
        })()}

        {/* TAB REKAP */}
        {activeTab === 'rekap' && (
          <div className="space-y-6 animate-fade-in">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-center items-center text-center hover:shadow-md transition-shadow">
                   <div className="w-14 h-14 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center mb-4"><School className="w-6 h-6" /></div>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Sekolah Target</p>
                   <p className="text-4xl font-extrabold text-slate-800">{SEKOLAH.length}</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-center items-center text-center relative overflow-hidden hover:shadow-md transition-shadow">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-10 -mt-10 z-0"></div>
                   <div className="w-14 h-14 bg-blue-100 text-[#0B3B60] rounded-full flex items-center justify-center mb-4 z-10"><CalendarCheck className="w-6 h-6" /></div>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 z-10">Telah Dijadwalkan</p>
                   <p className="text-4xl font-extrabold text-[#0B3B60] z-10">{schedules.length}</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-center items-center text-center relative overflow-hidden hover:shadow-md transition-shadow">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -mr-10 -mt-10 z-0"></div>
                   <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mb-4 z-10"><CheckCheck className="w-6 h-6" /></div>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 z-10">Selesai Direview</p>
                   <p className="text-4xl font-extrabold text-emerald-600 z-10">{schedules.filter(s=>s.isAttended).length}</p>
                </div>
             </div>
          </div>
        )}

        {/* TAB GALERI */}
        {activeTab === 'galeri' && (
          <div className="space-y-8 animate-fade-in">
             <h3 className="text-2xl font-extrabold text-[#0B3B60] text-center mb-8">Galeri Dokumentasi Review</h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {schedules.filter(s => s.photo).map(item => (
                   <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
                      <div className="h-56 bg-slate-100 relative overflow-hidden">
                         <img src={item.photo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Galeri" />
                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                           <p className="text-white text-xs font-medium italic flex items-center"><Camera className="w-3 h-3 mr-1" /> {item.date} {MONTHS_CONFIG[item.month].name}</p>
                         </div>
                      </div>
                      <div className="p-5">
                         <h4 className="font-bold text-slate-800 text-base leading-tight mb-2">{item.school}</h4>
                         <p className="text-xs text-slate-500 font-medium flex items-center"><User className="w-3 h-3 mr-1.5 text-[#0B3B60]" /> {item.pengawas}</p>
                      </div>
                   </div>
                ))}
             </div>
             {schedules.filter(s => s.photo).length === 0 && (
                <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 flex flex-col items-center">
                   <ImageIcon className="w-12 h-12 text-slate-300 mb-4" />
                   <p className="text-slate-500 font-medium">Galeri dokumentasi masih kosong.</p>
                </div>
             )}
          </div>
        )}
        
        {/* TAB UNDUHAN */}
        {activeTab === 'unduhan' && (
          <div className="animate-fade-in">
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden max-w-3xl mx-auto hover:shadow-md transition-shadow">
                <div className="p-6 border-b border-slate-200 bg-slate-50 flex items-center">
                   <div className="w-12 h-12 bg-blue-100 text-[#0B3B60] rounded-xl flex items-center justify-center mr-4"><Download className="w-6 h-6" /></div>
                   <div>
                     <h3 className="font-extrabold text-xl text-[#0B3B60]">Pusat Unduhan</h3>
                     <p className="text-sm text-slate-500">Materi dan Instrumen Review KSP 2026</p>
                   </div>
                </div>
                <div className="p-6 divide-y divide-slate-100">
                   {downloads.map(file => (
                      <div key={file.id} className="py-4 flex justify-between items-center group">
                         <div className="flex items-center">
                            <FileText className="w-8 h-8 text-rose-600 mr-4 group-hover:scale-110 transition-transform" />
                            <div>
                               <p className="font-bold text-slate-800 group-hover:text-[#0B3B60] transition-colors">{file.title}</p>
                               <p className="text-xs text-slate-400 mt-0.5">Tersedia untuk diunduh</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-3">
                            <a href={file.url} target="_blank" rel="noreferrer" className="bg-blue-50 text-blue-700 font-bold px-4 py-2 rounded-lg text-xs hover:bg-blue-100 transition-all shadow-sm hover:-translate-y-0.5 active:scale-95 flex items-center"><Download className="w-3 h-3 mr-1.5" /> Unduh</a>
                            {isAdmin && <button onClick={()=>handleDeleteDownload(file.id)} className="text-slate-300 hover:text-red-500 p-2 transition-colors"><Trash2 className="w-4 h-4" /></button>}
                         </div>
                      </div>
                   ))}
                   {downloads.length === 0 && <div className="text-center py-10 text-slate-400 font-medium italic">Belum ada dokumen yang dibagikan.</div>}
                </div>
                
                {isAdmin && (
                   <div className="bg-slate-50 p-6 border-t border-slate-200">
                      <h4 className="font-bold text-sm text-[#0B3B60] mb-4 uppercase tracking-wider flex items-center"><PlusCircle className="w-4 h-4 mr-1.5" /> Tambah Dokumen Baru</h4>
                      <form onSubmit={handleAddDownload} className="flex flex-col sm:flex-row gap-3">
                         <input type="text" required value={newDownloadTitle} onChange={e=>setNewDownloadTitle(e.target.value)} placeholder="Nama Dokumen (Misal: Juknis)" className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-[#0B3B60] outline-none transition-all"/>
                         <input type="url" required value={newDownloadUrl} onChange={e=>setNewDownloadUrl(e.target.value)} placeholder="Link Google Drive" className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-[#0B3B60] outline-none transition-all"/>
                         <button type="submit" className="bg-[#0B3B60] text-white font-bold px-6 py-2.5 rounded-lg hover:bg-blue-800 hover:-translate-y-0.5 shadow-sm active:scale-95 transition-all">Simpan</button>
                      </form>
                   </div>
                )}
             </div>
          </div>
        )}

      </main>

      {/* --- FOOTER @upik.setyawan2026 --- */}
      <footer className="bg-[#072640] text-slate-400 py-8 text-center mt-auto print:hidden">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-semibold text-white mb-2">Pengawas SMP Disdikpora Jepara</p>
          <p className="text-sm">Tim Review Kurikulum Satuan Pendidikan (KSP)</p>
          <p className="text-[#F59E0B] font-bold mt-4 text-sm tracking-wide">#kawalmutupendidikanjepara</p>
          <p className="text-xs mt-6 opacity-60">&copy; 2026 Disdikpora Jepara | <a href="https://instagram.com/upik.setyawan2026" className="hover:text-white transition-colors">@upik.setyawan2026</a></p>
        </div>
      </footer>

      {/* --- MODALS --- */}

      {/* MODAL ISI DAFTAR HADIR (DIGITAL SIGNATURE) */}
      {showFillAttendanceModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in print:hidden">
           <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-scale-in">
             <div className="bg-[#F59E0B] p-5 text-white flex justify-between items-center">
                <h3 className="font-bold text-lg flex items-center"><PenTool className="w-5 h-5 mr-2" /> Formulir Kehadiran</h3>
                <button onClick={() => {setShowFillAttendanceModal(false); clearSignature();}} className="hover:bg-white/20 p-1.5 w-8 h-8 flex items-center justify-center rounded-full transition-colors"><X className="w-5 h-5" /></button>
             </div>
             <form onSubmit={handleSaveAttendance} className="p-6">
               <div className="space-y-4 mb-6">
                 <div>
                   <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Nama Lengkap & Gelar</label>
                   <input type="text" required value={participantForm.name} onChange={e=>setParticipantForm({...participantForm, name: e.target.value})} className="w-full bg-slate-50 border border-slate-300 px-4 py-2.5 rounded-lg focus:bg-white focus:ring-2 focus:ring-[#F59E0B] outline-none transition-all font-medium" placeholder="Contoh: Budi Santoso, S.Pd." />
                 </div>
                 <div>
                   <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Jabatan / Unsur</label>
                   <input type="text" required value={participantForm.role} onChange={e=>setParticipantForm({...participantForm, role: e.target.value})} className="w-full bg-slate-50 border border-slate-300 px-4 py-2.5 rounded-lg focus:bg-white focus:ring-2 focus:ring-[#F59E0B] outline-none transition-all font-medium" placeholder="Contoh: Kepala Sekolah / Guru" />
                 </div>
                 
                 {/* Signature Pad */}
                 <div>
                   <div className="flex justify-between items-end mb-1.5">
                     <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Tanda Tangan</label>
                     <button type="button" onClick={clearSignature} className="text-xs text-rose-500 font-bold hover:text-rose-700 flex items-center"><Eraser className="w-3 h-3 mr-1"/> Hapus</button>
                   </div>
                   <div className="border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 overflow-hidden relative" style={{ touchAction: 'none' }}>
                      <canvas 
                        ref={canvasRef}
                        width={400}
                        height={150}
                        className="w-full h-32 cursor-crosshair bg-white"
                        onMouseDown={startDrawing}
                        onMouseMove={draw}
                        onMouseUp={stopDrawing}
                        onMouseOut={stopDrawing}
                        onTouchStart={startDrawing}
                        onTouchMove={draw}
                        onTouchEnd={stopDrawing}
                      />
                      {!isDrawing && <p className="absolute bottom-2 left-0 right-0 text-center text-[10px] text-slate-400 pointer-events-none uppercase tracking-widest font-bold">Goreskan Tanda Tangan Anda Disini</p>}
                   </div>
                 </div>
               </div>
               
               <div className="flex gap-3">
                 <button type="button" onClick={()=>{setShowFillAttendanceModal(false); clearSignature();}} className="flex-1 bg-slate-100 text-slate-700 font-bold py-3 rounded-lg hover:bg-slate-200 active:scale-95 transition-all border border-slate-200">Batal</button>
                 <button type="submit" className="flex-1 bg-[#F59E0B] text-white font-bold py-3 rounded-lg hover:bg-amber-600 shadow-sm hover:-translate-y-0.5 active:scale-95 transition-all">Simpan</button>
               </div>
             </form>
           </div>
        </div>
      )}

      {/* Modal Detail Jadwal Kalender */}
      {isModalOpen && selectedDate && calendarScheduleMap[selectedDate] && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in print:hidden">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-scale-in">
            <div className="bg-[#0B3B60] p-5 text-white flex justify-between items-center">
               <h3 className="font-bold text-lg flex items-center"><Calendar className="w-5 h-5 mr-2" /> Jadwal: {selectedDate} {MONTHS_CONFIG[currentMonthView].name} 2026</h3>
               <button onClick={() => setIsModalOpen(false)} className="hover:bg-white/20 p-1.5 w-8 h-8 flex items-center justify-center rounded-full transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              <p className="text-sm text-slate-500 mb-4 border-b border-slate-100 pb-3">Daftar sekolah yang dijadwalkan review pada tanggal ini:</p>
              <div className="space-y-4">
                {calendarScheduleMap[selectedDate].map((item) => (
                  <div key={item.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start">
                        <MapPin className="w-5 h-5 text-rose-500 mr-3 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-bold text-slate-800 text-base leading-tight mb-2">{item.school}</h4>
                          <div className="flex items-center text-xs text-slate-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200 inline-flex shadow-sm">
                            <User className="w-3.5 h-3.5 mr-1.5 text-blue-600" />
                            <span>Pengawas: <strong className="text-slate-800">{item.pengawas}</strong></span>
                          </div>
                        </div>
                      </div>
                      {item.isAttended && <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0" title="Selesai Review/Telah Hadir" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end">
              <button onClick={() => setIsModalOpen(false)} className="bg-slate-800 text-white font-bold px-6 py-2.5 rounded-lg hover:bg-slate-700 shadow-sm hover:-translate-y-0.5 active:scale-95 transition-all">Tutup</button>
            </div>
          </div>
        </div>
      )}
      
      {/* Modal Login */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in print:hidden">
           <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-scale-in">
             <div className="bg-[#0B3B60] p-5 text-white flex justify-between items-center">
                <h3 className="font-bold text-lg flex items-center"><Lock className="w-5 h-5 mr-2" /> Login Admin</h3>
                <button onClick={() => setShowLoginModal(false)} className="hover:bg-white/20 p-1.5 w-8 h-8 flex items-center justify-center rounded-full transition-colors"><X className="w-5 h-5" /></button>
             </div>
             <form onSubmit={handleLogin} className="p-6">
               <div className="mb-6">
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Password Akses</label>
                 <div className="relative">
                   <Key className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                   <input type="password" value={inputPassword} onChange={e=>setInputPassword(e.target.value)} className="w-full bg-slate-50 border border-slate-300 pl-11 pr-4 py-3 rounded-lg focus:bg-white focus:ring-2 focus:ring-[#0B3B60] focus:border-[#0B3B60] transition-all outline-none font-medium" placeholder="Masukkan password..." autoFocus/>
                 </div>
               </div>
               <div className="flex gap-3">
                 <button type="button" onClick={()=>setShowLoginModal(false)} className="flex-1 bg-slate-100 text-slate-700 font-bold py-3 rounded-lg hover:bg-slate-200 active:scale-95 transition-all border border-slate-200">Batal</button>
                 <button type="submit" className="flex-1 bg-[#0B3B60] text-white font-bold py-3 rounded-lg hover:bg-blue-800 shadow-sm hover:-translate-y-0.5 active:scale-95 transition-all">Masuk</button>
               </div>
             </form>
           </div>
        </div>
      )}

      {/* Modal Ganti Password */}
      {showChangePasswordModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in print:hidden">
           <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-scale-in">
             <div className="bg-[#0B3B60] p-5 text-white flex justify-between items-center">
                <h3 className="font-bold text-lg flex items-center"><Settings className="w-5 h-5 mr-2" /> Ganti Password</h3>
                <button onClick={() => setShowChangePasswordModal(false)} className="hover:bg-white/20 p-1.5 w-8 h-8 flex items-center justify-center rounded-full transition-colors"><X className="w-5 h-5" /></button>
             </div>
             <form onSubmit={handleChangePassword} className="p-6 space-y-4">
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Password Lama</label>
                 <input type="password" required value={oldPassword} onChange={e=>setOldPassword(e.target.value)} className="w-full bg-slate-50 border border-slate-300 px-4 py-2.5 rounded-lg focus:bg-white focus:ring-2 focus:ring-[#0B3B60] outline-none transition-all" />
               </div>
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Password Baru</label>
                 <input type="password" required value={newPassword} onChange={e=>setNewPassword(e.target.value)} className="w-full bg-slate-50 border border-slate-300 px-4 py-2.5 rounded-lg focus:bg-white focus:ring-2 focus:ring-[#0B3B60] outline-none transition-all" />
               </div>
               <button type="submit" className="w-full mt-2 bg-[#0B3B60] text-white font-bold py-3 rounded-lg hover:bg-blue-800 shadow-sm hover:-translate-y-0.5 active:scale-95 transition-all">Simpan Perubahan</button>
             </form>
           </div>
        </div>
      )}

      {/* Modal Kirim Tautan KSP */}
      {uploadModalSchool && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in print:hidden">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-scale-in">
            <div className="bg-[#0B3B60] p-5 text-white flex justify-between items-center">
               <h3 className="font-bold text-lg flex items-center"><LinkIcon className="w-5 h-5 mr-2" /> Kirim Tautan KSP</h3>
               <button onClick={() => setUploadModalSchool(null)} className="hover:bg-white/20 p-1.5 w-8 h-8 flex items-center justify-center rounded-full transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleUploadDocument} className="p-6">
              <p className="text-sm text-slate-600 mb-4">Kirimkan link Google Drive dokumen KSP final untuk <span className="font-bold text-slate-800">{uploadModalSchool}</span>.</p>
              <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs p-3.5 rounded-lg mb-5 leading-relaxed flex items-start">
                <AlertTriangle className="w-4 h-4 mr-1.5 mt-0.5 flex-shrink-0" /> 
                <span><strong>Penting:</strong> Pastikan setting akses Google Drive Anda sudah diatur ke <em>"Siapa saja yang memiliki tautan"</em> (Anyone with the link).</span>
              </div>
              <div className="mb-6">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Tautan URL Drive</label>
                <input type="url" name="gdriveLink" required placeholder="https://drive.google.com/..." className="w-full bg-slate-50 border border-slate-300 px-4 py-3 rounded-lg focus:bg-white focus:ring-2 focus:ring-[#0B3B60] outline-none transition-all font-medium" autoFocus/>
              </div>
              <button type="submit" className="w-full bg-[#0B3B60] text-white font-bold py-3 rounded-lg hover:bg-blue-800 shadow-sm hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center"><Send className="w-4 h-4 mr-2" /> Kirim Dokumen</button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Periksa Dokumen */}
      {approveModalSchool && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in print:hidden">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-scale-in">
            <div className="bg-[#0B3B60] p-5 text-white flex justify-between items-center">
               <h3 className="font-bold text-lg flex items-center"><FileCheck className="w-5 h-5 mr-2" /> Periksa Dokumen</h3>
               <button onClick={() => setApproveModalSchool(null)} className="hover:bg-white/20 p-1.5 w-8 h-8 flex items-center justify-center rounded-full transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Sekolah</p>
                <p className="font-bold text-slate-800 text-lg">{approveModalSchool}</p>
              </div>
              <div className="mb-6">
                <a href={kspDocs[approveModalSchool]?.gdriveLink} target="_blank" rel="noreferrer" className="flex justify-center items-center gap-2 p-3 bg-blue-50 text-blue-700 rounded-lg font-bold hover:bg-blue-100 transition-colors border border-blue-200"><ExternalLink className="w-4 h-4 mr-2" /> Buka Dokumen KSP di Drive</a>
              </div>
              <div className="mb-6">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Catatan Review (Jika Ada)</label>
                <textarea value={docNotes} onChange={e=>setDocNotes(e.target.value)} placeholder="Berikan catatan revisi ke sekolah..." className="w-full bg-slate-50 border border-slate-300 px-4 py-3 rounded-lg focus:bg-white focus:ring-2 focus:ring-[#0B3B60] outline-none transition-all h-24 resize-none font-medium"></textarea>
              </div>
              <div className="flex gap-3">
                <button onClick={()=>handleApproveDocument(approveModalSchool, "Ditolak", docNotes)} className="flex-1 bg-white text-rose-600 border border-rose-200 font-bold py-3 rounded-lg hover:bg-rose-50 hover:-translate-y-0.5 active:scale-95 transition-all shadow-sm">Minta Revisi</button>
                <button onClick={()=>handleApproveDocument(approveModalSchool, "Disetujui", docNotes)} className="flex-1 bg-emerald-600 text-white font-bold py-3 rounded-lg hover:bg-emerald-700 hover:-translate-y-0.5 active:scale-95 transition-all shadow-sm">Setujui</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}