import { AccountData } from "./middlewares/account";
import jwt from "jsonwebtoken";

export const SECRET_KEY = process.env.SECRET_KEY ?? "foo";

export async function verify(token: string): Promise<AccountData> {
    return new Promise((resolve, reject) => {
        jwt.verify(token, SECRET_KEY, (err, decoded) => {
            if (err) {
                reject(err);
            } else {
                resolve(decoded as AccountData);
            }
        });
    });
}

export function sign(data: AccountData): string {
    return jwt.sign({ data }, SECRET_KEY);
}