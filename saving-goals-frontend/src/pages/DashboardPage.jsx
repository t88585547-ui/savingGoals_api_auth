import { useEffect, useState } from 'react';
import { savingGoalService } from '../services/savingGoalService';
import { Edit3, Plus, Trash2, X, Target, WalletCards } from 'lucide-react';

export const DashboardPage = () => {
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [editingGoal, setEditingGoal] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState('');
    const [form, setForm] = useState({
        name: '',
        targetAmount: '',
        currentAmount: '0',
        date: '',
    });

    const fetchGoals = async () => {
        try {
            const data = await savingGoalService.getAllGoals();
            setGoals(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error('Failed to fetch goals:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let cancelled = false;

        savingGoalService.getAllGoals()
            .then((data) => {
                if (!cancelled) {
                    setGoals(Array.isArray(data) ? data : []);
                }
            })
            .catch((err) => {
                console.error('Failed to fetch goals:', err);
            })
            .finally(() => {
                if (!cancelled) {
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, []);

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

    const handleCreate = async (event) => {
        event.preventDefault();
        setFormError('');
        setSubmitting(true);

        try {
            await savingGoalService.createGoal({
                name: form.name.trim(),
                targetAmount: Number(form.targetAmount),
                currentAmount: Number(form.currentAmount || 0),
                date: form.date,
            });
            setForm({ name: '', targetAmount: '', currentAmount: '0', date: '' });
            setShowCreateForm(false);
            await fetchGoals();
        } catch (err) {
            setFormError(err.response?.data?.error || 'ไม่สามารถเพิ่มเป้าหมายได้');
        } finally {
            setSubmitting(false);
        }
    };

    const openEditForm = (goal) => {
        setEditingGoal(goal);
        setForm({ name: goal.name, targetAmount: String(goal.targetAmount), currentAmount: String(goal.currentAmount || 0), date: goal.date });
        setFormError('');
    };

    const closeForm = () => {
        setShowCreateForm(false);
        setEditingGoal(null);
        setFormError('');
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setFormError('');
        setSubmitting(true);
        try {
            const data = { name: form.name.trim(), targetAmount: Number(form.targetAmount), currentAmount: Number(form.currentAmount || 0), date: form.date };
            if (editingGoal) {
                await savingGoalService.updateGoal(editingGoal.id, data);
            } else {
                await savingGoalService.createGoal(data);
            }
            closeForm();
            await fetchGoals();
        } catch (err) {
            setFormError(err.response?.data?.error || 'ไม่สามารถบันทึกเป้าหมายได้');
        } finally {
            setSubmitting(false);
        }
    };

    const totalTarget = goals.reduce((total, goal) => total + Number(goal.targetAmount || 0), 0);
    const totalSaved = goals.reduce((total, goal) => total + Number(goal.currentAmount || 0), 0);

    return (
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">ภาพรวมการออม</p>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">เป้าหมายการออมเงินของฉัน</h1>
                    <p className="mt-2 text-slate-500">วางแผนวันนี้ เพื่อสิ่งที่อยากได้ในวันข้างหน้า</p>
                </div>
                <button onClick={() => { setEditingGoal(null); setFormError(''); setShowCreateForm(true); }} className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">
                    <Plus className="w-5 h-5" />
                    <span>เพิ่มเป้าหมาย</span>
                </button>
            </div>

            {(showCreateForm || editingGoal) && (
                <div className="fixed inset-0 z-20 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-900">{editingGoal ? 'แก้ไขเป้าหมาย' : 'เพิ่มเป้าหมายการออม'}</h2>
                            <button type="button" onClick={closeForm} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="ปิด">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        {formError && <p className="mb-4 rounded bg-red-100 p-3 text-sm text-red-600">{formError}</p>}
                        <form onSubmit={editingGoal ? handleSubmit : handleCreate} className="space-y-4">
                            <div>
                                <label htmlFor="goal-name" className="mb-1 block text-sm font-medium text-gray-700">ชื่อเป้าหมาย</label>
                                <input id="goal-name" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="w-full rounded-lg border p-2.5" />
                            </div>
                            <div>
                                <label htmlFor="target-amount" className="mb-1 block text-sm font-medium text-gray-700">จำนวนเงินเป้าหมาย</label>
                                <input id="target-amount" required min="0.01" step="0.01" type="number" value={form.targetAmount} onChange={(event) => setForm({ ...form, targetAmount: event.target.value })} className="w-full rounded-lg border p-2.5" />
                            </div>
                            <div>
                                <label htmlFor="current-amount" className="mb-1 block text-sm font-medium text-gray-700">เงินที่มีแล้ว</label>
                                <input id="current-amount" min="0" step="0.01" type="number" value={form.currentAmount} onChange={(event) => setForm({ ...form, currentAmount: event.target.value })} className="w-full rounded-lg border p-2.5" />
                            </div>
                            <div>
                                <label htmlFor="goal-date" className="mb-1 block text-sm font-medium text-gray-700">วันที่ต้องการบรรลุ</label>
                                <input id="goal-date" required type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} className="w-full rounded-lg border p-2.5" />
                            </div>
                            <button disabled={submitting} className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:bg-blue-300">
                                {submitting ? 'กำลังบันทึก...' : editingGoal ? 'บันทึกการแก้ไข' : 'บันทึกเป้าหมาย'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {!loading && goals.length > 0 && (
                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl bg-blue-600 p-5 text-white shadow-lg shadow-blue-600/15">
                        <div className="flex items-center justify-between"><span className="text-sm text-blue-100">เงินออมปัจจุบัน</span><WalletCards className="h-5 w-5 text-blue-200" /></div>
                        <p className="mt-3 text-3xl font-bold">฿{totalSaved.toLocaleString()}</p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between"><span className="text-sm text-slate-500">เป้าหมายรวม</span><Target className="h-5 w-5 text-blue-600" /></div>
                        <p className="mt-3 text-3xl font-bold text-slate-900">฿{totalTarget.toLocaleString()}</p>
                    </div>
                </div>
            )}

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
                            <div key={goal._id || goal.id} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                                <div>
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-semibold text-lg text-gray-800">{goal.name}</h3>
                                        <div className="flex gap-1">
                                            <button onClick={() => openEditForm(goal)} className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600" aria-label="แก้ไขเป้าหมาย">
                                                <Edit3 className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handleDelete(goal._id || goal.id)} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500" aria-label="ลบเป้าหมาย">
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