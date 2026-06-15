"use client";

import { useEffect, useMemo, useState } from "react";
import Image from 'next/image';

import {
  allSurprises,
  createSurprise,
  deleteSurprise,
  disableSurprise,
  enableSurprise,
} from "@/services/surpriseService";

export default function AdminSurprisesPage() {

  const [loading, setLoading] =
    useState(false);

   
  const [surprises, setSurprises] =
    useState<any[]>([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    surpriseType: "BIRTHDAY",
  });

  const [mediaList, setMediaList] =
    useState([
      {
        mediaUrl: "",
        mediaType: "PHOTO",
      },
    ]);

  const fetchSurprises = async () => {

    try {

      const response = await allSurprises();

      setSurprises(Array.isArray(response.data) ? response.data : []);

    } catch (error) {

      console.log(error);

      setSurprises([]);

    }
  };

   
  useEffect(() => {
    fetchSurprises();
  }, []);

  const totalSurprises = surprises.length;
  const activeSurprises = useMemo(
    () => surprises.filter((item) => item.active).length,
    [surprises]
  );
  const inactiveSurprises = totalSurprises - activeSurprises;

  

  const addMediaField = () => {

    setMediaList([
      ...mediaList,

      {
        mediaUrl: "",
        mediaType: "PHOTO",
      },
    ]);
  };

  const updateMedia = (
    index: number,
    key: string,
    value: string
  ) => {

    const updated = [...mediaList];

    updated[index] = {
      ...updated[index],
      [key]: value,
    };

    setMediaList(updated);
  };

  const submit = async () => {

    try {

      setLoading(true);

      await createSurprise({
        ...form,
        mediaList,
      });

      setForm({
        title: "",
        description: "",
        surpriseType: "BIRTHDAY",
      });

      setMediaList([
        {
          mediaUrl: "",
          mediaType: "PHOTO",
        },
      ]);

      await fetchSurprises();

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fff7fb] p-6 lg:p-10">

      {/* TOP */}
      <div className="mb-10">

        <h1 className="text-5xl font-black text-[#09122C]">
          Surprise Management ❤️
        </h1>

        <p className="text-gray-500 mt-3 text-lg">
          Manage proposal, anniversary,
          birthday and romantic surprise pages.
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

  <div className="bg-white rounded-[32px] p-8 border border-pink-100">

    <p className="text-gray-500 mb-3">
      Total Pages
    </p>

    <h2 className="text-5xl font-black text-[#09122C]">
      {totalSurprises}
    </h2>

  </div>

  <div className="bg-white rounded-[32px] p-8 border border-pink-100">

    <p className="text-gray-500 mb-3">
      Active Pages
    </p>

    <h2 className="text-5xl font-black text-green-500">
      {activeSurprises}
    </h2>

  </div>

  <div className="bg-white rounded-[32px] p-8 border border-pink-100">

    <p className="text-gray-500 mb-3">
      Disabled Pages
    </p>

    <h2 className="text-5xl font-black text-red-500">
      {inactiveSurprises}
    </h2>

  </div>

</div>

      {/* CREATE SECTION */}
      <div className="bg-white rounded-4xl border border-pink-100 p-8 shadow-[0_10px_40px_rgba(255,105,180,0.08)] mb-12">

        <h2 className="text-3xl font-black text-[#09122C] mb-8">
          Create New Surprise
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* TITLE */}
          <input
            type="text"
            placeholder="Surprise title"
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
            className="h-16 rounded-2xl border border-pink-100 px-5 outline-none"
          />

          {/* TYPE */}
          <select
            value={form.surpriseType}
            onChange={(e) =>
              setForm({
                ...form,
                surpriseType:
                  e.target.value,
              })
            }
            className="h-16 rounded-2xl border border-pink-100 px-5 outline-none"
          >
            <option value="BIRTHDAY">
              Birthday
            </option>

            <option value="ANNIVERSARY">
              Anniversary
            </option>

            <option value="PROPOSAL">
              Proposal
            </option>

            <option value="LOVE">
              Love
            </option>

            <option value="FRIENDSHIP">
              Friendship
            </option>

            <option value="WEDDING">
              Wedding
            </option>

            <option value="CUSTOM">
              Custom
            </option>

          </select>

        </div>

        {/* DESCRIPTION */}
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({
              ...form,
              description:
                e.target.value,
            })
          }
          className="w-full mt-6 rounded-2xl border border-pink-100 p-5 h-36 outline-none resize-none"
        />

        {/* MEDIA */}
        <div className="mt-10">

          <div className="flex items-center justify-between mb-6">

            <h3 className="text-2xl font-black text-[#09122C]">
              Photos & Videos
            </h3>

            <button
              onClick={addMediaField}
              className="h-12 px-6 rounded-2xl bg-pink-500 text-white font-bold"
            >
              + Add Media
            </button>

          </div>

          <div className="space-y-5">

            {mediaList.map(
              (media, index) => (

                <div
                  key={index}
                  className="grid grid-cols-1 lg:grid-cols-[1fr_180px] gap-4"
                >

                  <input
                    type="text"
                    placeholder="Media URL"
                    value={media.mediaUrl}
                    onChange={(e) =>
                      updateMedia(
                        index,
                        "mediaUrl",
                        e.target.value
                      )
                    }
                    className="h-16 rounded-2xl border border-pink-100 px-5 outline-none"
                  />

                  <select
                    value={
                      media.mediaType
                    }
                    onChange={(e) =>
                      updateMedia(
                        index,
                        "mediaType",
                        e.target.value
                      )
                    }
                    className="h-16 rounded-2xl border border-pink-100 px-5 outline-none"
                  >
                    <option value="PHOTO">
                      PHOTO
                    </option>

                    <option value="VIDEO">
                      VIDEO
                    </option>

                  </select>

                </div>

              )
            )}

          </div>

        </div>

        {/* BUTTON */}
        <button
          onClick={submit}
          disabled={loading}
          className="mt-10 h-16 px-10 rounded-2xl bg-linear-to-r from-pink-500 to-rose-500 text-white text-xl font-black shadow-lg"
        >
          {loading
            ? "Creating..."
            : "Create Surprise"}
        </button>

      </div>

      {/* LIST */}
      <div>

        <h2 className="text-4xl font-black text-[#09122C] mb-8">
          All Surprise Pages
        </h2>

        <div className="grid grid-cols-1 gap-8">

          {surprises.length === 0 && (

  <div className="bg-white rounded-[36px] border border-pink-100 p-14 text-center">

    <h3 className="text-3xl font-black text-[#09122C]">
      No surprise pages yet
    </h3>

    <p className="text-gray-500 mt-3">
      Create your first surprise page ❤️
    </p>

  </div>
)}

          {surprises?.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-4xl border border-pink-100 p-8 shadow-[0_10px_40px_rgba(255,105,180,0.08)]"
            >

              <div className="flex flex-col lg:flex-row justify-between gap-8">

                {/* LEFT */}
                <div className="flex-1">

                  <div className="inline-flex px-4 py-2 rounded-full bg-pink-100 text-pink-500 font-bold text-sm mb-5">
                    {item.surpriseType}
                  </div>

                  <h3 className="text-4xl font-black text-[#09122C] mb-4">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-lg leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center gap-4 flex-wrap">

                    {item.active ? (

                      <button
                        onClick={() =>
                          disableSurprise(
                            item.id
                          ).then(
                            fetchSurprises
                          )
                        }
                        className="h-12 px-6 rounded-2xl bg-red-500 text-white font-bold"
                      >
                        Disable
                      </button>

                    ) : (

                      <button
                        onClick={() =>
                          enableSurprise(
                            item.id
                          ).then(
                            fetchSurprises
                          )
                        }
                        className="h-12 px-6 rounded-2xl bg-green-500 text-white font-bold"
                      >
                        Enable
                      </button>

                    )}

                    <button
                      onClick={() =>
                        deleteSurprise(
                          item.id
                        ).then(
                          fetchSurprises
                        )
                      }
                      className="h-12 px-6 rounded-2xl bg-black text-white font-bold"
                    >
                      Delete
                    </button>

                  </div>

                </div>

                {/* RIGHT */}
                <div className="flex gap-4 overflow-auto">

                  {item.mediaList?.map(
                    (
                      media: any,
                      index: number
                    ) => (

                      <div
                        key={index}
                        className="w-45 h-45 rounded-3xl overflow-hidden border border-pink-100 shrink-0"
                      >

                        {media.mediaType === "PHOTO" ? (
                          <div className="relative w-full h-full">
                            <Image
                              src={media.mediaUrl}
                              fill
                              className="object-cover"
                              alt="Surprise media"
                            />
                          </div>
                        ) : (
                          <video
                            controls
                            className="w-full h-full object-cover"
                          >
                            <source src={media.mediaUrl} />
                          </video>
                        )}

                      </div>

                    )
                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}