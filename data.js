/* ============================================================
   Zoom Musical - datos de los albumes

   Cada album es un objeto de esta lista, en orden cronologico.
   Los textos salieron de las paginas de la revista de cada disco.
   Las imagenes las prepara build_assets.py y quedan en assets/.

   OJO: los nombres antes de los dos puntos (resena, picks, tracks)
   son estructura, no texto. Si se cambian, ese album deja de cargar.
   El texto editable es el que va entre comillas.
   ============================================================ */

const ALBUMS = [

/* ---------- PLEASE PLEASE ME */
{
  id: 'pleasepleaseme',
  artist: 'The Beatles',
  title: "Please Please Me",
  year: 1963,
  released: '22 de marzo de 1963',
  genre: 'Merseybeat &middot; Rock and roll &middot; Pop',
  length: '32 min',
  issue: '',
  navLabel: "Please Please Me",
  photo: 'assets/photos/pleasepleaseme.jpg',
  photoCaption: 'The Beatles en sus comienzos, hacia 1963',
  resena: [
    "Please Please Me (1963) es el disco con el que The Beatles debutaron en larga duración. Abre con \"I Saw Her Standing There\" y cierra con \"Twist and Shout\", y en el medio reúne catorce canciones de ritmo directo, coros pegajosos y una energía de banda que toca en vivo.",
    "Es un álbum corto y sin adornos, hecho de estribillos simples y guitarras al frente. Incluye \"Love Me Do\" y la canción que le da título, y deja ver el sonido con el que el grupo empezó a conquistar al público británico."
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ['I Saw Her Standing There', ''],
      ['Misery', ''],
      ['Anna (Go to Him)', ''],
      ['Chains', ''],
      ['Boys', ''],
      ['Ask Me Why', ''],
      ['Please Please Me', '']
    ]},
    { side: 'Lado 2', items: [
      ['Love Me Do', ''],
      ['P.S. I Love You', ''],
      ["Baby It's You", ''],
      ['Do You Want to Know a Secret', ''],
      ['A Taste of Honey', ''],
      ["There's a Place", ''],
      ['Twist and Shout', '']
    ]}
  ],
  picks: [
    ["I Saw Her Standing There", "El disco parte con esta canción: ritmo directo y mucha energía desde el primer compás."],
    ["Please Please Me", "La canción que da nombre al álbum, con un estribillo que se queda en la cabeza."],
    ["Twist and Shout", "El cierre del disco, de los momentos más intensos de todo el repertorio temprano del grupo."]
  ],
  cover: 'assets/covers/pleasepleaseme.jpg'
},

/* ---------- WITH THE BEATLES */
{
  id: 'withthebeatles',
  artist: 'The Beatles',
  title: "With the Beatles",
  year: 1963,
  released: '22 de noviembre de 1963',
  genre: 'Merseybeat &middot; Rock and roll &middot; Pop &middot; R&amp;B',
  length: '33 min',
  issue: '',
  navLabel: "With the Beatles",
  photo: 'assets/photos/withthebeatles.jpg',
  photoCaption: 'The Beatles saludando desde un avión, hacia 1963',
  resena: [
    "With the Beatles (1963) es el segundo disco de The Beatles y salió en noviembre de ese año. Reúne catorce canciones que mezclan composiciones propias, como \"It Won't Be Long\" y \"All My Loving\", con versiones de temas de otros autores, como \"Roll Over Beethoven\" y \"Money (That's What I Want)\".",
    "Su portada en blanco y negro, con los cuatro rostros medio en sombra, se volvió una de las imágenes más reconocibles del grupo. El disco suena más seguro y más pulido que el debut, con coros más trabajados y un cierre muy enérgico."
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ["It Won't Be Long", ''],
      ["All I've Got to Do", ''],
      ['All My Loving', ''],
      ["Don't Bother Me", ''],
      ['Little Child', ''],
      ['Till There Was You', ''],
      ['Please Mr. Postman', '']
    ]},
    { side: 'Lado 2', items: [
      ['Roll Over Beethoven', ''],
      ['Hold Me Tight', ''],
      ['You Really Got a Hold on Me', ''],
      ['I Wanna Be Your Man', ''],
      ['Devil in Her Heart', ''],
      ['Not a Second Time', ''],
      ["Money (That's What I Want)", '']
    ]}
  ],
  picks: [
    ["It Won't Be Long", "Abre el disco con un estribillo repetido y mucha fuerza en las voces."],
    ["All My Loving", "Una de las canciones más recordadas del álbum, melódica y fácil de cantar."],
    ["Money (That's What I Want)", "Cierra el disco con un tema de ritmo duro y voz al límite."]
  ],
  cover: 'assets/covers/withthebeatles.jpg'
},

/* ---------- A HARD DAY'S NIGHT */
{
  id: 'harddaysnight',
  artist: 'The Beatles',
  title: "A Hard Day's Night",
  year: 1964,
  released: '10 de julio de 1964',
  genre: 'Rock &middot; Pop rock &middot; Pop',
  length: '30 min',
  issue: '',
  navLabel: "A Hard Day's Night",
  photo: 'assets/photos/harddaysnight.jpg',
  photoCaption: 'The Beatles corriendo por una calle, hacia 1964',
  resena: [
    "A Hard Day's Night (1964) es el disco que acompaña la película del mismo nombre. En su versión británica tiene trece canciones, todas firmadas por Lennon y McCartney, y abre con ese acorde inicial de guitarra que lo hizo inmediatamente reconocible.",
    "El álbum pasa de temas rápidos como \"Can't Buy Me Love\" a baladas como \"If I Fell\" y \"And I Love Her\". Es un disco compacto, ágil y lleno de melodías, que muestra al grupo ya con una voz propia como compositor."
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ["A Hard Day's Night", ''],
      ['I Should Have Known Better', ''],
      ['If I Fell', ''],
      ["I'm Happy Just to Dance with You", ''],
      ['And I Love Her', ''],
      ['Tell Me Why', ''],
      ["Can't Buy Me Love", '']
    ]},
    { side: 'Lado 2', items: [
      ['Any Time at All', ''],
      ["I'll Cry Instead", ''],
      ['Things We Said Today', ''],
      ['When I Get Home', ''],
      ["You Can't Do That", ''],
      ["I'll Be Back", '']
    ]}
  ],
  picks: [
    ["A Hard Day's Night", "La canción que abre el disco y le da su título, con un acorde inicial inconfundible."],
    ["If I Fell", "Una balada de armonías vocales cuidadas, que muestra el lado más suave del álbum."],
    ["Can't Buy Me Love", "Uno de los temas más rápidos y conocidos del disco."]
  ],
  cover: 'assets/covers/harddaysnight.jpg'
},

/* ---------- BEATLES FOR SALE */
{
  id: 'beatlesforsale',
  artist: 'The Beatles',
  title: "Beatles for Sale",
  year: 1964,
  released: '4 de diciembre de 1964',
  genre: 'Folk rock &middot; Pop rock &middot; Rock and roll &middot; Country',
  length: '34 min',
  issue: '',
  navLabel: "Beatles for Sale",
  photo: 'assets/photos/beatlesforsale.jpg',
  photoCaption: 'The Beatles en retrato, hacia 1964',
  resena: [
    "Beatles for Sale (1964) salió en diciembre, apenas meses después de A Hard Day's Night. Tiene catorce canciones entre temas propios, como \"No Reply\" y \"Eight Days a Week\", y versiones de clásicos del rock and roll, como \"Rock and Roll Music\" y \"Kansas City / Hey-Hey-Hey-Hey!\".",
    "Su tono es más sobrio que el de los discos anteriores, con letras más melancólicas en canciones como \"I'm a Loser\" y \"Baby's in Black\". La portada, con los cuatro integrantes de cerca y con gesto serio, acompaña ese ánimo más reposado."
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ['No Reply', ''],
      ["I'm a Loser", ''],
      ["Baby's in Black", ''],
      ['Rock and Roll Music', ''],
      ["I'll Follow the Sun", ''],
      ['Mr. Moonlight', ''],
      ['Kansas City / Hey-Hey-Hey-Hey!', '']
    ]},
    { side: 'Lado 2', items: [
      ['Eight Days a Week', ''],
      ['Words of Love', ''],
      ["Honey Don't", ''],
      ['Every Little Thing', ''],
      ["I Don't Want to Spoil the Party", ''],
      ["What You're Doing", ''],
      ["Everybody's Trying to Be My Baby", '']
    ]}
  ],
  picks: [
    ["No Reply", "Abre el disco con una letra más melancólica de lo que se esperaba del grupo en esos años."],
    ["I'll Follow the Sun", "Una canción tranquila y melódica, de las más suaves del álbum."],
    ["Eight Days a Week", "Uno de los temas más conocidos del disco, con un arranque que se reconoce al instante."]
  ],
  cover: 'assets/covers/beatlesforsale.jpg'
},

/* ------------------------------------------------------------ HELP! */
{
  id: 'help',
  artist: 'The Beatles',
  title: 'Help!',
  year: 1965,
  released: '6 de agosto de 1965',
  genre: 'Pop rock &middot; Beat &middot; Folk pop',
  length: '34 min',
  issue: 'N.&ordm; 27 &middot; Julio 1965',
  navLabel: 'Help!',
  photo: 'assets/photos/help.jpg',
  photoCaption: 'The Beatles de negro, hacia 1965',
  resena: [
    'Help! muestra a The Beatles en plena expansión creativa: aún firmes en el pop rock directo que los hizo un fenómeno mundial, pero ya abriendo la puerta a un lenguaje más maduro y personal. El disco combina la energía y el pulso del beat con una variedad de tonos cada vez mayor, desde el ímpetu de "Ticket to Ride" hasta la delicadeza de "Yesterday", que revela una nueva profundidad en su escritura.',
    'Indisolublemente ligado a su película homónima, el álbum funciona a la vez como una celebración de su imagen cinematográfica y como un paso decisivo hacia una etapa artística más rica y ambiciosa, con melodías nítidas y canciones que se quedan en la memoria sin esfuerzo.'
  ],
  tracks: [
    { side: null, items: [
      ['Help!', ''],
      ['The Night Before', ''],
      ["You've Got to Hide Your Love Away", ''],
      ['I Need You', ''],
      ['Another Girl', ''],
      ["You're Going to Lose That Girl", ''],
      ['Ticket to Ride', ''],
      ['Act Naturally', ''],
      ["It's Only Love", ''],
      ['You Like Me Too Much', ''],
      ['Tell Me What You See', ''],
      ["I've Just Seen a Face", ''],
      ['Yesterday', ''],
      ['Dizzy Miss Lizzy', '']
    ]}
  ],
  picks: [
    ['Help!', 'El grito de auxilio más pegajoso del pop: urgencia, energía y un gancho que todavía suena fresco e irresistible.'],
    ["You've Got to Hide Your Love Away", 'Un folk-pop luminoso y delicado que anticipa el costado más introspectivo del grupo.'],
    ['Yesterday', 'Una de las melodías más perfectas jamás escritas: simple, emotiva y ya un clásico universal.']
  ],
  cover: 'assets/covers/help.jpg'
},

/* ---------- RUBBER SOUL */
{
  id: 'rubbersoul',
  artist: 'The Beatles',
  title: "Rubber Soul",
  year: 1965,
  released: '3 de diciembre de 1965',
  genre: 'Folk rock &middot; Rock &middot; Pop',
  length: '35 min',
  issue: '',
  navLabel: "Rubber Soul",
  photo: 'assets/photos/rubbersoul.jpg',
  photoCaption: 'The Beatles frente al Duomo de Milán, 1965',
  resena: [
    "Rubber Soul (1965) es el disco en que The Beatles empezaron a sonar distinto. Con catorce canciones, mezcla guitarras acústicas, armonías vocales y letras más personales, en temas como \"Norwegian Wood (This Bird Has Flown)\", \"Nowhere Man\" e \"In My Life\".",
    "Se nota un grupo que ya no busca solo el estribillo rápido: hay más matices, arreglos más cuidados y canciones que piden escucharse con calma. Muchos lo consideran el paso previo a sus discos más experimentales."
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ['Drive My Car', ''],
      ['Norwegian Wood (This Bird Has Flown)', ''],
      ["You Won't See Me", ''],
      ['Nowhere Man', ''],
      ['Think for Yourself', ''],
      ['The Word', ''],
      ['Michelle', '']
    ]},
    { side: 'Lado 2', items: [
      ['What Goes On', ''],
      ['Girl', ''],
      ["I'm Looking Through You", ''],
      ['In My Life', ''],
      ['Wait', ''],
      ['If I Needed Someone', ''],
      ['Run for Your Life', '']
    ]}
  ],
  picks: [
    ["Norwegian Wood (This Bird Has Flown)", "Una de las canciones que dan al disco su sonido más acústico y distinto."],
    ["In My Life", "Una canción de tono nostálgico, de las más recordadas de todo el álbum."],
    ["Nowhere Man", "Una letra reflexiva y una melodía suave que muestran un grupo más maduro."]
  ],
  cover: 'assets/covers/rubbersoul.jpg'
},

/* -------------------------------------------------------- REVOLVER */
{
  id: 'revolver',
  artist: 'The Beatles',
  title: 'Revolver',
  year: 1966,
  released: '5 de agosto de 1966',
  genre: 'Rock psicodélico &middot; Pop barroco',
  length: '35 min',
  /* la pagina no trae numero de edicion, trae esta bajada */
  issue: 'Revista privada de música popular',
  navLabel: 'Revolver',
  photo: 'assets/photos/revolver.jpg',
  photoCaption: 'The Beatles, hacia 1966',
  resena: [
    'Un nuevo giro en la asombrosa evolución de The Beatles. Revolver es, sin duda, su disco más innovador hasta la fecha: un conjunto de canciones que amplía el vocabulario del pop con una escritura cada vez más audaz, arreglos de gran imaginación y una libertad creativa que rompe definitivamente con las formas del beat.',
    'La experimentación en el estudio alcanza aquí un nivel decisivo (cuerdas, vientos, cintas al revés, efectos y texturas insólitas), al servicio de canciones de una riqueza y variedad extraordinarias. Revolver marca la transición de The Beatles hacia una etapa más introspectiva y psicodélica, y se consolida como una pieza clave en la historia del grupo y de la música popular.'
  ],
  tracks: [
    { side: null, items: [
      ['Taxman', ''],
      ['Eleanor Rigby', ''],
      ["I'm Only Sleeping", ''],
      ['Love You To', ''],
      ['Here, There and Everywhere', ''],
      ['Yellow Submarine', ''],
      ['She Said She Said', ''],
      ['Good Day Sunshine', ''],
      ['And Your Bird Can Sing', ''],
      ['For No One', ''],
      ['Doctor Robert', ''],
      ['I Want to Tell You', ''],
      ['Got to Get You into My Life', ''],
      ['Tomorrow Never Knows', '']
    ]}
  ],
  picks: [
    ['Eleanor Rigby', 'Un retrato conmovedor de la soledad moderna, elevado por su austero y brillante arreglo de cuerdas.'],
    ['Here, There and Everywhere', 'Una de las grandes melodías de McCartney: sencilla, melancólica y de una belleza impecable.'],
    ['Tomorrow Never Knows', 'Una visión sonora del futuro: hipnótica, experimental y radical, que abre de par en par las puertas del pop psicodélico.']
  ],
  cover: 'assets/covers/revolver.jpg'
},

/* ------------------------------------------------------ SGT PEPPER */
{
  id: 'sgtpepper',
  artist: 'The Beatles',
  title: "Sgt. Pepper's Lonely Hearts Club Band",
  year: 1967,
  released: '26 de mayo de 1967',
  /* esta pagina no trae genero */
  genre: 'Rock &middot; Pop &middot; Rock psicodélico &middot; Art rock',
  length: '39 min',
  issue: '',
  navLabel: 'Sgt. Pepper',
  photo: 'assets/photos/sgtpepper.jpg',
  photoCaption: 'The Beatles con los uniformes de Sgt. Pepper, 1967',
  resena: [
    "Sgt. Pepper's Lonely Hearts Club Band es el gran experimento de The Beatles: un disco que rompió los límites del pop y convirtió al álbum en una obra de arte total. Con una producción innovadora, arreglos orquestales, sonidos de estudio y una identidad conceptual lúdica, el cuarteto retrata un mundo colorido y surrealista, donde la imaginación, la nostalgia y la reflexión conviven en perfecta armonía.",
    'Más que una colección de canciones, es una experiencia que redefinió lo que podía ser el rock.'
  ],
  tracks: [
    { side: null, items: [
      ["Sgt. Pepper's Lonely Hearts Club Band", ''],
      ['With a Little Help from My Friends', ''],
      ['Lucy in the Sky with Diamonds', ''],
      ['Getting Better', ''],
      ['Fixing a Hole', ''],
      ["She's Leaving Home", ''],
      ['Being for the Benefit of Mr. Kite!', ''],
      ['Within You Without You', ''],
      ["When I'm Sixty-Four", ''],
      ['Lovely Rita', ''],
      ['Good Morning Good Morning', ''],
      ["Sgt. Pepper's (Reprise)", ''],
      ['A Day in the Life', '']
    ]}
  ],
  picks: [
    ['Lucy in the Sky with Diamonds', 'Un viaje psicodélico y onírico. Sus imágenes surrealistas y su atmósfera hipnótica capturan el espíritu experimental del disco.'],
    ['Within You Without You', 'La gran exploración espiritual del álbum. Influencias de la música india, una instrumentación exquisita y una búsqueda introspectiva única en The Beatles.'],
    ['A Day in the Life', "Un cierre monumental. Cambios de clima, una orquesta desbordante y una mirada cruda a la vida moderna que resume toda la ambición creativa de Sgt. Pepper's."]
  ],
  cover: 'assets/covers/sgtpepper.jpg'
},

/* ------------------------------------------- MAGICAL MYSTERY TOUR */
{
  id: 'mmt',
  artist: 'The Beatles',
  title: 'Magical Mystery Tour',
  year: 1967,
  released: '8 de diciembre de 1967',
  genre: 'Rock psicodélico',
  length: '36 min',
  /* la pagina no trae numero de edicion, trae esta bajada */
  issue: 'LP Capitol &middot; 11 canciones',
  navLabel: 'Magical Mystery Tour',
  photo: 'assets/photos/mmt.jpg',
  photoCaption: 'The Beatles tocando al aire libre, hacia 1967',
  resena: [
    'Magical Mystery Tour muestra a The Beatles en pleno 1967, cuando el estudio se había convertido en un laboratorio de colores, texturas y posibilidades. Nacido junto a su película para televisión, el LP reúne la banda sonora con cinco canciones de los sencillos de aquel año.',
    'Entre el humor surrealista, las melodías radiantes y los paisajes sonoros inquietantes, el disco transforma el pop en una excursión imprevisible. Es el retrato vibrante de una banda para la que la imaginación ya no tenía fronteras.'
  ],
  tracks: [
    { side: 'Cara A &middot; Banda sonora', items: [
      ['Magical Mystery Tour', ''],
      ['The Fool on the Hill', ''],
      ['Flying', ''],
      ['Blue Jay Way', ''],
      ['Your Mother Should Know', ''],
      ['I Am the Walrus', '']
    ]},
    { side: 'Cara B &middot; Sencillos', start: 7, items: [
      ['Hello, Goodbye', ''],
      ['Strawberry Fields Forever', ''],
      ['Penny Lane', ''],
      ["Baby, You're a Rich Man", ''],
      ['All You Need Is Love', '']
    ]}
  ],
  picks: [
    ['Strawberry Fields Forever', 'Un paisaje onírico de memoria, mellotrón y sonidos que se funden entre sí.'],
    ['I Am the Walrus', 'El absurdo se vuelve música con una orquestación inquietante y desbordante.'],
    ['Penny Lane', 'Una miniatura luminosa que convierte lo cotidiano en pop de precisión.']
  ],
  cover: 'assets/covers/mmt.jpg'
},

/* ---------- THE PIPER AT THE GATES OF DAWN */
{
  id: 'pipergates',
  artist: 'Pink Floyd',
  title: 'The Piper at the Gates of Dawn',
  year: 1967,
  released: '4 de agosto de 1967',
  genre: 'Rock psicodélico &middot; Space rock &middot; Rock experimental',
  length: '42 min',
  issue: '',
  navLabel: 'The Piper at the Gates of Dawn',
  photo: 'assets/photos/pipergates.jpg',
  photoCaption: 'Pink Floyd brindando, hacia 1967',
  resena: [
    'El debut de Pink Floyd se grabó en los estudios EMI de Abbey Road, en Londres, entre febrero y mayo de 1967, con Norman Smith como productor. Syd Barrett escribió casi todas las canciones, y su mirada de cuento infantil, de espacio y de fantasía le da al disco un tono que no se parece a ningún otro de la época.',
    'Entre canciones breves y juguetonas aparece Interstellar Overdrive, una pieza de casi diez minutos que deja a la banda improvisar sin red. Ese contraste entre lo ingenuo y lo vertiginoso es lo que hace de este álbum el retrato de un grupo recién nacido, todavía con Barrett al frente.'
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ['Astronomy Dominé', ''],
      ['Lucifer Sam', ''],
      ['Matilda Mother', ''],
      ['Flaming', ''],
      ['Pow R. Toc H.', ''],
      ['Take Up Thy Stethoscope and Walk', '']
    ]},
    { side: 'Lado 2', items: [
      ['Interstellar Overdrive', ''],
      ['The Gnome', ''],
      ['Chapter 24', ''],
      ['The Scarecrow', ''],
      ['Bike', '']
    ]}
  ],
  picks: [
    ['Interstellar Overdrive', 'Casi diez minutos de improvisación que abren el camino al sonido espacial de la banda.'],
    ['Astronomy Dominé', 'Una apertura lenta y brumosa que ya muestra el universo propio de Barrett.'],
    ['Lucifer Sam', 'Un rock ágil y misterioso, con una guitarra que merodea como el gato del título.']
  ],
  cover: 'assets/covers/pipergates.jpg'
},

