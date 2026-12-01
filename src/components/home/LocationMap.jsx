import React from 'react';
import SectionTitle from '../SectionTitle';
import Reveal from '../Reveal';

export default function LocationMap() {
  return (
    <Reveal as="section" variant="arch" className=" py-7 px-4 md:px-10 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <SectionTitle
          subtitle="Location"
          title="Find Us Here"
        />
      </div>

      <div className="rounded-3xl  overflow-hidden shadow-lg border border-slate-200 h-80 relative">
        {/* TODO: map points to Varkala while Footer address says Mumbai; client must confirm. */}
        <iframe
          title="Map showing the current Vicoh Hotel location pin"
          src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d7006.739660557404!2d77.08253479255086!3d28.58868005275443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sRZ11%2FD%2C%20Upper%20Ground%20Floor%20Opp.%20Palam%20Metro%20Station%20Gate%20No%203%2C%20Palam%20Dwarka%20Road%2C%20Delhi%2C%20110045!5e0!3m2!1sen!2sin!4v1796116787746!5m2!1sen!2sin"
          className="w-full h-full border-0"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </Reveal>
  );
}
