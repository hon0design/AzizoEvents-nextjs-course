import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from "@/lib/constants";
import React from "react";

const Page = () => {
  return (
    <section>
      <h1>Welcome to Azizo Events</h1>
      <p>Creative challenges, Meetups, and Conferences, All in One Place</p>
      <ExploreBtn />
      <div className="mt-20 space-y-7">
        <h3>Feature Events</h3>

        <ul className="events">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
        {/*         <ul className="events">
          {[1, 2, 3, 4, 5].map((event) => (
            <li key={event}>Event {event} </li>
          ))}
        </ul> */}
      </div>
    </section>
  );
};

export default Page;