/* ------------------------------------------------------ WHITE ALBUM */
{
  id: 'whitealbum',
  artist: 'The Beatles',
  title: 'The Beatles (White Album)',
  year: 1968,
  released: '22 de noviembre de 1968',
  genre: 'Rock &middot; Folk rock &middot; Art rock',
  length: '93 min',
  issue: 'N.&ordm; 46 &middot; Octubre 1968',
  navLabel: 'White Album',
  photo: 'assets/photos/whitealbum.jpg',
  photoCaption: 'The Beatles, retrato hacia 1968',
  resena: [
    'El "White Album" es a la vez un gesto de despojamiento y una explosión de posibilidades. Tras la psicodelia orquestada de Sgt. Pepper y la aventura colectiva de Magical Mystery Tour, The Beatles vuelven con un disco que renuncia al concepto único y abraza la libertad absoluta: treinta canciones que conviven como un territorio abierto donde cada Beatle explora sus obsesiones, sombras y afinidades.',
    'El resultado es desigual por diseño, pero inagotable en su riqueza: folk íntimo, rock áspero, sátira, melodía clásica, experimentación y ruido. Es un álbum de tensiones (creativas, personales, estilísticas) que deja ver a la banda en plena ebullición, dividida y todavía extraordinariamente unida por una ambición artística que pocos en la historia del rock han alcanzado.'
  ],
  tracks: [
    { side: 'Disco 1', items: [
      ['Back in the U.S.S.R.', ''],
      ['Dear Prudence', ''],
      ['Glass Onion', ''],
      ['Ob-La-Di, Ob-La-Da', ''],
      ['Wild Honey Pie', ''],
      ['The Continuing Story of Bungalow Bill', ''],
      ['While My Guitar Gently Weeps', ''],
      ['Happiness Is a Warm Gun', ''],
      ['Martha My Dear', ''],
      ["I'm So Tired", ''],
      ['Blackbird', ''],
      ['Piggies', ''],
      ['Rocky Raccoon', ''],
      ["Don't Pass Me By", ''],
      ["Why Don't We Do It in the Road?", '']
    ]},
    { side: 'Disco 2', start: 16, items: [
      ['I Will', ''],
      ['Julia', ''],
      ['Birthday', ''],
      ['Yer Blues', ''],
      ["Mother Nature's Son", ''],
      ["Everybody's Got Something to Hide Except Me and My Monkey", ''],
      ['Sexy Sadie', ''],
      ['Helter Skelter', ''],
      ['Long, Long, Long', ''],
      ['Revolution 1', ''],
      ['Honey Pie', ''],
      ['Savoy Truffle', ''],
      ['Cry Baby Cry', ''],
      ['Revolution 9', ''],
      ['Good Night', '']
    ]}
  ],
  picks: [
    ['While My Guitar Gently Weeps', 'La cumbre espiritual del disco. George Harrison firma una canción de belleza conmovedora, donde la guitarra (con Eric Clapton) se vuelve la voz de una tristeza lúcida y universal.'],
    ['Happiness Is a Warm Gun', 'Un rompecabezas brillante y perturbador que cambia de forma, ritmo y ánimo con una naturalidad asombrosa. Lennon condensa aquí la ambición y el lado más inquieto del álbum.'],
    ['Blackbird', 'La prueba de que, en medio del caos, también habita la sencillez perfecta. McCartney entrega una pieza íntima y atemporal, apenas voz y guitarra, que sigue resonando como un mensaje de esperanza.']
  ],
  cover: 'assets/covers/whitealbum.jpg'
},

/* ---------- A SAUCERFUL OF SECRETS */
{
  id: 'saucerful',
  artist: 'Pink Floyd',
  title: 'A Saucerful of Secrets',
  year: 1968,
  released: '28 de junio de 1968',
  genre: 'Rock psicodélico &middot; Space rock &middot; Rock experimental',
  length: '39 min',
  issue: '',
  navLabel: 'A Saucerful of Secrets',
  photo: 'assets/photos/saucerful.jpg',
  photoCaption: 'Pink Floyd en una sesión de fotos, 1968',
  resena: [
    'El segundo disco de Pink Floyd es un álbum de transición. David Gilmour se sumó en diciembre de 1967 como quinto integrante y Syd Barrett dejó la banda a fines de enero de 1968, así que el grupo grabó este trabajo entre dos épocas. Norman Smith produjo de nuevo, y Gilmour participa en todas las canciones salvo dos.',
    'La pieza que da nombre al disco, de casi doce minutos y dividida en cuatro secciones, muestra a la banda cambiando las canciones cortas por construcciones largas de ruido, silencio y coros. Set the Controls for the Heart of the Sun es el único tema en el que tocan los cinco.'
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ['Let There Be More Light', ''],
      ['Remember a Day', ''],
      ['Set the Controls for the Heart of the Sun', ''],
      ['Corporal Clegg', '']
    ]},
    { side: 'Lado 2', items: [
      ['A Saucerful of Secrets', ''],
      ['See-Saw', ''],
      ['Jugband Blues', '']
    ]}
  ],
  picks: [
    ['A Saucerful of Secrets', 'Una suite en cuatro secciones que va del caos a un final coral y solemne.'],
    ['Set the Controls for the Heart of the Sun', 'Un pulso hipnótico y percusivo, tocado por los cinco integrantes.'],
    ['Remember a Day', 'Una balada suave y nostálgica, con un aire de recuerdo de infancia.']
  ],
  cover: 'assets/covers/saucerful.jpg'
},

/* ------------------------------------------------------ ABBEY ROAD */
{
  id: 'abbeyroad',
  artist: 'The Beatles',
  title: 'Abbey Road',
  year: 1969,
  released: '26 de septiembre de 1969',
  genre: 'Rock &middot; Pop rock',
  length: '47 min',
  issue: 'N.&ordm; 27 &middot; Londres &middot; Noviembre de 1969',
  navLabel: 'Abbey Road',
  photo: 'assets/photos/abbeyroad.jpg',
  photoCaption: 'The Beatles asomados a una baranda, hacia 1969',
  resena: [
    'Con Abbey Road, The Beatles entregan un disco de una calidez y madurez extraordinarias. Es una colección de canciones de gran fuerza melódica y variedad, en la que cada miembro del grupo aporta composiciones memorables: del pulso hipnótico de "Come Together" a la serena elegancia de "Something" o el optimismo luminoso de "Here Comes the Sun".',
    'La producción, refinada y sólida, da al álbum un sonido rico y equilibrado, mientras que el célebre medley del lado B (una suite continua de canciones breves enlazadas con brillantez) muestra a los Beatles en plena maestría de estudio. Abbey Road se consolida así como una de sus obras más completas y perdurables, culminación de una década que cambió para siempre la música popular.'
  ],
  tracks: [
    { side: null, items: [
      ['Come Together', ''],
      ['Something', ''],
      ["Maxwell's Silver Hammer", ''],
      ['Oh! Darling', ''],
      ["Octopus's Garden", ''],
      ["I Want You (She's So Heavy)", ''],
      ['Here Comes the Sun', ''],
      ['Because', ''],
      ['You Never Give Me Your Money', ''],
      ['Sun King', ''],
      ['Mean Mr. Mustard', ''],
      ['Polythene Pam', ''],
      ['She Came In Through the Bathroom Window', ''],
      ['Golden Slumbers', ''],
      ['Carry That Weight', ''],
      ['The End', ''],
      ['Her Majesty', '']
    ]}
  ],
  picks: [
    ['Come Together', 'Un poderoso arranque de álbum: un rock de ritmo firme y clima denso, con una de las mejores interpretaciones vocales de Lennon.'],
    ['Something', 'La gran canción de George Harrison: una melodía de belleza clásica y emoción contenida, que se ha convertido ya en un estándar moderno.'],
    ['Here Comes the Sun', 'Radiante y llena de vida, es la canción más luminosa del disco. Con su irresistible melodía y su optimismo sereno, resume la calidez y el espíritu de Abbey Road.']
  ],
  cover: 'assets/covers/abbeyroad.jpg'
},

/* ---------- MORE (MAQUETA) */
{
  id: 'more',
  oculto: true,  /* oculto por ahora: quitar esta linea para mostrarlo */
  artist: 'Pink Floyd',
  title: 'More',
  year: 1969,
  genre: '',
  length: '',
  issue: '',
  navLabel: 'More',
  photo: '',
  photoCaption: '',
  resena: [],
  tracks: [],
  picks: [],
  cover: 'assets/covers/more.jpg'
},

/* ---------- UMMAGUMMA (MAQUETA) */
{
  id: 'ummagumma',
  oculto: true,  /* oculto por ahora: quitar esta linea para mostrarlo */
  artist: 'Pink Floyd',
  title: 'Ummagumma',
  year: 1969,
  genre: '',
  length: '',
  issue: '',
  navLabel: 'Ummagumma',
  photo: '',
  photoCaption: '',
  resena: [],
  tracks: [],
  picks: [],
  cover: 'assets/covers/ummagumma.jpg'
},

/* ---------- LED ZEPPELIN */
{
  id: 'ledzeppelin1',
  artist: 'Led Zeppelin',
  title: 'Led Zeppelin',
  year: 1969,
  released: '31 de marzo de 1969',
  genre: 'Hard rock &middot; Heavy metal &middot; Blues rock',
  length: '45 min',
  issue: '',
  navLabel: 'Led Zeppelin I',
  photo: 'assets/photos/ledzeppelin1.jpg',
  photoCaption: 'Led Zeppelin, retrato promocional, hacia 1969',
  resena: [
    'El debut de Led Zeppelin llegó en 1969 como una declaración de principios: el blues de raíz llevado a un volumen y una intensidad que hasta entonces no se escuchaban. La guitarra y la producción de Jimmy Page marcan el rumbo, la voz de Robert Plant se mueve entre el susurro y el grito, y la base de John Paul Jones y John Bonham le da al disco un peso que parece venir de otro lugar.',
    'Entre canciones eléctricas de ataque directo, momentos de calma casi folk y largas improvisaciones que dejan respirar a la banda, el álbum muestra un grupo que ya sabe lo que quiere ser. Es el punto de partida de una de las carreras más influyentes del rock, con el dirigible de la portada como emblema.'
  ],
  tracks: [
    { side: null, items: [
      ['Good Times Bad Times', ''],
      ["Babe I'm Gonna Leave You", ''],
      ['You Shook Me', ''],
      ['Dazed and Confused', ''],
      ['Your Time Is Gonna Come', ''],
      ['Black Mountain Side', ''],
      ['Communication Breakdown', ''],
      ["I Can't Quit You Baby", ''],
      ['How Many More Times', '']
    ]}
  ],
  picks: [
    ['Good Times Bad Times', 'Un arranque seco y contundente: el riff y la batería de Bonham anuncian de entrada de qué está hecho el grupo.'],
    ["Babe I'm Gonna Leave You", 'Pasa de la guitarra acústica delicada al estallido eléctrico, y muestra el contraste que sostiene todo el disco.'],
    ['Dazed and Confused', 'Un blues oscuro y tenso que se estira y se transforma, con el arco de violín de Page como sello.']
  ],
  cover: 'assets/covers/ledzeppelin1.jpg'
},

/* ---------- LED ZEPPELIN II */
{
  id: 'ledzeppelin2',
  artist: 'Led Zeppelin',
  title: 'Led Zeppelin II',
  year: 1969,
  released: '31 de octubre de 1969',
  genre: 'Hard rock &middot; Blues rock &middot; Heavy metal',
  length: '41 min',
  issue: '',
  navLabel: 'Led Zeppelin II',
  photo: 'assets/photos/ledzeppelin2.jpg',
  photoCaption: 'Led Zeppelin con discos de oro, hacia 1969',
  resena: [
    'Led Zeppelin II salió el mismo año que el debut y lleva su fórmula todavía más lejos: riffs más pesados, una banda más ajustada y un sonido que se siente hecho para el escenario. Gestado entre giras, el disco captura la energía de un grupo en pleno ascenso y le da forma a lo que después se llamaría hard rock.',
    'Hay cambios de dinámica, solos de guitarra de gran personalidad, un bajo y una batería que empujan sin descanso y una voz que se atreve con todo. Es un álbum directo y potente, con canciones que siguen marcando la pauta de cómo debe sonar una guitarra eléctrica.'
  ],
  tracks: [
    { side: null, items: [
      ['Whole Lotta Love', ''],
      ['What Is and What Should Never Be', ''],
      ['The Lemon Song', ''],
      ['Thank You', ''],
      ['Heartbreaker', ''],
      ["Living Loving Maid (She's Just a Woman)", ''],
      ['Ramble On', ''],
      ['Moby Dick', ''],
      ['Bring It On Home', '']
    ]}
  ],
  picks: [
    ['Whole Lotta Love', 'Un riff que se volvió emblema del rock, con un tramo central psicodélico que rompe todas las reglas de una canción de radio.'],
    ['Heartbreaker', 'Guitarra en primer plano, con un solo sin acompañamiento que se ganó su lugar propio en la historia del instrumento.'],
    ['Ramble On', 'Folk y rock se mezclan en una canción de ritmo ligero y melodía memorable, con un bajo que no se detiene.']
  ],
  cover: 'assets/covers/ledzeppelin2.jpg'
},

/* -------------------------------------------------------- LET IT BE */
{
  id: 'letitbe',
  artist: 'The Beatles',
  title: 'Let It Be',
  year: 1970,
  released: '8 de mayo de 1970',
  genre: 'Rock &middot; Pop rock',
  length: '35 min',
  /* la pagina no trae numero de edicion, trae esta bajada */
  issue: 'El último álbum de The Beatles',
  navLabel: 'Let It Be',
  photo: 'assets/photos/letitbe.jpg',
  photoCaption: 'The Beatles en la azotea de Apple, 1969',
  resena: [
    'Let It Be es el canto de despedida de The Beatles, un álbum que mira hacia atrás con la emoción de un final inevitable y, al mismo tiempo, confirma la grandeza de su legado. Más directo y despojado que sus trabajos anteriores, recobra la energía del grupo en vivo y muestra a la banda en su forma más humana: cansada, pero todavía capaz de crear canciones de una belleza sencilla y perdurable.',
    'Entre himnos de esperanza, momentos de introspección y una poderosa despedida en la azotea de Savile Row, Let It Be resume, con honestidad y emoción, la historia de la banda más influyente del siglo XX.'
  ],
  tracks: [
    { side: null, items: [
      ['Two of Us', ''],
      ['Dig a Pony', ''],
      ['Across the Universe', ''],
      ['I Me Mine', ''],
      ['Dig It', ''],
      ['Let It Be', ''],
      ['Maggie Mae', ''],
      ["I've Got a Feeling", ''],
      ['One After 909', ''],
      ['The Long and Winding Road', ''],
      ['For You Blue', ''],
      ['Get Back', '']
    ]}
  ],
  picks: [
    ['Let It Be', 'Un himno sereno y esperanzador que se convirtió en un clásico eterno.'],
    ['Across the Universe', 'Una pieza contemplativa y poética, de una belleza casi espiritual.'],
    ["I've Got a Feeling", 'La energía del grupo en estado puro, con el impulso de sus mejores días.']
  ],
  cover: 'assets/covers/letitbe.jpg'
},

/* ---------- ATOM HEART MOTHER */
{
  id: 'atomheart',
  artist: 'Pink Floyd',
  title: 'Atom Heart Mother',
  year: 1970,
  released: '2 de octubre de 1970',
  genre: 'Rock progresivo &middot; Rock experimental',
  length: '52 min',
  issue: '',
  navLabel: 'Atom Heart Mother',
  photo: 'assets/photos/atomheart.jpg',
  photoCaption: 'Pink Floyd posando, hacia 1970',
  photoPos: 'center 22%',
  resena: [
    'Atom Heart Mother se grabó en los estudios EMI de Abbey Road entre marzo y julio de 1970, y fue el primer disco de Pink Floyd en llegar al número uno de las listas británicas. Ocupa todo el primer lado una suite con el mismo nombre del álbum, de casi veinticuatro minutos y seis partes.',
    'Para esa pieza la banda trabajó con Ron Geesin, coautor de la composición, y con el coro de John Alldis, que toma buena parte de las melodías principales. El segundo lado vuelve a un formato más cercano a la canción, con tres temas del grupo y el collage sonoro de Alan\'s Psychedelic Breakfast, de trece minutos.'
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ['Atom Heart Mother', '']
    ]},
    { side: 'Lado 2', items: [
      ['If', ''],
      ['Summer \'68', ''],
      ['Fat Old Sun', ''],
      ['Alan\'s Psychedelic Breakfast', '']
    ]}
  ],
  picks: [
    ['Atom Heart Mother', 'Una suite de casi veinticuatro minutos donde conviven rock, orquesta y coro.'],
    ['Fat Old Sun', 'Una canción tranquila y luminosa, con una guitarra que crece despacio hacia el final.'],
    ['Alan\'s Psychedelic Breakfast', 'Un desayuno convertido en música, en tres partes y con ruidos cotidianos de cocina.']
  ],
  cover: 'assets/covers/atomheart.jpg'
},

/* ---------- LED ZEPPELIN III */
{
  id: 'ledzeppelin3',
  artist: 'Led Zeppelin',
  title: 'Led Zeppelin III',
  year: 1970,
  released: '23 de octubre de 1970',
  genre: 'Hard rock &middot; Folk rock &middot; Folk psicodélico',
  length: '43 min',
  issue: '',
  navLabel: 'Led Zeppelin III',
  photo: 'assets/photos/ledzeppelin3.jpg',
  photoCaption: 'Led Zeppelin frente a un muro de piedra',
  resena: [
    'Con Led Zeppelin III la banda sorprendió al girar hacia lo acústico. Tras una temporada de retiro en el campo, en una cabaña de Gales, el grupo cambió parte de la electricidad por guitarras acústicas, mandolinas y banjos, sin perder la fuerza que lo definía.',
    'El resultado es un disco más variado y más íntimo: arranca con un grito de batalla, se detiene en baladas y piezas de aire folk, y vuelve al blues pesado cuando hace falta. Mostró que el grupo podía ser contundente sin subir el volumen, y abrió el camino hacia su obra más ambiciosa.'
  ],
  tracks: [
    { side: null, items: [
      ['Immigrant Song', ''],
      ['Friends', ''],
      ['Celebration Day', ''],
      ["Since I've Been Loving You", ''],
      ['Out on the Tiles', ''],
      ['Gallows Pole', ''],
      ['Tangerine', ''],
      ["That's the Way", ''],
      ['Bron-Y-Aur Stomp', ''],
      ['Hats Off to (Roy) Harper', '']
    ]}
  ],
  picks: [
    ['Immigrant Song', 'Un comienzo feroz y ritual, con un grito inicial y un riff que avanza como una marcha.'],
    ["Since I've Been Loving You", 'Un blues lento y largo, donde la voz y la guitarra se entregan por completo a la emoción.'],
    ['Gallows Pole', 'Un viejo tema tradicional que crece compás a compás, de la guitarra acústica solitaria a un final desbordante.']
  ],
  cover: 'assets/covers/ledzeppelin3.jpg'
},

/* ---------------------------------------------------------- MEDDLE */
{
  id: 'meddle',
  artist: 'Pink Floyd',
  title: 'Meddle',
  year: 1971,
  released: '5 de noviembre de 1971',
  genre: 'Rock progresivo &middot; Psicodélico',
  length: '46 min',
  issue: 'N&deg; 12 &middot; Año III &middot; 1971',
  navLabel: 'Meddle',
  photo: 'assets/photos/meddle.jpg',
  photoCaption: 'Roger Waters en Pompeya, 1971',
  resena: [
    'Meddle (1971) muestra a Pink Floyd encontrando una voz propia. Sus canciones alternan fuerza rítmica, calma y experimentación.',
    'Echoes, la extensa pieza final, lleva las guitarras, el órgano y las texturas ambientales hacia un paisaje sonoro singular. El disco anticipa el sonido que la banda desarrollaria en los años siguientes.'
  ],
  tracks: [
    { side: null, items: [
      ['One of These Days', ''],
      ['A Pillow of Winds', ''],
      ['Fearless', ''],
      ['San Tropez', ''],
      ['Seamus', ''],
      ['Echoes', '']
    ]}
  ],
  picks: [
    ['Echoes', 'Un viaje hipnótico.'],
    ['Fearless', 'Una melodía cálida.'],
    ['One of These Days', 'Un arranque contundente.']
  ],
  cover: 'assets/covers/meddle.jpg'
},

/* ---------- LED ZEPPELIN IV */
{
  id: 'ledzeppelin4',
  artist: 'Led Zeppelin',
  title: 'Led Zeppelin IV',
  year: 1971,
  released: '8 de noviembre de 1971',
  genre: 'Hard rock &middot; Folk &middot; Blues rock',
  length: '43 min',
  issue: '',
  navLabel: 'Led Zeppelin IV',
  photo: 'assets/photos/ledzeppelin4.jpg',
  photoCaption: 'Led Zeppelin, retrato hacia 1971',
  resena: [
    'El cuarto disco de Led Zeppelin no lleva título ni el nombre de la banda en la carátula: cada integrante eligió un símbolo propio, y la música tuvo que hablar sola. Es el álbum donde todas las facetas del grupo (el rock pesado, el folk, el blues y un aire casi mítico) conviven en un equilibrio difícil de repetir.',
    'Del golpe seco de la batería de Bonham a la suavidad de las guitarras acústicas, el disco pasa de la furia a la contemplación sin perder unidad. Contiene algunas de las canciones más conocidas del grupo, y suele figurar entre los discos de rock más queridos y citados de todos los tiempos.'
  ],
  tracks: [
    { side: null, items: [
      ['Black Dog', ''],
      ['Rock and Roll', ''],
      ['The Battle of Evermore', ''],
      ['Stairway to Heaven', ''],
      ['Misty Mountain Hop', ''],
      ['Four Sticks', ''],
      ['Going to California', ''],
      ['When the Levee Breaks', '']
    ]}
  ],
  picks: [
    ['Black Dog', 'Un riff retorcido que juega al diálogo entre la voz a capela y la banda, con un ritmo que no da tregua.'],
    ['Stairway to Heaven', 'Una pieza que empieza como una balada acústica y crece por etapas hasta un cierre eléctrico, la más célebre del grupo.'],
    ['When the Levee Breaks', 'Un ritmo de batería enorme y una atmósfera densa y hundida: cierra el disco con una sensación de inmensidad.']
  ],
  cover: 'assets/covers/ledzeppelin4.jpg'
},

