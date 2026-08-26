import { useCallback, useEffect, useState } from 'react';
import { savingGoalService } from '../services/savingGoalService';
import { Plus, Trash2 } from 'lucide-react';

export const DashboardPage = () => {
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchGoals = useCallback(async () => {
        try {
            const data = await savingGoalService.getAllGoals();
            setGoals(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error('Failed to fetch goals:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const timeoutId = setTimeout(fetchGoals, 0);

        return () => clearTimeout(timeoutId);
    }, [fetchGoals]);

    const handleDelete = async (id) => {
        if (confirm('คุณต้องการลบเป้าหมายนี้ใช่หรือไม่?')) {
            try {
                await savingGoalService.deleteGoal(id);
                fetchGoals();
            } catch {
                alert('เกิดข้อผิดพลาดในการลบเป้าหมาย');
            }
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">เป้าหมายการออมเงินของฉัน</h1>
                <button className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
                    <Plus className="w-5 h-5" />
                    <span>เพิ่มเป้าหมาย</span>
                </button>
            </div>

            {loading ? (
                <p className="text-center text-gray-500">กำลังโหลดข้อมูล...</p>
            ) : goals.length === 0 ? (
                <div className="bg-white p-8 text-center rounded-xl shadow border border-dashed border-gray-300">
                    <p className="text-gray-500">ยังไม่มีเป้าหมายการออม เพิ่มเป้าหมายแรกของคุณเลย!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {goals.map((goal) => {
                        const progress = Math.min(
                            100,
                            Math.round(((goal.currentAmount || 0) / (goal.targetAmount || 1)) * 100)
                        );

                        return (
                            <div key={goal._id || goal.id} className="bg-white rounded-xl shadow-md p-5 border border-gray-100 flex flex-col justify-between">
                                <div>
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-semibold text-lg text-gray-800">{goal.title}</h3>
                                        <div className="flex space-x-1">
                                            <button onClick={() => handleDelete(goal._id || goal.id)} className="text-red-500 hover:bg-red-50 p-1 rounded">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="text-2xl font-bold text-blue-600 mb-2">
                                        ฿{goal.currentAmount?.toLocaleString() || 0} <span className="text-xs text-gray-400 font-normal">/ ฿{goal.targetAmount?.toLocaleString()}</span>
                                    </div>
                                    {/* Progress Bar */}
                                    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                                        <div
                                            className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                                            style={{ width: `${progress}%` }}
                                        ></div>
                                    </div>
                                    <p className="text-right text-xs text-gray-500 mb-4">{progress}% ความคืบหน้า</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};