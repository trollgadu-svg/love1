"use client";

import { useState } from "react";

import Confetti from "react-confetti";

export default function LoveDemo() {

  const [yesSize, setYesSize] =
    useState(1);

  const [accepted, setAccepted] =
    useState(false);

  const [noCount, setNoCount] =
    useState(0);

  const [message, setMessage] =
    useState(
      "Will you be mine forever? ❤️"
    );

  const [position, setPosition] =
    useState({
      top: 0,
      left: 0,
    });

  const messages = [
    "Please don't break my heart 🥺",
    "Are you really sure? 😭",
    "My tiny heart is melting 💔",
  ];

  const handleNo = () => {

    if (noCount < 3) {

      setMessage(messages[noCount]);

      setNoCount(noCount + 1);

      setYesSize(yesSize + 0.25);
    }
  };

  const randomPosition = () => {

    return {
      top: Math.random() * 250,
      left: Math.random() * 350,
    };
  };

  return (
    <section className="flex justify-center">

      {accepted && <Confetti />}

      <div className="bg-white rounded-[40px] border border-pink-100 premium-shadow p-6 max-w-4xl w-full">

        <div className="rounded-[32px] bg-gradient-to-br from-pink-500 to-rose-500 p-14 text-center relative overflow-hidden min-h-[650px] flex flex-col justify-center">

          <div className="absolute top-8 left-8 text-6xl opacity-20 floating">
            ❤️
          </div>

          <div className="absolute bottom-8 right-8 text-6xl opacity-20 floating">
            💕
          </div>

          {!accepted ? (
            <>

              <h2 className="text-6xl font-black text-white mb-10 leading-tight">

                Love Proposal
                <br />
                Challenge ❤️

              </h2>

              <p className="text-3xl text-pink-50 mb-16 leading-relaxed">

                {message}

              </p>

              <div className="relative h-60 flex items-center justify-center gap-8">

                <button
                  onClick={() =>
                    setAccepted(true)
                  }
                  style={{
                    transform:
                      `scale(${yesSize})`,
                  }}
                  className="bg-white text-pink-500 px-10 py-5 rounded-3xl text-2xl font-black transition duration-300 shadow-2xl"
                >
                  YES ❤️
                </button>

                {noCount < 3 ? (

                  <button
                    onClick={handleNo}
                    className="bg-white/15 backdrop-blur-xl border border-white/30 text-white px-10 py-5 rounded-3xl text-2xl font-black"
                  >
                    NO 💔
                  </button>

                ) : (

                  <button
                    onMouseEnter={() =>
                      setPosition(
                        randomPosition()
                      )
                    }
                    style={{
                      position:
                        "absolute",

                      top: position.top,

                      left:
                        position.left,
                    }}
                    className="bg-white/15 backdrop-blur-xl border border-white/30 text-white px-10 py-5 rounded-3xl text-2xl font-black transition-all duration-200"
                  >
                    Catch Me 😝
                  </button>

                )}

              </div>

            </>
          ) : (

            <div>

              <h2 className="text-7xl font-black text-white mb-8">
                YAYYYYY ❤️
              </h2>

              <p className="text-3xl text-pink-50 leading-relaxed">

                You just created
                the cutest love moment ever 😭❤️

              </p>

            </div>
          )}

        </div>

      </div>

    </section>
  );
}