/* ---------- OBSCURED BY CLOUDS */
{
  id: 'obscured',
  artist: 'Pink Floyd',
  title: 'Obscured by Clouds',
  year: 1972,
  released: '2 de junio de 1972',
  genre: 'Rock progresivo &middot; Folk rock',
  length: '40 min',
  issue: '',
  navLabel: 'Obscured by Clouds',
  photo: 'assets/photos/obscured.jpg',
  photoCaption: 'Pink Floyd con guitarras acústicas, hacia 1972',
  photoPos: 'center 8%',
  resena: [
    'Obscured by Clouds nació como banda sonora de la película La Vallée. Pink Floyd lo grabó entre febrero y abril de 1972 en el Château d\'Hérouville, en Francia, y lo mezcló en Londres a comienzos de abril. La producción corrió por cuenta de la propia banda.',
    'Al ser música pensada para el cine, el disco alterna temas instrumentales con canciones más breves y directas, de aire folk y rock. Es un álbum corto y sin grandes pretensiones, que muestra a un grupo trabajando con calma entre dos de sus discos más ambiciosos.'
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ['Obscured by Clouds', ''],
      ['When You\'re In', ''],
      ['Burning Bridges', ''],
      ['The Gold It\'s in the...', ''],
      ['Wot\'s... Uh the Deal?', ''],
      ['Mudmen', '']
    ]},
    { side: 'Lado 2', items: [
      ['Childhood\'s End', ''],
      ['Free Four', ''],
      ['Stay', ''],
      ['Absolutely Curtains', '']
    ]}
  ],
  picks: [
    ['Wot\'s... Uh the Deal?', 'Una balada acústica de coros suaves y una guitarra muy cuidada.'],
    ['Free Four', 'El tema más directo del disco, con un ritmo ligero y una letra inquieta.'],
    ['Childhood\'s End', 'Un rock de guitarras y teclados que abre la segunda cara con más fuerza.']
  ],
  cover: 'assets/covers/obscured.jpg'
},

/* ------------------------------------------- DARK SIDE OF THE MOON */
{
  id: 'darkside',
  artist: 'Pink Floyd',
  title: 'The Dark Side of the Moon',
  year: 1973,
  released: '16 de marzo de 1973',
  genre: 'Rock progresivo &middot; Art rock',
  length: '43 min',
  issue: 'N&deg; 08 &middot; Año III &middot; 1973',
  navLabel: 'Dark Side',
  photo: 'assets/photos/darkside.jpg',
  photoCaption: 'Pink Floyd, 1973',
  resena: [
    'Publicado en 1973, The Dark Side of the Moon es la obra más emblemática de Pink Floyd y uno de los discos esenciales del rock. Concebido como un viaje sonoro sobre la condición humana, aborda temas como el paso del tiempo, la presión social, la locura y la muerte, construyendo un relato continuo y cohesionado.',
    'Su producción, de una claridad y ambición poco comunes para la época, combina capas de guitarras, sintetizadores, efectos y una puesta en escena sonora que inmersa al oyente de principio a fin. Un disco que sigue sonando actual, tanto por su profundidad como por su precisión musical.'
  ],
  tracks: [
    { side: null, items: [
      ['Speak to Me', ''],
      ['Breathe (In the Air)', ''],
      ['On the Run', ''],
      ['Time', ''],
      ['The Great Gig in the Sky', ''],
      ['Money', ''],
      ['Us and Them', ''],
      ['Any Colour You Like', ''],
      ['Brain Damage', ''],
      ['Eclipse', '']
    ]}
  ],
  picks: [
    ['Time', 'Una reflexión brillante sobre el paso del tiempo y la vida que se escapa.'],
    ['The Great Gig in the Sky', 'La voz de Clare Torry convierte el dolor y la trascendencia en pura emoción.'],
    ['Us and Them', 'Un retrato lúcido de la división y el conflicto humano, con una atmósfera única.']
  ],
  cover: 'assets/covers/darkside.jpg'
},

/* ---------- HOUSES OF THE HOLY */
{
  id: 'housesoftheholy',
  artist: 'Led Zeppelin',
  title: 'Houses of the Holy',
  year: 1973,
  released: '30 de marzo de 1973',
  genre: 'Hard rock &middot; Art rock',
  length: '41 min',
  issue: '',
  navLabel: 'Houses of the Holy',
  photo: 'assets/photos/housesoftheholy.jpg',
  photoCaption: 'Led Zeppelin, retrato hacia 1973',
  resena: [
    'Houses of the Holy se grabó entre diciembre de 1971 y agosto de 1972, en parte con el estudio móvil de los Rolling Stones instalado en Stargroves y en Headley Grange, y en parte en los estudios Island y Olympic de Londres. Jimmy Page produjo el disco y Eddie Kramer se encargó de la mezcla.',
    'La canción que da nombre al álbum se grabó en esas sesiones pero quedó fuera, y recién se publicó en Physical Graffiti, en 1975. Aun así, el disco muestra a la banda abriéndose a terrenos nuevos dentro del hard rock, con pasajes de aire más cercano al art rock.'
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ['The Song Remains the Same', ''],
      ['The Rain Song', ''],
      ['Over the Hills and Far Away', ''],
      ['The Crunge', '']
    ]},
    { side: 'Lado 2', items: [
      ['Dancing Days', ''],
      ['D\'yer Mak\'er', ''],
      ['No Quarter', ''],
      ['The Ocean', '']
    ]}
  ],
  picks: [
    ['No Quarter', 'Siete minutos de atmósfera densa, con teclados lentos y una guitarra que se desliza entre ellos.'],
    ['The Rain Song', 'Una balada larga y delicada, que crece en capas hasta un cierre amplio.'],
    ['The Song Remains the Same', 'Un arranque veloz y brillante, lleno de guitarras entrelazadas.']
  ],
  cover: 'assets/covers/housesoftheholy.jpg'
},

/* ------------------------------------------------ WISH YOU WERE HERE */
{
  id: 'wywh',
  artist: 'Pink Floyd',
  title: 'Wish You Were Here',
  year: 1975,
  released: '12 de septiembre de 1975',
  genre: 'Rock progresivo &middot; Art rock',
  length: '44 min',
  issue: 'Especial años 70 &middot; 1975',
  navLabel: 'Wish You Were Here',
  photo: 'assets/photos/wywh.jpg',
  photoCaption: 'Afiche de un concierto en el Paramount Theatre, 1971',
  photoPos: 'center 22%',
  resena: [
    'Wish You Were Here (1975) convierte la ausencia en una experiencia sonora. Sus guitarras expresivas y largos pasajes instrumentales evocan la distancia entre las personas, mientras la banda cuestiona la industria musical.',
    'La suite Shine On You Crazy Diamond aporta una dimensión monumental; la canción que da título al álbum, en cambio, es íntima y directa. La obra une nostalgia, crítica y una necesidad profunda de conexión humana.'
  ],
  tracks: [
    { side: null, items: [
      ['Shine On You Crazy Diamond (Pts. I&ndash;V)', '13:32'],
      ['Welcome to the Machine', '7:31'],
      ['Have a Cigar', '5:08'],
      ['Wish You Were Here', '5:40'],
      ['Shine On You Crazy Diamond (Pts. VI&ndash;IX)', '12:29']
    ]}
  ],
  picks: [
    ['Shine On You Crazy Diamond', 'Una travesía instrumental emotiva.'],
    ['Welcome to the Machine', 'Una crítica mecánica y sombría.'],
    ['Wish You Were Here', 'Una despedida cercana e inolvidable.']
  ],
  cover: 'assets/covers/wywh.jpg'
},

/* ---------- PHYSICAL GRAFFITI */
{
  id: 'physicalgraffiti',
  artist: 'Led Zeppelin',
  title: 'Physical Graffiti',
  year: 1975,
  released: '28 de febrero de 1975',
  genre: 'Hard rock',
  length: '83 min',
  issue: '',
  navLabel: 'Physical Graffiti',
  photo: 'assets/photos/physicalgraffiti.jpg',
  photoCaption: 'Plant y Page en concierto, hacia 1975',
  resena: [
    'Physical Graffiti es un álbum doble. Ocho canciones nuevas se grabaron en enero y febrero de 1974 en Headley Grange, con Ron Nevison como ingeniero, y la mezcla final se hizo en julio de ese año en los estudios Olympic de Londres, a cargo de Keith Harwood. Jimmy Page figura como productor.',
    'Su salida se retrasó porque la carátula troquelada, con las ventanas de un edificio que dejan ver distintas imágenes, resultó difícil de fabricar. Quince canciones repartidas en cuatro lados reúnen el rock pesado, el blues y pasajes más lentos y atmosféricos.'
  ],
  tracks: [
    { side: 'Disco 1', items: [
      ['Custard Pie', ''],
      ['The Rover', ''],
      ['In My Time of Dying', ''],
      ['Houses of the Holy', ''],
      ['Trampled Under Foot', ''],
      ['Kashmir', '']
    ]},
    { side: 'Disco 2', start: 7, items: [
      ['In the Light', ''],
      ['Bron-Yr-Aur', ''],
      ['Down by the Seaside', ''],
      ['Ten Years Gone', ''],
      ['Night Flight', ''],
      ['The Wanton Song', ''],
      ['Boogie with Stu', ''],
      ['Black Country Woman', ''],
      ['Sick Again', '']
    ]}
  ],
  picks: [
    ['Kashmir', 'Un riff circular y majestuoso, apoyado en un ritmo que avanza sin apuro.'],
    ['In My Time of Dying', 'Más de once minutos de blues pesado, con slide y una banda a pleno ritmo.'],
    ['Ten Years Gone', 'Una canción melancólica de guitarras superpuestas y un tono de recuerdo.']
  ],
  cover: 'assets/covers/physicalgraffiti.jpg'
},

/* --------------------------------------------- SONGS IN THE KEY OF LIFE */
{
  id: 'songs',
  artist: 'Stevie Wonder',
  title: 'Songs in the Key of Life',
  year: 1976,
  released: '28 de septiembre de 1976',
  genre: 'Soul &middot; Funk &middot; R&amp;B',
  length: '1 h 45 min',
  issue: 'N.&ordm; 01 &middot; Discos que marcaron una época',
  navLabel: 'Songs in the Key of Life',
  photo: 'assets/photos/songs.jpg',
  photoCaption: 'Stevie Wonder tocando el órgano, hacia 1976',
  photoPos: 'center 30%',
  resena: [
    'Songs in the Key of Life es la obra cumbre de Stevie Wonder y uno de los discos más ambiciosos de la música popular. Publicado en 1976, es un viaje sonoro y espiritual que combina soul, funk, R&amp;B, jazz y pop con una diversidad, una calidez y una claridad de propósito pocas veces igualadas.',
    'Más que una colección de canciones, es un retrato panorámico de la vida: el amor, la fe, la injusticia social, la alegría cotidiana y la búsqueda de un mundo más justo conviven en un flujo musical elogioso y vibrante.',
    'Con arreglos deslumbrantes, melodías memorables y una producción de enorme riqueza, el álbum reafirma a Stevie Wonder como un artista total, capaz de unir virtuosismo, compromiso y una profunda sensibilidad humana.'
  ],
  tracks: [
    { side: 'LP (17 canciones)', items: [
      ["Love's in Need of Love Today", ''],
      ['Have a Talk with God', ''],
      ['Village Ghetto Land', ''],
      ['Contusion', ''],
      ['Sir Duke', ''],
      ['I Wish', ''],
      ['Knocks Me Off My Feet', ''],
      ['Pastime Paradise', ''],
      ['Summer Soft', ''],
      ['Ordinary Pain', ''],
      ["Isn't She Lovely", ''],
      ['Joy Inside My Tears', ''],
      ['Black Man', ''],
      ['Ngiculela &ndash; Es Una Historia &ndash; I Am Singing', ''],
      ["If It's Magic", ''],
      ['As', ''],
      ['Another Star', '']
    ]},
    { side: 'EP adicional (4 canciones)', items: [
      ['Saturn', ''],
      ['Ebony Eyes', ''],
      ['All Day Sucker', ''],
      ["Easy Goin' Evening (My Mama's Call)", '']
    ]}
  ],
  picks: [
    ['Sir Duke', 'Un homenaje festivo y contagioso a Duke Ellington, que celebra el poder unificador de la música con un ritmo irresistible y un arreglo brillante.'],
    ["Isn't She Lovely", 'La conmovedora celebración del nacimiento de su hija, una de las melodías más queridas y luminosas del álbum.'],
    ['Pastime Paradise', 'Una reflexión profunda y actual sobre la ilusión del éxito y la necesidad de buscar un sentido más auténtico en la vida.']
  ],
  cover: 'assets/covers/songs.jpg'
},

/* ---------- PRESENCE */
{
  id: 'presence',
  artist: 'Led Zeppelin',
  title: 'Presence',
  year: 1976,
  released: '2 de abril de 1976',
  genre: 'Hard rock &middot; Blues rock',
  length: '45 min',
  issue: '',
  navLabel: 'Presence',
  photo: 'assets/photos/presence.jpg',
  photoCaption: 'Foto promocional de The Song Remains the Same, 1976',
  resena: [
    'Presence se grabó en solo dieciocho días, entre el 9 y el 27 de noviembre de 1975, en los estudios Musicland de Múnich. Robert Plant cantó sus partes en silla de ruedas, y Jimmy Page figura como productor.',
    'Es un disco de guitarras en primer plano, que abre con Achilles Last Stand, de más de diez minutos, y cierra con Tea for One, de casi diez. Entre ambos hay rock directo, blues y un tono áspero que lo distingue de otros trabajos de la banda.'
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ['Achilles Last Stand', ''],
      ['For Your Life', ''],
      ['Royal Orleans', '']
    ]},
    { side: 'Lado 2', items: [
      ['Nobody\'s Fault but Mine', ''],
      ['Candy Store Rock', ''],
      ['Hots on for Nowhere', ''],
      ['Tea for One', '']
    ]}
  ],
  picks: [
    ['Achilles Last Stand', 'Una carrera de más de diez minutos, con guitarras superpuestas y un ritmo que no afloja.'],
    ['Nobody\'s Fault but Mine', 'Un blues nervioso y rápido, con la guitarra y la armónica en pleno empuje.'],
    ['Tea for One', 'Un blues lento y melancólico que cierra el disco con calma.']
  ],
  cover: 'assets/covers/presence.jpg'
},

/* --------------------------------------------------------- ANIMALS */
{
  id: 'animals',
  artist: 'Pink Floyd',
  title: 'Animals',
  year: 1977,
  released: '21 de enero de 1977',
  genre: 'Rock progresivo &middot; Art rock',
  length: '41 min',
  issue: 'Año II &middot; N&deg; 8 &middot; Octubre 1977',
  navLabel: 'Animals',
  photo: 'assets/photos/animals.jpg',
  photoCaption: 'Pink Floyd en vivo, gira de 1977',
  resena: [
    'Animals (1977) retrata una sociedad atravesada por la ambición, el poder y la obediencia. Sus extensas composiciones combinan guitarras ásperas, tensión dramática y una crítica social expresada mediante metáforas animales.',
    'El resultado es uno de los trabajos más sombríos e intensos de Pink Floyd.'
  ],
  tracks: [
    { side: null, items: [
      ['Pigs on the Wing (Part One)', ''],
      ['Dogs', ''],
      ['Pigs (Three Different Ones)', ''],
      ['Sheep', ''],
      ['Pigs on the Wing (Part Two)', '']
    ]}
  ],
  picks: [
    ['Dogs', 'Una pieza de tensión creciente.'],
    ['Pigs', 'Sarcasmo y guitarras incisivas.'],
    ['Sheep', 'Un desenlace feroz.']
  ],
  cover: 'assets/covers/animals.jpg'
},

/* ---------- DIRE STRAITS (MAQUETA) */
{
  id: 'direstraits',
  artist: 'Dire Straits',
  title: 'Dire Straits',
  year: 1978,
  released: '9 de junio de 1978',
  genre: 'Blues rock &middot; Pub rock',
  length: '42 min',
  issue: '',
  navLabel: 'Dire Straits',
  photo: 'assets/photos/direstraits.jpg',
  photoCaption: 'Dire Straits, hacia 1978',
  resena: [
    'El debut de Dire Straits se grabó en los estudios Basing Street, en Londres, entre el 13 de febrero y el 5 de marzo de 1978, con Muff Winwood como productor. La formación era la de un cuarteto: Mark Knopfler en voz y guitarras, David Knopfler en guitarra rítmica, John Illsley en bajo y Pick Withers en batería. Todas las canciones llevan la firma de Mark Knopfler.',
    'El disco salió en el Reino Unido el 9 de junio de 1978 por Vertigo y llegó al quinto lugar de las listas británicas. "Sultans of Swing" fue el sencillo que lo impulsó, con un octavo puesto en el Reino Unido y un cuarto en el Billboard Hot 100 de Estados Unidos. En ese país el álbum alcanzó el segundo lugar y más tarde recibió doble platino en ambos mercados.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Down to the Waterline', ''],
      ['Water of Love', ''],
      ['Setting Me Up', ''],
      ['Six Blade Knife', ''],
      ['Southbound Again', '']
    ]},
    { side: 'Lado B', items: [
      ['Sultans of Swing', ''],
      ['In the Gallery', ''],
      ['Wild West End', ''],
      ['Lions', '']
    ]}
  ],
  picks: [
    ['Sultans of Swing', 'El gran sencillo del disco, un relato de una banda de jazz de barrio con el sello de guitarra de Knopfler.'],
    ['Down to the Waterline', 'Apertura de aire nocturno y urbano, con la guitarra limpia que define el sonido del grupo.'],
    ['Water of Love', 'Tema de ritmo pausado donde Knopfler usa una guitarra National, de sonido metálico y bluesero.']
  ],
  cover: 'assets/covers/direstraits.jpg'
},

/* -------------------------------------------------------- THE WALL */
{
  id: 'wall',
  artist: 'Pink Floyd',
  title: 'The Wall',
  year: 1979,
  released: '30 de noviembre de 1979',
  genre: 'Rock progresivo &middot; Art rock',
  length: '81 min',
  issue: 'N.&ordm; 03 &middot; Discos que marcaron una época',
  navLabel: 'The Wall',
  photoCaption: 'Los martillos en marcha, imagen de The Wall',
  resena: [
    'The Wall es la obra más ambiciosa y personal de Pink Floyd. Concebido por Roger Waters como un relato conceptual, el álbum narra la gradual alienación de Pink, una figura que, golpeada por la guerra, una educación represiva, la fama y el aislamiento afectivo, levanta un "muro" emocional para protegerse del mundo. El resultado es un doble LP de enorme fuerza dramática, donde la banda combina su maestría sonora con una narrativa de gran impacto.',
    'Musicalmente, The Wall lleva el rock progresivo a un terreno más directo y teatral, con pasajes íntimos, momentos de gran intensidad y coros monumentales (como el inolvidable "Another Brick in the Wall, Part II"). Más que un disco, es una experiencia completa: una reflexión sobre la soledad, el control y la deshumanización de la vida moderna que, a más de cuatro décadas de su lanzamiento, sigue resonando con plena vigencia.'
  ],
  tracks: [
    { side: 'Disco 1', items: [
      ['In the Flesh?', '3:19'],
      ['The Thin Ice', '2:26'],
      ['Another Brick in the Wall (Part I)', '3:10'],
      ['The Happiest Days of Our Lives', '1:50'],
      ['Another Brick in the Wall (Part II)', '3:59'],
      ['Mother', '5:34'],
      ['Goodbye Blue Sky', '2:47'],
      ['Empty Spaces', '2:07'],
      ['Young Lust', '3:29'],
      ['One of My Turns', '3:37'],
      ["Don't Leave Me Now", '4:08'],
      ['Another Brick in the Wall (Part III)', '1:14']
    ]},
    { side: 'Disco 2', start: 13, items: [
      ['Goodbye Cruel World', '1:13'],
      ['Hey You', '4:40'],
      ['Is There Anybody Out There?', '2:44'],
      ['Nobody Home', '3:26'],
      ["Vernon's Little Gil", '1:07'],
      ['Bring the Boys Back Home', '1:27'],
      ['Comfortably Numb', '6:21'],
      ['The Show Must Go On', '1:36'],
      ['In the Flesh', '4:18'],
      ['Run Like Hell', '4:23'],
      ['Waiting for the Worms', '3:58'],
      ['Stop', '0:30'],
      ['The Trial', '5:13'],
      ['Outside the Wall', '1:46']
    ]}
  ],
  picks: [
    ['Another Brick in the Wall (Part II)', 'El tema más emblemático del disco. Su potente estribillo, con el célebre coro infantil, se convirtió en un himno contra la rígida educación y el conformismo.'],
    ['Comfortably Numb', 'Una de las cumbres de Pink Floyd. La voz de David Gilmour y su solos de guitarra construyen un clima de belleza y desolación que resume la esencia emocional del álbum.'],
    ['Hey You', 'Un llamado desesperado a la comunicación, donde Pink intenta romper el muro que lo aísla. Directa, conmovedora y de una gran carga humana.']
  ],
  cover: 'assets/covers/wall.jpg'
},

