"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Compass, Clock3 } from "lucide-react";

export default function LocationMap() {
  return (
    <section className="section location-section" id="location">
      <div className="wrap location-grid">
        <div className="location-image">
          <Image
            src="/images/location/aerial-beach.jpg"
            alt="Aerial view of the Crystal Cove coastline"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <span className="map-pin" aria-hidden="true"><MapPin size={22} /></span>
          <div className="location-image-label">
            <strong>Crystal Cove coastline</strong>
            <span>Crystal Cove, Mauritius · demo location</span>
          </div>
        </div>
        <div className="location-info">
          <div className="eyebrow">05 / FIND YOUR WAY</div>
          <h2>Somewhere<br /><em>worth finding.</em></h2>
          <p className="location-lead">A hidden coastal setting, secluded yet within reach of the island’s favourite places. The location details below are illustrative demo content.</p>
          <div className="location-details">
            <div className="location-detail">
              <MapPin size={18} aria-hidden="true" />
              <div><strong>Coastal Road, Crystal Cove</strong><span>Grand Gaube, Mauritius</span></div>
            </div>
            <div className="location-detail">
              <Clock3 size={18} aria-hidden="true" />
              <div><strong>Getting here</strong><span>Arrival guidance and transfer details can be configured for a real property.</span></div>
            </div>
          </div>
          <div className="map-coords">19°59′ S &nbsp; 57°36′ E &nbsp; / &nbsp; ILLUSTRATIVE COORDINATES</div>
          <div className="location-actions">
            <a className="btn" href="https://www.google.com/maps/search/?api=1&query=Crystal+Cove%2C+Grand+Gaube%2C+Mauritius" target="_blank" rel="noreferrer">OPEN IN MAPS <ArrowUpRight size={15} /></a>
            <Link href="/contact" className="text-link">CONTACT THE PROPERTY <Compass size={14} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
