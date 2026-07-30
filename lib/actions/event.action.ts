"use server";

import Event from "@/database/event.model";
import connectDB from "@/lib/mongodb";
import { cacheLife } from "next/cache";
export const getSimilarEventBySlug = async (slug: string) => {
  "use cache";
  cacheLife("hours");
  try {
    await connectDB();

    const event = await Event.findOne({ slug });
    const similarEvents = await Event.find({
      _id: { $ne: event._id },
      tags: { $in: event.tags },
    }).lean();
    

    return similarEvents.map((e) => ({
      ...e,
      _id: e._id.toString(),
    }));
  } catch {
    return [];
  }

};
export const getEventBySlug = async (slug: string) => {
  "use cache";
  cacheLife("hours");

  try {
    await connectDB();

    const event = await Event.findOne({ slug }).lean();

    if (!event) return null;

    return {
      ...event,
      _id: event._id.toString(),
      createdAt: event.createdAt?.toISOString(),
      updatedAt: event.updatedAt?.toISOString(),
    };
  } catch {
    return null;
  }
};
    