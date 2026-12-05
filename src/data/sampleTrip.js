// Sample data to get you started — replace with your own trip.
const sampleTrip = {
  title: 'Cape Town Getaway',
  destination: 'Cape Town, South Africa',
  days: [
    {
      date: '2027-01-10',
      title: 'Arrival & Waterfront',
      activities: [
        { time: '10:00', name: 'Land at CPT', location: 'Cape Town International Airport' },
        { time: '14:00', name: 'Check in', location: 'Hotel' },
        { time: '17:00', name: 'Sunset dinner', location: 'V&A Waterfront' },
      ],
    },
    {
      date: '2027-01-11',
      title: 'Table Mountain',
      activities: [
        { time: '08:00', name: 'Cable car up Table Mountain', location: 'Lower Cableway Station' },
        { time: '13:00', name: 'Lunch in the city', location: 'Bree Street' },
        { time: '16:00', name: 'Explore Bo-Kaap', location: 'Bo-Kaap' },
      ],
    },
    {
      date: '2027-01-12',
      title: 'Cape Peninsula',
      activities: [
        { time: '09:00', name: 'Boulders Beach penguins', location: 'Simon\'s Town' },
        { time: '12:00', name: 'Cape Point', location: 'Table Mountain National Park' },
        { time: '18:00', name: 'Drive back via Chapman\'s Peak', location: 'Chapman\'s Peak Drive' },
      ],
    },
  ],
}

export default sampleTrip
