import { RequestHandler, Request as ExpressRequest } from "express";
import { verify } from "../jwt";

export interface AccountData {
    email: string,
}

export interface AuthRequest extends ExpressRequest {
    accountData: AccountData;
}

export const isAuthMiddleware: RequestHandler = async (req, res, next) => {
    try {
        const token = req.headers["authorization"] ?? "";
        const accountData = await verify(token);

        const reqAuth = req as AuthRequest;
        reqAuth.accountData = accountData;

        next();
    } catch (err) {
        console.error(err);
        return res.json("Internal ERROR");
    }
};