import type { ReactNode } from "react";

import { Card, CardContent, CardDescription } from "@/components/ui/card";
import Logo from "../../../components/logo";

interface Props {
  children: ReactNode;
}

const AuthCard = ({ children }: Props) => {
  return (
    <Card className="flex h-[min(720px,82vh)] w-[min(960px,88vw)] flex-row gap-0 overflow-hidden py-0 shadow-2xl shadow-black/5">
      <div className="flex w-[44%] flex-col justify-between bg-primary p-10">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Logo variant="light" />
            <p className="text-lg font-semibold tracking-tight text-white">
              VeLo.
            </p>
          </div>
          <CardDescription className="max-w-[240px] text-white/60">
            A secure workspace for teams that move fast without cutting corners.
          </CardDescription>
        </div>

        <blockquote className="max-w-[260px] text-sm leading-relaxed text-white/50">
          &ldquo;Everything we ship is encrypted end-to-end. VeLo keeps our
          stack simple and our data safe.&rdquo;
        </blockquote>
      </div>

      <CardContent className="flex w-[56%] items-center bg-secondary/40 px-12 py-10">
        {children}
      </CardContent>
    </Card>
  );
};

export default AuthCard;
