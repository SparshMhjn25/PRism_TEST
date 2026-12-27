import {
    getUserById,
    updateUser
} from "../repositories/userRepository.js";

import type { UpdateUserInput } from "../types/user.js";

export async function getProfile(userId: string) {
    const user = await getUserById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    return user;
}

export async function updateProfile(
    userId: string,
    input: UpdateUserInput
) {
    const existingUser = await getUserById(userId);

    if (!existingUser) {
        throw new Error("User not found");
    }

    if (input.email && !input.email.includes("@")) {
        throw new Error("Invalid email");
    }

    return updateUser(userId, input);
}
