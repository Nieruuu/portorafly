import login from '../../assets/projects/attendance-login.webp';
import home from '../../assets/projects/attendance-home.webp';
import scan from '../../assets/projects/attendance-scan.webp';
import './attendance-preview.css';

export function AttendancePreview() {
  return (
    <div className="attendance-preview" role="img" aria-label="Tiga layar prototype aplikasi absensi sekolah">
      <div className="attendance-phone attendance-login">
        <img src={login} alt="" width="330" height="738" loading="lazy" />
      </div>
      <div className="attendance-phone attendance-home">
        <img src={home} alt="" width="322" height="716" loading="lazy" />
      </div>
      <div className="attendance-phone attendance-scan">
        <img src={scan} alt="" width="312" height="711" loading="lazy" />
      </div>
    </div>
  );
}
