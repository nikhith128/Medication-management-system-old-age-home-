/* FixIt — Central Data Store & Seed Data (classic script, localStorage only) */
(function () {
  var STORAGE_KEY = 'fixit_db_v1';
  var SESSION_KEY = 'fixit_session_v1';
  var memoryStore = {};

  function safeRead(key) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return memoryStore[key] ? JSON.parse(memoryStore[key]) : null;
    }
  }

  function safeWrite(key, value) {
    var json = JSON.stringify(value);
    memoryStore[key] = json;
    try {
      window.localStorage.setItem(key, json);
    } catch (e) {
      // Fallback to in-memory store when storage is restricted
    }
  }

  function safeRemove(key) {
    delete memoryStore[key];
    try {
      window.localStorage.removeItem(key);
    } catch (e) {
      // Ignore storage errors
    }
  }

  var BENGALURU_AREAS = [
    'Indiranagar',
    'Koramangala',
    'HSR Layout',
    'Jayanagar',
    'Whitefield',
    'Malleswaram',
    'JP Nagar',
    'BTM Layout'
  ];

  // Seed initial demo dataset: 6 categories, 12 approved providers (+1 pending), demo users, bookings, reviews
  function createSeedDb() {
    return {
      categories: [
        {
          id: 'cat_electrician',
          name: 'Electrician',
          slug: 'electrician',
          basePrice: 299,
          image: 'nikhith/img/service_electrician.jpg',
          description: 'Switchboards, MCB trips, ceiling fans, inverter wiring and light fixtures.'
        },
        {
          id: 'cat_plumber',
          name: 'Plumber',
          slug: 'plumber',
          basePrice: 249,
          image: 'nikhith/img/service_plumber.jpg',
          description: 'Tap leaks, sink traps, bathroom fittings, motor lines and blocked drains.'
        },
        {
          id: 'cat_ac',
          name: 'AC Repair',
          slug: 'ac-repair',
          basePrice: 499,
          image: 'nikhith/img/service_ac.jpg',
          description: 'Split and window AC servicing, jet wash, cooling check and gas refill.'
        },
        {
          id: 'cat_carpenter',
          name: 'Carpenter',
          slug: 'carpenter',
          basePrice: 349,
          image: 'nikhith/img/service_carpenter.jpg',
          description: 'Door hinges, locks, wardrobe tracks, shelves and furniture assembly.'
        },
        {
          id: 'cat_painter',
          name: 'Painter',
          slug: 'painter',
          basePrice: 599,
          image: 'nikhith/img/service_painter.jpg',
          description: 'Room touch-ups, damp-proof primer, putty repair and interior painting.'
        },
        {
          id: 'cat_appliance',
          name: 'Appliance Repair',
          slug: 'appliance-repair',
          basePrice: 349,
          image: 'nikhith/img/service_appliance.jpg',
          description: 'Washing machines, refrigerators, microwaves, chimneys and geysers.'
        }
      ],
      providers: [
        {
          id: 'pro_1',
          userId: 'usr_pro_1',
          name: 'Kiran Shetty',
          category: 'Electrician',
          area: 'Indiranagar',
          distanceKm: 2.4,
          badge: 'Verified',
          price: 299,
          experience: 8,
          rating: 4.9,
          reviewCount: 218,
          available: true,
          approved: true,
          workingHours: '8:00 AM – 8:00 PM',
          skills: ['MCB & DB Box', 'Inverter Setup', 'Ceiling Fans', 'Concealed Wiring'],
          bio: 'Licensed Bengaluru electrician handling residential fault-finding, earthing checks and inverter installations across Indiranagar and Domlur.',
          photo: 'nikhith/img/pro_1.jpg'
        },
        {
          id: 'pro_2',
          userId: 'usr_pro_2',
          name: 'Rajesh Nair',
          category: 'Plumber',
          area: 'Koramangala',
          distanceKm: 1.8,
          badge: 'Emergency',
          price: 249,
          experience: 7,
          rating: 4.8,
          reviewCount: 194,
          available: true,
          approved: true,
          workingHours: '7:30 AM – 9:00 PM',
          skills: ['Pipe Leakage', 'Mixer Taps', 'Flush Tanks', 'Overhead Tank'],
          bio: 'Fast-response plumber specialising in concealed leak detection, Jaguar/Hindware fittings and kitchen drain clearing.',
          photo: 'nikhith/img/pro_2.jpg'
        },
        {
          id: 'pro_3',
          userId: 'usr_pro_3',
          name: 'Ananya Rao',
          category: 'AC Repair',
          area: 'HSR Layout',
          distanceKm: 3.1,
          badge: 'Master pro',
          price: 499,
          experience: 6,
          rating: 5.0,
          reviewCount: 164,
          available: true,
          approved: true,
          workingHours: '9:00 AM – 7:30 PM',
          skills: ['Split AC Jet Wash', 'PCB Diagnosis', 'Gas Refill', 'Uninstallation'],
          bio: 'Certified HVAC technician experienced with inverter split units, low-cooling troubleshooting and seasonal foam servicing.',
          photo: 'nikhith/img/pro_3.jpg'
        },
        {
          id: 'pro_4',
          userId: 'usr_pro_4',
          name: 'Arjun Gowda',
          category: 'Carpenter',
          area: 'Jayanagar',
          distanceKm: 4.5,
          badge: 'Craftsman',
          price: 349,
          experience: 9,
          rating: 4.9,
          reviewCount: 142,
          available: true,
          approved: true,
          workingHours: '9:00 AM – 7:00 PM',
          skills: ['Door Alignment', 'Mortise Locks', 'Drawer Channels', 'Teak Polishing'],
          bio: 'Second-generation carpenter in South Bengaluru for precision door planing, modular kitchen hinges and custom shelving.',
          photo: 'nikhith/img/pro_4.jpg'
        },
        {
          id: 'pro_5',
          userId: 'usr_pro_5',
          name: 'Meera Krishnan',
          category: 'Painter',
          area: 'Malleswaram',
          distanceKm: 3.7,
          badge: 'Verified',
          price: 599,
          experience: 5,
          rating: 4.8,
          reviewCount: 98,
          available: true,
          approved: true,
          workingHours: '8:30 AM – 6:30 PM',
          skills: ['Accent Walls', 'Damp Proofing', 'Putty & Primer', 'Wood Enamel'],
          bio: 'Clean, dust-minimised interior painting and monsoon dampness repair for apartments and independent homes.',
          photo: 'nikhith/img/pro_5.jpg'
        },
        {
          id: 'pro_6',
          userId: 'usr_pro_6',
          name: 'Vikram Deshmukh',
          category: 'Appliance Repair',
          area: 'Whitefield',
          distanceKm: 5.2,
          badge: 'Verified',
          price: 349,
          experience: 6,
          rating: 4.7,
          reviewCount: 112,
          available: true,
          approved: true,
          workingHours: '9:00 AM – 8:00 PM',
          skills: ['Front-Load Washers', 'Double-Door Fridges', 'RO Purifiers', 'Geysers'],
          bio: 'Multi-brand appliance technician covering Whitefield and Marathahalli with genuine spare parts.',
          photo: 'nikhith/img/pro_6.jpg'
        },
        {
          id: 'pro_7',
          userId: 'usr_pro_7',
          name: 'Suresh Babu',
          category: 'Electrician',
          area: 'JP Nagar',
          distanceKm: 2.9,
          badge: 'Senior pro',
          price: 349,
          experience: 12,
          rating: 4.9,
          reviewCount: 205,
          available: true,
          approved: true,
          workingHours: '8:00 AM – 8:30 PM',
          skills: ['3-Phase Panels', 'EV Charger Point', 'Geyser Wiring', 'Short Circuits'],
          bio: 'Senior electrical contractor with 12 years of residential troubleshooting across JP Nagar and BTM.',
          photo: 'nikhith/img/pro_7.jpg'
        },
        {
          id: 'pro_8',
          userId: 'usr_pro_8',
          name: 'Deepa Kulkarni',
          category: 'Plumber',
          area: 'Indiranagar',
          distanceKm: 2.1,
          badge: 'Verified',
          price: 299,
          experience: 6,
          rating: 4.8,
          reviewCount: 87,
          available: true,
          approved: true,
          workingHours: '8:30 AM – 7:30 PM',
          skills: ['Bathroom Remodel', 'Shower Diverters', 'Washbasin Traps', 'Water Pressure'],
          bio: 'Detail-focused plumber for modern bathroom fixtures, concealed cistern repairs and pressure pump tuning.',
          photo: 'nikhith/img/pro_8.jpg'
        },
        {
          id: 'pro_9',
          userId: 'usr_pro_9',
          name: 'Karthik Hegde',
          category: 'AC Repair',
          area: 'Koramangala',
          distanceKm: 2.6,
          badge: 'Verified',
          price: 449,
          experience: 4,
          rating: 4.7,
          reviewCount: 76,
          available: true,
          approved: true,
          workingHours: '9:30 AM – 8:00 PM',
          skills: ['Foam Jet Service', 'Drain Pipe Flush', 'Capacitor Swap', 'Thermostat'],
          bio: 'Prompt AC servicing and water-leakage resolution for Koramangala and HSR homes.',
          photo: 'nikhith/img/pro_9.jpg'
        },
        {
          id: 'pro_10',
          userId: 'usr_pro_10',
          name: 'Ramesh Acharya',
          category: 'Carpenter',
          area: 'BTM Layout',
          distanceKm: 3.4,
          badge: 'Master pro',
          price: 399,
          experience: 14,
          rating: 4.9,
          reviewCount: 156,
          available: true,
          approved: true,
          workingHours: '8:00 AM – 7:00 PM',
          skills: ['Wardrobe Sliding', 'Bed Frame Repair', 'Mesh Doors', 'Cabinet Hinges'],
          bio: '14 years of residential carpentry in Bengaluru, known for clean joinery and sturdy hardware fixes.',
          photo: 'nikhith/img/pro_10.jpg'
        },
        {
          id: 'pro_11',
          userId: 'usr_pro_11',
          name: 'Manoj Verma',
          category: 'Painter',
          area: 'HSR Layout',
          distanceKm: 3.8,
          badge: 'Verified',
          price: 549,
          experience: 7,
          rating: 4.6,
          reviewCount: 64,
          available: false,
          approved: true,
          workingHours: '9:00 AM – 6:00 PM',
          skills: ['Rental Repainting', 'Balcony Grills', 'Wall Putty', 'Texture Coats'],
          bio: 'Quick move-out touch-ups and full apartment repaints with low-VOC paints.',
          photo: 'nikhith/img/pro_11.jpg'
        },
        {
          id: 'pro_12',
          userId: 'usr_pro_12',
          name: 'Priya Menon',
          category: 'Appliance Repair',
          area: 'Jayanagar',
          distanceKm: 2.2,
          badge: 'Verified',
          price: 399,
          experience: 8,
          rating: 4.9,
          reviewCount: 131,
          available: true,
          approved: true,
          workingHours: '9:00 AM – 7:30 PM',
          skills: ['Microwave Magnetron', 'Induction Cooktop', 'Dryer Drum', 'Chimney Motor'],
          bio: 'Kitchen and laundry appliance specialist serving Jayanagar, Basavanagudi and JP Nagar.',
          photo: 'nikhith/img/pro_12.jpg'
        },
        {
          id: 'pro_13',
          userId: 'usr_pro_pending',
          name: 'Rohan Joshi',
          category: 'Electrician',
          area: 'Whitefield',
          distanceKm: 4.9,
          badge: 'Pending review',
          price: 279,
          experience: 3,
          rating: 0,
          reviewCount: 0,
          available: true,
          approved: false,
          workingHours: '9:00 AM – 7:00 PM',
          skills: ['Fan Installation', 'Socket Replacement', 'LED Strips'],
          bio: 'Recently applied electrician awaiting admin verification in Whitefield.',
          photo: 'nikhith/img/pro_7.jpg'
        }
      ],
      users: [
        {
          id: 'usr_cust_1',
          name: 'Aarav Sharma',
          email: 'aarav@fixit.in',
          password: 'customer123',
          role: 'customer',
          area: 'Indiranagar',
          phone: '+91 98450 11223'
        },
        {
          id: 'usr_pro_1',
          name: 'Kiran Shetty',
          email: 'kiran@fixit.in',
          password: 'provider123',
          role: 'provider',
          providerId: 'pro_1',
          area: 'Indiranagar',
          phone: '+91 98451 22334'
        },
        {
          id: 'usr_admin_1',
          name: 'Nitin Rao',
          email: 'admin@fixit.in',
          password: 'admin123',
          role: 'admin',
          area: 'Bengaluru',
          phone: '+91 80 4123 9000'
        },
        {
          id: 'usr_pro_pending',
          name: 'Rohan Joshi',
          email: 'rohan@fixit.in',
          password: 'provider123',
          role: 'provider',
          providerId: 'pro_13',
          area: 'Whitefield',
          phone: '+91 98452 77889'
        }
      ],
      bookings: [
        {
          id: 'bk_1001',
          customerId: 'usr_cust_1',
          customerName: 'Aarav Sharma',
          providerId: 'pro_1',
          providerName: 'Kiran Shetty',
          category: 'Electrician',
          area: 'Indiranagar',
          address: '12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
          date: '2026-12-12',
          timeSlot: '10:00 AM – 12:00 PM',
          description: 'Living room MCB trips whenever the geyser and microwave run together.',
          price: 299,
          status: 'Pending',
          createdAt: '2026-12-11T09:00:00Z'
        },
        {
          id: 'bk_1002',
          customerId: 'usr_cust_1',
          customerName: 'Aarav Sharma',
          providerId: 'pro_2',
          providerName: 'Rajesh Nair',
          category: 'Plumber',
          area: 'Indiranagar',
          address: '12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
          date: '2026-12-11',
          timeSlot: '2:00 PM – 4:00 PM',
          description: 'Kitchen sink P-trap leaking slowly under the cabinet.',
          price: 249,
          status: 'Accepted',
          createdAt: '2026-12-10T14:20:00Z'
        },
        {
          id: 'bk_1003',
          customerId: 'usr_cust_1',
          customerName: 'Aarav Sharma',
          providerId: 'pro_3',
          providerName: 'Ananya Rao',
          category: 'AC Repair',
          area: 'Indiranagar',
          address: '12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
          date: '2026-12-08',
          timeSlot: '10:00 AM – 12:00 PM',
          description: 'Bedroom split AC blowing warm air and dripping water indoors.',
          price: 499,
          status: 'Completed',
          createdAt: '2026-12-07T11:15:00Z'
        },
        {
          id: 'bk_1004',
          customerId: 'usr_cust_1',
          customerName: 'Aarav Sharma',
          providerId: 'pro_4',
          providerName: 'Arjun Gowda',
          category: 'Carpenter',
          area: 'Indiranagar',
          address: '12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
          date: '2026-12-04',
          timeSlot: '4:00 PM – 6:00 PM',
          description: 'Main door latch misaligned and scraping the frame.',
          price: 349,
          status: 'Completed',
          createdAt: '2026-12-03T16:40:00Z'
        },
        {
          id: 'bk_1005',
          customerId: 'usr_cust_demo2',
          customerName: 'Sneha Murthy',
          providerId: 'pro_1',
          providerName: 'Kiran Shetty',
          category: 'Electrician',
          area: 'Koramangala',
          address: '4th Block, 80 Feet Road, Koramangala, Bengaluru 560034',
          date: '2026-12-11',
          timeSlot: '4:00 PM – 6:00 PM',
          description: 'Install two new ceiling fans and replace a burnt 16A socket.',
          price: 299,
          status: 'In progress',
          createdAt: '2026-12-10T18:10:00Z'
        },
        {
          id: 'bk_1006',
          customerId: 'usr_cust_demo3',
          customerName: 'Vikramaditya Pai',
          providerId: 'pro_1',
          providerName: 'Kiran Shetty',
          category: 'Electrician',
          area: 'Indiranagar',
          address: 'CMH Road, Indiranagar, Bengaluru 560038',
          date: '2026-12-09',
          timeSlot: '10:00 AM – 12:00 PM',
          description: 'Replace inverter battery fuse and test backup load.',
          price: 299,
          status: 'Completed',
          createdAt: '2026-12-08T10:00:00Z'
        }
      ],
      reviews: [
        {
          id: 'rev_1',
          bookingId: 'bk_1006',
          providerId: 'pro_1',
          customerName: 'Vikramaditya Pai',
          rating: 5,
          comment: 'Arrived on time in Indiranagar, diagnosed the loose neutral wire in 15 minutes and tested every socket.',
          createdAt: '2026-12-09'
        },
        {
          id: 'rev_2',
          bookingId: null,
          providerId: 'pro_1',
          customerName: 'Kavya Reddy',
          rating: 5,
          comment: 'Clean work installing our study room lights and ceiling fan. Transparent ₹299 visit fee.',
          createdAt: '2026-12-02'
        },
        {
          id: 'rev_3',
          bookingId: null,
          providerId: 'pro_2',
          customerName: 'Siddharth Rao',
          rating: 5,
          comment: 'Fixed a concealed bathroom leak without breaking extra tiles. Very neat.',
          createdAt: '2026-12-05'
        },
        {
          id: 'rev_4',
          bookingId: null,
          providerId: 'pro_3',
          customerName: 'Nandini Iyer',
          rating: 5,
          comment: 'Thorough foam jet wash for two split ACs. Cooling improved immediately.',
          createdAt: '2026-12-06'
        },
        {
          id: 'rev_5',
          bookingId: 'bk_1004',
          providerId: 'pro_4',
          customerName: 'Aarav Sharma',
          rating: 5,
          comment: 'Planed the swollen teak door and aligned the lock smoothly.',
          createdAt: '2026-12-04'
        }
      ]
    };
  }

  function ensureDb() {
    var db = safeRead(STORAGE_KEY);
    if (!db || !db.providers || !db.categories) {
      db = createSeedDb();
      safeWrite(STORAGE_KEY, db);
    }
    return db;
  }

  function saveDb(db) {
    safeWrite(STORAGE_KEY, db);
  }

  // Format a Date object as local YYYY-MM-DD
  function toLocalDateStr(dateObj) {
    var d = dateObj || new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  window.FixItData = {
    areas: BENGALURU_AREAS,
    toLocalDateStr: toLocalDateStr,

    getCategories: function () {
      return ensureDb().categories.slice();
    },

    addCategory: function (cat) {
      var db = ensureDb();
      var newCat = {
        id: 'cat_' + Date.now(),
        name: cat.name.trim(),
        slug: cat.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        basePrice: Number(cat.basePrice) || 299,
        image: cat.image || 'nikhith/img/service_electrician.jpg',
        description: cat.description ? cat.description.trim() : 'Local Bengaluru home service.'
      };
      db.categories.push(newCat);
      saveDb(db);
      return newCat;
    },

    deleteCategory: function (id) {
      var db = ensureDb();
      db.categories = db.categories.filter(function (c) { return c.id !== id; });
      saveDb(db);
    },

    getProviders: function (opts) {
      var includePending = opts && opts.includePending;
      var list = ensureDb().providers.slice();
      if (!includePending) {
        list = list.filter(function (p) { return p.approved === true; });
      }
      return list;
    },

    getProviderById: function (id) {
      var list = ensureDb().providers;
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) return list[i];
      }
      return null;
    },

    getProviderByUserId: function (userId) {
      var list = ensureDb().providers;
      for (var i = 0; i < list.length; i++) {
        if (list[i].userId === userId) return list[i];
      }
      return null;
    },

    addProvider: function (pro) {
      var db = ensureDb();
      var newPro = {
        id: 'pro_' + Date.now(),
        userId: pro.userId,
        name: pro.name,
        category: pro.category || 'Electrician',
        area: pro.area || 'Indiranagar',
        distanceKm: Number((1.5 + Math.random() * 3.5).toFixed(1)),
        badge: 'Pending review',
        price: Number(pro.price) || 299,
        experience: Number(pro.experience) || 2,
        rating: 0,
        reviewCount: 0,
        available: true,
        approved: false,
        workingHours: pro.workingHours || '9:00 AM – 7:00 PM',
        skills: pro.skills && pro.skills.length ? pro.skills : [pro.category || 'General Repair'],
        bio: pro.bio || 'Local technician based in ' + (pro.area || 'Bengaluru') + '.',
        photo: pro.photo || 'nikhith/img/pro_1.jpg'
      };
      db.providers.push(newPro);
      saveDb(db);
      return newPro;
    },

    updateProvider: function (id, patch) {
      var db = ensureDb();
      for (var i = 0; i < db.providers.length; i++) {
        if (db.providers[i].id === id) {
          var p = db.providers[i];
          for (var k in patch) {
            if (Object.prototype.hasOwnProperty.call(patch, k)) {
              p[k] = patch[k];
            }
          }
          saveDb(db);
          return p;
        }
      }
      return null;
    },

    approveProvider: function (id, approved) {
      var db = ensureDb();
      for (var i = 0; i < db.providers.length; i++) {
        if (db.providers[i].id === id) {
          db.providers[i].approved = !!approved;
          db.providers[i].badge = approved ? 'Verified' : 'Pending review';
          saveDb(db);
          return db.providers[i];
        }
      }
      return null;
    },

    getUsers: function () {
      return ensureDb().users.slice();
    },

    findUserByEmail: function (email) {
      var clean = String(email || '').trim().toLowerCase();
      var users = ensureDb().users;
      for (var i = 0; i < users.length; i++) {
        if (users[i].email.toLowerCase() === clean) return users[i];
      }
      return null;
    },

    createUser: function (user) {
      var db = ensureDb();
      var newUser = {
        id: 'usr_' + Date.now(),
        name: user.name.trim(),
        email: user.email.trim().toLowerCase(),
        password: user.password,
        role: user.role || 'customer',
        area: user.area || 'Indiranagar',
        phone: user.phone || '+91 98450 00000',
        providerId: user.providerId || null
      };
      db.users.push(newUser);
      saveDb(db);
      return newUser;
    },

    updateUser: function (id, patch) {
      var db = ensureDb();
      for (var i = 0; i < db.users.length; i++) {
        if (db.users[i].id === id) {
          for (var k in patch) {
            if (Object.prototype.hasOwnProperty.call(patch, k)) {
              db.users[i][k] = patch[k];
            }
          }
          saveDb(db);
          return db.users[i];
        }
      }
      return null;
    },

    getBookings: function () {
      return ensureDb().bookings.slice().sort(function (a, b) {
        return (b.createdAt || '').localeCompare(a.createdAt || '');
      });
    },

    getBookingById: function (id) {
      var list = ensureDb().bookings;
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) return list[i];
      }
      return null;
    },

    getBookingsForCustomer: function (customerId) {
      return this.getBookings().filter(function (b) { return b.customerId === customerId; });
    },

    getBookingsForProvider: function (providerId) {
      return this.getBookings().filter(function (b) { return b.providerId === providerId; });
    },

    createBooking: function (data) {
      var db = ensureDb();
      var newBooking = {
        id: 'bk_' + Date.now(),
        customerId: data.customerId,
        customerName: data.customerName,
        providerId: data.providerId,
        providerName: data.providerName,
        category: data.category,
        area: data.area,
        address: data.address,
        date: data.date,
        timeSlot: data.timeSlot,
        description: data.description,
        price: Number(data.price) || 299,
        status: 'Pending',
        createdAt: new Date().toISOString()
      };
      db.bookings.unshift(newBooking);
      saveDb(db);
      return newBooking;
    },

    updateBookingStatus: function (id, status) {
      var db = ensureDb();
      for (var i = 0; i < db.bookings.length; i++) {
        if (db.bookings[i].id === id) {
          db.bookings[i].status = status;
          saveDb(db);
          return db.bookings[i];
        }
      }
      return null;
    },

    getReviewsForProvider: function (providerId) {
      return ensureDb().reviews.filter(function (r) {
        return r.providerId === providerId;
      }).slice().reverse();
    },

    hasReviewForBooking: function (bookingId) {
      var list = ensureDb().reviews;
      for (var i = 0; i < list.length; i++) {
        if (list[i].bookingId === bookingId) return true;
      }
      return false;
    },

    addReview: function (rev) {
      var db = ensureDb();
      var newRev = {
        id: 'rev_' + Date.now(),
        bookingId: rev.bookingId || null,
        providerId: rev.providerId,
        customerName: rev.customerName,
        rating: Number(rev.rating),
        comment: rev.comment.trim(),
        createdAt: toLocalDateStr(new Date())
      };
      db.reviews.push(newRev);

      // Update provider rolling average rating and count
      for (var i = 0; i < db.providers.length; i++) {
        if (db.providers[i].id === rev.providerId) {
          var p = db.providers[i];
          var prevCount = Number(p.reviewCount) || 0;
          var prevRating = Number(p.rating) || 0;
          var total = prevRating * prevCount + newRev.rating;
          p.reviewCount = prevCount + 1;
          p.rating = Number((total / p.reviewCount).toFixed(1));
          break;
        }
      }

      saveDb(db);
      return newRev;
    },

    getSession: function () {
      return safeRead(SESSION_KEY);
    },

    setSession: function (user) {
      if (!user) return;
      safeWrite(SESSION_KEY, {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        area: user.area,
        providerId: user.providerId || null
      });
    },

    clearSession: function () {
      safeRemove(SESSION_KEY);
    },

    getStats: function () {
      var db = ensureDb();
      var approved = db.providers.filter(function (p) { return p.approved; }).length;
      var pending = db.providers.filter(function (p) { return !p.approved; }).length;
      var completed = db.bookings.filter(function (b) { return b.status === 'Completed'; });
      var revenue = completed.reduce(function (sum, b) { return sum + (Number(b.price) || 0); }, 0);
      return {
        totalProviders: approved,
        pendingProviders: pending,
        totalCategories: db.categories.length,
        totalBookings: db.bookings.length,
        completedBookings: completed.length,
        totalRevenue: revenue
      };
    },

    resetDemoData: function () {
      var fresh = createSeedDb();
      saveDb(fresh);
      safeRemove(SESSION_KEY);
      return fresh;
    }
  };
})();
