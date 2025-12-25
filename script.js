document.addEventListener('DOMContentLoaded', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const device = navigator.userAgent;

        // Simpan data di localStorage
        let data = JSON.parse(localStorage.getItem('userLocations')) || [];
        data.push({
          timestamp: new Date().toLocaleString(),
          latitude: lat,
          longitude: lon,
          device: device
        });
        localStorage.setItem('userLocations', JSON.stringify(data));

        // Optional: tampilkan notifikasi ke pengguna
        console.log(`Lokasi terdeteksi: ${lat}, ${lon}`);
        // Bisa tampilkan tombol untuk melanjutkan ke halaman berikutnya
      },
      error => {
        switch(error.code) {
          case error.PERMISSION_DENIED:
            alert("Izin lokasi ditolak. Silakan izinkan untuk melanjutkan.");
            break;
          case error.POSITION_UNAVAILABLE:
            alert("Lokasi tidak tersedia.");
            break;
          case error.TIMEOUT:
            alert("Request lokasi timeout.");
            break;
          default:
            alert("Terjadi kesalahan saat mengambil lokasi.");
        }
      }
    );
  } else {
    alert("Browser Anda tidak mendukung geolocation.");
  }
});
