$(document).on('click', '[data-toggle="lightbox"]', function(event) {
      event.preventDefault();
      $(this).ekkoLightbox();
  });

var projects = angular.module('projects', []);

projects.controller('pro', function($scope){
  $scope.currentType = undefined;
  $scope.currentYear = 'all';
  $scope.types = ['Commercial','Educational','Hospitality','Industrial','Residential','Furniture','Public Space'];

  $scope.designExperience = [
    { name: 'Sansiri Residence', type: 'Residential', year: '2018', dateLabel: '2018', galleryCaption: 'R.01', description: 'Collaborator: PAON Architects' },
    {
      name: 'Skole og Aktivitetshus i Våler, Norway',
      type: 'Educational',
      year: '2017',
      dateLabel: '2017',
      description: 'Design competition · Collaborators: Rattanapon Monmahachinda, Sangchoke Sibunruang, Sutah Schonrungroj, Xin Li',
      images: [
        { image: 'img/educational/valer-competition-01.jpg?v=crop', contain: true },
        { image: 'img/educational/valer-competition-02.jpg?v=crop', contain: true },
        { image: 'img/educational/valer-competition-03.jpg?v=crop', contain: true }
      ]
    },
    {
      name: 'Finnskogen Design Competition',
      type: 'Educational',
      year: '2017',
      dateLabel: '2017',
      description: 'Collaborator: Sangchoke Sibunruang',
      galleryCaption: 'E.02.Finnskogen Design Competition'
    },
    {
      name: 'Patom Village: Eco-agriculture Learning Centre',
      type: 'Educational',
      year: '2017',
      dateLabel: '2017',
      url: 'https://www.patom.com/',
      galleryCaption: 'E.01.ECO VILLAGE',
      description: 'Collaborators: Nithit Bunchakorn, Tharadon Teerawanitchanan, Chavisa Rotrattanadumrong, Ronnakorn Rotrattanadumrong',
      summary: 'A 2,000 sqm transformation of the Thai Village cultural centre at Sampran Riverside in Nakorn Pratom, Thailand, into an eco-living learning centre. Work included content design, conceptual design and construction documentation, as well as playground equipment, interactive stations and graphic design guidelines.'
    },
    {
      name: 'Wonder Planet Game Arcade',
      type: 'Commercial',
      year: '2016',
      dateLabel: '2016',
      url: 'https://www.facebook.com/photo/?fbid=3357509890928649&set=pcb.3357520500927588',
      galleryCaption: 'C.06.WONDER PLANET',
      description: 'Collaborator: Patcharin Kachanubal · For Twodoors Studio',
      summary: 'Preliminary design for a 1,800 sqm arcade at The Mall Korat, Thailand, based on Twodoors Studio’s Japanese Streets concept. The client’s contractor built the arcade without construction drawings or site inspections from the design team. The clients emphasized a crowded arrangement of game machines and avoiding steps in selling areas.'
    },
    {
      name: 'The Energy Permanent Exhibition at National Science Museum (preliminary design)',
      type: 'Educational',
      year: '2016',
      dateLabel: 'March 2016',
      description: 'Collaborators: Proud Interiors, Nithit Bunchakorn, Temsiri Pothipattananon, Kankanid Mitrpakdee',
      summary: 'A preliminary design to renovate the museum’s energy tunnel, including a new exterior concept and interactive exhibits.',
      images: [
        '01', '02', '03', '04', '05', '06', '07', '08', '09',
        '10', '11', '12', '13', '14', '15', '16', '17', '18'
      ].map(function(number) {
        return { image: 'img/educational/energy-' + number + '.png' };
      })
    },
    {
      name: 'Neur Koo: Beef Noodle Restaurant',
      type: 'Commercial',
      year: '2015',
      dateLabel: '2015',
      galleryCaption: 'C.03.BEEF NOODLE RESTAURANT',
      description: 'Collaborator: Dhrin Anantamongkolchai',
      summary: 'A freelance renovation in Bangkok, Thailand, creating a friendlier noodle shop in a low-ceilinged space shared with a second restaurant. The 100 sqm project included conceptual design, construction detailing and documentation, and construction inspection.'
    },
    { name: 'CAMP: Japanese Curry Restaurant', type: 'Commercial', year: '2016', dateLabel: '2016', galleryCaption: 'C.01.CAMP' },
    {
      name: 'Japanese Barbecue Restaurant',
      type: 'Commercial',
      year: '2015',
      dateLabel: '2015',
      galleryCaption: 'C.02.JAPANESE BARBECUE',
      description: 'Collaborator: Dhrin Anantamongkolchai',
      summary: 'A freelance renovation in Bangkok, Thailand, inspired by a Japanese fish market. One of the owners guided the incorporation of typical Japanese shop details. The 100 sqm project included conceptual design, construction detailing and documentation, and construction inspection.'
    },
    {
      name: 'Green Corner Organic Food Shop',
      type: 'Commercial',
      year: '2015',
      years: ['2012', '2015'],
      dateLabel: '2012 & 2015',
      galleryCaption: 'C.04',
      summary: 'Commissioned to design two shops, one in 2012 and another in 2015.'
    },
    {
      name: 'Carine, Accessories Shop',
      type: 'Commercial',
      year: '2013',
      dateLabel: '2013',
      galleryCaption: 'C.05'
    },
    {
      name: 'House of Fabric Screen Printing Machine',
      type: 'Industrial',
      year: '2010',
      dateLabel: '2010',
      description: 'Nakorn Pratom, Thailand · 450 sqm',
      summary: 'This low-cost building, which houses a fabric screen printing machine, is situated on the outskirts of Bangkok. Its orientation, natural ventilation and shading were considered to encourage a gentle breeze throughout the day while minimising glare and direct sunlight. I took care of the project from the beginning through completed construction, including conceptual design, construction detailing and documentation, and project coordination.',
      images: [
        { image: 'img/industrial/screen-printing-sketch.jpg' },
        { image: 'img/industrial/screen-printing-01.jpg' },
        { image: 'img/industrial/screen-printing-02.jpg' },
        { image: 'img/industrial/screen-printing-03.jpg' },
        { image: 'img/industrial/screen-printing-04.jpg' }
      ]
    },
    {
      name: 'Buono Ice-cream Shop',
      type: 'Commercial',
      year: '2007',
      dateLabel: '2007',
      description: 'At _ISM Interior Architecture',
      galleryCaption: 'C.07'
    },
    {
      name: 'Loft House',
      type: 'Residential',
      year: '2015',
      dateLabel: '2015',
      galleryCaption: 'R.02',
      description: 'Collaborator: Dhrin Anantamongkolchai',
      summary: 'A loft-style interior for a young couple. After an initial darker design appealed to one client, the design introduced more wood to create an atmosphere comfortable for both.'
    },
    {
      name: 'Bangkok Residence',
      type: 'Residential',
      year: '2015',
      dateLabel: '2015',
      galleryCaption: 'R.04.Bangkok Residence',
      description: 'Collaborator: Dhrin Anantamongkolchai',
      summary: 'A freelance renovation in Bangkok, Thailand, for a house being passed from parents to children. Existing furniture was refreshed and recombined alongside new elements, including a marble shrine base, a minimal lamp over an antique Chinese dining table, and grey wooden built-ins. Work included conceptual design, construction detailing and documentation, and construction inspection.'
    },
    {
      name: 'Chiang Mai Residence',
      type: 'Residential',
      year: '2016',
      dateLabel: '2016',
      galleryCaption: 'R.03.Chiang Mai Residence'
    },
    {
      name: 'Smoking Temporary Exhibition at Thai Health Promotion Foundation',
      type: 'Educational',
      year: '2015',
      dateLabel: '2015',
      description: 'Collaborator: DesignLAB',
      images: [
        '01', '02', '03', '04', '06', '09'
      ].map(function(number) {
        return { image: 'img/educational/smoking-exhibition-' + number + '.jpg', contain: true };
      })
    },
    {
      name: 'Regional Science Centres in Chiang Mai and Phrae & The Toad Museum',
      type: 'Educational',
      year: '2014',
      years: ['2012', '2013', '2014'],
      dateLabel: '2012–2014',
      description: 'Science centres · Team: National Science Museum and Pico (Thailand) PCL · Role: Design advisory',
      summary: 'The 19,000 sqm Phrae centre is planned to combine exhibitions, learning facilities and outdoor attractions, providing scientific knowledge about farming in Northern Thailand to help raise farmers’ incomes. The 64,000 sqm Chiang Mai centre presents Lanna science and technology as a theme park with eight museums, outdoor attractions and entertainment facilities. I served on procurement committees for medium-scale exhibitions and as committee secretary for large-scale projects, and assisted directors with exhibition and architectural design decisions for science exhibitions and museums across Thailand.',
      images: [
        { image: 'img/educational/regional-science-centres.png', contain: true, text: 'Images: NSM and Pico Thailand' },
        { image: 'img/educational/toad-museum.jpg', contain: true, text: 'Image: LIFESTER' }
      ]
    },
    {
      name: 'Natural History Museum in Chiangmai',
      type: 'Educational',
      year: '2014',
      dateLabel: '2014',
      description: 'At National Science Museum',
      summary: 'Conceptual design for a 4,000 sqm, two-storey museum at Maejo University in Chiang Mai, Thailand. The proposal reinterpreted traditional vernacular roofs and was approved by the university committee.',
      images: [
        { image: 'img/educational/natural-history-museum-concept.jpg', contain: true },
        { image: 'img/educational/natural-history-museum-proposal.jpg', contain: true }
      ]
    },
    {
      name: 'Sahapat Alternative Energy Learning Centre',
      type: 'Educational',
      year: '2013',
      years: ['2012', '2013'],
      dateLabel: '2012–2013',
      description: 'At National Science Museum',
      summary: 'Conceptual design for a 1,000 sqm permanent exhibition in Rachaburi, Thailand. A two-storey office building and garden were to be transformed into a community science centre exploring sustainable living and green industry through interactive media and games, powered by solar cells.',
      images: [
        { image: 'img/educational/sahapat-energy-00-03.jpg' },
        { image: 'img/educational/sahapat-energy-00-02.jpg' },
        { image: 'img/educational/sahapat-energy-03-01.jpg', contain: true },
        { image: 'img/educational/sahapat-energy-05-01.jpg' },
        { image: 'img/educational/sahapat-energy-04-02.jpg' },
        { image: 'img/educational/sahapat-energy-04-01.jpg' }
      ]
    },
    {
      name: 'National Science Museum: Temporary and Travelling Exhibitions',
      type: 'Educational',
      year: '2014',
      years: ['2012', '2013', '2014'],
      dateLabel: '2012–2014',
      description: 'At National Science Museum',
      summary: 'Conceptual and layout design for around 50 small exhibitions across Thailand, including Science Train, Biodiversity Centre, Mathematics, Biotechnology, Salt & Rice, Trace Fossils, Taxidermy and Antarctic exhibitions. Working to short deadlines, I made quick sketches for exhibits, cases and layouts, which NSM construction staff or contractors then built.',
      images: [
        { image: 'img/educational/nsm-digital-art-layout.webp', contain: true },
        { image: 'img/educational/nsm-cites-layout.webp', contain: true },
        { image: 'img/educational/nsm-plan-2013-ground-floor.webp', contain: true },
        { image: 'img/educational/nsm-water-forum-trees.webp', contain: true },
        { image: 'img/educational/nsm-water-forum-plan.webp', contain: true },
        { image: 'img/educational/nsm-exhibition-plan.webp', contain: true },
        { image: 'img/educational/nsm-plan-2013-upper-floor.webp', contain: true },
        { image: 'img/educational/nsm-saha-layout.webp', contain: true },
        { image: 'img/educational/nsm-exhibition-sketch.webp', contain: true },
        { image: 'img/educational/nsm-exhibition-perspective.webp', contain: true },
        { image: 'img/educational/nsm-educa-plan.webp', contain: true },
        { image: 'img/educational/nsm-eye-of-the-sky-plan.webp', contain: true },
        { image: 'img/educational/nsm-eyes-furniture-plan.webp', contain: true },
        { image: 'img/educational/nsm-cites-exhibit-sketch.webp', contain: true },
        { image: 'img/educational/nsm-fossil-exhibition-sketch.webp', contain: true },
        { image: 'img/educational/nsm-phatthalung-plan.webp', contain: true },
        { image: 'img/educational/nsm-bangrak-plan.webp', contain: true }
      ]
    },
    {
      name: 'Nanotechnology Exhibition',
      type: 'Educational',
      year: '2012',
      dateLabel: '2012',
      description: 'Permanent exhibition · Pathum Thani, Thailand · 250 sqm · Team: National Science Museum and Tonkid Design Co., Ltd. · Role: Design advisory',
      summary: 'Visitors journey from the ordinary world into the nanoscale and back again. The exhibition explores five messages: nanotechnology is all around us; nanoscale matter is too small to see with the naked eye and requires specialised research tools; its properties can change with size; nanoscience and nanotechnology enable countless innovations; and nanotechnology brings both benefits and drawbacks.',
      images: [
        { image: 'img/educational/nanotechnology-zoning.jpg', contain: true, text: 'Zoning sketch' },
        { image: 'img/educational/nanotechnology-exhibit-plan.jpg', contain: true, text: 'Exhibit plan' },
        { image: 'img/educational/nanotechnology-lighting-plan.jpg', contain: true, text: 'Lighting plan' },
        { image: 'img/educational/nanotechnology-overlay-plan.jpg', contain: true, text: 'Exhibit and lighting overlay' },
        { image: 'img/educational/nanotechnology-perspectives.png', contain: true, text: 'Perspectives: Tonkid Design Co., Ltd.' },
        { image: 'img/educational/nanotechnology-exhibition.jpg', text: 'Image: NSM' }
      ]
    },
    {
      name: 'The World at Home',
      type: 'Educational',
      year: '2011',
      dateLabel: '2011',
      description: 'Collaborators: University College London, The Geffrye Museum of the Home',
      summary: 'An exhibition project developed as part of UCL’s Museum and Site Interpretation course, including poster mock-ups and exhibition content.',
      images: [
        { image: 'img/educational/world-at-home-mockup-01.jpg', text: 'Poster mock-up' },
        { image: 'img/educational/world-at-home-mockup-02.jpg', text: 'Poster mock-up' },
        { image: 'img/educational/world-at-home-fireplace.jpg', text: 'Source: The Geffrye Museum of the Home' },
        { image: 'img/educational/world-at-home-team.jpg', text: 'Source: The Geffrye Museum of the Home' }
      ]
    },
    {
      name: 'Eye of the Sky Temporary Exhibition',
      type: 'Educational',
      year: '2012',
      dateLabel: '2012',
      description: 'Collaborators: National Science Museum, German Federal Ministry of Education and Research, German Academic Exchange Service',
      imageCredit: 'Images: Thairath and Manager Online',
      images: [
        { image: 'img/educational/eye-of-the-sky-sketch.jpg' },
        { image: 'img/educational/eye-of-the-sky-plan.jpg' },
        { image: 'img/educational/eye-of-the-sky-01.webp' },
        { image: 'img/educational/eye-of-the-sky-02.webp' },
        { image: 'img/educational/eye-of-the-sky-03.jpg' },
        { image: 'img/educational/eye-of-the-sky-04.jpg' }
      ]
    },
    {
      name: 'Turtle Exhibition',
      type: 'Educational',
      year: '2012',
      dateLabel: '2012',
      description: 'Collaborator: National Science Museum',
      imageCredit: 'Images: Amon Phunsawat and Manager Online',
      images: [
        { image: 'img/educational/turtle-a01.png' },
        { image: 'img/educational/turtle-a02.png' },
        { image: 'img/educational/turtle-t01.jpg' },
        { image: 'img/educational/turtle-t02.jpg' },
        { image: 'img/educational/turtle-t03.jpg' },
        { image: 'img/educational/turtle-t04.png' }
      ]
    },
    {
      name: 'Marie Curie Temporary Exhibition',
      type: 'Educational',
      year: '2012',
      dateLabel: '2012',
      description: 'Collaborators: National Science Museum, Embassy of Poland in Thailand',
      images: [{ image: 'img/educational/marie-curie-exhibition.png', text: 'Image: Manager Online newspaper' }]
    },
    {
      name: 'National Music Centre (Calgary, Canada)',
      type: 'Educational',
      year: '2012',
      years: ['2011', '2012'],
      dateLabel: '2011–2012',
      url: 'https://haleysharpe.com',
      description: 'At Haley Sharpe Design',
      summary: 'Exhibition ideas developed during a design internship.'
    },
    {
      name: 'St Fagans National History Museum (Cardiff, UK)',
      type: 'Educational',
      year: '2012',
      years: ['2011', '2012'],
      dateLabel: '2011–2012',
      url: 'https://haleysharpe.com',
      description: 'At Haley Sharpe Design',
      summary: 'Furniture drawings produced during a design internship.'
    },
    {
      name: 'Lešic Dimitri Palace (Korcula, Croatia)',
      type: 'Hospitality',
      year: '2009',
      dateLabel: '2009',
      url: 'https://www.ldpalace.com',
      description: 'At _ISM Interior Architecture · Korcula Island, Croatia · 600 sqm · Conceptual design and construction detailing',
      summary: 'Inspired by Marco Polo’s journey, the rooms represent Venice, India, China, Arabia and Ceylon. Crafted wood, iron and stone are woven into the interiors to reflect the character of each place. I produced furniture drawings with senior designers, learning about material properties, furniture construction techniques, proportions and traditional styles.',
      galleryCaption: 'H.01'
    },
    {
      name: 'Sri Panwa Luxury Hotel & Resort',
      type: 'Hospitality',
      year: '2009',
      years: ['2007', '2008', '2009'],
      dateLabel: '2007–2009',
      url: 'https://www.sripanwa.com',
      description: 'At _ISM Interior Architecture · Phuket Island, Thailand · 40 acres · Conceptual design and construction detailing · Team: Attayut Piravinich, Krit Visaijorn, Sorasak Boriboon and Chayanon Sowanna',
      summary: 'Situated on Cape Panwa, Sri Panwa offers villas and hotel rooms with private infinity pools, as well as leasehold residences. Local materials and decorative elements were reinterpreted in a contemporary luxury setting, with traditional Thai craftsmanship applied carefully throughout. Under the supervision of senior designers, I prepared visual presentations, selected materials and produced a few technical drawings for the pool villas. I also interpreted local art and crafts to create contemporary interior elements.',
      galleryCaption: 'H.02'
    },
    {
      name: 'The Last Pavillion',
      type: 'Residential',
      year: '2008',
      dateLabel: '2008',
      description: 'Collaborator: Alina Nasomyont',
      summary: 'Honorable mention in the “Can I change the world?” design competition by LPN Development PCL. Bangkok, Thailand · 10,000 sqm. Expanded families and structures, natural ventilation, trees and edible walls.',
      images: [
        { image: 'img/residential/last-pavillion-04.png' },
        { image: 'img/residential/last-pavillion-01.png' },
        { image: 'img/residential/last-pavillion-02.png' },
        { image: 'img/residential/last-pavillion-03.png' },
        { image: 'img/residential/last-pavillion-05.png' }
      ]
    },
    {
      name: 'The Others: Because of Changes, the Balance Remains',
      type: 'Public Space',
      year: '2009',
      dateLabel: '2009',
      description: 'Collaborator: Sutah Schonrungroj · ASA International Architectural Competition · Thailand · 1,000 sqm',
      summary: 'There are two similarities between the place and the voice. First, we create them. Second, they need spaces. One occurs for another. A person stands. Another one speaks. Another one listens. Someone is absent. Appearing and disappearing. Ups and downs. Equilibrium – because of changes, the balance remains.',
      images: [{ image: 'img/public-space/the-others.png', contain: true }]
    },
    {
      name: 'Jan’s Residence',
      type: 'Residential',
      year: '2010',
      dateLabel: '2010',
      summary: 'Conceptual design.',
      images: [
        '01', '02', '03', '06', '07', '08a', '10'
      ].map(function(number) {
        return { image: 'img/residential/jan-' + number + '.jpg', contain: true };
      })
    },
    {
      name: 'Nimmanaradi Vacation Residence',
      type: 'Residential',
      year: '2009',
      years: ['2007', '2008', '2009'],
      dateLabel: '2007–2009',
      description: 'At _ISM Interior Architecture · Thailand · 50,000 sqm · Conceptual design',
      summary: 'This mixed-use development comprises freehold semi-detached houses, swimming pools, gyms and a spa. The houses are arranged along canals, and the building walls are plastered with local clay.',
      images: [
        { image: 'img/residential/nimmanaradi-vacation-residence.png', contain: true }
      ]
    },
    {
      name: 'River Mansion Service Apartment',
      type: 'Residential',
      year: '2009',
      years: ['2007', '2008', '2009'],
      dateLabel: '2007–2009',
      description: 'At _ISM Interior Architecture',
      images: [
        { image: 'img/residential/river-mansion-living-dining.jpg', contain: true },
        { image: 'img/residential/river-mansion-view-02.jpg', contain: true },
        { image: 'img/residential/river-mansion-bedroom-02.jpg', contain: true },
        { image: 'img/residential/river-mansion-master-bathroom.jpg', contain: true },
        { image: 'img/residential/river-mansion-master-bedroom.jpg', contain: true }
      ]
    },
    {
      name: 'Issara@42 Service Apartment',
      type: 'Residential',
      year: '2009',
      years: ['2007', '2008', '2009'],
      dateLabel: '2007–2009',
      description: 'At _ISM Interior Architecture',
      images: [
        '0361', '0425',
        '0365', '0366', '0367', '0396'
      ].map(function(number) {
        return { image: 'img/residential/issara-42-P103' + number + '.jpg', contain: true };
      })
    },
    {
      name: 'Madison Residence',
      type: 'Residential',
      year: '2009',
      years: ['2007', '2008', '2009'],
      dateLabel: '2007–2009',
      description: 'At _ISM Interior Architecture',
      summary: 'This apartment in central Bangkok was prepared for the foreign business guests of a real estate company. Sliding panels allow it to transform from one bedroom to two, while adjustable shutter walls and fabrics of different thicknesses support air circulation and the needs of each space. Muted colours create a contemporary urban atmosphere. My work extended from conceptual design through construction drawings and construction inspection.',
      images: [
        { image: 'img/residential/madison-floor-plan.png', contain: true },
        { image: 'img/residential/madison-living-bedroom.png', contain: true },
        { image: 'img/residential/madison-L1050289.jpg', contain: true },
        { image: 'img/residential/madison-L1050285.jpg', contain: true },
        { image: 'img/residential/madison-P1020223.jpg', contain: true },
        { image: 'img/residential/madison-L1050303.jpg', contain: true },
        { image: 'img/residential/madison-dining-area.png', contain: true },
        { image: 'img/residential/madison-L1050291.jpg', contain: true }
      ]
    },
    {
      name: 'Assakul’s Residence',
      type: 'Residential',
      year: '2008',
      dateLabel: '2008',
      description: 'At _ISM Interior Architecture Workshop',
      summary: 'Designed for the extended Assakul family, the residence was developed around each family member’s functional needs and style. I prepared preliminary design illustrations and a few technical drawings. The perspectives were hand drawn and painted in Photoshop, while elevations were produced in AutoCAD.',
      images: [
        { image: 'img/residential/assakul-perspective-01.jpg', contain: true },
        { image: 'img/residential/assakul-perspective-02.jpg', contain: true },
        { image: 'img/residential/assakul-living.jpg', contain: true },
        { image: 'img/residential/assakul-powder-room.jpg', contain: true },
        { image: 'img/residential/assakul-bedroom.jpg', contain: true }
      ]
    },
    {
      name: 'Suthidej’s Residence',
      type: 'Residential',
      year: '2006',
      dateLabel: '2006',
      description: 'At _ISM Interior Architecture',
      images: [{ image: 'img/residential/suthidej-residence-elevation.jpg', contain: true }]
    }
  ];

  function groupProjects(items) {
    var groups = {};

    items.forEach(function(project) {
      if (!groups[project.caption]) {
        groups[project.caption] = {
          caption: project.caption,
          name: project.caption.replace(/^[A-Z]\.\d+(?:\.|$)/, ''),
          type: project.type,
          items: []
        };
      }

      groups[project.caption].items.push(project);
    });

    return Object.keys(groups).map(function(key) {
      return groups[key];
    });
  }

  $scope.projects = [
    {
      image: 'img/commercial/img06b.png',
      caption: 'C.01.CAMP',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/img07b.png',
      caption: 'C.01.CAMP',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/img08b.png',
      caption: 'C.02.JAPANESE BARBECUE',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/img09b.png',
      caption: 'C.02.JAPANESE BARBECUE',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/img24b.png',
      caption: 'C.03.BEEF NOODLE RESTAURANT',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/img25b.png',
      caption: 'C.03.BEEF NOODLE RESTAURANT',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/img26b.png',
      caption: 'C.04',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/img28b.png',
      caption: 'C.04',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/green-corner-01.jpg',
      caption: 'C.04',
      type: 'Commercial',
      contain: true,
      text: '2012'
    },
    {
      image: 'img/commercial/carine-01.jpg',
      caption: 'C.05',
      type: 'Commercial',
      contain: true
    },
    {
      image: 'img/commercial/carine-02.jpg',
      caption: 'C.05',
      type: 'Commercial',
      contain: true
    },
    {
      image: 'img/commercial/img29b.png',
      caption: 'C.05',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/wonder-planet-layout-02.jpg',
      caption: 'C.06.WONDER PLANET',
      type: 'Commercial',
      contain: true,
      text: 'Layout study'
    },
    {
      image: 'img/commercial/wonder-planet-layout-01.jpg',
      caption: 'C.06.WONDER PLANET',
      type: 'Commercial',
      contain: true,
      text: 'Layout study'
    },
    {
      image: 'img/commercial/img30b.png',
      caption: 'C.06.WONDER PLANET',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/img32b.png',
      caption: 'C.06.WONDER PLANET',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/img33b.png',
      caption: 'C.06.WONDER PLANET',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/img34b.png',
      caption: 'C.06.WONDER PLANET',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/wonder-planet-chillpainai.jpg',
      caption: 'C.06.WONDER PLANET',
      type: 'Commercial',
      contain: true,
      text: 'Image: Chillpainai'
    },
    {
      image: 'img/commercial/wonder-planet-site-01.jpg',
      caption: 'C.06.WONDER PLANET',
      type: 'Commercial',
      contain: true
    },
    {
      image: 'img/commercial/wonder-planet-site-02.jpg',
      caption: 'C.06.WONDER PLANET',
      type: 'Commercial',
      contain: true
    },
    {
      image: 'img/commercial/img31b.png',
      caption: 'C.06.WONDER PLANET',
      type: 'Commercial',
      text: ''
    },
    {
      image: 'img/commercial/img35b.png',
      caption: 'C.07',
      type: 'Commercial',
	    text: ''
    },
    {
      image: 'img/commercial/ice-cream-shop.jpg',
      caption: 'C.07',
      type: 'Commercial',
      text: ''
    },
    {
      image: 'img/educational/img45b.png',
      caption: 'E.01.ECO VILLAGE',
      type: 'Educational',
	    text: ''
    } ,
    {
      image: 'img/educational/img46b.png',
      caption: 'E.01.ECO VILLAGE',
      type: 'Educational',
	    text: ''
    },
    {
      image: 'img/educational/img47b.png',
      caption: 'E.01.ECO VILLAGE',
      type: 'Educational',
	  text: ''
    } ,
    {
      image: 'img/educational/img48b.png',
      caption: 'E.01.ECO VILLAGE',
      type: 'Educational',
	    text: ''
    } ,
    {
      image: 'img/educational/img49b.png',
      caption: 'E.01.ECO VILLAGE',
      type: 'Educational',
	    text: ''
    } ,
    {
      image: 'img/educational/img50b.png',
      caption: 'E.01.ECO VILLAGE',
      type: 'Educational',
	    text: ''
    } ,
    {
      image: 'img/educational/img51b.png',
      caption: 'E.01.ECO VILLAGE',
      type: 'Educational',
	    text: ''
    } ,
    {
      image: 'img/educational/img52b.png',
      caption: 'E.01.ECO VILLAGE',
      type: 'Educational',
	    text: ''
    } ,
    {
      image: 'img/educational/img54b.png',
      caption: 'E.01.ECO VILLAGE',
      type: 'Educational',
	    text: ''
    } ,
    {
      image: 'img/educational/patom-learning-tools.png',
      caption: 'E.01.ECO VILLAGE',
      type: 'Educational',
      contain: true,
      text: 'Learning tools and interactive stations'
    },
    {
      image: 'img/educational/patom-graphic-guidelines.png',
      caption: 'E.01.ECO VILLAGE',
      type: 'Educational',
      contain: true,
      text: 'Graphic design guidelines'
    },
    {
      image: 'img/educational/patom-material-selection.jpg',
      caption: 'E.01.ECO VILLAGE',
      type: 'Educational',
      contain: true,
      text: 'Material selection'
    },
    {
      image: 'img/educational/img55b.png',
      caption: 'E.02.Finnskogen Design Competition',
      type: 'Educational',
	    text: ''
    } ,
    {
      image: 'img/educational/img56b.png',
      caption: 'E.02.Finnskogen Design Competition',
      type: 'Educational',
	    text: ''
    } ,
    {
      image: 'img/educational/img57b.png',
      caption: 'E.02.Finnskogen Design Competition',
      type: 'Educational',
	    text: ''
    },
    {
      image: 'img/educational/img58b.png',
      caption: 'E.02.Finnskogen Design Competition',
      type: 'Educational',
	    text: ''
    },
    {
      image: 'img/educational/img59b.png',
      caption: 'E.02.Finnskogen Design Competition',
      type: 'Educational',
	    text: ''
    },
    {
      image: 'img/hospitality/img36b.jpg',
      caption: 'H.01',
      type: 'Hospitality',
	    text: ''
    },
    {
      image: 'img/hospitality/img37b.png',
      caption: 'H.01',
      type: 'Hospitality',
	    text: ''
    },
    {
      image: 'img/hospitality/img38b.png',
      caption: 'H.01',
      type: 'Hospitality',
	    text: ''
    },
    {
      image: 'img/hospitality/img39b.png',
      caption: 'H.01',
      type: 'Hospitality',
	    text: ''
    },
    {
      image: 'img/hospitality/img40b.png',
      caption: 'H.01',
      type: 'Hospitality',
	    text: ''
    },
    {
      image: 'img/hospitality/sri-panwa-section.jpg',
      caption: 'H.02',
      type: 'Hospitality',
      contain: true
    },
    {
      image: 'img/hospitality/sri-panwa-night-section.jpg',
      caption: 'H.02',
      type: 'Hospitality',
      contain: true
    },
    {
      image: 'img/hospitality/img42b.png',
      caption: 'H.02',
      type: 'Hospitality',
	    text: ''
    },
    {
      image: 'img/hospitality/sri-panwa-veranda.jpg',
      caption: 'H.02',
      type: 'Hospitality',
      contain: true
    },
    {
      image: 'img/hospitality/sri-panwa-living-room.jpg',
      caption: 'H.02',
      type: 'Hospitality',
      contain: true
    },
    {
      image: 'img/hospitality/img43b.png',
      caption: 'H.02',
      type: 'Hospitality',
	    text: ''
    },
    {
      image: 'img/hospitality/img44b.png',
      caption: 'H.02',
      type: 'Hospitality',
	    text: ''
    },
    {
      image: 'img/residential/img01b.png',
      caption: 'R.01',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img02b.png',
      caption: 'R.01',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img03b.png',
      caption: 'R.01',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img04b.png',
      caption: 'R.01',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img05b.png',
      caption: 'R.01',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img10b.png',
      caption: 'R.01',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img11b.png',
      caption: 'R.01',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img12b.jpg',
      caption: 'R.02',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/loft-house-dining-kitchen.jpg',
      caption: 'R.02',
      type: 'Residential',
      contain: true,
	    text: ''
    },
    {
      image: 'img/residential/img14b.jpg',
      caption: 'R.02',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img15b.png',
      caption: 'R.03.Chiang Mai Residence',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img16b.png',
      caption: 'R.03.Chiang Mai Residence',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img17b.png',
      caption: 'R.03.Chiang Mai Residence',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img18b.png',
      caption: 'R.03.Chiang Mai Residence',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img19b.png',
      caption: 'R.03.Chiang Mai Residence',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img20b.png',
      caption: 'R.04.Bangkok Residence',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img21b.png',
      caption: 'R.04.Bangkok Residence',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img22b.png',
      caption: 'R.04.Bangkok Residence',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/img23b.png',
      caption: 'R.04.Bangkok Residence',
      type: 'Residential',
	    text: ''
    },
    {
      image: 'img/residential/bangkok-residence-library.jpg',
      caption: 'R.04.Bangkok Residence',
      type: 'Residential',
      contain: true
    }
  ];

  $scope.projectGroups = groupProjects($scope.projects);

  $scope.designExperience.forEach(function(experience) {
    if (!experience.year) experience.year = 'TBD';
    if (experience.galleryCaption) {
      $scope.projectGroups = $scope.projectGroups.filter(function(group) {
        if (group.caption !== experience.galleryCaption) return true;
        experience.images = group.items;
        return false;
      });
    }
  });

  function updateVisibleDesignExperience() {
    $scope.visibleDesignExperience = $scope.designExperience.filter(function(experience) {
      var categoryMatch = $scope.currentType === undefined || experience.type === $scope.currentType;
      var yearMatch = $scope.currentYear === 'all' || experience.year === $scope.currentYear ||
        (experience.years && experience.years.indexOf($scope.currentYear) !== -1);
      return categoryMatch && yearMatch;
    });
  }

  $scope.$watch('currentType', updateVisibleDesignExperience);
  $scope.$watch('currentYear', updateVisibleDesignExperience);
  updateVisibleDesignExperience();
});

angular.element(function() {
    angular.bootstrap(document.getElementById("app2"), ['projects']);
});