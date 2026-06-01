"use client";
import Image from "next/image";
import { ButtonVariant } from "@/components/Button";
import Button from "@/components/Button";
// logo animation
const LOGO_BOUNCE_DELAYS = ["1.5s", "-2s", "-1s"] as const;

const KAKAO_AUTH_URL = `https://kauth.kakao.com/oauth/authorize?client_id=${process.env.NEXT_PUBLIC_KAKAO_REST_API_KEY}&redirect_uri=${process.env.NEXT_PUBLIC_KAKAO_REDIRECT_URI}&response_type=code&scope=profile_nickname%20profile_image%20account_email`;
const NAVER_AUTH_URL = `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=${
  process.env.NEXT_PUBLIC_NAVER_REST_API_KEY
}&redirect_uri=${process.env.NEXT_PUBLIC_NAVER_REDIRECT_URL}&state=${encodeURIComponent(Math.random().toString(36).substring(3, 14))}`;
const GOOGLE_AUTH_URL = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}&redirect_uri=${process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URL}&response_type=code&scope=https://www.googleapis.com/auth/userinfo.email%20https://www.googleapis.com/auth/userinfo.profile&access_type=offline&prompt=consent`;
const SOCIAL_LOGINS: {
  variant: ButtonVariant;
  label: string;
  icon: string;
  href?: string;
}[] = [
  {
    variant: "kakao",
    label: "카카오로 시작하기",
    icon: "/img/kakao.svg",
    href: KAKAO_AUTH_URL,
  },
  {
    variant: "naver",
    label: "네이버로 시작하기",
    icon: "/img/naver.svg",
    href: NAVER_AUTH_URL,
  },
  {
    variant: "google",
    label: "구글로 시작하기",
    icon: "/img/google.svg",
    href: GOOGLE_AUTH_URL,
  },
];

export default function LoginPage() {
  const handlerSocialLogin = (href?: string) => {
    if (!href) return;
    window.location.href = href;
  };

  return (
    <div className="h-screen flex flex-col justify-between gap-8">
      <div className="flex flex-col items-center justify-center flex-1">
        <div className="flex justify-center">
          {LOGO_BOUNCE_DELAYS.map((delay) => (
            <Image
              key={delay}
              src="/img/logo.svg"
              alt=""
              width={32}
              height={32}
              className="animate-bounce-logo"
              style={{ animationDelay: delay }}
            />
          ))}
        </div>
        <p className="text-lg font-gmarket mt-1.5  text-primary">한끼메이트</p>
      </div>
      <div className="flex flex-col gap-2.25 inner-padding pb-13">
        {SOCIAL_LOGINS.map(({ variant, label, icon, href }) => (
          <Button
            key={variant}
            variant={variant}
            label={label}
            leftIcon={icon}
            size="md"
            onClick={() => handlerSocialLogin(href)}
            // href={href}
          />
        ))}
      </div>
    </div>
  );
}
