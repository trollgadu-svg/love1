"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

export default function AdminProtected({
  children,
}: any) {

  const router = useRouter();

  useEffect(() => {

    const token =
      localStorage.getItem("token");

    const role =
      localStorage.getItem("role");

    if (!token || role !== "ADMIN") {

      router.push(
        "/admin/loveverseadmin"
      );
    }

  }, []);

  return children;
}