/* ---------- IN THROUGH THE OUT DOOR */
{
  id: 'inthroughtheoutdoor',
  artist: 'Led Zeppelin',
  title: 'In Through the Out Door',
  year: 1979,
  released: '24 de agosto de 1979',
  genre: 'Hard rock &middot; Art rock',
  length: '43 min',
  issue: '',
  navLabel: 'In Through the Out Door',
  photo: 'assets/photos/inthroughtheoutdoor.jpg',
  photoCaption: 'Led Zeppelin en un campo, hacia 1979',
  resena: [
    'In Through the Out Door se grabó en tres semanas, entre noviembre y diciembre de 1978, en los estudios Polar de Estocolmo, y después se mezcló en el estudio que Jimmy Page tenía en su casa de Plumpton. John Paul Jones coescribió seis de las siete canciones, y eso se nota en el protagonismo de los teclados.',
    'El disco suena más abierto y sintetizado que los anteriores. Carouselambra, de más de diez minutos, es su pieza más larga, y All My Love y Fool in the Rain muestran un lado más melódico del grupo.'
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ['In the Evening', ''],
      ['South Bound Saurez', ''],
      ['Fool in the Rain', ''],
      ['Hot Dog', '']
    ]},
    { side: 'Lado 2', items: [
      ['Carouselambra', ''],
      ['All My Love', ''],
      ['I\'m Gonna Crawl', '']
    ]}
  ],
  picks: [
    ['In the Evening', 'Un comienzo largo y tenso, que crece desde un zumbido hasta un riff pesado.'],
    ['Fool in the Rain', 'Una canción alegre, con ritmo de samba y un cambio de aire a mitad de camino.'],
    ['All My Love', 'Una balada de teclados amplios y un coro muy cantable.']
  ],
  cover: 'assets/covers/inthroughtheoutdoor.jpg'
},

/* ---------- COMMUNIQUÉ (MAQUETA) */
{
  id: 'communique',
  artist: 'Dire Straits',
  title: 'Communiqué',
  year: 1979,
  released: '15 de junio de 1979',
  genre: 'Rock de raíces',
  length: '43 min',
  issue: '',
  navLabel: 'Communiqué',
  photo: 'assets/photos/communique.jpg',
  photoCaption: 'Dire Straits, hacia 1979',
  resena: [
    'Communiqué se grabó del 28 de noviembre al 12 de diciembre de 1978 en los estudios Compass Point, en las Bahamas, y se mezcló en enero de 1979 en Muscle Shoals Sound, en Alabama. La producción quedó a cargo de Jerry Wexler y Barry Beckett, ambos ligados al sonido de Muscle Shoals, y Beckett aportó además los teclados. La banda seguía siendo el cuarteto original, con Mark y David Knopfler, John Illsley y Pick Withers.',
    'Llegó unos ocho meses después del debut, alcanzó el quinto puesto en el Reino Unido y el undécimo en Estados Unidos, y fue platino en el Reino Unido. "Lady Writer" fue el sencillo de mayor presencia. Es el último disco con David Knopfler y con la formación original.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Once Upon a Time in the West', ''],
      ['News', ''],
      ['Where Do You Think You\'re Going?', ''],
      ['Communiqué', '']
    ]},
    { side: 'Lado B', items: [
      ['Lady Writer', ''],
      ['Angel of Mercy', ''],
      ['Portobello Belle', ''],
      ['Single-Handed Sailor', ''],
      ['Follow Me Home', '']
    ]}
  ],
  picks: [
    ['Once Upon a Time in the West', 'Apertura de tono cinematográfico, con un solo de guitarra largo y de ritmo contenido.'],
    ['Lady Writer', 'El sencillo del álbum, de ritmo ágil y muy cercano al sonido del debut.'],
    ['Where Do You Think You\'re Going?', 'Canción de ritmo medio, de las más directas del repertorio del disco.']
  ],
  cover: 'assets/covers/communique.jpg'
},

/* ---------- MAKING MOVIES (MAQUETA) */
{
  id: 'makingmovies',
  artist: 'Dire Straits',
  title: 'Making Movies',
  year: 1980,
  released: '17 de octubre de 1980',
  genre: 'Rock de raíces',
  length: '38 min',
  issue: '',
  navLabel: 'Making Movies',
  photo: 'assets/photos/makingmovies.jpg',
  photoCaption: 'Dire Straits en concierto, hacia 1980',
  resena: [
    'Making Movies se grabó entre el 20 de junio y el 25 de agosto de 1980 en el Power Station de Nueva York. Mark Knopfler escogió como productor a Jimmy Iovine, que había trabajado con Patti Smith y Bruce Springsteen, y este ayudó a sumar al teclista Roy Bittan. Durante las sesiones David Knopfler dejó la banda y Mark regrabó sus partes de guitarra.',
    'El disco llegó al cuarto lugar en el Reino Unido y recibió doble platino allí. "Romeo and Juliet" fue sencillo y llegó al octavo puesto británico. "Tunnel of Love" abre el álbum con más de ocho minutos y fue incluida en la película An Officer and a Gentleman, de 1982.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Tunnel of Love', ''],
      ['Romeo and Juliet', ''],
      ['Skateaway', '']
    ]},
    { side: 'Lado B', items: [
      ['Expresso Love', ''],
      ['Hand in Hand', ''],
      ['Solid Rock', ''],
      ['Les Boys', '']
    ]}
  ],
  picks: [
    ['Tunnel of Love', 'Apertura larga que parte de un fragmento de un vals de Rodgers y Hammerstein y crece hacia un final de guitarra.'],
    ['Romeo and Juliet', 'Balada de guitarra National, el mayor sencillo del disco en el Reino Unido.'],
    ['Skateaway', 'Tema de ritmo fluido que cierra el lado A, con una de las líneas melódicas más recordadas del álbum.']
  ],
  cover: 'assets/covers/makingmovies.jpg'
},

/* ---------- CODA */
{
  id: 'coda',
  artist: 'Led Zeppelin',
  title: 'Coda',
  year: 1982,
  released: '26 de noviembre de 1982',
  genre: 'Hard rock',
  length: '33 min',
  issue: '',
  navLabel: 'Coda',
  photo: 'assets/photos/coda.jpg',
  photoCaption: 'Recorte de prensa sobre la muerte de John Bonham, 1980',
  photoPos: 'center 15%',
  resena: [
    'Coda se publicó para cumplir compromisos contractuales con Atlantic Records y para cubrir reclamos de impuestos por ganancias anteriores. Reúne material que había quedado fuera de los discos de estudio, junto a registros en vivo, y no es un álbum pensado como un conjunto.',
    'We\'re Gonna Groove se grabó en vivo en el Royal Albert Hall el 9 de enero de 1970, y Wearing and Tearing salió de las sesiones de Polar de noviembre de 1978. Bonzo\'s Montreux, firmada por John Bonham, es una pieza de batería con efectos.'
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ['We\'re Gonna Groove', ''],
      ['Poor Tom', ''],
      ['I Can\'t Quit You Baby', ''],
      ['Walter\'s Walk', '']
    ]},
    { side: 'Lado 2', items: [
      ['Ozone Baby', ''],
      ['Darlene', ''],
      ['Bonzo\'s Montreux', ''],
      ['Wearing and Tearing', '']
    ]}
  ],
  picks: [
    ['Wearing and Tearing', 'Un rock veloz y crudo, de las últimas sesiones del grupo en estudio.'],
    ['Bonzo\'s Montreux', 'Un solo de batería tratado con efectos, firmado por Bonham.'],
    ['I Can\'t Quit You Baby', 'Un blues grabado en vivo, lento y de mucho peso.']
  ],
  cover: 'assets/covers/coda.jpg'
},

/* ---------- LOVE OVER GOLD (MAQUETA) */
{
  id: 'loveovergold',
  artist: 'Dire Straits',
  title: 'Love Over Gold',
  year: 1982,
  released: '24 de septiembre de 1982',
  genre: 'Rock jazz &middot; Rock progresivo',
  length: '41 min',
  issue: '',
  navLabel: 'Love Over Gold',
  photo: 'assets/photos/loveovergold.jpg',
  photoCaption: 'Dire Straits, hacia 1982',
  photoPos: 'center 30%',
  resena: [
    'Love over Gold se grabó entre el 8 de marzo y el 11 de junio de 1982 en el Power Station de Nueva York. Mark Knopfler lo produjo, con Neil Dorfsman como ingeniero, y el disco tiene solo cinco temas, todos suyos. La formación era Knopfler, Hal Lindes, John Illsley, Alan Clark y Pick Withers, con Mike Mainieri en vibráfono y marimba en dos temas.',
    'Fue número uno en el Reino Unido, Australia, Italia y varios países más, y doble platino británico. "Private Investigations" llegó al segundo puesto en el Reino Unido. Fue el último álbum con Pick Withers, a quien reemplazó Terry Williams.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Telegraph Road', ''],
      ['Private Investigations', '']
    ]},
    { side: 'Lado B', items: [
      ['Industrial Disease', ''],
      ['Love over Gold', ''],
      ['It Never Rains', '']
    ]}
  ],
  picks: [
    ['Telegraph Road', 'Tema de más de catorce minutos que crece por etapas hasta un largo cierre instrumental.'],
    ['Private Investigations', 'Pieza de clima sombrío y tempo lento, con vibráfono y marimba, que fue sencillo.'],
    ['Industrial Disease', 'Canción de ritmo más enérgico y tono irónico, editada como sencillo en Estados Unidos.']
  ],
  cover: 'assets/covers/loveovergold.jpg'
},

/* ---------- YENDO DE LA CAMA AL LIVING (MAQUETA) */
{
  id: 'yendocama',
  artist: 'Charly García',
  title: 'Yendo de la cama al living',
  year: 1982,
  released: '28 de octubre de 1982',
  genre: 'Pop rock &middot; Art pop &middot; Pop progresivo &middot; New wave',
  length: '35 min',
  issue: '',
  navLabel: 'Yendo de la cama al living',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el primer disco de Charly García como solista. Lo grabó en agosto de 1982 en los estudios ION y Panda, con producción suya, y se publicó en octubre de ese año, en el último tramo de la dictadura argentina y poco después de la Guerra de Malvinas.',
    'Reunió a varios músicos conocidos: Luis Alberto Spinetta y Pedro Aznar tocan en el disco, y cantan junto a Charly en «Peluca telefónica». Nito Mestre aparece en «Superhéroes» y León Gieco en «Yo no quiero volverme tan loco», acreditado con otro nombre por una restricción contractual. Llegó al primer lugar de ventas en Argentina, Chile y Uruguay en 1982.'
  ],
  tracks: [
    { side: null, items: [
      ['Yendo de la cama al living', ''],
      ['Superhéroes', ''],
      ['No bombardeen Buenos Aires', ''],
      ['Vos también estabas verde', ''],
      ['Yo no quiero volverme tan loco', ''],
      ['Canción de dos por tres', ''],
      ['Peluca telefónica', ''],
      ['Inconsciente colectivo', '']
    ]}
  ],
  picks: [
    ['Yendo de la cama al living', 'El tema que da nombre al disco y lo abre, con el pop rock de sintetizadores del comienzo de su carrera solista.'],
    ['No bombardeen Buenos Aires', 'Canción de tono irónico y urgente, escrita en pleno clima posterior a la guerra.'],
    ['Peluca telefónica', 'Composición compartida con Spinetta y Aznar, en la que los tres cantan.']
  ],
  cover: 'assets/covers/yendocama.jpg'
},

/* --------------------------------------------------- THE FINAL CUT */
{
  id: 'finalcut',
  artist: 'Pink Floyd',
  title: 'The Final Cut',
  year: 1983,
  released: '21 de marzo de 1983',
  genre: 'Rock progresivo &middot; Art rock',
  length: '46 min',
  issue: 'N.&ordm; 27 &middot; Primavera 1983',
  navLabel: 'The Final Cut',
  photo: 'assets/photos/finalcut.jpg',
  photoCaption: 'Foto de la época de The Final Cut, 1983',
  resena: [
    'Con The Final Cut, Pink Floyd entrega en 1983 su obra más sombría, introspectiva y explícitamente política. Concebido en gran medida por Roger Waters, el álbum retoma el hilo de The Wall, pero desde una perspectiva más directa y despojada: la guerra, la memoria y la fractura emocional (tanto individual como colectiva) se convierten aquí en el eje de un relato amargo y profundamente humano.',
    'A lo largo de sus doce piezas, el disco traza un mosaico de recuerdos, pérdidas y desilusiones, con la guerra de las Malvinas como sombra contemporánea y la herencia de la Segunda Guerra Mundial latiendo en el trasfondo. La música, contenida y de gran carga atmosférica, privilegia la canción y la narración, con arreglos sobrios, orquestaciones precisas y la voz de Waters en primer plano, igual de vulnerable que combativa.',
    'The Final Cut no es un disco de concesiones, sino un cierre doloroso: una elegía sobre las cicatrices que dejan los conflictos, la política de poder y el desgaste de las ilusiones.'
  ],
  tracks: [
    { side: null, items: [
      ['The Post War Dream', ''],
      ['Your Possible Pasts', ''],
      ['One of the Few', ''],
      ["The Hero's Return", ''],
      ["The Gunner's Dream", ''],
      ['Paranoid Eyes', ''],
      ['Get Your Filthy Hands Off My Desert', ''],
      ['The Fletcher Memorial Home', ''],
      ['Southampton Dock', ''],
      ['The Final Cut', ''],
      ['Not Now John', ''],
      ['Two Suns in the Sunset', '']
    ]}
  ],
  picks: [
    ["The Gunner's Dream", 'Un retrato hipnótico y desolador del combatiente, donde el sueño de la guerra se revela como una ilusión trágica, sostenida por una de las atmósferas más logradas del disco.'],
    ['The Final Cut', 'La pieza central y más directa, un ajuste de cuentas con la idea del sacrificio y la manipulación política, que condensa el tono elegíaco y la rabia contenida del álbum.'],
    ['Two Suns in the Sunset', 'Un final sobrecogedor: la visión de un mundo al borde de la aniquilación, donde la guerra se extiende del pasado al futuro en una imagen de devastadora claridad.']
  ],
  cover: 'assets/covers/finalcut.jpg'
},

/* ---------- CLICS MODERNOS (MAQUETA) */
{
  id: 'clicsmodernos',
  artist: 'Charly García',
  title: 'Clics modernos',
  year: 1983,
  released: '5 de noviembre de 1983',
  genre: 'New wave',
  length: '33 min',
  issue: '',
  navLabel: 'Clics modernos',
  photo: '',
  photoCaption: '',
  resena: [
    'Charly García grabó y mezcló este segundo disco solista en 1983 en los estudios Electric Lady de Nueva York, junto al ingeniero Joe Blaney, con quien lo produjo. Salió en noviembre de ese año, en los últimos meses de la dictadura cívico-militar argentina.',
    'Participaron Pedro Aznar (bajo fretless y voces), Larry Carlton (guitarra eléctrica en tres temas) y Casey Scheuerell (batería). En los teclados y la programación se usaron equipos como Roland Jupiter-6, caja de ritmos TR-808 y sampleador Emulator I. Rolling Stone lo ubicó en el puesto 2 de los 100 mejores discos del rock argentino (2013).'
  ],
  tracks: [
    { side: null, items: [
      ['Nos siguen pegando abajo (Pecado mortal)', ''],
      ['No soy un extraño', ''],
      ['Dos cero uno (Transas)', ''],
      ['Nuevos trapos', ''],
      ['Bancate ese defecto', ''],
      ['No me dejan salir', ''],
      ['Los dinosaurios', ''],
      ['Plateado sobre plateado (Huellas en el mar)', ''],
      ['Ojos de video tape', '']
    ]}
  ],
  picks: [
    ['Los dinosaurios', 'Una de las canciones más recordadas del disco, con guitarra de Larry Carlton.'],
    ['Nuevos trapos', 'Tema de ritmo bailable con saxo de Doug Norwine.'],
    ['Plateado sobre plateado (Huellas en el mar)', 'El cierre más largo del disco, de clima más atmosférico.']
  ],
  cover: 'assets/covers/clicsmodernos.jpg'
},

/* ----------------------------------------------------- SODA STEREO */
{
  id: 'soda84',
  artist: 'Soda Stereo',
  title: 'Soda Stereo',
  year: 1984,
  released: '27 de agosto de 1984',
  /* la pagina de este disco no trae genero */
  genre: 'New wave &middot; Pop rock',
  length: '35 min',
  issue: 'N&deg; 08',
  navLabel: 'Soda Stereo',
  photo: 'assets/photos/soda84.jpg',
  photoCaption: 'Soda Stereo, 1984',
  resena: [
    'El debut de Soda Stereo marca el punto de partida del rock latinoamericano moderno. Con una mezcla fresca de new wave, post-punk y pop, el trío argentino construye un sonido elegante, minimalista y a la vez lleno de energía. Las guitarras brillantes, los sintetizadores y la voz de Cerati anticipan la identidad que marcaría a toda una generación. Es un disco directo, juvenil y sorprendentemente sólido, que muestra una banda en plena búsqueda, pero ya con una personalidad inconfundible.'
  ],
  tracks: [
    { side: null, items: [
      ['&iquest;Por qu&eacute; no puedo ser del Jet-Set?', ''],
      ['Sobredosis de TV', ''],
      ['Te hacen falta vitaminas', ''],
      ['Trátame suavemente', ''],
      ['Dietético', ''],
      ['Tele-Ka', ''],
      ['Ni un segundo', ''],
      ['Un misil en mi placard', ''],
      ['El tiempo es dinero', ''],
      ['Afrodisíacos', '']
    ]}
  ],
  picks: [
    ['Trátame suavemente', 'La gran bisagra del disco. Una balada pop que ya muestra la sensibilidad y el magnetismo de Cerati.'],
    ['Sobredosis de TV', 'Una crítica genialmente simple y directa a la cultura mediática, con un ritmo hipnótico y contagioso.'],
    ['Te hacen falta vitaminas', 'Irónica, fresca y con un pulso new wave irresistible. Resume la actitud juvenil y desinhibida de la banda.']
  ],
  cover: 'assets/covers/soda84.jpg'
},

/* ---------- LA VOZ DE LOS '80 */
{
  id: 'lavozdelos80',
  artist: 'Los Prisioneros',
  title: "La voz de los '80",
  year: 1984,
  released: '13 de diciembre de 1984',
  genre: 'New wave &middot; Ska &middot; Reggae &middot; Post-punk',
  length: '40 min',
  issue: '',
  navLabel: "La voz de los '80",
  photo: 'assets/photos/lavozdelos80.jpg',
  photoCaption: 'Los Prisioneros ante un muro, hacia 1984',
  resena: [
    "Con La voz de los '80, Los Prisioneros debutaron en 1984 con un pop de sonido austero y letras directas, escritas desde la mirada de jóvenes que veían su país sin adornos. Las canciones hablan de la calle, la televisión, el consumo y la identidad latinoamericana, con una ironía afilada y estribillos que se pegan al primer escucha.",
    'El álbum fijó el tono del grupo: temas breves, humor ácido y una distancia crítica frente al mundo que los rodeaba. Con el tiempo se convirtió en un clásico del rock en español y en un retrato de su época.'
  ],
  tracks: [
    { side: null, items: [
      ["La Voz de los '80", ''],
      ['Brigada de Negro', ''],
      ['Latinoamérica es un Pueblo al Sur de Estados Unidos', ''],
      ['Eve-Evelyn', ''],
      ['Sexo', ''],
      ['¿Quién mató a Marilyn?', ''],
      ['Paramar', ''],
      ['No Necesitamos Banderas', ''],
      ['Mentalidad Televisiva', ''],
      ['Nunca Quedas Mal Con Nadie', '']
    ]}
  ],
  picks: [
    ["La Voz de los '80", 'La canción que da nombre al disco: un retrato rápido y sin rodeos de una generación que quiere hablar con voz propia.'],
    ['Latinoamérica es un Pueblo al Sur de Estados Unidos', 'Un título que ya es una frase de manifiesto: ironía política y mirada latinoamericana en una canción que se queda en la cabeza.'],
    ['Sexo', 'Una de las canciones más reconocibles del disco: directa, provocadora y pegajosa.']
  ],
  cover: 'assets/covers/lavozdelos80.jpg'
},

/* ---------- THE SMITHS (MAQUETA) */
{
  id: 'thesmiths',
  artist: 'The Smiths',
  title: 'The Smiths',
  year: 1984,
  released: '20 de febrero de 1984',
  genre: 'Rock alternativo &middot; Indie rock &middot; Post-punk',
  length: '43 min',
  issue: '',
  navLabel: 'The Smiths',
  photo: 'assets/photos/thesmiths.jpg',
  photoCaption: 'The Smiths, hacia 1984',
  resena: [
    'El álbum debut de The Smiths salió en Rough Trade el 20 de febrero de 1984. Se grabó entre septiembre y noviembre de 1983 en estudios de Manchester, Stockport y Londres, con John Porter como productor junto a la banda. Antes existió una versión producida por Troy Tate que se dejó de lado. Todas las letras son de Morrissey y toda la música de Johnny Marr.',
    'La formación era Morrissey en la voz, Marr en guitarras y armónica, Andy Rourke en el bajo y Mike Joyce en la batería, con Paul Carrack como invitado en piano y órgano en tres temas. Llegó al segundo lugar de la lista británica de álbumes y permaneció 33 semanas, sin alcanzar el primero por detrás de Simple Minds. Las primeras críticas fueron mixtas, y la letra de "Suffer Little Children" generó polémica.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Reel Around the Fountain', ''],
      ['You\'ve Got Everything Now', ''],
      ['Miserable Lie', ''],
      ['Pretty Girls Make Graves', ''],
      ['The Hand That Rocks the Cradle', '']
    ]},
    { side: 'Lado B', items: [
      ['Still Ill', ''],
      ['Hand in Glove', ''],
      ['What Difference Does It Make?', ''],
      ['I Don\'t Owe You Anything', ''],
      ['Suffer Little Children', '']
    ]}
  ],
  picks: [
    ['Reel Around the Fountain', 'Apertura lenta y de casi seis minutos que presenta el sonido y las letras de la banda.'],
    ['Hand in Glove', 'Su primer sencillo, de guitarras vivaces y tono romántico.'],
    ['What Difference Does It Make?', 'Uno de los temas más directos y de ritmo más marcado del disco.']
  ],
  cover: 'assets/covers/thesmiths.jpg'
},

