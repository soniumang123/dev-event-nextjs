import { notFound } from "next/navigation";
import Image from "next/image";
import BookEvent from  "@/components/BookEvent";
import { getSimilarEventBySlug } from "@/lib/actions/event.action";
import { IEvent } from "@/database";
import EventCard from "@/app/components/EventCard";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const EventDetailItem = ({
  icon,
  alt,
  label,
}: {
  icon: string;
  alt: string;
  label: string;
}) => (
  <div className="flex-row-gap-2 items-center">
    <Image src={icon} alt={alt} width={17} height={17} />
    <p>{label}</p>
  </div>
);


const EventAgenda = ({ agendaItems }: { agendaItems: string[] }) => (
  <div className="agenda">
    <h2>Event Agenda</h2>
    <ul>
      {agendaItems.map((item) => (
        <li key={item}> {item}</li>
      ))}
    </ul>
  </div>
);

const booking = 10;

const EventTags =({tags} : {tags : string[]})=>(
   <div className="flex flex-row gap-1.5 flex-wrap">
    {tags.map((tag) =>(
      <div className="pill" key={tag}> {tag}</div>
    ))}
   </div>
)

const EventDetailPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const similarEvents: IEvent[] = await getSimilarEventBySlug(slug);
  const request = await fetch(`${BASE_URL}/api/event/${slug}`);
  const {
    event: {
      description,
      image,
      overview,
      date,
      time,
      location,
      mode,
      venue,
      agenda,
      audience,
      organizer,
      tags,
    },
  } = await request.json();


  if (!description) return notFound();

  return (
    <section id="event">
      <div className="header">
        <h1>Event Description</h1>
        <p className="mt-2">{description}</p>
        <div className="details">
          {/* left side - Event Content */}
          <div className="content">
            <Image
              src={image}
              alt="Event Banner"
              height={600}
              width={800}
              className="banner"
            />
            <section className="flex-col-gap-2">
              <h2>Overview</h2>
              <p>{overview}</p>
            </section>

            <section className="flex-col-gap-2">
              <h2>Event Detail</h2>

              <EventDetailItem
                icon="/icons/calendar.svg"
                alt="calendar"
                label={date}
              />
              <EventDetailItem
                icon="/icons/clock.svg"
                alt="clock"
                label={time}
              />
              <EventDetailItem icon="/icons/mode.svg" alt="mode" label={mode} />
              <EventDetailItem
                icon="/icons/pin.svg"
                alt="pin"
                label={location}
              />
              <EventDetailItem
                icon="/icons/audience.svg"
                alt="audience"
                label={audience}
              />
            </section>

            <EventAgenda agendaItems={agenda} />

            <section className="flex-col-gap-2">
              <h2>About the Organizer</h2>
            <p>{organizer}</p>
            </section>

            <EventTags tags={tags}/>

          </div>

          {/* Right side - Booking content*/}
          <aside className="booking">
            <div className="signup-card">
              <h2>Book Your Spot</h2>
            
            {booking > 0 ?(
              <p className="text-sm">Join {booking} people who already have booked their spot!</p>
            ):(
              <p className="text-sm">Be the First to book your spot!</p>
            )}

            <BookEvent/>
            </div>
          </aside>
        </div>
      </div>
      <div className ="flex w-full flex-col gap 4 pt-20">
        <h2>Similar Events</h2>
        <div className="events">
          {similarEvents.length >0 && similarEvents.map((similarEvent: IEvent) =>(

            <EventCard key={similarEvent.title} {...similarEvent}/>
          ))}
        </div>

      </div>
    </section>
  );
};

export default EventDetailPage;
