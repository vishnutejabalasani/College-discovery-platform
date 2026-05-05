import { Request, Response } from 'express';
interface AuthRequest extends Request {
    user?: {
        id: string;
    };
}
export declare const saveCollege: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const unsaveCollege: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getSavedColleges: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const saveComparison: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getSavedComparisons: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export {};
//# sourceMappingURL=user.controller.d.ts.map