/* ---------- PIANO BAR (MAQUETA) */
{
  id: 'pianobar',
  artist: 'Charly García',
  title: 'Piano bar',
  year: 1984,
  released: '22 de septiembre de 1984',
  genre: 'New wave &middot; Pop rock',
  length: '35 min',
  issue: '',
  navLabel: 'Piano bar',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el tercer disco solista de Charly García. Se grabó en los estudios ION de Buenos Aires, casi en vivo y con poca sobregrabación, y se mezcló ese año en Electric Lady Studios de Nueva York. Lo produjo con Joe Blaney.',
    'La banda fue Fito Páez (teclados), Pablo Guyot (guitarras), Alfredo Toth (bajo) y Willy Iturri (batería). En «Rap del exilio» suman Daniel Melingo en saxofón y Fabiana Cantilo en coros, y «Total interferencia» está escrita junto a Spinetta. Fue número uno en ventas en Argentina con certificación de oro.'
  ],
  tracks: [
    { side: null, items: [
      ['Demoliendo hoteles', ''],
      ['Promesas sobre el bidet', ''],
      ['Raros peinados nuevos', ''],
      ['Piano Bar', ''],
      ['No te animás a despegar', ''],
      ['No se va a llamar mi amor', ''],
      ['Tuve tu amor', ''],
      ['Rap del exilio', ''],
      ['Cerca de la revolución', ''],
      ['Total interferencia', '']
    ]}
  ],
  picks: [
    ['Demoliendo hoteles', 'Abre el disco con un tema corto y directo.'],
    ['Piano Bar', 'La canción que da nombre al álbum, con el piano como eje.'],
    ['Total interferencia', 'Cierre del disco, escrito junto a Luis Alberto Spinetta.']
  ],
  cover: 'assets/covers/pianobar.jpg'
},

/* --------------------------------------------------- NADA PERSONAL */
{
  id: 'nadapersonal',
  artist: 'Soda Stereo',
  title: 'Nada Personal',
  year: 1985,
  released: '21 de noviembre de 1985',
  genre: 'New wave &middot; Rock en español',
  length: '40 min',
  issue: '',   /* esta pagina no trae numero de edicion */
  navLabel: 'Nada Personal',
  photo: 'assets/photos/nadapersonal.jpg',
  photoCaption: 'Soda Stereo, 1985',
  resena: [
    'Nada Personal consolida a Soda Stereo como la gran banda del rock en español de los ochenta. Su segundo disco profundiza el sonido new wave del debut, con una producción más cuidada y una identidad propia que equilibra la energía del rock con la sofisticación de los sintetizadores.',
    'Las guitarras se vuelven más filosas, el bajo marca un pulso bailable y los teclados aportan atmósferas modernas y urbanas, acompañando letras que exploran la alienación, el deseo y la vida en la ciudad.'
  ],
  tracks: [
    { side: null, items: [
      ['Nada personal', ''],
      ['Si no fuera por...', ''],
      ['Cuando pase el temblor', ''],
      ['Danza rota', ''],
      ['El cuerpo del delito', ''],
      ['Juego de seducción', ''],
      ['Estoy azulado', ''],
      ['Observándonos (Satélites)', ''],
      ['Imágenes retro', ''],
      ['Ecos', '']
    ]}
  ],
  picks: [
    ['Nada personal', 'El manifiesto del disco. Una canción directa y punzante que mezcla actitud rockera con la sensibilidad new wave del trío.'],
    ['Cuando pase el temblor', 'Uno de sus grandes clásicos. Melancólica y expansiva, con una base rítmica contagiosa y un sintetizador que marca época.'],
    ['Juego de seducción', 'Rítmica y elegante, con un groove bailable que muestra el costado más pop y sofisticado de Soda Stereo.']
  ],
  cover: 'assets/covers/nadapersonal.jpg'
},

/* ---------- MEAT IS MURDER (MAQUETA) */
{
  id: 'meatismurder',
  artist: 'The Smiths',
  title: 'Meat Is Murder',
  year: 1985,
  released: '11 de febrero de 1985',
  genre: 'Indie rock &middot; Post-punk',
  length: '40 min',
  issue: '',
  navLabel: 'Meat Is Murder',
  photo: 'assets/photos/meatismurder.jpg',
  photoCaption: 'The Smiths, hacia 1985',
  resena: [
    'Meat Is Murder es el segundo álbum de estudio de The Smiths y salió en Rough Trade el 11 de febrero de 1985. Se registró entre mediados y diciembre de 1984 en Jam Studios (Londres), Ridge Farm (Surrey) y Fallout Shelter (Chiswick). La banda figura como productora, con Stephen Street como ingeniero, y Johnny Marr escribió la mayoría de las maquetas en su departamento de Earl\'s Court.',
    'El disco tomó un rumbo más político, con canciones sobre el vegetarianismo y el castigo corporal. Marr tocó además piano, guitarra slide y efectos de sonido. Fue el único álbum de estudio del grupo que llegó al primer lugar de la lista británica.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['The Headmaster Ritual', ''],
      ['Rusholme Ruffians', ''],
      ['I Want the One I Can\'t Have', ''],
      ['What She Said', ''],
      ['That Joke Isn\'t Funny Anymore', '']
    ]},
    { side: 'Lado B', items: [
      ['Nowhere Fast', ''],
      ['Well I Wonder', ''],
      ['Barbarism Begins at Home', ''],
      ['Meat Is Murder', '']
    ]}
  ],
  picks: [
    ['The Headmaster Ritual', 'Abre el disco con una crítica a la violencia en la escuela.'],
    ['That Joke Isn\'t Funny Anymore', 'Balada de tempo pausado y casi cinco minutos de duración.'],
    ['Meat Is Murder', 'Tema que da título al disco y expone su postura vegetariana.']
  ],
  cover: 'assets/covers/meatismurder.jpg'
},

/* ---------- BROTHERS IN ARMS (MAQUETA) */
{
  id: 'brothersinarms',
  artist: 'Dire Straits',
  title: 'Brothers in Arms',
  year: 1985,
  released: '17 de mayo de 1985',
  genre: 'Pop rock',
  length: '55 min',
  issue: '',
  navLabel: 'Brothers in Arms',
  photo: 'assets/photos/brothersinarms.jpg',
  photoCaption: 'Dire Straits, hacia 1985',
  photoPos: 'center 40%',
  resena: [
    'Brothers in Arms se grabó entre noviembre de 1984 y febrero de 1985 en los estudios AIR de Montserrat, con mezclas y sobregrabaciones en el Power Station de Nueva York. Lo produjeron Mark Knopfler y Neil Dorfsman, y fue de los primeros discos hechos con una grabadora digital de 24 pistas de Sony, en formato totalmente digital. Hal Lindes dejó la banda al comienzo de las sesiones, y Omar Hakim tocó batería en lugar de Terry Williams, que igual participó en algunas partes.',
    'Fue el primer álbum en superar el millón de copias en formato CD, pasó 14 semanas no consecutivas en el primer lugar del Reino Unido y ha vendido más de 30 millones de copias. Ganó el Grammy a mejor álbum de ingeniería en 1986 y el Brit Award a mejor álbum británico en 1987. Sting aparece en los coros de "Money for Nothing".'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['So Far Away', ''],
      ['Money for Nothing', ''],
      ['Walk of Life', ''],
      ['Your Latest Trick', ''],
      ['Why Worry', '']
    ]},
    { side: 'Lado B', items: [
      ['Ride Across the River', ''],
      ['The Man\'s Too Strong', ''],
      ['One World', ''],
      ['Brothers in Arms', '']
    ]}
  ],
  picks: [
    ['Money for Nothing', 'El sencillo más famoso del disco, con riff pesado y la voz de Sting en el estribillo.'],
    ['Walk of Life', 'Tema ligero y bailable, con órgano al frente, que también fue sencillo.'],
    ['Brothers in Arms', 'Balada lenta que da título al disco y lo cierra.']
  ],
  cover: 'assets/covers/brothersinarms.jpg'
},

/* ---------------------------------------------------------- SIGNOS */
{
  id: 'signos',
  artist: 'Soda Stereo',
  title: 'Signos',
  year: 1986,
  released: '10 de noviembre de 1986',
  genre: 'Rock en español &middot; New wave',
  length: '38 min',
  /* la pagina no trae numero de edicion, trae esta bajada */
  issue: 'Revista privada de música popular',
  navLabel: 'Signos',
  photo: 'assets/photos/signos.jpg',
  photoCaption: 'Soda Stereo, 1986',
  resena: [
    'Signos consolidó a Soda Stereo en una etapa de mayor sofisticación sonora y compositiva. Publicado en 1986, el álbum refina la energía new wave del trío con un pulso más elegante, atmosférico y nocturno: guitarras filosas, sintetizadores discretos y letras cargadas de deseo, distancia y misterio construyen un disco de identidad muy marcada.',
    'Lejos de sonar rígido, Signos equilibra precisión pop y tensión emocional, moviéndose entre señales ocultas, relaciones ambiguas y una sensibilidad urbana muy propia. Es un disco sobrio pero magnético, donde la banda pule su lenguaje y entrega varias de las piezas más memorables de su primera etapa.'
  ],
  tracks: [
    { side: null, items: [
      ['Sin sobresaltos', ''],
      ['El rito', ''],
      ['Prófugos', ''],
      ['No existes', ''],
      ['Persiana americana', ''],
      ['En camino', ''],
      ['Signos', ''],
      ['Final caja negra', '']
    ]}
  ],
  picks: [
    ['Prófugos', 'Una de las cumbres del disco: tensión, deseo y una melodía inolvidable que convirtió a Soda Stereo en un clásico continental.'],
    ['Persiana americana', 'Seductora y filosa, con una guitarra hipnótica y una de las atmósferas más icónicas del rock en español.'],
    ['Signos', 'El corazón conceptual del álbum: elegante, enigmática y cargada de esa sensibilidad nocturna que define todo el disco.']
  ],
  cover: 'assets/covers/signos.jpg'
},

/* ---------- PATEANDO PIEDRAS */
{
  id: 'pateandopiedras',
  artist: 'Los Prisioneros',
  title: 'Pateando piedras',
  year: 1986,
  released: '15 de septiembre de 1986',
  genre: 'Synth-pop &middot; New wave &middot; Post-punk',
  length: '45 min',
  issue: '',
  navLabel: 'Pateando piedras',
  photo: 'assets/photos/pateandopiedras.jpg',
  photoCaption: 'Los Prisioneros en el metro de Santiago, hacia 1986',
  resena: [
    'Pateando piedras (1986) es el segundo disco de Los Prisioneros y el que los consolidó como la voz de toda una generación. Sus canciones miran de frente la desigualdad, la falta de oportunidades y las ganas de salir adelante, con un pop directo y melodías que se aprenden a la primera.',
    'Entre himnos de estribillo claro, momentos más íntimos y letras de enojo contenido, el álbum se volvió una referencia del rock chileno y latinoamericano. Décadas después sigue siendo un símbolo de su época y de las que vinieron.'
  ],
  tracks: [
    { side: null, items: [
      ['Muevan las industrias', ''],
      ['¿Por qué no se van?', ''],
      ['El baile de los que sobran', ''],
      ['Estar solo', ''],
      ['Exijo ser un héroe', ''],
      ['Quieren dinero', ''],
      ['Por favor', ''],
      ['Por qué los ricos', ''],
      ['Una mujer que no llame la atención', ''],
      ['Independencia cultural', '']
    ]}
  ],
  picks: [
    ['Muevan las industrias', 'Un arranque enérgico que pone al disco en marcha con ritmo y urgencia.'],
    ['El baile de los que sobran', 'Uno de los himnos más recordados del grupo: la mirada de quienes se sienten fuera de la fiesta, convertida en canción.'],
    ['Por qué los ricos', 'Una pregunta incómoda hecha sin vueltas, con el tono directo que define al disco.']
  ],
  cover: 'assets/covers/pateandopiedras.jpg'
},

/* ---------- THE QUEEN IS DEAD (MAQUETA) */
{
  id: 'queenisdead',
  artist: 'The Smiths',
  title: 'The Queen Is Dead',
  year: 1986,
  released: '16 de junio de 1986',
  genre: 'Indie rock &middot; Jangle pop &middot; Post-punk',
  length: '37 min',
  issue: '',
  navLabel: 'The Queen Is Dead',
  photo: 'assets/photos/queenisdead.jpg',
  photoCaption: 'The Smiths frente al Salford Lads Club, en Manchester, hacia 1986',
  photoPos: 'center 70%',
  resena: [
    'The Queen Is Dead es el tercer álbum de estudio de The Smiths y salió en Rough Trade el 16 de junio de 1986. Se grabó entre julio y diciembre de 1985 en RAK (Londres), Jacobs Studios (Farnham) y Drone Studios (Manchester), y la mayor parte se registró en el invierno de 1985 en Jacobs. Lo produjeron Morrissey y Johnny Marr, con Stephen Street como ingeniero y John Porter en "Frankly, Mr. Shankly".',
    'En el disco Marr toca guitarras, sampler y marimba, y Morrissey figura como Ann Coates en los coros de "Bigmouth Strikes Again". Alcanzó el segundo puesto de la lista británica y permaneció 22 semanas. Fue el último álbum de la banda acompañado de gira, y la crítica lo elogió ampliamente y aparece en muchas listas de los mejores discos.'
  ],
  tracks: [
    { side: null, items: [
      ['The Queen Is Dead', ''],
      ['Frankly, Mr. Shankly', ''],
      ['I Know It\'s Over', ''],
      ['Never Had No One Ever', ''],
      ['Cemetry Gates', ''],
      ['Bigmouth Strikes Again', ''],
      ['The Boy with the Thorn in His Side', ''],
      ['Vicar in a Tutu', ''],
      ['There Is a Light That Never Goes Out', ''],
      ['Some Girls Are Bigger Than Others', '']
    ]}
  ],
  picks: [
    ['The Queen Is Dead', 'Tema de apertura y título, el más largo del disco, de más de seis minutos.'],
    ['Bigmouth Strikes Again', 'Uno de los temas más conocidos, con coros acreditados a Ann Coates.'],
    ['There Is a Light That Never Goes Out', 'Una de las canciones más recordadas del grupo.']
  ],
  cover: 'assets/covers/queenisdead.jpg'
},

/* ---------- A MOMENTARY LAPSE OF REASON */
{
  id: 'momentary',
  artist: 'Pink Floyd',
  title: 'A Momentary Lapse of Reason',
  year: 1987,
  released: '7 de septiembre de 1987',
  genre: 'Rock progresivo',
  length: '51 min',
  issue: '',
  navLabel: 'A Momentary Lapse of Reason',
  photo: 'assets/photos/momentary.jpg',
  photoCaption: 'Camas en la playa para la portada, 1987',
  resena: [
    'A Momentary Lapse of Reason es el primer disco de Pink Floyd grabado sin Roger Waters. David Gilmour lo produjo junto a Bob Ezrin, y Richard Wright volvió a la banda como músico de sesión pagado. Gran parte de las grabaciones se hizo en Astoria, la casa flotante de Gilmour, además de Mayfair Studios en Londres y A&M Studios en Los Ángeles.',
    'El resultado es un disco de sonido pulido y de ritmos más medidos, con canciones largas que alternan guitarras amplias y teclados. Cierra con Sorrow, de casi nueve minutos, uno de los temas más intensos del álbum.'
  ],
  tracks: [
    { side: 'Lado 1', items: [
      ['Signs of Life', ''],
      ['Learning to Fly', ''],
      ['The Dogs of War', ''],
      ['One Slip', ''],
      ['On the Turning Away', '']
    ]},
    { side: 'Lado 2', items: [
      ['Yet Another Movie', ''],
      ['Round and Around', ''],
      ['A New Machine, Part 1', ''],
      ['Terminal Frost', ''],
      ['A New Machine, Part 2', ''],
      ['Sorrow', '']
    ]}
  ],
  picks: [
    ['Learning to Fly', 'Una canción luminosa y con mucho aire, que abre el disco con paso firme.'],
    ['On the Turning Away', 'Una balada que parte contenida y termina en un solo largo de guitarra.'],
    ['Sorrow', 'Un cierre pesado y lento, con guitarras que se despliegan durante casi nueve minutos.']
  ],
  cover: 'assets/covers/momentary.jpg'
},

/* ---------- LA CULTURA DE LA BASURA */
{
  id: 'culturabasura',
  artist: 'Los Prisioneros',
  title: 'La cultura de la basura',
  year: 1987,
  released: '3 de diciembre de 1987',
  genre: 'Rock &middot; New wave &middot; Techno &middot; Ska',
  length: '59 min',
  issue: '',
  navLabel: 'La cultura de la basura',
  photo: 'assets/photos/culturabasura.jpg',
  photoCaption: 'Los Prisioneros de negro, hacia 1987',
  resena: [
    'La cultura de la basura (1987) muestra a Los Prisioneros con una mirada todavía más ácida. El disco observa con humor y rabia el consumo, la televisión y la superficialidad, y lo hace con canciones de estribillo contundente.',
    'Con catorce temas, alterna himnos directos, piezas más livianas y momentos de ironía. Es un álbum de ritmo ágil y letras que apuntan sin rodeos a la sociedad de su tiempo.'
  ],
  tracks: [
    { side: null, items: [
      ['Somos sólo ruido', ''],
      ['De la cultura de la basura', ''],
      ['Que no destrocen tu vida', ''],
      ['Usted y su ambición', ''],
      ['Cuando te vayas', ''],
      ['Jugar a la guerra', ''],
      ['Algo tan moderno', ''],
      ['Maldito sudaca', ''],
      ['Lo estamos pasando muy bien', ''],
      ['Él es mi ídolo', ''],
      ['El vals', ''],
      ['Otro día', ''],
      ['Pa pa pa', ''],
      ['Poder elegir', '']
    ]}
  ],
  picks: [
    ['Somos sólo ruido', 'Abre el disco con una declaración de principios: un grupo que se sabe ruido y lo asume con orgullo.'],
    ['Que no destrocen tu vida', 'Un consejo directo en tono de himno, con un estribillo que se queda en la memoria.'],
    ['Maldito sudaca', 'Ironía sobre la identidad latinoamericana, dicha sin rodeos.']
  ],
  cover: 'assets/covers/culturabasura.jpg'
},

/* ---------- STRANGEWAYS, HERE WE COME (MAQUETA) */
{
  id: 'strangeways',
  artist: 'The Smiths',
  title: 'Strangeways, Here We Come',
  year: 1987,
  released: '28 de septiembre de 1987',
  genre: 'Indie rock &middot; Indie pop &middot; Post-punk',
  length: '37 min',
  issue: '',
  navLabel: 'Strangeways, Here We Come',
  photo: 'assets/photos/strangeways.jpg',
  photoCaption: 'The Smiths, hacia 1987',
  photoPos: 'center 20%',
  resena: [
    'Strangeways, Here We Come es el cuarto y último álbum de estudio de The Smiths. Se grabó en marzo y abril de 1987 en Wool Hall, en Bath (Somerset), con Johnny Marr, Morrissey y Stephen Street como coproductores. Con él la banda cumplía su contrato con Rough Trade antes de un traslado previsto a EMI.',
    'Además de sus instrumentos habituales, Marr tocó piano, teclados, marimba, armonio y autoarpa, y programó arreglos sintéticos de cuerdas y saxofón. Marr dejó el grupo poco después de las sesiones, de modo que la banda se había disuelto en la práctica antes de la salida del disco. Llegó al segundo lugar de la lista británica.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['A Rush and a Push and the Land Is Ours', ''],
      ['I Started Something I Couldn\'t Finish', ''],
      ['Death of a Disco Dancer', ''],
      ['Girlfriend in a Coma', ''],
      ['Stop Me If You Think You\'ve Heard This One Before', '']
    ]},
    { side: 'Lado B', items: [
      ['Last Night I Dreamt That Somebody Loved Me', ''],
      ['Unhappy Birthday', ''],
      ['Paint a Vulgar Picture', ''],
      ['Death at One\'s Elbow', ''],
      ['I Won\'t Share You', '']
    ]}
  ],
  picks: [
    ['I Started Something I Couldn\'t Finish', 'Un sencillo de ritmo vivo que abre el disco.'],
    ['Girlfriend in a Coma', 'Un tema muy breve, de poco más de dos minutos.'],
    ['Last Night I Dreamt That Somebody Loved Me', 'Apertura del lado B, de tono lento y más de cinco minutos.']
  ],
  cover: 'assets/covers/strangeways.jpg'
},

/* ---------- PARTE DE LA RELIGIÓN (MAQUETA) */
{
  id: 'partereligion',
  artist: 'Charly García',
  title: 'Parte de la religión',
  year: 1987,
  released: '10 de agosto de 1987',
  genre: 'Pop rock &middot; New wave &middot; Synth pop &middot; Art pop',
  length: '39 min',
  issue: '',
  navLabel: 'Parte de la religión',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el cuarto disco solista de Charly García, producido por él y Joe Blaney. Se grabó en 1987 en Estudios Panda (Buenos Aires), Sigla (Río de Janeiro) y Chung King House of Metal y Electric Lady (Nueva York). García toca casi todos los instrumentos, salvo la batería.',
    'Entre los invitados están Fabiana Cantilo, Daniel Melingo, David Lebón (solos de guitarra) y Os Paralamas do Sucesso en «Rap de las hormigas». «Rezo por vos» nació de sesiones de mediados de los ochenta para un disco a dúo con Spinetta, y «El karma de vivir al sur» está dedicada a su hijo Miguel.'
  ],
  tracks: [
    { side: null, items: [
      ['Necesito tu amor', ''],
      ['Buscando un símbolo de paz', ''],
      ['Parte de la religión', ''],
      ['Rap de las hormigas', ''],
      ['Adela en el carrousell', ''],
      ['No voy en tren', ''],
      ['Rezo por vos', ''],
      ['El karma de vivir al sur', ''],
      ['Ella adivinó', ''],
      ['La ruta del tentempié', '']
    ]}
  ],
  picks: [
    ['No voy en tren', 'Uno de los sencillos del disco.'],
    ['Rezo por vos', 'Escrita con Luis Alberto Spinetta, que también la editó en Privé.'],
    ['El karma de vivir al sur', 'Dedicada a su hijo Miguel.']
  ],
  cover: 'assets/covers/partereligion.jpg'
},

