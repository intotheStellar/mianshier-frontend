// hooks/useUnauthorizedRedirect.ts
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function useUnauthorizedRedirect() {
    const router = useRouter();

    useEffect(() => {
        const handleUnauthorized = (event: any) => {
            const { redirectUrl } = event.detail;
            console.log("【监听器】收到未登录事件", redirectUrl);
            router.push(redirectUrl);
        };

        window.addEventListener("unauthorized", handleUnauthorized);

        return () => {
            window.removeEventListener("unauthorized", handleUnauthorized);
        };
    }, [router]);
}