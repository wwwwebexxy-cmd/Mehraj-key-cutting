export const BUSINESS = {
  name: 'MEHRAJ KEY CUTTING AND LOCK FIXING',
  displayName: 'Mehraj Key Cutting and Lock Fixing',
  phoneDisplay: '0543306586',
  phoneLink: 'tel:+971543306586',
  whatsappNumber: '971543306586',
  email: 'mehrajkeycutting@gmail.com',
  established: '2016',
  addressLine1: 'Al Hyle, Fujairah',
  addressLine2: 'Opposite Big Mart, G Block',
  mapsUrl: 'https://www.google.com/maps/place/25%C2%B005%2721.0%22N+56%C2%B016%2750.5%22E/@25.0891743,56.2781258,17z/data=!3m1!4b1!4m4!3m3!8m2!3d25.0891743!4d56.2807007?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
};

export const SERVICES = [
  {
    title: 'Key Cutting',
    description: 'Replacement and duplicate keys for everyday needs.',
    image: '/assets/mehraj-key-cutting.jpg',
    alt: 'A locksmith cutting a key in a workshop',
  },
  {
    title: 'Lock Fixing',
    description: 'Assessment and repair of faulty locks.',
    image: '/assets/mehraj-lock-fixing.jpg',
    alt: 'A locksmith repairing a residential door lock',
  },
  {
    title: 'Electronic Key Programming',
    description: 'Programming support for compatible vehicle keys and remotes.',
    image: '/assets/mehraj-key-programming.jpg',
    alt: 'A technician programming a vehicle key with a diagnostic device',
  },
  {
    title: 'All Keys Lost',
    description: 'Replacement key assistance when no original key is available.',
    image: '/assets/mehraj-replacement-key.jpg',
    alt: 'A locksmith preparing a replacement vehicle key',
  },
  {
    title: 'Car Lock Opening',
    description: 'Vehicle lockout assistance.',
    image: '/assets/mehraj-lockout.jpg',
    alt: 'A locksmith assisting with a locked vehicle',
  },
  {
    title: 'Spare Car Keys',
    description: 'Duplicate key options for compatible vehicles.',
    image: '/assets/mehraj-spare-keys.jpg',
    alt: 'Duplicate vehicle keys and remotes on a workbench',
  },
  {
    title: 'Remote Key Assistance',
    description: 'Enquire about faulty remote keys and replacement options.',
    image: '/assets/mehraj-remote-repair.jpg',
    alt: 'A technician inspecting the circuit board in a vehicle remote',
  },
  {
    title: 'Door Lock Replacement',
    description: 'Replacement options for damaged door locks.',
    image: '/assets/mehraj-lock-fixing.jpg',
    alt: 'A locksmith inspecting a door lock for replacement',
  },
];

export const buildWhatsAppUrl = (message) =>
  `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const serviceEnquiryMessage = (serviceName) =>
  `Hello, I would like to enquire about ${serviceName} from ${BUSINESS.displayName}. Please share more details.`;