/* ----------------------------------------------------- DOBLE VIDA */
{
  id: 'doblevida',
  artist: 'Soda Stereo',
  title: 'Doble Vida',
  year: 1988,
  released: '15 de septiembre de 1988',
  genre: 'Rock en español &middot; New wave &middot; Pop rock',
  length: '42 min',
  /* la pagina no trae numero de edicion, trae esta bajada */
  issue: 'Rock &middot; Música &middot; Cultura &middot; Escenas de hoy',
  navLabel: 'Doble Vida',
  photo: 'assets/photos/doblevida.jpg',
  photoCaption: 'Soda Stereo, 1988',
  photoPos: 'center 8%',
  resena: [
    'Con Doble Vida, Soda Stereo consolida su madurez artística y abre una nueva etapa dentro del rock en español. El trío profundiza su exploración urbana, sumergiéndose en las tensiones de la gran ciudad, la soledad, el deseo y la convivencia de mundos opuestos (la calma y el vértigo, lo íntimo y lo colectivo) que dan sentido al título del álbum.',
    'Con una producción cuidada, texturas más densas y un equilibrio impecable entre tensión rockera y sensibilidad pop, el disco ofrece algunas de las canciones más emblemáticas del grupo, como "En la Ciudad de la Furia" y "Corazón Delator". Doble Vida es un álbum ambicioso, atmosférico y profundamente porteño, que confirma a Soda Stereo como la banda más influyente de su generación.'
  ],
  tracks: [
    { side: null, items: [
      ['Picnic en el 4° B', ''],
      ['En la Ciudad de la Furia', ''],
      ['Lo que Sangra (La Cúpula)', ''],
      ['En el Borde', ''],
      ['Languis', ''],
      ['Día Común - Doble Vida', ''],
      ['Corazón Delator', ''],
      ['El Ritmo de tus Ojos', ''],
      ['Terapia de Amor Intensiva', '']
    ]}
  ],
  picks: [
    ['En la Ciudad de la Furia', 'El corazón urbano del disco: una pieza poderosa y cinematográfica que capta la tensión, el aislamiento y la energía nocturna de la gran ciudad.'],
    ['Lo que Sangra (La Cúpula)', 'Hipnótica y envolvente, combina un clima introspectivo con un pulso rockero que crece hasta volverse desgarrador.'],
    ['Corazón Delator', 'Una de las cumbres del álbum: melancólica y urgente, refleja como pocas el lado más emotivo de Soda Stereo.']
  ],
  cover: 'assets/covers/doblevida.jpg'
},

/* ---------- BLEACH (MAQUETA) */
{
  id: 'bleach',
  artist: 'Nirvana',
  title: 'Bleach',
  year: 1989,
  released: '15 de junio de 1989',
  genre: 'Grunge &middot; Punk rock &middot; Heavy metal &middot; Rock alternativo',
  length: '37 min',
  issue: '',
  navLabel: 'Bleach',
  photo: 'assets/photos/bleach.jpg',
  photoCaption: 'Nirvana en vivo, hacia 1989',
  resena: [
    'Bleach es el álbum debut de Nirvana y salió el 15 de junio de 1989 en el sello Sub Pop. Lo produjo Jack Endino en los estudios Reciprocal Recording de Seattle, con sesiones repartidas entre enero y diciembre de 1988 y algunas más a comienzos de 1989. Según Wikipedia, Endino facturó a la banda treinta horas de grabación por 606,17 dólares, y el dinero lo puso Jason Everman.',
    'Las canciones las firma Kurt Cobain, salvo "Love Buzz", versión de Shocking Blue escrita por Robbie van Leeuwen. En la grabación participaron Cobain (voz y guitarra), Krist Novoselic (bajo) y Chad Channing (batería); Everman aparece en los créditos y en la portada como guitarrista, aunque no tocó en el disco, y Dale Crover tocó la batería en tres temas. La edición original dura unos 37 minutos, y la versión británica reemplazó "Love Buzz" por "Big Cheese".'
  ],
  tracks: [
    { side: null, items: [
      ['Blew', ''],
      ['Floyd the Barber', ''],
      ['About a Girl', ''],
      ['School', ''],
      ['Love Buzz', ''],
      ['Paper Cuts', ''],
      ['Negative Creep', ''],
      ['Scoff', ''],
      ['Swap Meet', ''],
      ['Mr. Moustache', ''],
      ['Sifting', '']
    ]}
  ],
  picks: [
    ['About a Girl', 'El tema más melódico y pop del disco, con una estructura de canción clásica que se aparta del sonido pesado del resto.'],
    ['Negative Creep', 'Uno de los temas más ásperos y directos del álbum, con guitarras pesadas y voz gritada.'],
    ['Love Buzz', 'Versión de Shocking Blue, publicada antes como single, y la única canción del disco que no es de la banda.']
  ],
  cover: 'assets/covers/bleach.jpg'
},

/* ---------- CÓMO CONSEGUIR CHICAS (MAQUETA) */
{
  id: 'comoconseguirchicas',
  artist: 'Charly García',
  title: 'Cómo conseguir chicas',
  year: 1989,
  released: '5 de marzo de 1989',
  genre: 'Rock &middot; Pop rock &middot; Hard rock &middot; New wave',
  length: '37 min',
  issue: '',
  navLabel: 'Cómo conseguir chicas',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el quinto disco solista de Charly García, producido con Joe Blaney y grabado en octubre y noviembre de 1988 en los estudios ION y Panda de Buenos Aires y en Electric Lady de Nueva York. Salió en marzo de 1989 por Sony Music.',
    'Wikipedia lo describe como una reunión de canciones sueltas que García no había llegado a grabar, algunas por inconclusas o por no encajar en otros discos. Entre los invitados figuran Herbert Vianna (voz en «Zocacola»), L. Shankar (violín en «No me verás en el subte»), Fabiana Cantilo, Claudio Gabis y Mario Serra.'
  ],
  tracks: [
    { side: null, items: [
      ['No toquen', ''],
      ['Zocacola', ''],
      ['Fanky', ''],
      ['No me verás en el subte', ''],
      ['Ella es bailarina', ''],
      ['Anhedonia', ''],
      ['Suicida', ''],
      ['Fantasy', ''],
      ['A punto de caer', ''],
      ['Shisyastawuman', '']
    ]}
  ],
  picks: [
    ['Zocacola', 'Tema cantado a dúo con Herbert Vianna.'],
    ['No me verás en el subte', 'Lleva el violín de L. Shankar.'],
    ['A punto de caer', 'Escrita junto a Fabiana Cantilo.']
  ],
  cover: 'assets/covers/comoconseguirchicas.jpg'
},

/* -------------------------------------------------- CANCION ANIMAL */
{
  id: 'cancionanimal',
  artist: 'Soda Stereo',
  title: 'Canción Animal',
  year: 1990,
  released: '7 de agosto de 1990',
  genre: 'Rock alternativo &middot; Rock en español',
  length: '41 min',
  /* la pagina no trae numero de edicion, trae esta bajada */
  issue: 'Rock latino de los 90',
  navLabel: 'Canción Animal',
  photo: 'assets/photos/cancionanimal.jpg',
  photoCaption: 'Soda Stereo, 1990',
  resena: [
    'Canción Animal es el disco en el que Soda Stereo consolida su madurez artística y da un salto definitivo hacia un sonido más amplio, visceral y contemporáneo. Editado en 1990, el álbum combina la potencia del rock alternativo con melodías inolvidables, letras que oscilan entre lo íntimo y lo salvaje, y una producción ambiciosa que expande el universo sonoro del trío.',
    'Con himnos como "De Música Ligera", el disco se convirtió en un clásico inmediato del rock en español y en una de las obras cumbre de la banda, capturando el pulso de una generación que buscaba nuevas formas de libertad.'
  ],
  tracks: [
    { side: null, items: [
      ['(En) El Séptimo Día', ''],
      ['Un Millón de Años Luz', ''],
      ['Canción Animal', ''],
      ['1990 (Mil Nueve Noventa)', ''],
      ['Súbete a Mi Cohete', ''],
      ['De Música Ligera', ''],
      ['Hombre al Agua', ''],
      ['Entre Caníbales', ''],
      ['Té Para 3', ''],
      ['Cae el Sol', '']
    ]}
  ],
  picks: [
    ['De Música Ligera', 'El gran himno del álbum: una canción luminosa y contundente, de esas que definen a toda una época.'],
    ['Entre Caníbales', 'Oscura, intensa y magnética, muestra el costado más filoso y experimental de Soda Stereo.'],
    ['Té Para 3', 'Una pieza íntima y atmosférica, con una de las letras más sensibles del disco y una melodía que permanece.']
  ],
  cover: 'assets/covers/cancionanimal.jpg'
},

/* ---------- CORAZONES */
{
  id: 'corazones',
  artist: 'Los Prisioneros',
  title: 'Corazones',
  year: 1990,
  released: '20 de mayo de 1990',
  genre: 'Synth-pop &middot; New wave &middot; Dance-pop &middot; Electro-disco',
  length: '45 min',
  issue: '',
  navLabel: 'Corazones',
  photo: 'assets/photos/corazones.jpg',
  photoCaption: 'Los Prisioneros, retrato hacia 1990',
  resena: [
    'Corazones (1990) cambia el tono: Los Prisioneros dejan atrás el enojo de sus primeros discos y se vuelven hacia el amor, el desencuentro y las relaciones íntimas. Producido por Gustavo Santaolalla, el álbum suena más cuidado y reflexivo.',
    'Abre con "Tren al sur", una de sus canciones más recordadas, y cierra con un vals triste. Entre medio hay baladas y canciones de ritmo más vivo, con letras de corazón expuesto. Marcó un antes y un después para el grupo.'
  ],
  tracks: [
    { side: null, items: [
      ['Tren al sur', ''],
      ['Amiga mía', ''],
      ['Con suavidad', ''],
      ['Corazones rojos', ''],
      ['Cuéntame una historia original', ''],
      ['Estrechez de corazón', ''],
      ['Por amarte', ''],
      ['Noche en la ciudad (fiesta!)', ''],
      ['Es demasiado triste', '']
    ]}
  ],
  picks: [
    ['Tren al sur', 'Una de las canciones más recordadas del grupo y el mejor comienzo para un disco más sensible.'],
    ['Estrechez de corazón', 'La más larga del disco, de clima intenso y emocional.'],
    ['Es demasiado triste', 'Un vals melancólico que cierra el álbum con aire de despedida.']
  ],
  cover: 'assets/covers/corazones.jpg'
},

/* ---------- FILOSOFÍA BARATA Y ZAPATOS DE GOMA (MAQUETA) */
{
  id: 'filosofiabarata',
  artist: 'Charly García',
  title: 'Filosofía barata y zapatos de goma',
  year: 1990,
  released: '13 de agosto de 1990',
  genre: 'Rock &middot; Piano rock &middot; Rock alternativo &middot; Pop rock',
  length: '42 min',
  issue: '',
  navLabel: 'Filosofía barata y zapatos de goma',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el sexto disco solista de Charly García. Lo grabó entre enero y julio de 1990 en los estudios ION y Panda de Buenos Aires, con Joe Blaney como coproductor, y fue el último disco que hicieron juntos. García escribió el material después de que su pareja, Marisa Pederneiras, lo dejara en 1989.',
    'Casi todos los instrumentos del núcleo del disco los toca él, con aportes de Hilda Lizarazu, Fernando Samalea, Fabián Quintiero y otros, e invitados como Pedro Aznar, Andrés Calamaro, Fabiana Cantilo y Nito Mestre. Incluye una versión del Himno Nacional Argentino que derivó en un juicio por ofensa a los símbolos nacionales, finalmente autorizada, y obtuvo disco de platino.'
  ],
  tracks: [
    { side: null, items: [
      ['De mí', ''],
      ['Filosofía barata y zapatos de goma', ''],
      ['Reloj de plastilina', ''],
      ['Gato de metal', ''],
      ['No te mueras en mi casa', ''],
      ['Curitas', ''],
      ['Sólo un poquito no más', ''],
      ['Me siento mucho mejor', ''],
      ['Siempre puedes olvidar', ''],
      ['La canción del indeciso', ''],
      ['Himno nacional argentino', '']
    ]}
  ],
  picks: [
    ['Filosofía barata y zapatos de goma', 'El tema que titula el disco.'],
    ['Me siento mucho mejor', 'Versión en español de «I\'ll Feel a Whole Lot Better» de Gene Clark (The Byrds).'],
    ['Himno nacional argentino', 'Su versión del himno, que generó un proceso judicial.']
  ],
  cover: 'assets/covers/filosofiabarata.jpg'
},

/* ---------- ON EVERY STREET (MAQUETA) */
{
  id: 'oneverystreet',
  artist: 'Dire Straits',
  title: 'On Every Street',
  year: 1991,
  released: '9 de septiembre de 1991',
  genre: 'Rock de raíces',
  length: '60 min',
  issue: '',
  navLabel: 'On Every Street',
  photo: 'assets/photos/oneverystreet.jpg',
  photoCaption: 'Dire Straits en concierto, hacia 1991',
  photoPos: 'center 35%',
  resena: [
    'On Every Street se grabó entre noviembre de 1990 y mayo de 1991 en los estudios AIR de Londres, y lo produjeron Mark Knopfler y la banda. Es el sexto y último álbum de estudio de Dire Straits, y el sucesor de Brothers in Arms. Entre los invitados están Jeff Porcaro y Manu Katché en la batería, Vince Gill en guitarra y coros y Paul Franklin en pedal steel, y George Martin escribió y dirigió los arreglos de cuerdas de "Ticket to Heaven".',
    'Llegó al primer puesto en el Reino Unido, al 12 en Estados Unidos, y se lanzaron seis sencillos, entre ellos "Calling Elvis", "Heavy Fuel" y "The Bug". La gira de 14 meses que siguió quedó registrada en el álbum en vivo On the Night (1993). "Iron Hand" se refiere a la batalla de Orgreave durante la huelga minera británica de 1984 y 1985. La banda se disolvió en 1995.'
  ],
  tracks: [
    { side: null, items: [
      ['Calling Elvis', ''],
      ['On Every Street', ''],
      ['When It Comes to You', ''],
      ['Fade to Black', ''],
      ['The Bug', ''],
      ['You and Your Friend', ''],
      ['Heavy Fuel', ''],
      ['Iron Hand', ''],
      ['Ticket to Heaven', ''],
      ['My Parties', ''],
      ['Planet of New Orleans', ''],
      ['How Long', '']
    ]}
  ],
  picks: [
    ['Calling Elvis', 'Sencillo de apertura, de ritmo marcado y con la guitarra de Knopfler en primer plano.'],
    ['The Bug', 'Canción de aire country, editada como sencillo.'],
    ['Iron Hand', 'Tema de contenido político sobre la huelga minera británica de 1984 y 1985.']
  ],
  cover: 'assets/covers/oneverystreet.jpg'
},

/* ---------- NEVERMIND (MAQUETA) */
{
  id: 'nevermind',
  artist: 'Nirvana',
  title: 'Nevermind',
  year: 1991,
  released: '24 de septiembre de 1991',
  genre: 'Grunge &middot; Rock alternativo',
  length: '43 min',
  issue: '',
  navLabel: 'Nevermind',
  photo: 'assets/photos/nevermind.jpg',
  photoCaption: 'Nirvana en una sesión de fotos bajo el agua, hacia 1991',
  resena: [
    'Nevermind es el segundo álbum de estudio de Nirvana y el primero con Dave Grohl en la batería. Salió el 24 de septiembre de 1991 por DGC Records. Lo produjeron Butch Vig y la banda, se grabó en mayo de 1991 en Sound City Studios (Van Nuys, California), con una sesión previa en Smart Studios (Madison, Wisconsin) en 1990, y Andy Wallace se encargó de la mezcla. Según Wikipedia, el presupuesto fue de 65.000 dólares.',
    'El disco llegó al primer lugar del Billboard 200 en enero de 1992 y ha vendido más de 30 millones de copias en el mundo. Kirk Canning tocó el chelo en "Something in the Way". El tema oculto "Endless, Nameless" aparece como pista 13 después de un largo silencio, aunque las primeras prensas del CD salieron sin él por un error de masterización.'
  ],
  tracks: [
    { side: null, items: [
      ['Smells Like Teen Spirit', ''],
      ['In Bloom', ''],
      ['Come as You Are', ''],
      ['Breed', ''],
      ['Lithium', ''],
      ['Polly', ''],
      ['Territorial Pissings', ''],
      ['Drain You', ''],
      ['Lounge Act', ''],
      ['Stay Away', ''],
      ['On a Plain', ''],
      ['Something in the Way', ''],
      ['Endless, Nameless', '']
    ]}
  ],
  picks: [
    ['Smells Like Teen Spirit', 'El gran single del disco y la canción más reconocida de la banda.'],
    ['Come as You Are', 'Tema de ritmo medio y riff sinuoso, uno de los singles del álbum.'],
    ['Something in the Way', 'Cierre sombrío y acústico, con chelo, que baja el volumen del disco.']
  ],
  cover: 'assets/covers/nevermind.jpg'
},

/* ---------- LOS TRES (MAQUETA) */
{
  id: 'lostres',
  artist: 'Los Tres',
  title: 'Los Tres',
  year: 1991,
  released: '4 de septiembre de 1991',
  genre: 'Rockabilly &middot; Rock alternativo &middot; Jazz rock &middot; Blues rock',
  length: '41 min',
  issue: '',
  navLabel: 'Los Tres',
  photo: 'assets/photos/lostres.jpg',
  photoCaption: 'Los Tres, hacia 1991',
  resena: [
    'El primer disco de Los Tres salió en septiembre de 1991 por el sello Alerce. Se grabó durante el verano de ese año en los Estudios Filmocentro de Santiago, con Carlos Necochea a cargo de la dirección y la producción, y Jorge Esteban como ingeniero de sonido. La banda era un cuarteto formado por Álvaro Henríquez (voz, guitarra y órgano), Ángel Parra (guitarra), Roberto Lindl (bajo y contrabajo) y Francisco Molina (batería).',
    'El repertorio reúne diez canciones, casi todas escritas por Henríquez, algunas en coautoría con Lindl y una con Parra. La ficha del disco lo ubica entre el rockabilly, el rock alternativo, el jazz rock y el blues rock. La portada usa una pintura de Lado Gudiashvili de 1960, titulada Actrices, y el diseño fue de Bobe y del propio Henríquez.'
  ],
  tracks: [
    { side: null, items: [
      ['Somos tontos, no pesados', ''],
      ['El haz sensor', ''],
      ['Sudapara', ''],
      ['Flores secas', ''],
      ['Pájaros de fuego', ''],
      ['La primera vez', ''],
      ['En Jamaica', ''],
      ['Un amor violento', ''],
      ['Amores y completos', ''],
      ['He barrido el sol', '']
    ]}
  ],
  picks: [
    ['Somos tontos, no pesados', 'Abre el disco y es el tema más largo de la primera mitad, con más de cuatro minutos.'],
    ['Un amor violento', 'Canción de Henríquez que la banda retomaría años después en su versión acústica para MTV.'],
    ['He barrido el sol', 'Cierra el álbum y también formaría parte del repertorio del Unplugged.']
  ],
  cover: 'assets/covers/lostres.jpg'
},

/* ---------------------------------------------------------- DYNAMO */
{
  id: 'dynamo',
  artist: 'Soda Stereo',
  title: 'Dynamo',
  year: 1992,
  released: '26 de octubre de 1992',
  genre: 'Rock alternativo &middot; Neo-psicodelia',
  length: '55 min',
  issue: '',   /* esta pagina no trae numero de edicion */
  navLabel: 'Dynamo',
  photo: 'assets/photos/dynamo.jpg',
  photoCaption: 'Soda Stereo, principios de los 90',
  resena: [
    'Con Dynamo, Soda Stereo llevó su búsqueda sonora a un nuevo territorio. Editado en 1992, el álbum amplía el pulso del rock alternativo hacia texturas más densas, psicodélicas y envolventes, con una producción moderna que lo conecta con la escena internacional de principios de los noventa.',
    'Lejos de fórmulas previsibles, el trío explora la repetición hipnótica, las atmósferas etéreas y un groove más físico, donde conviven la experimentación y la melodía. Dynamo es un disco de transiciones y climas, que confirma a Soda Stereo en plena madurez creativa y como una de las bandas más inquietas y visionarias del rock en español.'
  ],
  tracks: [
    { side: null, items: [
      ['Secuencia inicial', ''],
      ['Toma la ruta', ''],
      ['En remolinos', ''],
      ['Primavera 0', ''],
      ['Camaleón', ''],
      ['Luna roja', ''],
      ['Sweet Sahumerio', ''],
      ['Ameba', ''],
      ['Nuestra fe', ''],
      ['Claroscuro', ''],
      ['Fue', ''],
      ['Texturas', '']
    ]}
  ],
  picks: [
    ['En remolinos', 'Un viaje hipnótico y expansivo, donde la banda alcanza una de sus atmósferas más intensas y psicodélicas.'],
    ['Primavera 0', 'Una pieza de belleza oscura y calma tensa, con una melancolía luminosa que se despliega en capas.'],
    ['Fue', 'Uno de los momentos más emotivos del disco, con una melodía envolvente y un clima de despedida que deja una huella profunda.']
  ],
  cover: 'assets/covers/dynamo.jpg'
},

