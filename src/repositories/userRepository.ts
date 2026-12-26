import pool from "../config/pool.js";
import type { User, UpdateUserInput } from "../types/user.js";

export async function getUserById(id: string): Promise<User | null> {
    const { rows } = await pool.query(
        "SELECT id, name, email, role FROM users WHERE id = $1",
        [id]
    );

    return rows[0] ?? null;
}

export async function updateUser(
    id: string,
    input: UpdateUserInput
): Promise<User | null> {
    const { rows } = await pool.query(
        `UPDATE users
         SET name = $1, email = $2
         WHERE id = $3
         RETURNING id, name, email, role`,
        [input.name, input.email, id]
    );

    return rows[0] ?? null;
}
