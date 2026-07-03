import DoctorDirectory from '../components/DoctorDirectory';
import { useNavigate } from 'react-router-dom';

export default function Doctors() {
  const navigate = useNavigate();

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <DoctorDirectory onSelectDoctor={(id) => navigate(`/doctors/${id}`)} />
    </div>
  );
}
