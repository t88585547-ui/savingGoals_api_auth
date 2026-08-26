import { useAuth } from '../context/AuthContext';
import { LogOut, Target } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-600 text-white shadow-md px-6 py-4 flex justify-between items-center">
      <div className="flex items-center space-x-2 text-xl font-bold">
        <Target className="w-6 h-6" />
        <span>Saving Goals App</span>
      </div>
      {user && (
        <div className="flex items-center space-x-4">
          <span className="text-sm">ยินดีต้อนรับ, <strong>{user.username || user.email}</strong></span>
          <button
            onClick={logout}
            className="flex items-center space-x-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm transition"
          >
            <LogOut className="w-4 h-4" />
            <span>ออกจากระบบ</span>
          </button>
        </div>
      )}
    </nav>
  );
};