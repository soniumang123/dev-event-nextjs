"use client";

import { createBooking } from "@/lib/actions/booking.action";
import { useState } from "react";
import posthog from "posthog-js"

const BookEvent = ({eventId, slug} : {eventId: 'string', slug:string}) => {

  const [email, setEmail] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const handelSubmit = async(e: React.FormEvent)=>{
    e.preventDefault();


    const { success,error } = await createBooking({eventId,slug,email});

    if(success) {
        setSubmitted(true);
        posthog.capture('event_booked', {eventId,slug,email})
      }else{
        console.log("Booking creation failed");
        posthog.captureException("Booking creation failed");
      }
    e.preventDefault();

    setTimeout(()=>{
        return setSubmitted(true);
    },1000)
  }

  return (
    <div id="book-event">
      {submitted ? (
        <p className="text-sm">Thank you for signing up!</p>
      ) : (
        <form onSubmit={handelSubmit}>
          <div>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              id="email"
              placeholder="Enter your email Address"
            />
          </div>
          <button type="submit"className="button-submit">Submit</button>
        </form>
      )}
    </div>
  );
};

export default BookEvent;
