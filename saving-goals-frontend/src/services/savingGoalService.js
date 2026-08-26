import axiosInstance from '../api/axiosInstance';

export const savingGoalService = {
  // ดึงรายการเป้าหมายทั้งหมดของ User
  getAllGoals: async () => {
    const response = await axiosInstance.get('/savingGoals/getAll');
    return response.data;
  },

  // ดึงรายละเอียดเป้าหมายตาม ID
  getGoalById: async (id) => {
    const response = await axiosInstance.get(`/savingGoals/getAll`);
    return response.data.find((goal) => goal.id === Number(id));
  },

  // สร้างเป้าหมายการออมใหม่
  createGoal: async (goalData) => {
    // goalData = { title, targetAmount, currentAmount, deadline, ... }
    const response = await axiosInstance.post('/savingGoals/create', goalData);
    return response.data;
  },

  // อัปเดตข้อมูลเป้าหมายการออม
  updateGoal: async (id, goalData) => {
    const response = await axiosInstance.put(`/savingGoals/update/${id}`, goalData);
    return response.data;
  },

  // ลบเป้าหมายการออม
  deleteGoal: async (id) => {
    const response = await axiosInstance.delete(`/savingGoals/delete/${id}`);
    return response.data;
  }
};