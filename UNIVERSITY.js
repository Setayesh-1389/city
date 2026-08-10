const university = {
    name: "University of Tehran",
    founded: 1934,
    type: "Public University",
    website: "https://google.com",
    email: "info@gmail.com",
    phone: "021-61111111",
  
    address: {
      country: "Iran",
      city: "Tehran",
      street: "Enghelab Street",
      postalCode: "1417614411"
    },
  
    chancellor: {
      firstName: "Ali",
      lastName: "Ahmadi",
      age: 55,
      degree: "PhD in Computer Engineering",
      experience: 28
    },
  
    faculties: [
      "Engineering",
      "Basic Sciences",
      "Medicine",
      "Law",
      "Literature",
      "Management"
    ],
  
    departments: [
      "Computer Engineering",
      "Basic Sciences",
      "Medicine",
      "Law",
      "Literature",
      "Management"
    ],
  
    students: {
      total: 25000,
      undergraduate: 15000,
      masters: 7000,
      phd: 3000
    },
  
    professors: [
      {
        name: "Dr. Rezaei",
        department: "Computer Engineering",
        course: "Programming",
        experience: 15
      },
      {
        name: "Dr. Mohammadi",
        department: "Electrical Engineering",
        course: "Electric Circuits",
        experience: 20
      }
    ],
  
    courses: [
      {
        id: "CS101",
        title: "Advanced Programming",
        units: 3,
        semester: 1
      },
      {
        id: "CS205",
        title: "Data Structures",
        units: 3,
        semester: 2
      },
      {
        id: "CS310",
        title: "Database",
        units: 3,
        semester: 3
      }
    ],
  
    facilities: [
      "Central Library",
      "Computer Lab",
      "Self-Service Dining Hall",
      "Dormitory",
      "Football Pitch",
      "Gymnasium",
      "Parking Lot"
    ],
  
    tuition: {
      undergraduate: 0,
      masters: 0,
      phd: 0,
      currency: "Toman"
    },
  
    ranking: {
      national: 1,
      asia: 75,
      world: 320
    },
  
    socialMedia: {
      instagram: "@university",
      telegram: "@university_channel",
      linkedin: "University Official"
    },
  
    isPublic: true,
  
  };
  
  
  
 
  
 
  
 
  console.log(university.address.city);
  