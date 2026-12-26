import type { Request, Response } from "express";
import {
    getProfile,
    updateProfile
} from "../services/userService.js";

export async function getProfileController(
    req: Request,
    res: Response
) {
    try {
        const user = await getProfile(req.session.userId!);
        res.status(200).json({ user });
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch profile" });
    }
}

export async function updateProfileController(
    req: Request,
    res: Response
) {
    try {
        const user = await updateProfile(
            req.session.userId!,
            req.body
        );

        res.status(200).json({ user });
    } catch (error) {
        res.status(400).json({ message: "Failed to update profile" });
    }
}
