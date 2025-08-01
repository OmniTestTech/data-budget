import { getSession } from "next-auth/react";
import { GetServerSideProps } from "next";

export function withAuth(gssp: GetServerSideProps) {
  return async (ctx) => {
    const session = await getSession(ctx);
    if (!session) {
      return {
        redirect: {
          destination: "/api/auth/signin",
          permanent: false,
        },
      };
    }
    return await gssp(ctx);
  };
}
