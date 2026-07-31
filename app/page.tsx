import React from 'react'
import Explorebtn from './components/Explorebtn'
import EventCard from './components/EventCard'
import { IEvent } from '@/database';
import {cacheLife} from "next/cache";
import { revalidatePath } from "next/cache";
import connectDB from "@/lib/mongodb";
import Event from "@/database/event.model";


const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const page = async () => {
  
   'use cache';
cacheLife('hours');


  await connectDB();

  const event = await Event.find().sort({ createdAt: -1 }).lean();
     



  return (
    <section>
      
    
    <h1 className='text-center'>The Hub for Every Dev <br /> Event You Can't Miss</h1>
    <p className='text-center mt-5'> Hackathons, Meetups, and Conferences, All in one Place</p>  

    <Explorebtn/>

    <div className='mt-20 space-y-7'>
      <h3>Featured Events</h3>

      <ul className='events'>
        {event && event.length>0&&event.map((event : IEvent) => (
         <li key={event.title} className='list-none'>
          <EventCard {...event}/>
         </li>
        ))}
      </ul>

    </div>

    </section>
  )
}

export default page