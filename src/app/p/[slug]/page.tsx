"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";

import Confetti from "react-confetti";

import { publicProposal } from "@/services/proposalService";

import MusicPlayer from "@/components/proposal/MusicPlayer";

import ShareButtons from "@/components/proposal/ShareButtons";

import { themes } from "@/utils/themes";

type PublicProposal = {
  title: string;
  question: string;
  successMessage: string;
  backgroundImage: string;
  theme: string;
  musicUrl?: string;
};

export default function PublicProposalPage() {

  const params = useParams();

  const [proposal, setProposal] =
    useState<PublicProposal | null>(null);

  const [accepted, setAccepted] =
    useState(false);

  const [noCount, setNoCount] =
    useState(0);

  const [yesSize, setYesSize] =
    useState(1);

  const [message, setMessage] =
    useState("");

  const messages = [
    "Please don't say no 🥺",
    "You're hurting my heart 😭",
    "Okay now you're being mean 💔",
  ];

  useEffect(() => {
    const loadProposal = async () => {
      try {
        const response =
          await publicProposal(
            params.slug as string
          );

        setProposal(response.data);

        setMessage(
          response.data.question
        );
      } catch (error) {
        console.log(error);
      }
    };

    loadProposal();
  }, [params.slug]);

  const handleNo = () => {

    if (noCount < 3) {

      setMessage(messages[noCount]);

      setNoCount(noCount + 1);

      setYesSize(yesSize + 0.3);
    }
  };

  if (!proposal) {

    return (
      <div className="min-h-screen flex items-center justify-center text-4xl font-bold text-pink-400">
        Loading ❤️
      </div>
    );
  }

  const currentTheme =
    themes[proposal.theme] ||
    themes.ROMANTIC_PINK;

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 bg-cover bg-center relative"
      style={{
        backgroundImage:
          `url(${proposal.backgroundImage})`,
      }}
    >

      {accepted && <Confetti />}

      <div
        className={`absolute inset-0 ${currentTheme.overlay}`}
      />

      <div className="glass relative z-10 p-6 sm:p-10 rounded-3xl max-w-3xl w-full text-center">

        {!accepted ? (

          <>
            <h1 className="text-4xl sm:text-5xl font-bold text-pink-400 mb-6 sm:mb-8">
              {proposal.title}
            </h1>

            <p className="text-2xl sm:text-3xl mb-8 sm:mb-12 leading-relaxed">
              {message}
            </p>

            <div className="flex items-center justify-center gap-4 flex-wrap">

              <button
                onClick={() =>
                  setAccepted(true)
                }
                style={{
                  transform:
                    `scale(${yesSize})`,
                }}
                className="pink-gradient px-6 py-4 sm:px-10 sm:py-5 rounded-full text-xl sm:text-2xl font-bold transition"
              >
                YES ❤️
              </button>

              {noCount < 3 ? (

                <button
                  onClick={handleNo}
                  className="bg-gray-700 px-6 py-4 sm:px-10 sm:py-5 rounded-full text-xl sm:text-2xl"
                >
                  NO 💔
                </button>

              ) : (

                <button
                  className="bg-gray-700 px-6 py-4 sm:px-10 sm:py-5 rounded-full text-xl sm:text-2xl"
                >
                  You Can&apos;t Catch Me 😝
                </button>

              )}

            </div>
          </>

        ) : (

          <div>

            <h2 className="text-4xl sm:text-6xl font-bold text-pink-400 mb-6 sm:mb-8">
              YAYYYYY ❤️
            </h2>

            <p className="text-2xl sm:text-3xl leading-relaxed">
              {proposal.successMessage}
            </p>

            <ShareButtons
              url={window.location.href}
            />

          </div>

        )}

      </div>

      {proposal.musicUrl && (
        <MusicPlayer
          url={proposal.musicUrl}
        />
      )}

    </div>
    
  );
}