export declare const getSavingGoals: {
    getAll: (userId: number, role: string) => Promise<any[]>;
    create: (name: string, targetAmount: number, currentAmount: number, imageUrl: string, date: string, userId: number) => Promise<import("sqlite").ISqlite.RunResult<import("sqlite3").Statement>>;
    update: (id: number, name: string, targetAmount: number, currentAmount: number, date: string, userId: number, role: string) => Promise<import("sqlite").ISqlite.RunResult<import("sqlite3").Statement>>;
    addCurrentAmount: (id: number, currentAmount: number, userId: number, role: string) => Promise<import("sqlite").ISqlite.RunResult<import("sqlite3").Statement>>;
    minusCurrentAmount: (id: number, currentAmount: number, userId: number, role: string) => Promise<import("sqlite").ISqlite.RunResult<import("sqlite3").Statement>>;
    delete: (id: number, userId: number, role: string) => Promise<import("sqlite").ISqlite.RunResult<import("sqlite3").Statement>>;
};
//# sourceMappingURL=savingGoalsServices.d.ts.map