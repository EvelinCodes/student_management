
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // State untuk menyimpan data mahasiswa
  const [mahasiswa, setMahasiswa] = useState([
    {
      nim: "452421001",
      nama: "AA Rangga",
      noHp: "081234567890",
      email: "rangga@gmail.com",
      alamat: "Jakarta",
      prodi: "Teknik Informatika",
      tahunMasuk: 2024,
    },
    {
      nim: "452421002",
      nama: "Bunga Putri Nurihman",
      noHp: "081234567891",
      email: "bunga@gmail.com",
      alamat: "Depok",
      prodi: "Teknik Informatika",
      tahunMasuk: 2024,
    },
    {
      nim: "452421003",
      nama: "Dina Camelia Putri",
      noHp: "081234567892",
      email: "dina@gmail.com",
      alamat: "Jakarta",
      prodi: "Teknik Informatika",
      tahunMasuk: 2024,
    },
    {
      nim: "452421004",
      nama: "Evelin Ade Oktalia",
      noHp: "081234567893",
      email: "evelin@gmail.com",
      alamat: "Jakarta",
      prodi: "Teknik Informatika",
      tahunMasuk: 2024,
    },
    {
      nim: "452421005",
      nama: "Ketut Sumantre",
      noHp: "081234567894",
      email: "ketut@gmail.com",
      alamat: "Jakarta",
      prodi: "Teknik Informatika",
      tahunMasuk: 2024,
    },
    {
      nim: "452421006",
      nama: "Lilis",
      noHp: "081234567895",
      email: "lilis@gmail.com",
      alamat: "Jakarta",
      prodi: "Teknik Informatika",
      tahunMasuk: 2024,
    },
  ]);

  // State untuk menyimpan waktu saat ini
  const [waktu, setWaktu] = useState(new Date());

  // useEffect untuk menjalankan jam digital
  useEffect(() => {
    const interval = setInterval(() => {
      setWaktu(new Date());
    }, 1000);

    // Membersihkan interval ketika komponen di-unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">

      {/* Header */}
      <header className="header">
        <h1>Student Management</h1>
        <p>Student Data Management System</p>
      </header>

      <main className="main-content">

        {/* Subheader */}
        <div className="page-heading">
          <h2>Daftar Data Mahasiswa</h2>
          <p>Informasi seluruh mahasiswa yang terdaftar.</p>
        </div>

        {/* Informasi Mahasiswa dan Jam Digital */}
        <div className="info-container">

          <div className="info-card">
            <div className="info-icon">👨‍🎓</div>
            <div>
              <p>Total Mahasiswa</p>
              <h2>{mahasiswa.length}</h2>
            </div>
          </div>

          <div className="clock-card">
            <div className="clock-icon">🕒</div>
            <div>
              <p>Waktu Saat Ini</p>
              <h2>
                {waktu.toLocaleTimeString("id-ID", {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
              </h2>
            </div>
          </div>

        </div>

        {/* Tabel Data Mahasiswa */}
        <div className="table-container">

          <div className="table-heading">
            <h3>Data Mahasiswa</h3>
            <span>{mahasiswa.length} Mahasiswa</span>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>NIM</th>
                  <th>Nama Mahasiswa</th>
                  <th>No. HP</th>
                  <th>Email</th>
                  <th>Alamat</th>
                  <th>Program Studi</th>
                  <th>Tahun Masuk</th>
                </tr>
              </thead>

              <tbody>
                {mahasiswa.map((mhs, index) => (
                  <tr key={mhs.nim}>
                    <td>{index + 1}</td>
                    <td>{mhs.nim}</td>
                    <td className="student-name">{mhs.nama}</td>
                    <td>{mhs.noHp}</td>
                    <td>{mhs.email}</td>
                    <td>{mhs.alamat}</td>
                    <td>
                      <span className="prodi-badge">
                        {mhs.prodi}
                      </span>
                    </td>
                    <td>{mhs.tahunMasuk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer>
        <p>© 2026 Student Management. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
