"use server";
import { redirect } from "next/navigation";
import { saveMeal } from "./meals";
import { revalidatePath } from "next/cache";

function isInvailedText (text) {
    return !text || text.trim() === ""
}

export async function shareMeal (formData) {
        const meal = {
            title: formData.get("title"),
            summary: formData.get("summary"),
            instructions: formData.get("instructions"),
            image: formData.get("image"),
            creator: formData.get("name"),
            creator_email: formData.get("email")
        };

        if (isInvailedText(meal.title) ||
        isInvailedText(meal.summary) || 
        isInvailedText(meal.instructions) || 
        isInvailedText(meal.creator) || 
        isInvailedText(meal.creator_email) ||
        !meal.creator_email.includes("@") ||
        !meal.image || meal.image.size === 0
    ) {
        throw new Error("Invalid Input")
        }

        await saveMeal(meal)
        revalidatePath("/meals");
        redirect("/meals")
    }