/* ---------- IN UTERO (MAQUETA) */
{
  id: 'inutero',
  artist: 'Nirvana',
  title: 'In Utero',
  year: 1993,
  released: '21 de septiembre de 1993',
  genre: 'Grunge &middot; Noise rock &middot; Rock alternativo',
  length: '41 min',
  issue: '',
  navLabel: 'In Utero',
  photo: 'assets/photos/inutero.jpg',
  photoCaption: 'Nirvana, hacia 1993',
  photoPos: 'center 25%',
  resena: [
    'In Utero es el tercer álbum de estudio de Nirvana, publicado por DGC Records el 21 de septiembre de 1993 en CD y cassette en Estados Unidos (el vinilo salió una semana antes). Según Wikipedia, la banda buscaba un sonido más crudo que el de Nevermind y eligió a Steve Albini como productor, que había trabajado con Pixies y The Breeders. Se grabó en unos seis días de febrero de 1993 en Pachyderm Studios, en Cannon Falls, Minnesota.',
    'La discográfica y el management quedaron disconformes con la mezcla, por lo que Scott Litt remezcló los singles "Heart-Shaped Box", "All Apologies" y "Pennyroyal Tea". Kera Schaley tocó el chelo en "All Apologies" y "Dumb". El álbum debutó en el primer lugar en Estados Unidos y el Reino Unido, y tiene seis discos de platino en EE.UU.'
  ],
  tracks: [
    { side: null, items: [
      ['Serve the Servants', ''],
      ['Scentless Apprentice', ''],
      ['Heart-Shaped Box', ''],
      ['Rape Me', ''],
      ['Frances Farmer Will Have Her Revenge on Seattle', ''],
      ['Dumb', ''],
      ['Very Ape', ''],
      ['Milk It', ''],
      ['Pennyroyal Tea', ''],
      ['Radio Friendly Unit Shifter', ''],
      ['Tourette\'s', ''],
      ['All Apologies', '']
    ]}
  ],
  picks: [
    ['Heart-Shaped Box', 'Uno de los singles del disco, con estrofas contenidas y un estribillo potente.'],
    ['Pennyroyal Tea', 'Tema melódico de ritmo medio, otro de los singles remezclados por Scott Litt.'],
    ['All Apologies', 'Cierre del álbum, con chelo y un aire más pausado.']
  ],
  cover: 'assets/covers/inutero.jpg'
},

/* ---------- SE REMATA EL SIGLO (MAQUETA) */
{
  id: 'seremataelsiglo',
  artist: 'Los Tres',
  title: 'Se remata el siglo',
  year: 1993,
  released: '6 de abril de 1993',
  genre: 'Rock chileno &middot; Rock alternativo',
  length: '42 min',
  issue: '',
  navLabel: 'Se remata el siglo',
  photo: 'assets/photos/seremataelsiglo.jpg',
  photoCaption: 'Los Tres, hacia 1993',
  resena: [
    'Se remata el siglo, segundo álbum de Los Tres, salió el 6 de abril de 1993. Según Wikipedia se grabó en febrero de ese año en los Estudios Sonus y en la ex Discotheque OZ, en Santiago, con Mario Breuer como productor e ingeniero de sonido. La formación seguía siendo Álvaro Henríquez, Ángel Parra, Roberto Lindl y Francisco Molina.',
    'El disco tiene diez temas, entre ellos el instrumental «Follaje en el invernadero», y varios llevan la firma compartida de los cuatro integrantes. La ficha lo clasifica como rock chileno y rock alternativo, y menciona influencias del grunge estadounidense. La masterización estuvo a cargo de Henríquez y Joe Blaney, quien volvería a trabajar con la banda en discos posteriores.'
  ],
  tracks: [
    { side: null, items: [
      ['No sabes qué desperdicio tengo en el alma', ''],
      ['Se remata el siglo I', ''],
      ['Se remata el siglo II', ''],
      ['Soñé que estabas justo sobre mí', ''],
      ['Follaje en el invernadero (instrumental)', ''],
      ['El aval', ''],
      ['Gato por liebre', ''],
      ['Piratas', ''],
      ['Feliz de perder', ''],
      ['El sueño de la hora más oscura', '']
    ]}
  ],
  picks: [
    ['No sabes qué desperdicio tengo en el alma', 'Abre el disco, con más de cuatro minutos de duración.'],
    ['Soñé que estabas justo sobre mí', 'Tema de autoría compartida entre los cuatro integrantes de la banda.'],
    ['Gato por liebre', 'Canción que la banda incluiría más tarde en su MTV Unplugged.']
  ],
  cover: 'assets/covers/seremataelsiglo.jpg'
},

/* ---------- THE DIVISION BELL */
{
  id: 'divisionbell',
  artist: 'Pink Floyd',
  title: 'The Division Bell',
  year: 1994,
  released: '28 de marzo de 1994',
  genre: 'Rock progresivo &middot; New age',
  length: '66 min',
  issue: '',
  navLabel: 'The Division Bell',
  photo: 'assets/photos/divisionbell.jpg',
  photoCaption: 'Pink Floyd en una terraza, hacia 1994',
  resena: [
    'The Division Bell se grabó a lo largo de 1993, entre enero y diciembre, en varios lugares de Londres como Britannia Row, Astoria y Abbey Road, además de Metropolis y The Creek. David Gilmour y Bob Ezrin firmaron la producción.',
    'Es un disco de tonos calmados y atmósferas amplias, con letras escritas en parte por Polly Samson. Richard Wright canta en Wearing the Inside Out, Keep Talking incluye fragmentos de la voz de Stephen Hawking, y el álbum termina con High Hopes, el tema más largo, de más de ocho minutos.'
  ],
  tracks: [
    { side: null, items: [
      ['Cluster One', ''],
      ['What Do You Want from Me', ''],
      ['Poles Apart', ''],
      ['Marooned', ''],
      ['A Great Day for Freedom', ''],
      ['Wearing the Inside Out', ''],
      ['Take It Back', ''],
      ['Coming Back to Life', ''],
      ['Keep Talking', ''],
      ['Lost for Words', ''],
      ['High Hopes', '']
    ]}
  ],
  picks: [
    ['High Hopes', 'Un cierre solemne de ocho minutos y medio, con una campana que marca el paso.'],
    ['Keep Talking', 'Un tema de ritmo firme donde la voz de Hawking dialoga con la guitarra.'],
    ['Marooned', 'Un instrumental de guitarra lenta y espaciosa, hecho de silencios y eco.']
  ],
  cover: 'assets/covers/divisionbell.jpg'
},

/* ---------- MTV UNPLUGGED NIRVANA (MAQUETA) */
{
  id: 'mtvunpluggednirvana',
  artist: 'Nirvana',
  title: 'MTV Unplugged Nirvana',
  year: 1994,
  released: '1 de noviembre de 1994',
  genre: 'Rock alternativo &middot; Rock acústico &middot; Folk rock',
  length: '54 min',
  issue: '',
  navLabel: 'MTV Unplugged Nirvana',
  photo: 'assets/photos/mtvunpluggednirvana.jpg',
  photoCaption: 'Nirvana durante la grabación del MTV Unplugged, 1993',
  resena: [
    'MTV Unplugged in New York es el primer álbum en vivo de Nirvana, publicado el 1 de noviembre de 1994 por DGC Records, unos siete meses después de la muerte de Kurt Cobain. Se grabó el 18 de noviembre de 1993 en Sony Music Studios, en Manhattan, y el programa se emitió por MTV el 16 de diciembre de ese año. Lo produjeron Alex Coletti, Scott Litt y la propia banda.',
    'Además de Cobain, Krist Novoselic y Dave Grohl, tocaron Pat Smear en guitarra y Lori Goldston en chelo; Curt y Cris Kirkwood, de Meat Puppets, participaron en tres temas. El repertorio incluye varias canciones menos conocidas y versiones de Meat Puppets, David Bowie, The Vaselines y Lead Belly. Debutó en el primer lugar del Billboard 200 y ganó el Grammy a mejor interpretación de música alternativa en 1996.'
  ],
  tracks: [
    { side: null, items: [
      ['About a Girl', ''],
      ['Come as You Are', ''],
      ['Jesus Doesn\'t Want Me for a Sunbeam', ''],
      ['The Man Who Sold the World', ''],
      ['Pennyroyal Tea', ''],
      ['Dumb', ''],
      ['Polly', ''],
      ['On a Plain', ''],
      ['Something in the Way', ''],
      ['Plateau', ''],
      ['Oh Me', ''],
      ['Lake of Fire', ''],
      ['All Apologies', ''],
      ['Where Did You Sleep Last Night', '']
    ]}
  ],
  picks: [
    ['The Man Who Sold the World', 'Versión del tema de David Bowie, con arreglo acústico y chelo.'],
    ['Lake of Fire', 'Versión de Meat Puppets, interpretada junto a Curt y Cris Kirkwood.'],
    ['Where Did You Sleep Last Night', 'Cierre del disco, tema tradicional asociado a Lead Belly, cantado con mucha intensidad.']
  ],
  cover: 'assets/covers/mtvunpluggednirvana.jpg'
},

/* ---------- LA HIJA DE LA LÁGRIMA (MAQUETA) */
{
  id: 'hijalagrima',
  artist: 'Charly García',
  title: 'La hija de la lágrima',
  year: 1994,
  released: '30 de julio de 1994',
  genre: 'Ópera rock &middot; Art rock &middot; Rock experimental &middot; Art pop',
  length: '69 min',
  issue: '',
  navLabel: 'La hija de la lágrima',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el séptimo disco solista de Charly García y se presentó como ópera rock. Se grabó en 1994 en varios estudios de Buenos Aires, con producción suya, y se mezcló en Chung King House of Metal (Nueva York) con Joe Blaney. Se estrenó en vivo en septiembre de 1994 con diez funciones en el Teatro Ópera.',
    'Participan Fernando Samalea (batería), María Gabriela Epumer, Juanse, Fabián Quintiero e Illya Kuryaki and the Valderramas, entre otros. La idea surgió, según la anécdota recogida, de una discusión entre dos mujeres que oyó en Barcelona, una de las cuales dijo ser «la hija de la lágrima». «Chipi Chipi» se escribió en diez minutos a pedido de un ejecutivo de Sony que quería un tema comercial.'
  ],
  tracks: [
    { side: null, items: [
      ['Overture', ''],
      ['Víctima', ''],
      ['Jaco y Chofi', ''],
      ['Atlantis', ''],
      ['La sal no sala', ''],
      ['Chipi-Chipi', ''],
      ['Calle (Taxi)', ''],
      ['Love is Love', ''],
      ['Tema de amor', ''],
      ['Fax U', ''],
      ['Lament', ''],
      ['Intermedio (Carlos Villavicencio)', ''],
      ['Workin\' in The Morning', ''],
      ['Waitin\'', ''],
      ['Kurosawa', ''],
      ['Chiquilín', ''],
      ['Andan (Excerpt)', ''],
      ['James Brown', ''],
      ['Intraterreno', ''],
      ['No Sugar', ''],
      ['Atlantis', ''],
      ['Locomotion', ''],
      ['Andan (Complete)', '']
    ]}
  ],
  picks: [
    ['Chipi-Chipi', 'Escrita en diez minutos por pedido de la discográfica.'],
    ['Fax U', 'El tema más largo del disco, de más de siete minutos.'],
    ['James Brown', 'Con la participación de Illya Kuryaki and the Valderramas.']
  ],
  cover: 'assets/covers/hijalagrima.jpg'
},

/* --------------------------------------------------- SUEÑO STEREO */
{
  id: 'suenostereo',
  artist: 'Soda Stereo',
  title: 'Sueño Stereo',
  year: 1995,
  released: '21 de junio de 1995',
  genre: 'Rock alternativo &middot; Dream pop',
  length: '53 min',
  issue: 'El sueño eléctrico de Soda Stereo',
  navLabel: 'Sueño Stereo',
  photo: 'assets/photos/suenostereo.jpg',
  photoCaption: 'Soda Stereo, 1995',
  resena: [
    'Con Sueño Stereo, el trío se adentra en un territorio más atmosférico, introspectivo y sensorial. Editado en 1995, el álbum lleva el pulso del rock alternativo latino hacia un paisaje de texturas etéreas, loops hipnóticos y melodías que flotan entre el sueño y la vigilia, equilibrando la energía rockera con una nueva sensibilidad cercana al dream pop.',
    'Lejos de repetir fórmulas anteriores, Soda Stereo entrega una obra madura y expansiva, hecha de noches largas y climas electrónicos envolventes: un disco que, tres décadas después, sigue sonando futurista.'
  ],
  tracks: [
    { side: null, items: [
      ['Ella Usó Mi Cabeza Como un Revólver', '4:32'],
      ['Disco Eterno', '5:46'],
      ['Zoom', '3:27'],
      ['Ojo de la Tormenta', '4:33'],
      ['Efecto Doppler', '5:03'],
      ['Paseando por Roma', '3:35'],
      ['Pasos', '3:54'],
      ['Ángel Eléctrico', '4:36'],
      ['Crema de Estrellas', '4:37'],
      ['Planta', '4:52'],
      ['X-Playo', '4:07'],
      ['Moiré', '4:02']
    ]}
  ],
  picks: [
    ['Zoom', 'El pulso más futurista del disco: rock y electrónica fundidos en una melancolía hipnótica.'],
    ['Disco Eterno', 'Luminosa y envolvente, con uno de los climas más intensos de todo el álbum.'],
    ['Paseando por Roma', 'El costado más dream pop del trío: atmósfera, elegancia y pura ensoñación.']
  ],
  cover: 'assets/covers/suenostereo.jpg'
},

/* ---------- LA ESPADA & LA PARED (MAQUETA) */
{
  id: 'espadapared',
  artist: 'Los Tres',
  title: 'La espada & la pared',
  year: 1995,
  released: '17 de marzo de 1995',
  genre: 'Rock and roll &middot; Rockabilly &middot; Pop rock &middot; Blues rock',
  length: '51 min',
  issue: '',
  navLabel: 'La espada & la pared',
  photo: 'assets/photos/espadapared.jpg',
  photoCaption: 'Los Tres con las placas de La espada & la pared',
  resena: [
    'La espada & la pared salió el 17 de marzo de 1995. Se grabó en la primavera de 1994 en Studio Master (Santiago) y en los estudios El Pie y La Diosa Salvaje de Buenos Aires, con producción de Mario Breuer y Los Tres, y dirección artística de Leo García. La mezcla se hizo en New River Studio, en Estados Unidos.',
    'Además del cuarteto formado por Álvaro Henríquez, Ángel Parra, Roberto Lindl y Francisco Molina, participaron Antonio Restucci (mandolina), Cuti Aste (acordeón) y Buddy Richard, que canta en «Tu cariño se me va», un tema de su autoría. El disco incluye también una versión de «All Tomorrow\'s Parties», de Lou Reed. La ficha lo asocia con el rock and roll, el rockabilly, el pop rock y el blues rock.'
  ],
  tracks: [
    { side: null, items: [
      ['Déjate caer', ''],
      ['Hojas de té', ''],
      ['La espada y la pared', ''],
      ['Dos en uno', ''],
      ['Tírate', ''],
      ['Te desheredo', ''],
      ['Partir de cero', ''],
      ['Moizefala', ''],
      ['V & V', ''],
      ['Me rompió el corazón', ''],
      ['La espada', ''],
      ['Tu cariño se me va', ''],
      ['All Tomorrow\'s Parties', '']
    ]}
  ],
  picks: [
    ['Déjate caer', 'Abre el disco y lleva mandolina de Antonio Restucci.'],
    ['La espada y la pared', 'Tema que da título al álbum, con acordeón de Cuti Aste.'],
    ['Tu cariño se me va', 'Versión de un tema de Buddy Richard, que participa cantando en la grabación.']
  ],
  cover: 'assets/covers/espadapared.jpg'
},

/* ---------- SAY NO MORE (MAQUETA) */
{
  id: 'saynomore',
  artist: 'Charly García',
  title: 'Say No More',
  year: 1996,
  released: '28 de noviembre de 1996',
  genre: 'Rock experimental &middot; Art rock',
  length: '56 min',
  issue: '',
  navLabel: 'Say No More',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el octavo disco solista de Charly García, publicado por Sony Music y producido por él. Según la Wikipedia en inglés se grabó en Say No More Studios, en Madrid, sin un guion claro ni una lista de canciones definida, y mezcla temas propios con piezas instrumentales escritas para la película Geisha que quedaron fuera de la banda sonora.',
    'Andrés Calamaro coescribió la letra de «Necesito un gol», y Mercedes Sosa inspiró «Cuchillos», salió en su video y la regrabó en Alta fidelidad (1997). El disco fue mal recibido en su momento y con los años se volvió de culto.'
  ],
  tracks: [
    { side: null, items: [
      ['Estaba en llamas cuando me acosté', ''],
      ['Vemos...', ''],
      ['Canciones de jirafas', ''],
      ['Necesito un gol', ''],
      ['Alguien en el mundo piensa en mí', ''],
      ['Constant Concept', ''],
      ['Say No More', ''],
      ['Cuchillos', ''],
      ['A1', ''],
      ['Plan 9', ''],
      ['Casa vacía', ''],
      ['Podrías entender', ''],
      ['Intuición', ''],
      ['La vanguardia es así', '']
    ]}
  ],
  picks: [
    ['Necesito un gol', 'Escrita con Andrés Calamaro, con grabaciones telefónicas de su hijo Migue al inicio.'],
    ['Cuchillos', 'Inspirada en Mercedes Sosa, que la regrabó después.'],
    ['Estaba en llamas cuando me acosté', 'El tema de apertura, de más de siete minutos.']
  ],
  cover: 'assets/covers/saynomore.jpg'
},

/* ---------- MTV UNPLUGGED LOS TRES (MAQUETA) */
{
  id: 'mtvunpluggedlostres',
  artist: 'Los Tres',
  title: 'MTV Unplugged Los Tres',
  year: 1996,
  released: '15 de abril de 1996',
  genre: 'Folk rock &middot; Rockabilly &middot; Folclor latinoamericano &middot; Blues &middot; Pop rock',
  length: '63 min',
  issue: '',
  navLabel: 'MTV Unplugged Los Tres',
  photo: 'assets/photos/mtvunpluggedlostres.jpg',
  photoCaption: 'Los Tres durante la grabación del MTV Unplugged, 1995',
  resena: [
    'Los Tres MTV Unplugged se grabó el 14 de septiembre de 1995 en los Post Edge Studios de Miami y se publicó el 15 de abril de 1996. La producción quedó en manos de la propia banda, y la mezcla la hicieron Los Tres junto a Joe Blaney. Los músicos fueron Álvaro Henríquez (guitarra acústica y voz), Ángel Parra (guitarra acústica y coros), Roberto Lindl (contrabajo y bajo acústico) y Francisco Molina (batería).',
    'El repertorio reúne quince temas, entre ellos «Traje desastre», «El arrepentido», «La vida que yo he pasado» y «Quién es la que viene allí». Colaboraron Cuti Aste (cítara y acordeón) y Antonio Restucci (mandolina). La ficha lo describe como una mezcla de folk rock, rockabilly, folclor latinoamericano, blues y pop rock.'
  ],
  tracks: [
    { side: null, items: [
      ['Sudapara', ''],
      ['La espada & la pared', ''],
      ['Un amor violento', ''],
      ['Gato por liebre', ''],
      ['Pájaros de fuego', ''],
      ['Me rompió el corazón', ''],
      ['Déjate caer', ''],
      ['Traje desastre', ''],
      ['Tírate', ''],
      ['Te desheredo', ''],
      ['He barrido el sol', ''],
      ['La primera vez', ''],
      ['El arrepentido', ''],
      ['La vida que yo he pasado', ''],
      ['Quién es la que viene allí', '']
    ]}
  ],
  picks: [
    ['La espada & la pared', 'Abre el show en su versión acústica, de casi seis minutos.'],
    ['Te desheredo', 'Cuenta con la cítara de Cuti Aste en esta versión.'],
    ['Pájaros de fuego', 'Tema del primer disco, también con cítara de Cuti Aste.']
  ],
  cover: 'assets/covers/mtvunpluggedlostres.jpg'
},

/* ---------- FOME (MAQUETA) */
{
  id: 'fome',
  artist: 'Los Tres',
  title: 'Fome',
  year: 1997,
  released: '25 de junio de 1997',
  genre: 'Rock alternativo &middot; Jazz rock &middot; Rockabilly',
  length: '51 min',
  issue: '',
  navLabel: 'Fome',
  photo: 'assets/photos/fome.jpg',
  photoCaption: 'Los Tres, hacia 1997',
  resena: [
    'Fome es el cuarto álbum de estudio de Los Tres y salió el 25 de junio de 1997 por Columbia y Sony Music Chile. Se grabó ese año en Bearsville Studios, en Woodstock (Nueva York), con producción de la banda y de Joe Blaney, que ya había trabajado en el MTV Unplugged. Antes de entrar al estudio, el grupo grabó maquetas durante un retiro en el Cajón del Maipo.',
    'El disco tiene quince pistas. Los sencillos fueron «Bolsa de mareo», «Olor a gas» y «La torre de Babel», y en 1998 se sumó «Silencio». La portada reproduce un aviso de los años sesenta de la enciclopedia Monitor, de Salvat, y el título es un chilenismo que significa aburrido o soso. En 2008 la revista Rolling Stone Chile lo ubicó en el puesto 29 entre los mejores discos chilenos.'
  ],
  tracks: [
    { side: null, items: [
      ['Claus', ''],
      ['Bolsa de mareo', ''],
      ['Toco fondo', ''],
      ['Olor a gas', ''],
      ['De hacerse se va a hacer', ''],
      ['Antes', ''],
      ['Fealdad', ''],
      ['Jarabe para la tos', ''],
      ['Libreta', ''],
      ['Me arrendé', ''],
      ['Silencio', ''],
      ['La torre de Babel', ''],
      ['Pancho', ''],
      ['Restorán', ''],
      ['Largo', '']
    ]}
  ],
  picks: [
    ['Bolsa de mareo', 'Primer sencillo del álbum, de Álvaro Henríquez.'],
    ['Olor a gas', 'Sencillo compuesto por Henríquez, Lindl y Parra, con Parra en lap steel.'],
    ['La torre de Babel', 'Tercer sencillo del disco, también lanzado en 1997.']
  ],
  cover: 'assets/covers/fome.jpg'
},

