import type { Request, Response } from "express";
export declare const savingGoalsController: {
    getAll: (req: Request, res: Response) => Promise<void>;
    create: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    update: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    addCurrentAmount: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    minusCurrentAmount: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    delete: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=savingGoalsController.d.ts.map