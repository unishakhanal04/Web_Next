
import { getUserData } from "@/lib/actions/auth-action";
import * as navigation from "next/navigation";
import UpdateForm from "./_components/UpdateUser";


// app/dashboard/profile/page.tsx
// to reset cache  
export const dynamic = "force-dynamic";

export default async function Page() {
    const userData = await getUserData();
    if (!userData.success) {
        throw new Error(userData.message 
            || "Failed to fetch user data");
    }
    if (!userData.data) {
        navigation.notFound();
    }
    return (
        <div>
            Update Form
            <UpdateForm user={userData.data} />
        </div>
    );
}