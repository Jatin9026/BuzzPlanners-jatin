

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface CountdownViewProps {
  timeLeft: TimeLeft;
  data: WeddingData;
}

export interface VenueGalleryItem {
  thumbnail: string;
  subImages: string[];
}

export interface WeddingData {
  couple: {
      names: string;
      hashtag: string;
  };
  eventDetails: {
      date: string;
      targetDate: string;
      venueName: string;
      location: string;
      tagline: string;
  };
  images: {
      logo: string;
      profile: string;
      scheduleIcon: string;
      countdownBand: string;
      venueGallery: VenueGalleryItem[];
  };
  story: {
      title: string;
      paragraphs: string[];
      closing: string;
  };
  schedule: {
      dayTitle: string;
      events: {
          name: string;
          subtitle: string;
          time: string;
      }[];
  }[];
  lookbook: {
      title: string;
      subtitle: string;
      themes: {
          tag: string;
          event: string;
          subtitle: string;
          tips: string[];
      }[];
  };
  venue: {
      title: string;
      subtitle: string;
      name: string;
      location: string;
      googleMapsUrl: string;
      specialFeaturesTitle: string;
      features: {
          title: string;
          content: string;
      }[];
  };
  weather: {
      title: string;
      day: {
          temp: string;
          desc: string;
      };
      evening: {
          temp: string;
          desc: string;
      };
      tip: string;
  };
  countdownLabels: {
      top: string;
      bottom: string;
  };
  footer: {
      credits: string;
  };
}