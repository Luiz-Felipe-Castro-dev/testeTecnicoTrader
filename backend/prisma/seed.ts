import { PrismaClient } from '@prisma/client'
import * as argon2 from "argon2";

const prisma = new PrismaClient();

async function main() {
    const email = "teste@email.com";
    const password = "foo";
    const passwordHash = await argon2.hash(password);

    const account = await prisma.account.create({
        data: {
            email,
            passwordHash
        },
    });

    const statistics = await prisma.statistics.createMany({
        data: [
            {
                date: "Jan",
                value: 30,
            },
            {
                date: "Feb",
                value: 40,
            },
            {
                date: "Mar",
                value: 45,
            },
            {
                date: "Apr",
                value: 50,
            }
        ]
    });

    console.log(account);
    console.log(statistics);

}

main();