/* ---------- EL AGUANTE (MAQUETA) */
{
  id: 'elaguante',
  artist: 'Charly García',
  title: 'El aguante',
  year: 1998,
  released: '26 de diciembre de 1998',
  genre: 'Pop rock &middot; Art rock &middot; Rock experimental',
  length: '49 min',
  issue: '',
  navLabel: 'El aguante',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el noveno disco solista de Charly García y llegó después de Alta fidelidad (1997), el disco con Mercedes Sosa. Se grabó entre 1997 y 1998 (Criteria Studio, Miami, y CineArte, Madrid, según la ficha) y se presentó el 26 de diciembre de 1998 en el estadio Obras Sanitarias.',
    'Incluye versiones de The Byrds («No estaría mal») y Small Faces («Soldado de lata»), una adaptación de «Roll Over Beethoven» de Chuck Berry y un tema a dúo con Joaquín Sabina, «Tu arma en el sur». «Kill my mother» está dedicada a su madre, Carmen Moreno, con quien estaba distanciado entonces. Participa la Orquesta Sinfónica de Madrid.'
  ],
  tracks: [
    { side: null, items: [
      ['El Aguante', ''],
      ['Kill my mother', ''],
      ['Pedro trabaja en el cine', ''],
      ['No estaría mal', ''],
      ['Soldado de lata', ''],
      ['Correte Beethoven', ''],
      ['Tu arma en el sur', ''],
      ['Dos edificios dorados', ''],
      ['Uno a uno', ''],
      ['Lo que ves es lo que hay (Todo el mundo quiere olvidar)', '']
    ]}
  ],
  picks: [
    ['El Aguante', 'Tema que abre y da título al disco, con coros de integrantes de Menudo.'],
    ['Tu arma en el sur', 'A dúo con Joaquín Sabina, escrita originalmente para un disco de Fabiana Cantilo.'],
    ['Kill my mother', 'Dedicada a su madre, con casi nueve minutos de duración.']
  ],
  cover: 'assets/covers/elaguante.jpg'
},

/* ---------- LA SANGRE EN EL CUERPO (MAQUETA) */
{
  id: 'sangrecuerpo',
  artist: 'Los Tres',
  title: 'La sangre en el cuerpo',
  year: 1999,
  released: '17 de agosto de 1999',
  genre: 'Rock alternativo',
  length: '44 min',
  issue: '',
  navLabel: 'La sangre en el cuerpo',
  photo: 'assets/photos/sangrecuerpo.jpg',
  photoCaption: 'Los Tres en un bar, hacia 1999',
  photoPos: 'center 45%',
  resena: [
    'La sangre en el cuerpo salió el 17 de agosto de 1999 por Sony Music Chile. Se grabó entre junio y julio de ese año en Joe Music Studio y Big House Studio, en Nueva York, con técnicas de grabación analógica. Los productores fueron Joe Blaney, Álvaro Henríquez y Roberto Lindl, con Carmen Romero como productora ejecutiva.',
    'El disco tiene doce canciones, casi todas de Henríquez, con aportes de Lindl y Ángel Parra. Entre los invitados figuran Roberto Márquez, de Illapu (quena, quenacho, tiple y coros), y Julieta Venegas, que toca piano eléctrico en «No me gusta el sol». La ficha lo clasifica como rock alternativo.'
  ],
  tracks: [
    { side: null, items: [
      ['Lo que quieres', ''],
      ['Morir de viejo', ''],
      ['Agua fría', ''],
      ['No me gusta el sol', ''],
      ['Donde sea', ''],
      ['El rey del mariscal', ''],
      ['Feria verdadera', ''],
      ['No me falles', ''],
      ['La respuesta', ''],
      ['Caudillo de congrios', ''],
      ['Rompe paga', ''],
      ['La sangre en el cuerpo', '']
    ]}
  ],
  picks: [
    ['No me gusta el sol', 'Tema con piano eléctrico de Julieta Venegas, firmado por Henríquez, Parra y Lindl.'],
    ['El rey del mariscal', 'Composición de Roberto Lindl.'],
    ['La sangre en el cuerpo', 'Tema que da título al álbum y lo cierra, con más de cuatro minutos y medio.']
  ],
  cover: 'assets/covers/sangrecuerpo.jpg'
},

/* ---------- INFLUENCIA (MAQUETA) */
{
  id: 'influencia',
  artist: 'Charly García',
  title: 'Influencia',
  year: 2002,
  released: '',
  genre: 'Pop rock &middot; Rock alternativo &middot; Dance alternativo',
  length: '43 min',
  issue: '',
  navLabel: 'Influencia',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el décimo disco solista de Charly García, editado en 2002 por EMI y producido por él. Se grabó en Circo Beat y en el estudio móvil Say No More. García conoció al guitarrista Tony Sheridan en Londres en 2001, y este aportó guitarras y voces a «I\'m not in love».',
    'Fue presentado en tres fechas en el Luna Park. Ese año ganó varios premios Gardel, entre ellos Álbum del Año y el Gardel de Oro, y obtuvo disco de platino en Argentina. El artículo lo ubica como un renacer de su carrera tras Say No More (1996).'
  ],
  tracks: [
    { side: null, items: [
      ['Tu vicio', ''],
      ['I\'m not in love', ''],
      ['Influencia', ''],
      ['Encuentro con el diablo', ''],
      ['El amor espera', ''],
      ['Película sordomuda', ''],
      ['Mi nena', ''],
      ['Tu vicio (Góspel)', ''],
      ['Demasiado ego (One to one)', ''],
      ['Influenza', ''],
      ['I\'m not in love (Acústico)', ''],
      ['I\'m not in love (Remix)', ''],
      ['Happy and real', '']
    ]}
  ],
  picks: [
    ['I\'m not in love', 'Con Tony Sheridan en guitarra y voces.'],
    ['Tu vicio', 'El tema que abre el disco.'],
    ['Influencia', 'El tema que da nombre al disco.']
  ],
  cover: 'assets/covers/influencia.jpg'
},

/* ---------- LOS PRISIONEROS (MAQUETA) */
{
  id: 'losprisioneros2003',
  oculto: true,  /* oculto por ahora: quitar esta linea para mostrarlo */
  artist: 'Los Prisioneros',
  title: 'Los Prisioneros',
  year: 2003,
  genre: '',
  length: '',
  issue: '',
  navLabel: 'Los Prisioneros',
  photo: '',
  photoCaption: '',
  resena: [],
  tracks: [],
  picks: [],
  cover: 'assets/covers/losprisioneros2003.jpg'
},

/* ---------- ROCK AND ROLL YO (MAQUETA) */
{
  id: 'rocknrollyo',
  artist: 'Charly García',
  title: 'Rock and Roll YO',
  year: 2003,
  released: '30 de octubre de 2003',
  genre: 'Hard rock &middot; Rock experimental &middot; Tango rock',
  length: '39 min',
  issue: '',
  navLabel: 'Rock and Roll YO',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el undécimo disco solista de Charly García y el segundo que grabó para EMI. Wikipedia lo describe como una mezcla de descartes de Influencia (2002) con elementos del caos planificado de Say No More (1996). «Cretino» se compuso en la época de Clics modernos pero recién se grabó aquí.',
    'Participan Tonio Silva Peña (batería), Kiuge Hayashida (guitarra), Carlos González (bajo) e Hilda Lizarazu (voz en «VSD»). Está dedicado a María Gabriela Epumer, exguitarrista y amiga de García, fallecida en junio de 2003. «Asesíname» sonó como cortina de la telenovela Resistiré, y el disco obtuvo certificación de oro.'
  ],
  tracks: [
    { side: null, items: [
      ['Dileando con un alma (Que no puedo entender)', ''],
      ['Rehén', ''],
      ['Asesíname', ''],
      ['Linda bailarina', ''],
      ['Asesíname Stone', ''],
      ['VSD', ''],
      ['Tango', ''],
      ['Cretino', ''],
      ['Rock and Roll YO', ''],
      ['Wonder (Love\'s in need of love today)', ''],
      ['Dealer (Reprise)', '']
    ]}
  ],
  picks: [
    ['Asesíname', 'Su difusión creció al usarse en una telenovela.'],
    ['VSD', 'Escrita con Joaquín Sabina, con Hilda Lizarazu en la voz.'],
    ['Wonder (Love\'s in need of love today)', 'Versión de un tema de Stevie Wonder.']
  ],
  cover: 'assets/covers/rocknrollyo.jpg'
},

/* ---------- MANZANA (MAQUETA) */
{
  id: 'manzana',
  oculto: true,  /* oculto por ahora: quitar esta linea para mostrarlo */
  artist: 'Los Prisioneros',
  title: 'Manzana',
  year: 2004,
  genre: '',
  length: '',
  issue: '',
  navLabel: 'Manzana',
  photo: '',
  photoCaption: '',
  resena: [],
  tracks: [],
  picks: [],
  cover: 'assets/covers/manzana.jpg'
},

/* ---------- HÁGALO USTED MISMO (MAQUETA) */
{
  id: 'hagaloustedmismo',
  artist: 'Los Tres',
  title: 'Hágalo usted mismo',
  year: 2006,
  released: '3 de julio de 2006',
  genre: 'Rock &middot; Pop rock &middot; Rockabilly',
  length: '37 min',
  issue: '',
  navLabel: 'Hágalo usted mismo',
  photo: 'assets/photos/hagaloustedmismo.jpg',
  photoCaption: 'Los Tres en concierto, hacia 2006',
  resena: [
    'Hágalo usted mismo es el sexto álbum de estudio de Los Tres y salió el 3 de julio de 2006. Se grabó ese año en Bearsville Studios, en Woodstock (Nueva York), con producción de la banda, Joe Blaney y Emmanuel del Real. Aquí la formación aparece como trío, con Álvaro Henríquez, Ángel Parra y Roberto Lindl.',
    'Participaron varios músicos invitados, entre ellos Emmanuel del Real, Kenny White, Joselo Osses, Eyvind Kang, Jane Scarpantoni, Steve Jordan y Manuel Basualto. El disco tiene diez canciones, con «Camino» como primer sencillo, «Cerrar y abrir» como segundo y el tema que da título al álbum como tercero. La ficha lo ubica en el rock, el pop rock y el rockabilly.'
  ],
  tracks: [
    { side: null, items: [
      ['No es cierto', ''],
      ['Alguien como tú', ''],
      ['Agua bendita', ''],
      ['Camino', ''],
      ['Viento', ''],
      ['Hágalo usted mismo', ''],
      ['Cerrar y abrir', ''],
      ['Ruina', ''],
      ['Bestia', ''],
      ['Bip bip', '']
    ]}
  ],
  picks: [
    ['Camino', 'Primer sencillo del disco, firmado por Henríquez.'],
    ['Cerrar y abrir', 'Segundo sencillo, de más de cuatro minutos.'],
    ['Hágalo usted mismo', 'Tema homónimo, tercer sencillo, escrito por Henríquez y Parra.']
  ],
  cover: 'assets/covers/hagaloustedmismo.jpg'
},

/* ---------- KILL GIL (MAQUETA) */
{
  id: 'killgil',
  artist: 'Charly García',
  title: 'Kill Gil',
  year: 2010,
  released: '22 de diciembre de 2010',
  genre: 'Hard rock &middot; Lo-fi &middot; Rock experimental &middot; Rock alternativo',
  length: '40 min',
  issue: '',
  navLabel: 'Kill Gil',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el duodécimo disco solista de Charly García. Las canciones se filtraron en 2007 como demos sin terminar y el disco se editó en diciembre de 2010 con mejor mezcla y arreglos; dos temas de la versión filtrada no entraron. García lo describió como una miniópera cuya historia gira en torno a un joven que planea un atentado en Nueva York.',
    'Lo produjeron García y Andrew Loog Oldham. Participan Carlos González (bajo), Kiuge Hayashida (guitarra), Tonio Silva Peña (batería) y Palito Ortega, que canta en «Corazón de hormigón». Desde el título hasta la portada alude a Kill Bill de Tarantino.'
  ],
  tracks: [
    { side: null, items: [
      ['No importa', ''],
      ['King Kong', ''],
      ['Pastillas', ''],
      ['Transformación', ''],
      ['Los fantasmas', ''],
      ['Corazón de hormigón', ''],
      ['Mirando las ruedas', ''],
      ['Break it Up', ''],
      ['Happy and Real', ''],
      ['In The City That Never Sleeps', ''],
      ['Telepáticamente', '']
    ]}
  ],
  picks: [
    ['No importa', 'El tema que abre la edición en CD.'],
    ['Corazón de hormigón', 'Con Palito Ortega en la voz.'],
    ['Telepáticamente', 'El cierre del disco, de más de cinco minutos.']
  ],
  cover: 'assets/covers/killgil.jpg'
},

/* ---------- COLIUMO (MAQUETA) */
{
  id: 'coliumo',
  artist: 'Los Tres',
  title: 'Coliumo',
  year: 2010,
  released: '22 de octubre de 2010',
  genre: 'Rock chileno &middot; Pop rock &middot; Cueca',
  length: '50 min',
  issue: '',
  navLabel: 'Coliumo',
  photo: 'assets/photos/coliumo.jpg',
  photoCaption: 'Los Tres, hacia 2010',
  resena: [
    'Coliumo salió el 22 de octubre de 2010. Se grabó en julio de ese año en Dreamland, en Woodstock (Nueva York), con producción de Joe Blaney y Los Tres, se mezcló en los Estudios Fluxivity de Williamsburg y se masterizó en Sterling Sound. El título rinde homenaje a la localidad de Coliumo, dañada por el terremoto y tsunami de 2010.',
    'El disco tiene dieciséis pistas, entre ellas dos instrumentales: «Coliumo» y «Marta». La formación fue Álvaro Henríquez, Roberto Lindl, Ángel Parra y Manuel Basualto en batería. Jerry Marotta tocó batería y percusión en algunos temas, y Tommy Mandel teclados en «Shusha». La ficha lo ubica en el rock chileno, el pop rock y la cueca.'
  ],
  tracks: [
    { side: null, items: [
      ['El hocicón', ''],
      ['Rosas al altar', ''],
      ['Odio amarte así', ''],
      ['Shusha', ''],
      ['Hoy me hice la mañana', ''],
      ['Diabla', ''],
      ['Cárcel, hospital y cementerio', ''],
      ['Coliumo', ''],
      ['Cielo oscuro', ''],
      ['Terrible', ''],
      ['En el banquillo', ''],
      ['En capilla', ''],
      ['Don José', ''],
      ['Marta', ''],
      ['Desperté y soñé', ''],
      ['Y para qué', '']
    ]}
  ],
  picks: [
    ['El hocicón', 'Abre el disco.'],
    ['Shusha', 'Cuenta con la batería de Jerry Marotta y teclados de Tommy Mandel.'],
    ['Coliumo', 'Instrumental que da título al álbum y rinde homenaje a la localidad.']
  ],
  cover: 'assets/covers/coliumo.jpg'
},

/* ---------- THE ENDLESS RIVER (MAQUETA) */
{
  id: 'endlessriver',
  oculto: true,  /* oculto por ahora: quitar esta linea para mostrarlo */
  artist: 'Pink Floyd',
  title: 'The Endless River',
  year: 2014,
  genre: '',
  length: '',
  issue: '',
  navLabel: 'The Endless River',
  photo: '',
  photoCaption: '',
  resena: [],
  tracks: [],
  picks: [],
  cover: 'assets/covers/endlessriver.jpg'
},

/* ---------- RANDOM (MAQUETA) */
{
  id: 'random',
  artist: 'Charly García',
  title: 'Random',
  year: 2017,
  released: '24 de febrero de 2017',
  genre: 'Pop rock',
  length: '34 min',
  issue: '',
  navLabel: 'Random',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el decimotercer disco solista de Charly García y el séptimo para Sony Music. Se grabó en el estudio móvil Say No More y en los estudios Cathedral, Los Pájaros y Nosfer. Nelson Pombal, guitarrista y productor, se sumó al proyecto a partir de las demos de Charly. Joe Blaney mezcló el primer tema y Ted Jensen lo masterizó.',
    'Participan Fernando Samalea (batería y percusión), Rosario Ortega (coros) y Kiuge Hayashida (guitarra eléctrica en cuatro temas). Se editó poco después de dos internaciones de García en diciembre de 2016. «La máquina de ser feliz» se publicó como adelanto el 25 de enero de 2017. Llegó al primer lugar en Argentina y ganó varios premios Gardel 2018, incluido Álbum del Año.'
  ],
  tracks: [
    { side: null, items: [
      ['La máquina de ser feliz', ''],
      ['Ella es tan Kubrick', ''],
      ['Primavera', ''],
      ['Rivalidad', ''],
      ['Otro', ''],
      ['Lluvia', ''],
      ['Believe', ''],
      ['Amigos de Dios', ''],
      ['Spector', ''],
      ['Mundo B', '']
    ]}
  ],
  picks: [
    ['La máquina de ser feliz', 'El primer sencillo, publicado el 25 de enero de 2017.'],
    ['Lluvia', 'Segundo sencillo del disco.'],
    ['Ella es tan Kubrick', 'Tema con guitarra de Kiuge Hayashida.']
  ],
  cover: 'assets/covers/random.jpg'
},

/* ---------- LA LÓGICA DEL ESCORPIÓN (MAQUETA) */
{
  id: 'logicaescorpion',
  artist: 'Charly García',
  title: 'La lógica del escorpión',
  year: 2024,
  released: '11 de septiembre de 2024',
  genre: 'Rock',
  length: '34 min',
  issue: '',
  navLabel: 'La lógica del escorpión',
  photo: '',
  photoCaption: '',
  resena: [
    'Es el decimocuarto disco de estudio de Charly García y su primer lanzamiento desde Random (2017). Salió el 11 de septiembre de 2024, en vinilo a las 16:00 y en plataformas digitales a las 21:00. Se basa en la fábula del escorpión y la rana, y la pista 12 es un relato de esa fábula.',
    'Tiene invitados como David Lebón, Pedro Aznar y Fito Páez, y la voz de Luis Alberto Spinetta en «La pelícana y el androide» proviene de una grabación demo previa. «Te recuerdo invierno» nunca se había grabado en estudio. Debutó en el primer puesto de la lista de CAPIF y Rolling Stone Argentina lo ubicó quinto entre los mejores discos nacionales de 2024.'
  ],
  tracks: [
    { side: null, items: [
      ['Rompela', ''],
      ['Yo ya sé', ''],
      ['El club de los 27', ''],
      ['La medicina N° 9', ''],
      ['Te recuerdo invierno', ''],
      ['Autofemicidio', ''],
      ['América', ''],
      ['Juan Represión', ''],
      ['Estrellas al caer', ''],
      ['La pelícana y el androide', ''],
      ['Watching the Wheels', ''],
      ['La lógica del escorpión', ''],
      ['Rock and Roll Star', '']
    ]}
  ],
  picks: [
    ['El club de los 27', 'Con David Lebón.'],
    ['América', 'Con Pedro Aznar.'],
    ['Rock and Roll Star', 'Cierre del disco, con Fito Páez.']
  ],
  cover: 'assets/covers/logicaescorpion.jpg'
},

/* ---------- XCLNT (MAQUETA) */
{
  id: 'xclnt',
  artist: 'Los Tres',
  title: 'XCLNT',
  year: 2026,
  released: '10 de abril de 2026',
  genre: '',
  length: '39 min',
  issue: '',
  navLabel: 'XCLNT',
  photo: 'assets/photos/xclnt.jpg',
  photoCaption: 'Los Tres, hacia 2026',
  resena: [
    'XCLNT salió el 10 de abril de 2026 por Universal Music Chile y es el octavo álbum de estudio de Los Tres. La prensa lo presentó como el primero con la formación original (Álvaro Henríquez, Ángel Parra, Roberto Lindl y Francisco Molina) en más de dos décadas. Se grabó en el estudio 2 de Abbey Road, en Londres, entre el 16 y el 22 de julio de 2025.',
    'La producción fue de Álvaro Henríquez, con Ellie Mc Ready como productora ejecutiva, y Diego Bustamante Ovalle estuvo a cargo de la ingeniería de grabación y la mezcla. Los sencillos fueron «Cantar y amar», «Como llegaste te vas» e «INRI», este último estrenado en mayo de 2026 con un videoclip animado por Punkrobot.'
  ],
  tracks: [
    { side: null, items: [
      ['Cantar y amar', ''],
      ['Como llegaste te vas', ''],
      ['La vida al revés', ''],
      ['Al menos solo por hoy', ''],
      ['Peor que mal', ''],
      ['Perro muerto', ''],
      ['Vendaval de otoño', ''],
      ['INRI', ''],
      ['Empelota', ''],
      ['Alma a la deriva', ''],
      ['Que vuele', '']
    ]}
  ],
  picks: [
    ['Cantar y amar', 'Primer sencillo del disco, con videoclip animado de Punkrobot.'],
    ['Como llegaste te vas', 'Segundo sencillo, de más de cuatro minutos.'],
    ['INRI', 'Tercer sencillo, estrenado en mayo de 2026.']
  ],
  cover: 'assets/covers/xclnt.jpg'
},

];
