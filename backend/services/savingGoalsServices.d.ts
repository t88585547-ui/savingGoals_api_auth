export declare const getSavingGoals: {
    getAll: () => Promise<any[]>;
    create: (name: string, targetAmount: string, currentAmount: Number, imageUrl: string) => Promise<import("sqlite").ISqlite.RunResult<import("sqlite3").Statement>>;
    addCurrentAmount: (id: Number, currentAmount: Number) => Promise<import("sqlite").ISqlite.RunResult<import("sqlite3").Statement>>;
    minusCurrentAmount: (id: Number, currentAmount: Number) => Promise<import("sqlite").ISqlite.RunResult<import("sqlite3").Statement>>;
};
//# sourceMappingURL=savingGoalsServices.d.ts.map