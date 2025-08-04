import { Router, RequestHandler } from "express";
import * as argon2 from "argon2";
import * as z from "zod";
import db from "../db";
import { sign } from "../jwt";

export const router = Router();

const LoginValidation = z.object({
    email: z.email(),
    password: z.string()
});

const accountLoginRoute: RequestHandler = async (req, res) => {
    try {
        const { email, password } = await LoginValidation.parseAsync(req.body);
        const account = await db.account.findFirstOrThrow({ where: { email } });

        if (!(await argon2.verify(account.passwordHash, password))) {
            return res.json("access denied");
        }

        const accountData = { id: account.id, email };
        const token = sign(accountData);

        return res.json({ token, accountData });
    } catch (err) {
        console.error(err);
        return res.json("Internal error");
    }
};

router.post("/login", accountLoginRoute);
