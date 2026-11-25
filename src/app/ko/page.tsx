import type { Metadata } from "next";
import LocalizedLanding from "@/components/LocalizedLanding";

export const metadata: Metadata = {
  title: { absolute: "QuizUps \u2014 \ubb34\ub8cc Kahoot \ub300\uc548 | \uc2e4\uc2dc\uac04 \uba40\ud2f0\ud50c\ub808\uc774\uc5b4 \ud034\uc988 \uac8c\uc784" },
  description: "\ubb34\uc81c\ud55c \ucc38\uac00\uc790\uc640 \ud568\uaed8 \ubb34\ub8cc\ub85c \uc2e4\uc2dc\uac04 \ud034\uc988, \ud22c\ud45c, \uc2dc\ud5d8\uc744 \uc9c4\ud589\ud558\uc138\uc694 \u2014 \uad11\uace0 \uc5c6\uc774, \ud50c\ub808\uc774\uc5d0 \uacc4\uc815\ub3c4 \ud544\uc694 \uc5c6\uc2b5\ub2c8\ub2e4. AI\uac00 \ubaa8\ub4e0 \uc8fc\uc81c, \ubb38\uc11c, \ub3d9\uc601\uc0c1\uc5d0\uc11c \ubb38\uc81c\ub97c \ub9cc\ub4e4\uc5b4 \uc90d\ub2c8\ub2e4. \ubb34\ub8cc Kahoot \ubc0f Quizizz \ub300\uc548.",
  alternates: { canonical: "/ko", languages: { en: "https://quizups.com/", ar: "https://quizups.com/ar", uk: "https://quizups.com/uk", fr: "https://quizups.com/fr", de: "https://quizups.com/de", tr: "https://quizups.com/tr", ko: "https://quizups.com/ko", "x-default": "https://quizups.com/" } },
  openGraph: {
    title: "QuizUps \u2014 \ubb34\ub8cc Kahoot \ub300\uc548 | \uc2e4\uc2dc\uac04 \uba40\ud2f0\ud50c\ub808\uc774\uc5b4 \ud034\uc988 \uac8c\uc784",
    description: "\ubb34\uc81c\ud55c \ucc38\uac00\uc790\uc640 \ud568\uaed8 \ubb34\ub8cc\ub85c \uc2e4\uc2dc\uac04 \ud034\uc988, \ud22c\ud45c, \uc2dc\ud5d8\uc744 \uc9c4\ud589\ud558\uc138\uc694. \ubb34\ub8cc Kahoot \ubc0f Quizizz \ub300\uc548.",
    url: "https://quizups.com/ko",
    type: "website",
    locale: "ko_KR",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <LocalizedLanding lang="ko" />;
}
