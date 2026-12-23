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

/* ---------- THE DOORS (MAQUETA) */
{
  id: 'thedoors',
  artist: 'The Doors',
  title: 'The Doors',
  year: 1967,
  released: '4 de enero de 1967',
  genre: 'Rock psicodélico &middot; Art rock &middot; Psicodelia',
  length: '44 min',
  issue: '',
  navLabel: 'The Doors',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Es el debut de la banda californiana, grabado en poco más de un mes, entre agosto y septiembre de 1966, en Sunset Sound (Hollywood). Paul A. Rothchild produjo y Bruce Botnick fue el ingeniero, con una grabadora de cuatro pistas. El material venía rodado de los shows en el Whisky a Go Go, de donde los echaron después de una versión de «The End» en la que Morrison improvisó un pasaje sobre Edipo. Poco antes habían firmado con Elektra.',
    'El disco salió el 4 de enero de 1967. «Light My Fire», en versión editada, llegó al primer lugar de las listas estadounidenses, y el álbum alcanzó el segundo puesto del Billboard 200 en septiembre de ese año, detrás de Sgt. Pepper\'s de los Beatles. Wikipedia consigna más de 20 millones de copias vendidas y su ingreso al Salón de la Fama de los Grammy y, en 2015, al Registro Nacional de Grabaciones de la Biblioteca del Congreso.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Break On Through (To the Other Side)', ''],
      ['Soul Kitchen', ''],
      ['The Crystal Ship', ''],
      ['Twentieth Century Fox', ''],
      ['Alabama Song (Whisky Bar)', ''],
      ['Light My Fire', '']
    ]},
    { side: 'Lado B', items: [
      ['Back Door Man', ''],
      ['I Looked at You', ''],
      ['End of the Night', ''],
      ['Take It as It Comes', ''],
      ['The End', '']
    ]}
  ],
  picks: [
    ['Break On Through (To the Other Side)', 'Primer sencillo del grupo, que al salir tuvo poco éxito en las listas.'],
    ['Light My Fire', 'La versión larga ocupa el cierre del lado A y la editada fue su gran éxito.'],
    ['The End', 'Cierra el disco con más de 11 minutos y un pasaje hablado improvisado.']
  ],
  cover: 'assets/covers/thedoors.jpg'
},

/* ---------- STRANGE DAYS (MAQUETA) */
{
  id: 'strangedays',
  artist: 'The Doors',
  title: 'Strange Days',
  year: 1967,
  released: '25 de septiembre de 1967',
  genre: 'Acid rock &middot; Rock psicodélico &middot; Pop psicodélico &middot; Psicodelia',
  length: '35 min',
  issue: '',
  navLabel: 'Strange Days',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Segundo disco del grupo, grabado entre febrero y agosto de 1967 en los intervalos de la gira, otra vez en Sunset Sound. Rothchild y Botnick usaron una grabadora de ocho pistas, y eso dio espacio para probar cosas: marimba, un sintetizador Moog tocado por Morrison, una introducción de teclado pasada al revés y cintas con la velocidad alterada, como en «Horse Latitudes». Doug Lubahn tocó el bajo en algunos temas.',
    'Salió ocho meses después del debut y llegó al tercer lugar del Billboard 200, con certificación de platino de la RIAA. «People Are Strange» y «Love Me Two Times» entraron al Top 30 estadounidense. Vendió menos que su antecesor, pero David V. Moskowitz lo describe como el que la propia banda más apreciaba, y el periodista Stephen Davis lo considera el mejor trabajo de los Doors.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Strange Days', ''],
      ['You\'re Lost Little Girl', ''],
      ['Love Me Two Times', ''],
      ['Unhappy Girl', ''],
      ['Horse Latitudes', ''],
      ['Moonlight Drive', '']
    ]},
    { side: 'Lado B', items: [
      ['People Are Strange', ''],
      ['My Eyes Have Seen You', ''],
      ['I Can\'t See Your Face in My Mind', ''],
      ['When the Music\'s Over', '']
    ]}
  ],
  picks: [
    ['People Are Strange', 'Primer sencillo, escrito tras un paseo de Morrison, Krieger y Densmore por Laurel Canyon.'],
    ['Love Me Two Times', 'Segundo sencillo, con Manzarek al clavecín, llegó al puesto 25 en Estados Unidos.'],
    ['When the Music\'s Over', 'Cierra el disco con 11 minutos de duración.']
  ],
  cover: 'assets/covers/strangedays.jpg'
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

/* ---------- WAITING FOR THE SUN (MAQUETA) */
{
  id: 'waitingforthesun',
  artist: 'The Doors',
  title: 'Waiting for the Sun',
  year: 1968,
  released: '3 de julio de 1968',
  genre: 'Rock psicodélico &middot; Psicodelia',
  length: '33 min',
  issue: '',
  navLabel: 'Waiting for the Sun',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Tercer disco del grupo, grabado entre fines de 1967 y mayo de 1968, sobre todo en TTG Studios, en Los Ángeles. Habían agotado casi todo el cuaderno de letras de Morrison y llegaron cortos de material. La pieza larga «Celebration of the Lizard» quedó fuera salvo el fragmento «Not to Touch the Earth», y su letra se imprimió en la carátula. Las sesiones fueron tensas por el alcoholismo de Morrison; «The Unknown Soldier» requirió 130 tomas.',
    'Es el único número uno de la banda en el Billboard 200, donde se mantuvo cuatro semanas, y trae «Hello, I Love You», su segundo sencillo número uno en Estados Unidos. En el Reino Unido llegó al puesto 16. La recepción inicial fue dividida, con críticas a lo irregular de las canciones, aunque después se valoró su sonido más suave y sus incursiones en otros géneros. Wikipedia cita ventas de más de siete millones de copias.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Hello, I Love You', ''],
      ['Love Street', ''],
      ['Not to Touch the Earth', ''],
      ['Summer\'s Almost Gone', ''],
      ['Wintertime Love', ''],
      ['The Unknown Soldier', '']
    ]},
    { side: 'Lado B', items: [
      ['Spanish Caravan', ''],
      ['My Wild Love', ''],
      ['We Could Be So Good Together', ''],
      ['Yes, the River Knows', ''],
      ['Five to One', '']
    ]}
  ],
  picks: [
    ['Hello, I Love You', 'Segundo sencillo número uno del grupo en Estados Unidos.'],
    ['The Unknown Soldier', 'Primer sencillo del disco, llegó al puesto 39 del Hot 100.'],
    ['Five to One', 'Se grabó con un Morrison tan ebrio que lo tuvieron que sostener en el estudio.']
  ],
  cover: 'assets/covers/waitingforthesun.jpg'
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

/* ---------- THE SOFT PARADE (MAQUETA) */
{
  id: 'softparade',
  artist: 'The Doors',
  title: 'The Soft Parade',
  year: 1969,
  released: '18 de julio de 1969',
  genre: 'Rock psicodélico &middot; Jazz rock &middot; Art rock &middot; Blues rock &middot; Experimental',
  length: '34 min',
  issue: '',
  navLabel: 'The Soft Parade',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Cuarto disco del grupo, grabado entre noviembre de 1968 y mayo de 1969, sobre todo en Elektra Sound West (La Cienega Boulevard). Tras una gira agotadora casi no había material nuevo, y Rothchild propuso un sonido más lleno, con vientos y cuerdas arreglados por Paul Harris. Morrison, ocupado con sus problemas personales y su poesía, participó menos en la composición, lo que dio más lugar a las canciones de Robby Krieger.',
    'Llegó al sexto puesto del Billboard 200, pero no repitió en el Reino Unido y Europa el éxito del disco anterior. «Touch Me» fue otro sencillo del Top 10 estadounidense. Al salir lo criticaron tanto la prensa como los seguidores del circuito underground, que lo vieron como un giro hacia el pop. Con los años la valoración mejoró algo, aunque suele considerarse el trabajo más débil del grupo con Morrison.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Tell All the People', ''],
      ['Touch Me', ''],
      ['Shaman\'s Blues', ''],
      ['Do It', ''],
      ['Easy Ride', '']
    ]},
    { side: 'Lado B', items: [
      ['Wild Child', ''],
      ['Runnin\' Blue', ''],
      ['Wishful Sinful', ''],
      ['The Soft Parade', '']
    ]}
  ],
  picks: [
    ['Touch Me', 'Sencillo con vientos y cuerdas que entró al Top 10 estadounidense.'],
    ['Wishful Sinful', 'Sencillo que salió antes que el álbum, de las primeras sesiones de julio de 1968.'],
    ['Runnin\' Blue', 'Sencillo editado después de la salida del disco.']
  ],
  cover: 'assets/covers/softparade.jpg'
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

/* ---------- MORRISON HOTEL (MAQUETA) */
{
  id: 'morrisonhotel',
  artist: 'The Doors',
  title: 'Morrison Hotel',
  year: 1970,
  released: '9 de febrero de 1970',
  genre: 'Blues rock &middot; Psicodelia &middot; R&B',
  length: '37 min',
  issue: '',
  navLabel: 'Morrison Hotel',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Quinto disco del grupo, grabado entre noviembre de 1969 y enero de 1970 en Elektra Sound Recorders, en Los Ángeles. Después de los vientos y cuerdas de «The Soft Parade», cuyas sesiones fueron largas y caras, la banda volvió al blues rock. Lonnie Mack y Ray Neapolitan tocaron el bajo como músicos de sesión. El álbum se divide en dos lados con título propio, «Hard Rock Café» y «Morrison Hotel», y la foto de portada es de Henry Diltz.',
    'Alcanzó el cuarto lugar del Billboard 200 y fue el disco de estudio mejor ubicado del grupo en el Reino Unido (puesto 12). La RIAA lo certificó oro en febrero de 1970. Muchos lo vieron como una vuelta a la buena forma tras la acogida mixta de su antecesor. No tuvo grandes sencillos, pero incluye «Roadhouse Blues» y «Peace Frog», que se volvieron habituales de la radio de rock clásico.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Roadhouse Blues', ''],
      ['Waiting for the Sun', ''],
      ['You Make Me Real', ''],
      ['Peace Frog', ''],
      ['Blue Sunday', ''],
      ['Ship of Fools', '']
    ]},
    { side: 'Lado B', items: [
      ['Land Ho!', ''],
      ['The Spy', ''],
      ['Queen of the Highway', ''],
      ['Indian Summer', ''],
      ['Maggie M\'Gill', '']
    ]}
  ],
  picks: [
    ['Roadhouse Blues', 'Abre el disco, se grabó en dos días con Lonnie Mack al bajo.'],
    ['Peace Frog', 'Uno de los temas que más sonaron después en la radio de rock clásico.'],
    ['You Make Me Real', 'Salió en sencillo junto a «Roadhouse Blues» y llegó al puesto 50 del Hot 100.']
  ],
  cover: 'assets/covers/morrisonhotel.jpg'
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

/* ---------- L.A. WOMAN (MAQUETA) */
{
  id: 'lawoman',
  artist: 'The Doors',
  title: 'L.A. Woman',
  year: 1971,
  released: '19 de abril de 1971',
  genre: 'Blues rock &middot; Rock psicodélico',
  length: '48 min',
  issue: '',
  navLabel: 'L.A. Woman',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Sexto y último disco con Jim Morrison en vida. Paul A. Rothchild dejó el proyecto tras chocar con el grupo (no le gustaba «Love Her Madly») y la banda coprodujo con el ingeniero Bruce Botnick. Grabaron entre diciembre de 1970 y enero de 1971 en su local de ensayo, el Doors\' Workshop, en Santa Monica Boulevard, con el bajista Jerry Scheff y el guitarrista Marc Benno como apoyo. Según Wikipedia se terminó en seis días, con pocos overdubs.',
    '«Love Her Madly» salió como sencillo en marzo de 1971 y llegó al puesto 11 del Hot 100. El álbum alcanzó el noveno lugar del Billboard 200 y el 28 en el Reino Unido. «Riders on the Storm», editada como sencillo en junio, subió al 14. Morrison fue hallado muerto dos meses y medio después del lanzamiento. Críticos como Richie Unterberger y David Quantick lo ubican entre lo mejor de los Doors.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['The Changeling', ''],
      ['Love Her Madly', ''],
      ['Been Down So Long', ''],
      ['Cars Hiss by My Window', ''],
      ['L.A. Woman', '']
    ]},
    { side: 'Lado B', items: [
      ['L\'America', ''],
      ['Hyacinth House', ''],
      ['Crawling King Snake', ''],
      ['The WASP (Texas Radio and the Big Beat)', ''],
      ['Riders on the Storm', '']
    ]}
  ],
  picks: [
    ['Love Her Madly', 'Sencillo adelantado en marzo de 1971, alcanzó el puesto 11 del Hot 100.'],
    ['Riders on the Storm', 'Cierra el disco y fue editada como sencillo, con el puesto 14 en Billboard.'],
    ['L.A. Woman', 'Tema que da título al disco, grabado en la sesión que Morrison llamó el día del blues.']
  ],
  cover: 'assets/covers/lawoman.jpg'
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

/* ---------- OUTLANDOS D’AMOUR (MAQUETA) */
{
  id: 'outlandosdamour',
  artist: 'The Police',
  title: 'Outlandos d’Amour',
  year: 1978,
  released: '17 de noviembre de 1978',
  genre: 'New wave &middot; punk rock &middot; reggae rock',
  length: '38 min',
  issue: '',
  navLabel: 'Outlandos d’Amour',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Outlandos d\'Amour es el debut de The Police, publicado por A&M Records en noviembre de 1978. La banda lo grabó en Surrey Sound Studios, en Leatherhead, de forma intermitente a lo largo de seis meses, aprovechando los huecos que dejaban otras bandas. El presupuesto fue de 1.500 libras, prestadas por su manager, Miles Copeland, hermano del baterista Stewart. Miles reaccionó con burlas a lo que oía, hasta que escuchó Roxanne y se la llevó a A&M.',
    'El sello la publicó primero como sencillo suelto, que no entró a las listas, y dio otra oportunidad a la banda con Can\'t Stand Losing You, que sí fue su primer éxito. Con eso aprobaron el lanzamiento del disco, que llegó al sexto lugar en el Reino Unido y al 23 del Billboard 200. La crítica fue mixta al salir, pero hoy se le considera uno de los mejores debuts, y Rolling Stone lo ubica en el puesto 428 de su lista de 500.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Next to You', ''],
      ['So Lonely', ''],
      ['Roxanne', ''],
      ['Hole in My Life', ''],
      ['Peanuts', '']
    ]},
    { side: 'Lado B', items: [
      ['Can\'t Stand Losing You', ''],
      ['Truth Hits Everybody', ''],
      ['Born in the 50\'s', ''],
      ['Be My Girl / Sally', ''],
      ['Masoko Tanga', '']
    ]}
  ],
  picks: [
    ['Roxanne', 'Sencillo con el que A&M se interesó por la banda.'],
    ['Can\'t Stand Losing You', 'Primer éxito del grupo, publicado con la mezcla original.'],
    ['So Lonely', 'Tercer sencillo del álbum.']
  ],
  cover: 'assets/covers/outlandosdamour.jpg'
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
  photo: 'assets/photos/wall.jpg',
  photoCaption: 'Niños en fila, imagen de The Wall',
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

/* ---------- OFF THE WALL (MAQUETA) */
{
  id: 'offthewall',
  artist: 'Michael Jackson',
  title: 'Off the Wall',
  year: 1979,
  released: '10 de agosto de 1979',
  genre: 'Disco &middot; Funk &middot; Pop &middot; R&B',
  length: '42 min',
  issue: '',
  navLabel: 'Off the Wall',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Quinto disco de estudio de Michael Jackson y el primero para Epic Records. Lo produjo Quincy Jones, con quien había trabajado en la película «The Wiz» (1978). Se grabó entre diciembre de 1978 y junio de 1979. Incluye canciones de Stevie Wonder, Paul McCartney, Rod Temperton, Tom Bahler y David Foster, además de tres temas escritos por el propio Jackson, y mezcla disco, pop, funk, R&B y baladas.',
    'Salieron cinco sencillos: «Don\'t Stop \'Til You Get Enough» y «Rock with You» llegaron al primer lugar del Hot 100, y «Off the Wall» y «She\'s Out of My Life» al Top 10, lo que hizo de Jackson el primer solista con cuatro Top 10 de un mismo disco. Ganó un Grammy a mejor interpretación vocal masculina de R&B. Wikipedia cita más de 20 millones de copias y certificación de diamante de la RIAA en 2025.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Don\'t Stop \'Til You Get Enough', ''],
      ['Rock with You', ''],
      ['Workin\' Day and Night', ''],
      ['Get on the Floor', '']
    ]},
    { side: 'Lado B', items: [
      ['Off the Wall', ''],
      ['Girlfriend', ''],
      ['She\'s Out of My Life', ''],
      ['I Can\'t Help It', ''],
      ['It\'s the Falling in Love', ''],
      ['Burn This Disco Out', '']
    ]}
  ],
  picks: [
    ['Don\'t Stop \'Til You Get Enough', 'Abre el disco, llegó al primer lugar del Hot 100 y ganó el Grammy a mejor interpretación vocal masculina de R&B.'],
    ['Rock with You', 'Segundo sencillo número uno en Estados Unidos.'],
    ['She\'s Out of My Life', 'Balada que también llegó al Top 10 del Hot 100.']
  ],
  cover: 'assets/covers/offthewall.jpg'
},

/* ---------- REGGATTA DE BLANC (MAQUETA) */
{
  id: 'reggattadeblanc',
  artist: 'The Police',
  title: 'Reggatta de Blanc',
  year: 1979,
  released: '5 de octubre de 1979',
  genre: 'New wave &middot; reggae rock &middot; post-punk',
  length: '42 min',
  issue: '',
  navLabel: 'Reggatta de Blanc',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Reggatta de Blanc es el segundo álbum de The Police y salió en octubre de 1979. Se grabó en unas cuatro semanas repartidas en varios meses, otra vez en Surrey Sound y con Nigel Gray, aunque A&M quería un estudio más grande y un productor más famoso. El presupuesto fue pequeño, entre 6.000 y 9.000 libras, cubierto con las ganancias del debut. Stewart Copeland contó que entraron al estudio sin haber ensayado los temas.',
    'El grupo andaba corto de material nuevo, tanto que consideró regrabar Fall Out, y No Time This Time, que había sido cara B de So Lonely, se añadió para completar la duración. El tema que da nombre al disco es un instrumental con voces sin letra de Sting y ganó el primer Grammy de la banda. Fue su primer álbum número uno en el Reino Unido, con Message in a Bottle y Walking on the Moon como sencillos número uno.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Message in a Bottle', ''],
      ['Reggatta de Blanc', ''],
      ['It\'s Alright for You', ''],
      ['Bring On the Night', ''],
      ['Deathwish', '']
    ]},
    { side: 'Lado B', items: [
      ['Walking on the Moon', ''],
      ['On Any Other Day', ''],
      ['The Bed\'s Too Big Without You', ''],
      ['Contact', ''],
      ['Does Everyone Stare', ''],
      ['No Time This Time', '']
    ]}
  ],
  picks: [
    ['Message in a Bottle', 'Primer sencillo número uno de la banda en el Reino Unido.'],
    ['Walking on the Moon', 'Segundo número uno británico, publicado como sencillo del disco.'],
    ['Reggatta de Blanc', 'Instrumental con voces sin letra de Sting que ganó un Grammy a mejor interpretación de rock instrumental.']
  ],
  cover: 'assets/covers/reggattadeblanc.jpg'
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

/* ---------- ZENYATTA MONDATTA (MAQUETA) */
{
  id: 'zenyattamondatta',
  artist: 'The Police',
  title: 'Zenyatta Mondatta',
  year: 1980,
  released: '3 de octubre de 1980',
  genre: 'New wave &middot; post-punk &middot; reggae rock',
  length: '38 min',
  issue: '',
  navLabel: 'Zenyatta Mondatta',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Zenyatta Mondatta es el tercer álbum de The Police, coproducido por la banda y Nigel Gray. Se escribió durante la segunda gira y se grabó en cuatro semanas, con dos días de pausa por conciertos. No pudieron usar estudios británicos por razones de impuestos, así que viajaron a Wisseloord, en los Países Bajos, con Gray. Su presupuesto de 35.000 libras fue más del doble que el de los dos discos anteriores juntos, y aun así modesto.',
    'Stewart Copeland recordó que terminaron el álbum a las cuatro de la mañana del día en que empezaba la gira mundial. Los miembros han expresado más de una vez su descontento con el resultado, y en 1986 regrabaron dos canciones durante una breve reunión. Aun así llegó al primer lugar en el Reino Unido y al quinto del Billboard 200, y ganó dos Grammy, uno por Don\'t Stand So Close to Me y otro por Behind My Camel.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Don\'t Stand So Close to Me', ''],
      ['Driven to Tears', ''],
      ['When the World Is Running Down, You Make the Best of What\'s Still Around', ''],
      ['Canary in a Coalmine', ''],
      ['Voices Inside My Head', ''],
      ['Bombs Away', '']
    ]},
    { side: 'Lado B', items: [
      ['De Do Do Do, De Da Da Da', ''],
      ['Behind My Camel', ''],
      ['Man in a Suitcase', ''],
      ['Shadows in the Rain', ''],
      ['The Other Way of Stopping', '']
    ]}
  ],
  picks: [
    ['Don\'t Stand So Close to Me', 'Sencillo que le dio al grupo un Grammy a mejor interpretación de rock de dúo o grupo.'],
    ['De Do Do Do, De Da Da Da', 'Otro de los sencillos del disco.'],
    ['Behind My Camel', 'Instrumental que ganó el Grammy a mejor interpretación de rock instrumental.']
  ],
  cover: 'assets/covers/zenyattamondatta.jpg'
},

/* ---------- BOY (MAQUETA) */
{
  id: 'boy',
  artist: 'U2',
  title: 'Boy',
  year: 1980,
  released: '20 de octubre de 1980',
  genre: 'Post-punk &middot; Nueva ola',
  length: '43 min',
  issue: '',
  navLabel: 'Boy',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Boy fue el disco debut de U2, producido por Steve Lillywhite y publicado por Island Records el 20 de octubre de 1980. Se grabó entre julio y septiembre de ese año en los estudios Windmill Lane, en Dublín. Island había pensado primero en Martin Hannett, pero la banda no quedó conforme con su trabajo anterior y el plan se descartó. Lillywhite ya había producido el sencillo "A Day Without Me", y con esa experiencia quedó a cargo del álbum.',
    'Para conseguir el sonido que buscaba, Lillywhite grabó la batería de Larry Mullen Jr. en la escalera de la recepción del estudio y registró botellas rotas y cubiertos rozando una rueda de bicicleta. Las letras tratan de la adolescencia y el paso a la adultez, idea que refleja la foto del rostro de un niño en la portada. Llegó al puesto 52 en el Reino Unido y al 63 en Estados Unidos. En 2003 Rolling Stone lo puso en el lugar 417 de su lista.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['I Will Follow', ''],
      ['Twilight', ''],
      ['An Cat Dubh', ''],
      ['Into the Heart', ''],
      ['Out of Control', '']
    ]},
    { side: 'Lado B', items: [
      ['Stories for Boys', ''],
      ['The Ocean', ''],
      ['A Day Without Me', ''],
      ['Another Time, Another Place', ''],
      ['The Electric Co.', ''],
      ['Shadows and Tall Trees', '']
    ]}
  ],
  picks: [
    ['I Will Follow', 'Fue uno de los primeros sencillos de U2 que sonó en la radio de Estados Unidos.'],
    ['A Day Without Me', 'Primer trabajo con Lillywhite, editado como sencillo antes del álbum, sin entrar a las listas.'],
    ['Shadows and Tall Trees', 'Cierra el disco; en algunas copias le sigue un breve instrumental sin título.']
  ],
  cover: 'assets/covers/boy.jpg'
},

/* ---------- WADU-WADU (MAQUETA) */
{
  id: 'waduwadu',
  artist: 'Virus',
  title: 'Wadu-Wadu',
  year: 1981,
  released: '27 de noviembre de 1981',
  genre: 'New wave &middot; Música divertida',
  length: '39 min',
  issue: '',
  navLabel: 'Wadu-Wadu',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Wadu-Wadu es el primer álbum de Virus y salió a fines de 1981 por CBS Columbia, con producción de Horacio Martínez. Se grabó en los Estudios CBS entre el 29 de septiembre y el 15 de noviembre. Reúne quince canciones, casi todas de menos de tres minutos, que mezclan rock and roll con new wave. Laura Gallegos, cantante de Duro, hizo coros bajo el nombre de Laura Dillon.',
    'El disco se presentó en diciembre de ese año con un concierto en el Teatro Astral. Al principio tuvo un recibimiento hostil, pero con el tiempo tanto el álbum como la banda pasaron a ser considerados de lo mejor de la música argentina. En 2007 la revista Rolling Stone Argentina lo puso en el puesto 54 de sus 100 mejores discos del rock argentino, y Rock.com.ar ubicó la canción «Wadu-Wadu» en el 72 de sus 100 mejores temas.'
  ],
  tracks: [
    { side: null, items: [
      ['Soy moderno, no fumo', ''],
      ['Súper color', ''],
      ['Hombre plástico', ''],
      ['Loco, Coco', ''],
      ['Amor o acuerdo', ''],
      ['Sorprendente', ''],
      ['A mil', ''],
      ['El rock en mi forma de ser', ''],
      ['Desconecta', ''],
      ['Cantante farsante', ''],
      ['Todo este tiempo perdido', ''],
      ['Wadu-Wadu', ''],
      ['Tontos de lenta evolución', ''],
      ['Caliente café', ''],
      ['Densa realidad', '']
    ]}
  ],
  picks: [
    ['Wadu-Wadu', 'El tema que da nombre al disco salió como single en 1981.'],
    ['Súper color', 'Otro de los cuatro singles del álbum, con saxo tenor de Daniel Gangora.'],
    ['El rock en mi forma de ser', 'Single de 1981, con letra de Roberto Jacoby y Julio Moura.']
  ],
  cover: 'assets/covers/waduwadu.jpg'
},

/* ---------- GHOST IN THE MACHINE (MAQUETA) */
{
  id: 'ghostinthemachine',
  artist: 'The Police',
  title: 'Ghost in the Machine',
  year: 1981,
  released: '2 de octubre de 1981',
  genre: 'New wave &middot; avant-pop',
  length: '41 min',
  issue: '',
  navLabel: 'Ghost in the Machine',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Ghost in the Machine es el cuarto álbum de The Police, grabado entre enero y julio de 1981 con Hugh Padgham como coproductor, que reemplazó a Nigel Gray. Esta vez la banda se tomó seis semanas en AIR Studios, en Montserrat, y registró un tema en Le Studio, en Quebec. Padgham propuso que cada músico tocara en una sala distinta: Andy Summers en el estudio principal, Sting en la sala de control y Stewart Copeland con su batería en el comedor.',
    'Llegó después de Zenyatta Mondatta, hecho a contrarreloj en cuatro semanas, y la banda quiso trabajar con más calma. Subió al primer lugar de la lista británica y al número dos del Billboard 200. Sus sencillos fueron Invisible Sun, Every Little Thing She Does Is Magic y Spirits in the Material World, a los que se sumó Secret Journey en Estados Unidos. Rolling Stone lo incluye en el puesto 322 de su lista de los 500 mejores álbumes.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Spirits in the Material World', ''],
      ['Every Little Thing She Does Is Magic', ''],
      ['Invisible Sun', ''],
      ['Hungry for You (J\'aurais toujours faim de toi)', ''],
      ['Demolition Man', '']
    ]},
    { side: 'Lado B', items: [
      ['Too Much Information', ''],
      ['Rehumanize Yourself', ''],
      ['One World (Not Three)', ''],
      ['Omegaman', ''],
      ['Secret Journey', ''],
      ['Darkness', '']
    ]}
  ],
  picks: [
    ['Every Little Thing She Does Is Magic', 'Sencillo grabado en Le Studio, en Quebec, y uno de los grandes éxitos del disco.'],
    ['Spirits in the Material World', 'Abre el álbum y salió como sencillo en diciembre de 1981.'],
    ['Invisible Sun', 'Primer sencillo del disco, publicado en septiembre de 1981.']
  ],
  cover: 'assets/covers/ghostinthemachine.jpg'
},

/* ---------- OCTOBER (MAQUETA) */
{
  id: 'october',
  artist: 'U2',
  title: 'October',
  year: 1981,
  released: '12 de octubre de 1981',
  genre: 'Post-punk',
  length: '41 min',
  issue: '',
  navLabel: 'October',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'October, el segundo disco de U2, salió el 12 de octubre de 1981 por Island Records, de nuevo con Steve Lillywhite como productor. Bono, The Edge y Larry Mullen Jr. participaban entonces en un grupo cristiano de Dublín llamado Shalom Fellowship, y de ahí vienen los temas espirituales de las letras. Esa militancia los hizo dudar de cómo conciliar la fe con el estilo de vida de una banda de rock, hasta el punto de poner en riesgo la continuidad del grupo.',
    'Las sesiones en Windmill Lane comenzaron en julio de 1981 con poco material listo, porque Bono había perdido en marzo, en Portland, un maletín con letras en proceso, y tuvo que improvisar frente al micrófono. "Fire" salió como primer sencillo en julio, y "Gloria" coincidió con el lanzamiento del álbum. Las reseñas fueron mixtas y tuvo poca difusión en radio. El maletín apareció recién en octubre de 2004.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Gloria', ''],
      ['I Fall Down', ''],
      ['I Threw a Brick Through a Window', ''],
      ['Rejoice', ''],
      ['Fire', '']
    ]},
    { side: 'Lado B', items: [
      ['Tomorrow', ''],
      ['October', ''],
      ['With a Shout (Jerusalem)', ''],
      ['Stranger in a Strange Land', ''],
      ['Scarlet', ''],
      ['Is That All?', '']
    ]}
  ],
  picks: [
    ['Gloria', 'Segundo sencillo, publicado junto con el álbum y primera pista del lado A.'],
    ['Fire', 'Primer sencillo, grabado antes de las sesiones principales en Compass Point, en las Bahamas.'],
    ['Tomorrow', 'Bono la citó como una canción que todavía lo conmueve.']
  ],
  cover: 'assets/covers/october.jpg'
},

/* ---------- FACE VALUE (MAQUETA) */
{
  id: 'facevalue',
  artist: 'Phil Collins',
  title: 'Face Value',
  year: 1981,
  released: '13 de febrero de 1981',
  genre: 'Pop rock &middot; R&B &middot; Art rock &middot; Blue-eyed soul',
  length: '48 min',
  issue: '',
  navLabel: 'Face Value',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Face Value es el primer disco solista de Phil Collins. Surgió de las canciones que escribió en una pausa de Genesis, después de separarse de su primera esposa, y buena parte del material habla de esa experiencia. Armó demos en su casa de Surrey con sintetizador, piano y caja de ritmos, y grabó entre agosto y diciembre de 1980 en Londres y Los Ángeles. Lo produjo con Hugh Padgham, y participaron los Phenix Horns, Alphonso Johnson y Eric Clapton.',
    'Salió el 13 de febrero de 1981 por Virgin en el Reino Unido y Atlantic en Norteamérica. Estuvo tres semanas en el primer lugar británico y llegó al séptimo en Estados Unidos, donde según Wikipedia superó los cinco millones de copias. El primer sencillo, "In the Air Tonight", alcanzó el segundo puesto británico y se hizo conocido por su batería con reverberación comprimida. La portada, un primer plano del rostro de Collins, y las notas escritas a mano se repitieron en sus discos siguientes.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['In the Air Tonight', ''],
      ['This Must Be Love', ''],
      ['Behind the Lines', ''],
      ['The Roof Is Leaking', ''],
      ['Droned', ''],
      ['Hand in Hand', '']
    ]},
    { side: 'Lado B', items: [
      ['I Missed Again', ''],
      ['You Know What I Mean', ''],
      ['Thunder and Lightning', ''],
      ['I\'m Not Moving', ''],
      ['If Leaving Me Is Easy', ''],
      ['Tomorrow Never Knows', '']
    ]}
  ],
  picks: [
    ['In the Air Tonight', 'Primer sencillo del disco, famoso por la entrada de su batería.'],
    ['I Missed Again', 'Segundo sencillo, llegó al puesto 14 en el Reino Unido.'],
    ['If Leaving Me Is Easy', 'Tercer sencillo, alcanzó el puesto 17 británico y no salió en Estados Unidos.']
  ],
  cover: 'assets/covers/facevalue.jpg'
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
  photo: 'assets/photos/yendocama.jpg',
  photoCaption: 'Charly García, hacia 1982',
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

/* ---------- THRILLER (MAQUETA) */
{
  id: 'thriller',
  artist: 'Michael Jackson',
  title: 'Thriller',
  year: 1982,
  released: '29 de noviembre de 1982',
  genre: 'Pop &middot; Post-disco &middot; Synth-pop',
  length: '42 min',
  issue: '',
  navLabel: 'Thriller',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Sexto disco de Jackson, producido otra vez por Quincy Jones. Se grabó entre abril y noviembre de 1982 en Westlake Recording Studios (Los Ángeles), con un presupuesto de 750.000 dólares. La primera sesión oficial fue el 14 de abril, con Paul McCartney en «The Girl Is Mine». Jones y Jackson trabajaron en 30 canciones y nueve llegaron al álbum. Varios integrantes de Toto participaron en la grabación y la producción.',
    'Fue número uno del Billboard durante 37 semanas no consecutivas y marcó un récord de sencillos en el Top 10, con «Billie Jean» y «Beat It» en el primer lugar. Ganó ocho premios Grammy, entre ellos Álbum del Año. Wikipedia lo describe como el disco más vendido de la historia, con unas 70 millones de copias estimadas, y lo ubica con más de 34 certificaciones de platino en Estados Unidos.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Wanna Be Startin\' Somethin\'', ''],
      ['Baby Be Mine', ''],
      ['The Girl Is Mine', ''],
      ['Thriller', '']
    ]},
    { side: 'Lado B', items: [
      ['Beat It', ''],
      ['Billie Jean', ''],
      ['Human Nature', ''],
      ['P.Y.T. (Pretty Young Thing)', ''],
      ['The Lady in My Life', '']
    ]}
  ],
  picks: [
    ['Billie Jean', 'Sencillo número uno del Hot 100 y uno de los temas que Jackson compuso.'],
    ['Beat It', 'También número uno en Estados Unidos y ganador del Grammy a Grabación del Año.'],
    ['Thriller', 'Tema que cierra el lado A, cuyo video se estrenó en MTV y disparó las ventas.']
  ],
  cover: 'assets/covers/thriller.jpg'
},

/* ---------- RECRUDECE (MAQUETA) */
{
  id: 'recrudece',
  artist: 'Virus',
  title: 'Recrudece',
  year: 1982,
  released: '',
  genre: 'New wave &middot; Hard rock',
  length: '39 min',
  issue: '',
  navLabel: 'Recrudece',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Recrudece es el segundo disco de Virus y salió en junio de 1982 por DG Discos, el sello de Daniel Grinbank, después de que CBS rescindiera el contrato de la banda. Se grabó entre marzo y mayo en los Estudios Panda, con Amilcar Gilabert a cargo de la grabación y la mezcla. Roberto Jacoby colaboró en varias letras. El grupo no quedó conforme con el resultado por las limitaciones técnicas del estudio.',
    'Mientras se grababa estalló la guerra de Malvinas y Virus se negó a participar del Festival de la Solidaridad Latinoamericana, lo que le trajo críticas en la prensa. El disco casi no tuvo difusión y la recepción fue negativa. Se presentó en el Teatro Olimpia entre junio y julio de 1982. Después vino una disputa legal de casi cinco años, y entre 1983 y 1988 la banda no pudo tocar esas canciones en vivo.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['El banquete', ''],
      ['Ay, qué mambo', ''],
      ['El 146', ''],
      ['Bandas chantas arañan la nada', ''],
      ['Me fascina la parrilla', ''],
      ['Reportaje sincero y anticonvencional', '']
    ]},
    { side: 'Lado B', items: [
      ['Entrá en movimiento', ''],
      ['Caricia azul o si no Soledad Carmesí', ''],
      ['El corazón destrozado de Francisco Quevedo (poema de Quevedo)', ''],
      ['Se zarpó', ''],
      ['Cave canem', '']
    ]}
  ],
  picks: [
    ['El banquete', 'Abre el disco, con una letra que alude a la guerra y al festival.'],
    ['Me fascina la parrilla', 'Single de 1982 que nombra en la letra a Maradona y a Charly García.'],
    ['Se zarpó', 'Cuarto single del disco, con una letra entre divertida y satírica.']
  ],
  cover: 'assets/covers/recrudece.jpg'
},

/* ---------- HELLO, I MUST BE GOING! (MAQUETA) */
{
  id: 'hellomustbegoing',
  artist: 'Phil Collins',
  title: 'Hello, I Must Be Going!',
  year: 1982,
  released: '5 de noviembre de 1982',
  genre: 'Pop rock &middot; Art rock',
  length: '45 min',
  issue: '',
  navLabel: 'Hello, I Must Be Going!',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Hello, I Must Be Going! es el segundo disco de Phil Collins y toma su título de una canción de los hermanos Marx. Lo hizo durante una pausa de Genesis, entre mayo y junio de 1982, en estudios de Surrey y Londres, otra vez con Hugh Padgham como coproductor. Sigue girando en torno al divorcio de Collins, con aún más material personal que Face Value, aunque él notó un cambio en su forma de escribir tras conocer a su segunda esposa, Jill Tavelman.',
    'Salió el 5 de noviembre de 1982 y llegó al segundo puesto británico y al octavo estadounidense, con menos impacto comercial que su antecesor. Se editaron ocho sencillos según el país, y el más exitoso fue la versión de "You Can\'t Hurry Love", de las Supremes, número uno en el Reino Unido. Collins recibió una nominación a los Brit Awards en 1983 y "I Don\'t Care Anymore" fue nominada a un Grammy. La crítica de la época se mostró dividida.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['I Don\'t Care Anymore', ''],
      ['I Cannot Believe It\'s True', ''],
      ['Like China', ''],
      ['Do You Know, Do You Care?', ''],
      ['You Can\'t Hurry Love', '']
    ]},
    { side: 'Lado B', items: [
      ['It Don\'t Matter to Me', ''],
      ['Thru These Walls', ''],
      ['Don\'t Let Him Steal Your Heart Away', ''],
      ['The West Side', ''],
      ['Why Can\'t It Wait \'Til Morning', '']
    ]}
  ],
  picks: [
    ['I Don\'t Care Anymore', 'Abre el disco y fue nominada a un Grammy a mejor interpretación vocal de rock masculina.'],
    ['You Can\'t Hurry Love', 'Versión del éxito de las Supremes que llegó al primer lugar en el Reino Unido.'],
    ['Thru These Walls', 'Primer sencillo, con un redoble de batería que el propio Collins vio parecido al de "In the Air Tonight".']
  ],
  cover: 'assets/covers/hellomustbegoing.jpg'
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
  photo: 'assets/photos/clicsmodernos.jpg',
  photoCaption: 'En el estudio, hacia 1983',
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

/* ---------- KILL ’EM ALL (MAQUETA) */
{
  id: 'killemall',
  artist: 'Metallica',
  title: 'Kill ’Em All',
  year: 1983,
  released: '25 de julio de 1983',
  genre: 'Thrash metal &middot; Speed metal',
  length: '51 min',
  issue: '',
  navLabel: 'Kill ’Em All',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Kill \'Em All, debut de Metallica, salió el 25 de julio de 1983 por el sello independiente Megaforce, de Jon Zazula, quien aportó 15.000 dólares para grabar. Dave Mustaine, coautor de varias canciones, fue despedido poco antes y lo reemplazó Kirk Hammett. Se registró en mayo de 1983 en Music America Studios, en Rochester, con Paul Curcio. El título previsto era Metal Up Your Ass, pero lo cambiaron porque los distribuidores temían un rechazo.',
    'Los singles fueron "Whiplash" y "Jump in the Fire". Al principio se enviaron 15.000 copias en Estados Unidos y hacia 1984 se habían vendido 60.000 en todo el mundo. Entró al Billboard 200 recién en 1986, tras el éxito de Master of Puppets. La crítica lo elogió desde el comienzo y con los años se lo ha considerado un álbum fundacional del thrash metal. La RIAA lo certificó con cuatro veces platino en 2025.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Hit the Lights', ''],
      ['The Four Horsemen', ''],
      ['Motorbreath', ''],
      ['Jump in the Fire', ''],
      ['(Anesthesia) – Pulling Teeth', ''],
      ['Whiplash', '']
    ]},
    { side: 'Lado B', items: [
      ['Phantom Lord', ''],
      ['No Remorse', ''],
      ['Seek & Destroy', ''],
      ['Metal Militia', '']
    ]}
  ],
  picks: [
    ['Whiplash', 'Primer single del disco, publicado en agosto de 1983.'],
    ['Jump in the Fire', 'Segundo single, de enero de 1984.'],
    ['Hit the Lights', 'Tema de apertura; la banda ya lo había grabado en 1981 para el compilado Metal Massacre.']
  ],
  cover: 'assets/covers/killemall.jpg'
},

/* ---------- AGUJERO INTERIOR (MAQUETA) */
{
  id: 'agujerointerior',
  artist: 'Virus',
  title: 'Agujero interior',
  year: 1983,
  released: '10 de diciembre de 1983',
  genre: 'New wave',
  length: '38 min',
  issue: '',
  navLabel: 'Agujero interior',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Agujero interior es el tercer álbum de Virus y salió el 10 de diciembre de 1983 por CBS Columbia. Lo produjeron los hermanos Danny y Michel Peyronel, músicos de Riff, y se grabó en los Estudios Moebio de Buenos Aires durante octubre y noviembre. Con ellos el sonido se volvió más duro y rockero sin perder lo bailable. Tiene once canciones y dura 38 minutos.',
    'Fue el primer disco de la banda en llegar a un público masivo, y la crítica también lo recibió bien. Salió cuando terminaba la dictadura, y «Ellos nos han separado» alude a Jorge Moura, hermano mayor de Federico, Julio y Marcelo, desaparecido en esos años. «Carolina» no es una canción original de Virus. Entre los singles están «Hay que salir del agujero interior», «El probador» y «¿Qué hago en Manila?».'
  ],
  tracks: [
    { side: null, items: [
      ['En mi garaje', ''],
      ['El probador', ''],
      ['Hay que salir del agujero interior', ''],
      ['¿Qué hago en Manila?', ''],
      ['Ellos nos han separado', ''],
      ['Juegos postergados', ''],
      ['Buenos Aires Smog', ''],
      ['Carolina', ''],
      ['Mundo enano', ''],
      ['Autocontrol (Na na na)', ''],
      ['Los sueños de Drácula', '']
    ]}
  ],
  picks: [
    ['Hay que salir del agujero interior', 'Primer single del disco, que salió en versión simple.'],
    ['El probador', 'Single editado en 1984 con música de Julio Moura.'],
    ['¿Qué hago en Manila?', 'Single de 1984; la reedición en CD de 1995 sumó una versión bailable grabada en España.']
  ],
  cover: 'assets/covers/agujerointerior.jpg'
},

/* ---------- CORPIÑOS EN LA MADRUGADA (MAQUETA) */
{
  id: 'corpinos',
  artist: 'Sumo',
  title: 'Corpiños en la madrugada',
  year: 1983,
  released: '',
  genre: 'Post-punk &middot; Funk rock &middot; Reggae',
  length: '45 min',
  issue: '',
  navLabel: 'Corpiños en la madrugada',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Corpiños en la madrugada es el primer registro de Sumo, y Wikipedia lo clasifica como demo y no como álbum de estudio. Se grabó en octubre de 1983 en los Estudios del Jardín, en Buenos Aires, y salió ese año en casete, con solo 300 ejemplares que se vendían a la salida de los recitales. La producción estuvo a cargo de Jorge Crespo. Se presentó en la discoteca New York City.',
    'Contiene canciones que luego formaron parte de los tres discos oficiales de Sumo. Entre los invitados figuran Daniel Melingo y Daniel Colombres. La reedición de 1993, de Silly Records, agregó temas, entre ellos «Warm Mist», grabado en 1982 por la primera formación de la banda. En 2023 salió una edición en vinilo por los 40 años del disco.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Night and Day', ''],
      ['Mejor no hablar (de ciertas cosas)', ''],
      ['Banderitas y globos', ''],
      ['Teléfonos que suenan en piezas vacías/White Trash', '']
    ]},
    { side: 'Lado B', items: [
      ['Una noche en New York City (La rubia tarada)', ''],
      ['Divididos por la felicidad', ''],
      ['Quiero dinero', ''],
      ['Fuck you', ''],
      ['Disco Baby Disco (De Be De)', ''],
      ['Heroin', '']
    ]}
  ],
  picks: [
    ['Mejor no hablar (de ciertas cosas)', 'Tema con letra del Indio Solari, que después Sumo regrabó en su debut oficial.'],
    ['Una noche en New York City (La rubia tarada)', 'Luego se conoció como «La rubia tarada», el mayor éxito de Sumo.'],
    ['Heroin', 'Cierra el disco y años después reapareció en Llegando los monos.']
  ],
  cover: 'assets/covers/corpinos.jpg'
},

/* ---------- SYNCHRONICITY (MAQUETA) */
{
  id: 'synchronicity',
  artist: 'The Police',
  title: 'Synchronicity',
  year: 1983,
  released: '17 de junio de 1983',
  genre: 'New wave &middot; art rock &middot; jazz fusion',
  length: '40 min',
  issue: '',
  navLabel: 'Synchronicity',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Synchronicity es el quinto y último álbum de estudio de The Police, publicado por A&M en junio de 1983. Se grabó a partir de diciembre de 1982 en AIR Studios, en Montserrat, durante unas seis semanas, y los tres músicos registraron las bases en vivo desde salas separadas. Según el ingeniero Hugh Padgham, Sting y Copeland llegaron a los golpes durante las sesiones de Every Breath You Take. El título viene de ideas de Carl Jung y de un libro de Arthur Koestler.',
    'Redujo la influencia del reggae de los discos anteriores y apostó por texturas de producción más densas y sintetizadores, sin saxofones sobregrabados. Llegó al primer lugar en el Reino Unido y en Estados Unidos, donde vendió más de ocho millones de copias, y es el trabajo más exitoso de la banda. En los Grammy de 1984 tuvo cinco nominaciones, entre ellas Álbum del Año, y ganó tres. Fue incluido en el Grammy Hall of Fame en 2009.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Synchronicity I', ''],
      ['Walking in Your Footsteps', ''],
      ['O My God', ''],
      ['Mother', ''],
      ['Miss Gradenko', ''],
      ['Synchronicity II', '']
    ]},
    { side: 'Lado B', items: [
      ['Every Breath You Take', ''],
      ['King of Pain', ''],
      ['Wrapped Around Your Finger', ''],
      ['Tea in the Sahara', '']
    ]}
  ],
  picks: [
    ['Every Breath You Take', 'Uno de los sencillos del disco.'],
    ['King of Pain', 'Otro de los sencillos del disco.'],
    ['Wrapped Around Your Finger', 'Sencillo del disco, cuya canción se apoya en sintetizadores según Wikipedia.']
  ],
  cover: 'assets/covers/synchronicity.jpg'
},

/* ---------- WAR (MAQUETA) */
{
  id: 'war',
  artist: 'U2',
  title: 'War',
  year: 1983,
  released: '28 de febrero de 1983',
  genre: 'Post-punk',
  length: '42 min',
  issue: '',
  navLabel: 'War',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'War es el tercer álbum de U2, producido por Steve Lillywhite y editado el 28 de febrero de 1983 por Island Records. Se grabó entre septiembre y noviembre de 1982 en Windmill Lane, el tercer disco seguido que hacían allí con el mismo productor. Boy y October trataban de la adolescencia y la espiritualidad; aquí el tema es la guerra y sus secuelas emocionales. Bono dijo que la guerra parecía el motivo de 1982, y el sonido es más áspero que antes.',
    'Se lo considera el primer disco abiertamente político de la banda, por canciones como "Sunday Bloody Sunday" y "New Year\'s Day". Desplazó a Thriller, de Michael Jackson, de lo más alto de la lista británica y fue su primer número uno en el Reino Unido. En Estados Unidos llegó al puesto 12 y fue su primer álbum con certificación de oro. Las críticas fueron en general favorables, aunque algunos periodistas británicos lo cuestionaron. La gira War Tour siguió hasta fines de 1983.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Sunday Bloody Sunday', ''],
      ['Seconds', ''],
      ['New Year\'s Day', ''],
      ['Like a Song...', ''],
      ['Drowning Man', '']
    ]},
    { side: 'Lado B', items: [
      ['The Refugee', ''],
      ['Two Hearts Beat as One', ''],
      ['Red Light', ''],
      ['Surrender', ''],
      ['40', '']
    ]}
  ],
  picks: [
    ['Sunday Bloody Sunday', 'Abre el disco y es una de las canciones que le dieron su fama de álbum político.'],
    ['New Year\'s Day', 'Sencillo con letra política, de los temas más citados del disco.'],
    ['Two Hearts Beat as One', 'Tercer sencillo del álbum, en el lado B.']
  ],
  cover: 'assets/covers/war.jpg'
},

/* ---------- THE HURTING (MAQUETA) */
{
  id: 'thehurting',
  artist: 'Tears for Fears',
  title: 'The Hurting',
  year: 1983,
  released: '11 de marzo de 1983',
  genre: 'New wave &middot; Synth-pop &middot; Dark wave &middot; Rock gótico &middot; Post-punk',
  length: '42 min',
  issue: '',
  navLabel: 'The Hurting',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'The Hurting es el disco debut de Tears for Fears. Roland Orzabal escribió las canciones a partir de sus traumas de infancia y de las teorías del psicólogo Arthur Janov, de cuyo libro Prisoners of Pain la banda tomó su nombre. Lo produjeron Chris Hughes y Ross Cullum, en estrecha colaboración con Orzabal y Curt Smith. Es un álbum conceptual suelto que trata sobre abuso infantil, trauma psicológico y depresión.',
    'Salió el 11 de marzo de 1983 por Mercury y llegó al primer lugar británico en su segunda semana; obtuvo disco de oro en tres semanas y de platino en enero de 1985. Reúne sus tres primeros éxitos, "Mad World", "Change" y "Pale Shelter", todos en el top 5 del Reino Unido. "Suffer the Children" y "Pale Shelter" se regrabaron para el disco. Las críticas de entonces fueron mixtas, pero con los años recibió elogios.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['The Hurting', ''],
      ['Mad World', ''],
      ['Pale Shelter', ''],
      ['Ideas as Opiates', ''],
      ['Memories Fade', '']
    ]},
    { side: 'Lado B', items: [
      ['Suffer the Children', ''],
      ['Watch Me Bleed', ''],
      ['Change', ''],
      ['The Prisoner', ''],
      ['Start of the Breakdown', '']
    ]}
  ],
  picks: [
    ['Mad World', 'Primer sencillo; la versión de Michael Andrews y Gary Jules para Donnie Darko fue número uno británico.'],
    ['Change', 'Segundo sencillo, publicado en enero de 1983.'],
    ['Pale Shelter', 'Tercer sencillo, regrabado para el disco y sampleado por The Weeknd en "Secrets".']
  ],
  cover: 'assets/covers/thehurting.jpg'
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
  photo: 'assets/photos/pianobar.jpg',
  photoCaption: 'Imagen de la época de Piano Bar, 1984',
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

/* ---------- RIDE THE LIGHTNING (MAQUETA) */
{
  id: 'ridethelightning',
  artist: 'Metallica',
  title: 'Ride the Lightning',
  year: 1984,
  released: '27 de julio de 1984',
  genre: 'Thrash metal',
  length: '47 min',
  issue: '',
  navLabel: 'Ride the Lightning',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Ride the Lightning, segundo álbum de Metallica, salió el 27 de julio de 1984 por Megaforce. Se grabó en unas tres semanas, desde el 20 de febrero, en Sweet Silence Studios, en Copenhague, con Flemming Rasmussen como coproductor. Megaforce no pudo cubrir los gastos, así que los pagó el sello europeo Music for Nations. El título viene de una frase de la novela The Stand, de Stephen King, que alude a la silla eléctrica.',
    'Cliff Burton aportó nociones de teoría musical y participó más en la composición, y el disco incorpora guitarras acústicas e instrumentales largos. Es el último con aportes de Dave Mustaine y el primero con Kirk Hammett. Dos meses después de su salida, Elektra fichó a la banda y lo reeditó. Llegó al puesto 100 del Billboard 200 y la RIAA lo certificó con seis veces platino en 2012.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Fight Fire with Fire', ''],
      ['Ride the Lightning', ''],
      ['For Whom the Bell Tolls', ''],
      ['Fade to Black', '']
    ]},
    { side: 'Lado B', items: [
      ['Trapped Under Ice', ''],
      ['Escape', ''],
      ['Creeping Death', ''],
      ['The Call of Ktulu', '']
    ]}
  ],
  picks: [
    ['Creeping Death', 'Único single oficial del disco, publicado en noviembre de 1984.'],
    ['Fade to Black', 'Balada con guitarras acústicas y voz limpia, difundida como single promocional en 1984.'],
    ['For Whom the Bell Tolls', 'Abre con una campana y un riff marcial; la introducción cromática es de Burton.']
  ],
  cover: 'assets/covers/ridethelightning.jpg'
},

/* ---------- RELAX (MAQUETA) */
{
  id: 'relax',
  artist: 'Virus',
  title: 'Relax',
  year: 1984,
  released: '',
  genre: 'Synth pop &middot; New wave',
  length: '32 min',
  issue: '',
  navLabel: 'Relax',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Relax es el cuarto disco de Virus y salió en octubre de 1984 por CBS Columbia. Se grabó entre junio y septiembre en los Estudios Moebio, ya sin el guitarrista Ricardo Serra, y la banda se apoyó mucho más en los sintetizadores. Sin Roberto Jacoby, las composiciones quedaron en manos de Federico y Julio Moura, con un tema de Enrique Mugetti. La producción fue del propio grupo.',
    'Tiene nueve canciones y dura 32 minutos. Se presentó en el Teatro Astros, con tres funciones en diciembre de 1984 y cinco en abril de 1985, con Daniel Sbarra como invitado. Vendió más de 60.000 copias en Argentina y se editó en varios países de Sudamérica. Federico Moura pensó en incluir «Trátame suavemente», de Daniel Melero, pero terminó impulsando que la grabara Soda Stereo, cuyo debut estaba produciendo.'
  ],
  tracks: [
    { side: null, items: [
      ['Sentirse bien', ''],
      ['Me puedo programar', ''],
      ['Completo el stock', ''],
      ['Desesperado secuencia uno', ''],
      ['Amor descartable', ''],
      ['Juegos incompletos', ''],
      ['Dame una señal', ''],
      ['Hago más', ''],
      ['Persuadida', '']
    ]}
  ],
  picks: [
    ['Sentirse bien', 'Abre el disco y también fue single.'],
    ['Me puedo programar', 'Primer single del álbum, de 1984.'],
    ['Amor descartable', 'Otro de los singles, citado entre las canciones que se volvieron clásicos.']
  ],
  cover: 'assets/covers/relax.jpg'
},

/* ---------- GIT (MAQUETA) */
{
  id: 'git',
  artist: 'G.I.T.',
  title: 'GIT',
  year: 1984,
  released: '',
  genre: 'Pop rock &middot; New wave',
  length: '34 min',
  issue: '',
  navLabel: 'GIT',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'El primer disco de GIT se grabó en junio de 1984 en Mediterráneo Estudios, en Ibiza (España), con producción de Charly García. El trío lo formaban Alfredo Toth (voz y bajo), Pablo Guyot (guitarra) y Willy Iturri (batería). Daniel Melingo tocó saxo en «Roca de Ibiza». Salió en agosto de 1984 por el sello DG y tiene nueve canciones.',
    'Según la fuente, el álbum recibió el disco de oro a un mes de su producción. Los temas «La calle es su lugar (Ana)», «Viento loco» y «Acaba de nacer» fueron los que dieron a la banda el reconocimiento del público. GIT alternó las presentaciones de este disco con las de Charly García.'
  ],
  tracks: [
    { side: null, items: [
      ['Viento loco', ''],
      ['Aventura nocturna (Sombras negras)', ''],
      ['El juego comienza', ''],
      ['Dos días después', ''],
      ['No lograrán distraerme', ''],
      ['La calle es su lugar', ''],
      ['Todo el mundo va bailando así', ''],
      ['Acaba de nacer', ''],
      ['Roca de Ibiza', '']
    ]}
  ],
  picks: [
    ['Viento loco', 'Uno de los tres temas que dieron a conocer a la banda.'],
    ['La calle es su lugar', 'Aparece en la fuente como «La calle es su lugar (Ana)» entre los temas que lograron el reconocimiento del público.'],
    ['Acaba de nacer', 'Otro de los temas que impulsaron al grupo.']
  ],
  cover: 'assets/covers/git.jpg'
},

/* ---------- THE UNFORGETTABLE FIRE (MAQUETA) */
{
  id: 'unforgettablefire',
  artist: 'U2',
  title: 'The Unforgettable Fire',
  year: 1984,
  released: '1 de octubre de 1984',
  genre: 'Art rock &middot; Post-punk',
  length: '43 min',
  issue: '',
  navLabel: 'The Unforgettable Fire',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'The Unforgettable Fire, cuarto disco de U2, salió el 1 de octubre de 1984 por Island Records. Después del rock más duro de War, la banda quiso cambiar de rumbo y contrató a Brian Eno y Daniel Lanois como productores para probar un sonido más ambiental. El título viene de una exposición de arte sobre el bombardeo atómico de Hiroshima. Para ese momento fue el giro más marcado de toda su carrera.',
    'La grabación empezó en mayo de 1984 en el castillo de Slane, donde la banda vivió y escribió para buscar nuevas ideas, y terminó en agosto en Windmill Lane. Bono describe las letras como "bocetos". "Pride (In the Name of Love)" y "MLK" son homenajes a Martin Luther King Jr. Recibió críticas en general favorables y dio el mayor éxito del grupo hasta entonces, "Pride", además de "Bad", muy presente en sus conciertos. En 2009 salió una edición por los 25 años.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['A Sort of Homecoming', ''],
      ['Pride (In the Name of Love)', ''],
      ['Wire', ''],
      ['The Unforgettable Fire', ''],
      ['Promenade', '']
    ]},
    { side: 'Lado B', items: [
      ['4th of July', ''],
      ['Bad', ''],
      ['Indian Summer Sky', ''],
      ['Elvis Presley and America', ''],
      ['MLK', '']
    ]}
  ],
  picks: [
    ['Pride (In the Name of Love)', 'Su mayor éxito hasta ese momento y un tributo a Martin Luther King Jr.'],
    ['Bad', 'Se convirtió en un tema fijo de sus conciertos.'],
    ['The Unforgettable Fire', 'Canción que da título al disco y segundo sencillo, con nombre tomado de la exposición sobre Hiroshima.']
  ],
  cover: 'assets/covers/unforgettablefire.jpg'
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

/* ---------- LOCURA (MAQUETA) */
{
  id: 'locura',
  artist: 'Virus',
  title: 'Locura',
  year: 1985,
  released: '25 de octubre de 1985',
  genre: 'New romantic &middot; Synth pop &middot; New wave',
  length: '34 min',
  issue: '',
  navLabel: 'Locura',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Locura es el quinto álbum de Virus y salió el 25 de octubre de 1985 por CBS Columbia. Iba a llamarse Pecados, pero los hermanos Moura cambiaron el título cuando iban a grabar. Se registró en Buenos Aires y se mezcló en Nueva York, con producción de la banda y Oscar López. Cachorro López tocó el bajo en «Dicha feliz». Tiene ocho canciones y dura 34 minutos.',
    'Es el disco más vendido del grupo, con más de 200.000 copias en Argentina, y llevó a Virus a girar por varios países de Latinoamérica. Fue el preferido de Federico Moura y el de mayor contenido sexual. Se presentó en el Teatro Ópera del 12 al 15 de diciembre de 1985. En 2006 la revista Al Borde lo ubicó en el puesto 158 de los 250 mejores discos del rock iberoamericano.'
  ],
  tracks: [
    { side: null, items: [
      ['Pronta entrega', ''],
      ['Tomo lo que encuentro', ''],
      ['Pecados para dos', ''],
      ['Destino circular', ''],
      ['Una luna de miel en la mano', ''],
      ['Dicha feliz', ''],
      ['Sin disfraz', ''],
      ['Lugares comunes', '']
    ]}
  ],
  picks: [
    ['Pronta entrega', 'Primer single del disco.'],
    ['Sin disfraz', 'Otro de los cuatro singles del álbum y uno de sus temas más conocidos.'],
    ['Una luna de miel en la mano', 'Quedó en el puesto 62 de las 100 mejores canciones del rock argentino según Rolling Stone y MTV (2002).']
  ],
  cover: 'assets/covers/locura.jpg'
},

/* ---------- EL ÁLBUM NEGRO (MAQUETA) */
{
  id: 'elalbumnegro',
  artist: 'G.I.T.',
  title: 'El álbum negro',
  year: 1985,
  released: '5 de noviembre de 1985',
  genre: 'Pop &middot; Funk rock &middot; New wave',
  length: '',
  issue: '',
  navLabel: 'El álbum negro',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'GIT Volumen 2, conocido como El álbum negro por el color de su tapa, salió el 5 de noviembre de 1985 y se grabó ese mismo octubre. Lo produjo Gustavo Santaolalla y se registró en los Estudios ION y en Music Hall, en Buenos Aires. Tiene ocho canciones. La tapa estuvo a cargo de Alejandra Palacios y el diseño gráfico de Horacio Gallo.',
    'La prensa lo criticó con dureza por la mezcla, en la que el redoblante suena muy fuerte y tapa a los demás instrumentos. Aun así vendió mucho: fue disco de oro y de platino en Argentina, Chile y Perú. La banda salió de gira por Latinoamérica, con su mejor recepción en Chile y Perú, gracias a «Aire de todos» y «Siempre fuiste mi amor».'
  ],
  tracks: [
    { side: null, items: [
      ['Siempre fuiste mi amor', ''],
      ['Toque de queda', ''],
      ['No hieras mi corazón', ''],
      ['Todo a tu alrededor', ''],
      ['Ella es tan sexy', ''],
      ['6° "C"', ''],
      ['Aire de todos', ''],
      ['Soy donde voy', '']
    ]}
  ],
  picks: [
    ['Siempre fuiste mi amor', 'Uno de los dos temas que, según la fuente, impulsaron la gira por Chile y Perú.'],
    ['Aire de todos', 'El otro tema citado como clave del éxito en Chile y Perú.'],
    ['Toque de queda', 'Segundo tema del disco, de 4:20.']
  ],
  cover: 'assets/covers/elalbumnegro.jpg'
},

/* ---------- DIVIDIDOS POR LA FELICIDAD (MAQUETA) */
{
  id: 'divididosporlafelicidad',
  artist: 'Sumo',
  title: 'Divididos por la felicidad',
  year: 1985,
  released: '23 de marzo de 1985',
  genre: 'Post-punk &middot; Reggae &middot; Ska &middot; New wave',
  length: '38 min',
  issue: '',
  navLabel: 'Divididos por la felicidad',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Divididos por la felicidad es el álbum debut de Sumo y salió el 23 de marzo de 1985 por CBS. Se grabó entre octubre de 1984 y enero de 1985 en los Estudios CBS de Buenos Aires, con producción de Walter Fresco. El nombre es un homenaje a Joy Division. Retoma de Corpiños en la madrugada «Divididos por la felicidad» y «Debede», y suma temas de reggae como «No acabes» y «Kaya».',
    '«La rubia tarada», que se llamaba «Una noche en New York City», fue el mayor éxito del disco y del grupo. La letra de «Mejor no hablar de ciertas cosas» la escribió el Indio Solari. Se presentó el 11 y 12 de mayo de 1985 en el Teatro Astros, y con él Sumo salió del circuito under. Tuvo disco de platino en Argentina y Rolling Stone Argentina lo ubicó quinto entre los 100 mejores del rock argentino.'
  ],
  tracks: [
    { side: null, items: [
      ['La rubia tarada', ''],
      ['Mula plateada', ''],
      ['No acabes', ''],
      ['Regtest', ''],
      ['Reggae de paz y amor', ''],
      ['Debede', ''],
      ['Mejor no hablar de ciertas cosas', ''],
      ['Divididos por la felicidad', ''],
      ['No duermas más', ''],
      ['Kaya', '']
    ]}
  ],
  picks: [
    ['La rubia tarada', 'Fue el mayor éxito del álbum y de la banda.'],
    ['Mejor no hablar de ciertas cosas', 'Tiene letra del Indio Solari.'],
    ['Divididos por la felicidad', 'El tema que da título al disco ya estaba en el demo Corpiños en la madrugada.']
  ],
  cover: 'assets/covers/divididosporlafelicidad.jpg'
},

/* ---------- NO JACKET REQUIRED (MAQUETA) */
{
  id: 'nojacketrequired',
  artist: 'Phil Collins',
  title: 'No Jacket Required',
  year: 1985,
  released: '18 de febrero de 1985',
  genre: 'Rock &middot; Dance-pop &middot; Pop',
  length: '46 min',
  issue: '',
  navLabel: 'No Jacket Required',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'No Jacket Required es el tercer disco solista de Phil Collins. Lo hizo después de girar con Genesis y de trabajar con Eric Clapton, con la decisión de escribir temas más bailables que en sus álbumes anteriores. Varias canciones, como "Sussudio" y "One More Night", nacieron de improvisaciones con una caja de ritmos. Helen Terry, Peter Gabriel y Sting aparecen como coristas invitados, y el disco lo produjo junto a Hugh Padgham.',
    'El título viene de un episodio en un restaurante de Chicago, donde a Collins no lo dejaron entrar por no cumplir el código de vestimenta mientras Robert Plant sí pasó. Salió el 18 de febrero de 1985, fue primero en el Reino Unido y en Estados Unidos, y según Wikipedia vendió más de 25 millones de copias en el mundo. "Sussudio" y "One More Night" llegaron al número uno del Billboard Hot 100.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Sussudio', ''],
      ['Only You Know and I Know', ''],
      ['Long Long Way to Go', ''],
      ['I Don\'t Wanna Know', ''],
      ['One More Night', '']
    ]},
    { side: 'Lado B', items: [
      ['Don\'t Lose My Number', ''],
      ['Who Said I Would', ''],
      ['Doesn\'t Anybody Stay Together Anymore', ''],
      ['Inside Out', ''],
      ['Take Me Home', '']
    ]}
  ],
  picks: [
    ['Sussudio', 'Primer sencillo en el Reino Unido, nacida de una improvisación con caja de ritmos.'],
    ['One More Night', 'Balada que fue su segundo número uno en Estados Unidos.'],
    ['Take Me Home', 'Cierra el disco, fue sencillo y sonó en la serie Miami Vice.']
  ],
  cover: 'assets/covers/nojacketrequired.jpg'
},

/* ---------- SONGS FROM THE BIG CHAIR (MAQUETA) */
{
  id: 'songsfromthebigchair',
  artist: 'Tears for Fears',
  title: 'Songs from the Big Chair',
  year: 1985,
  released: '1 de marzo de 1985',
  genre: 'New wave &middot; Pop rock &middot; Pop progresivo &middot; Synth-pop',
  length: '42 min',
  issue: '',
  navLabel: 'Songs from the Big Chair',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Songs from the Big Chair es el segundo disco de Tears for Fears. Se grabó en 1984 en The Wool Hall con Chris Hughes de vuelta como productor, y dejó atrás el tono oscuro del debut por un sonido más pulido y con más guitarras. El título viene de Sybil, una película de televisión de 1976. Terminarlo llevó ocho meses, con un mes de mezcla en Múnich. "Everybody Wants to Rule the World" fue la última canción grabada y se completó en una semana.',
    'Salió el 1 de marzo de 1985 en el Reino Unido y el 11 de marzo en Estados Unidos. Llegó al segundo puesto británico y al primero estadounidense, donde vendió cinco millones de copias según Wikipedia. "Shout" y "Everybody Wants to Rule the World" fueron números uno del Hot 100. Las copias en vinilo traían los canales estéreo invertidos por un error de mezcla, corregido en la mayoría de los CD. Recibió críticas positivas y figura en 1001 Albums You Must Hear Before You Die.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Shout', ''],
      ['The Working Hour', ''],
      ['Everybody Wants to Rule the World', ''],
      ['Mothers Talk', '']
    ]},
    { side: 'Lado B', items: [
      ['I Believe', ''],
      ['Broken', ''],
      ['Head over Heels/Broken (Live)', ''],
      ['Listen', '']
    ]}
  ],
  picks: [
    ['Shout', 'Número uno en Estados Unidos y puesto 4 en el Reino Unido.'],
    ['Everybody Wants to Rule the World', 'Número uno en Estados Unidos y 2 en el Reino Unido, nacida de dos acordes de guitarra acústica de Orzabal.'],
    ['Head over Heels', 'Sencillo que llegó al 12 en el Reino Unido y enlaza con "Broken" en el disco.']
  ],
  cover: 'assets/covers/songsfromthebigchair.jpg'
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

/* ---------- MASTER OF PUPPETS (MAQUETA) */
{
  id: 'masterofpuppets',
  artist: 'Metallica',
  title: 'Master of Puppets',
  year: 1986,
  released: '3 de marzo de 1986',
  genre: 'Thrash metal',
  length: '55 min',
  issue: '',
  navLabel: 'Master of Puppets',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Master of Puppets es el tercer álbum de Metallica y salió el 3 de marzo de 1986 por Elektra. Lo grabaron del 1 de septiembre al 27 de diciembre de 1985 en Sweet Silence Studios, en Copenhague, con Flemming Rasmussen. La banda llevó demos bien armadas, pero tardó más que en el disco anterior por su perfeccionismo, y se mantuvo sobria los días de grabación. Es el último con el bajista Cliff Burton.',
    'En lugar de lanzar un single, Metallica salió de gira por cinco meses como telonera de Ozzy Osbourne. Burton murió el 27 de septiembre de 1986 en un accidente del bus de la gira en Suecia. El álbum llegó al puesto 29 del Billboard 200, la RIAA lo certificó con ocho veces platino en 2025 y en 2015 fue el primer disco de metal elegido para el Registro Nacional de Grabaciones de la Biblioteca del Congreso.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Battery', ''],
      ['Master of Puppets', ''],
      ['The Thing That Should Not Be', ''],
      ['Welcome Home (Sanitarium)', '']
    ]},
    { side: 'Lado B', items: [
      ['Disposable Heroes', ''],
      ['Leper Messiah', ''],
      ['Orion', ''],
      ['Damage, Inc.', '']
    ]}
  ],
  picks: [
    ['Master of Puppets', 'Tema que da título al álbum y única canción publicada como single, en julio de 1986.'],
    ['Battery', 'Abre el disco; su título remite a la violencia de "assault and battery".'],
    ['Welcome Home (Sanitarium)', 'Balada de ambiente lento, con guitarras afinadas más abajo; trata sobre la locura.']
  ],
  cover: 'assets/covers/masterofpuppets.jpg'
},

/* ---------- GIT 3 (MAQUETA) */
{
  id: 'git3',
  artist: 'G.I.T.',
  title: 'GIT 3',
  year: 1986,
  released: '',
  genre: 'Dance rock &middot; New wave',
  length: '',
  issue: '',
  navLabel: 'GIT 3',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'GIT Volumen 3 es el tercer álbum de estudio de la banda. Se grabó en agosto de 1986 y salió en septiembre de ese año por Interdisc, con producción de Gustavo Santaolalla. Para esta grabación el grupo pasó a ser cuarteto, con el tecladista Claudio Martínez. Tiene ocho canciones, y Domingo Cura participó con el bombo legüero en «Sólo un ser (Portezuelo)».',
    'Ese año GIT salió de gira por toda América Latina con sus tres discos y tuvo muy buena respuesta del público, sobre todo gracias a «Es por amor». Según la ficha, ese tema llegó al primer puesto en México, Costa Rica, Venezuela, Chile, España y Perú. Osvaldo Marzullo firma cuatro de las ocho letras.'
  ],
  tracks: [
    { side: null, items: [
      ['Es por amor', ''],
      ['Más bien menos mal', ''],
      ['Sólo un hombre de suerte', ''],
      ['Buenas noches, Beirut', ''],
      ['Tarado de cumpleaños', ''],
      ['Sólo un ser (Portezuelo)', ''],
      ['Sólo niebla sobre el agua', ''],
      ['Crucigramas', '']
    ]}
  ],
  picks: [
    ['Es por amor', 'El gran éxito del disco, número 1 en varios países según la fuente.'],
    ['Buenas noches, Beirut', 'Tema con letra de Osvaldo Marzullo, uno de los cuatro de su autoría.'],
    ['Tarado de cumpleaños', 'Tema con letra de Claudio Martínez, el tecladista que se sumó al grupo.']
  ],
  cover: 'assets/covers/git3.jpg'
},

/* ---------- LLEGANDO LOS MONOS (MAQUETA) */
{
  id: 'llegandolosmonos',
  artist: 'Sumo',
  title: 'Llegando los monos',
  year: 1986,
  released: '22 de mayo de 1986',
  genre: 'Post-punk &middot; New wave &middot; Punk rock &middot; Funk rock &middot; Ska &middot; Reggae',
  length: '43 min',
  issue: '',
  navLabel: 'Llegando los monos',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Llegando los monos es el segundo álbum de estudio de Sumo y salió el 22 de mayo de 1986 por CBS. Se grabó en marzo y abril en los Estudios Panda. Lo autoprodujo la banda, con Mario Breuer como operador y Walter Fresco como director artístico. El tema que da título al disco es un instrumental corto que lo abre y lo cierra. «Heroin» viene del demo de 1983 y tiene a Alejandro Sokol en la batería.',
    'El mayor éxito fue «Los viejos vinagres», que según Luca Prodan se compuso a propósito con fines comerciales. El disco se presentó el 9 de agosto de 1986 en Obras Sanitarias y esa noche se filmó el video Sumo en Obras, de 55 minutos. Rolling Stone Argentina lo ubicó en el puesto 22 de los 100 mejores discos del rock argentino. Gonzalo Palacios tocó saxo alto en dos temas.'
  ],
  tracks: [
    { side: null, items: [
      ['Llegando los monos', ''],
      ['El ojo blindado', ''],
      ['Estallando desde el océano', ''],
      ['TV Caliente', ''],
      ['NextWeek', ''],
      ['Cinco magníficos', ''],
      ['Rollando', ''],
      ['Los viejos vinagres', ''],
      ['No Good', ''],
      ['Heroin', ''],
      ['Que me pisen', ''],
      ['Llegando los monos (Reprise)', '']
    ]}
  ],
  picks: [
    ['Los viejos vinagres', 'El mayor éxito del disco.'],
    ['Heroin', 'Viene del demo Corpiños en la madrugada, con Alejandro Sokol en la batería.'],
    ['El ojo blindado', 'Segundo tema del disco, de 2:19.']
  ],
  cover: 'assets/covers/llegandolosmonos.jpg'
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
  photo: 'assets/photos/partereligion.jpg',
  photoCaption: 'Charly García, hacia 1987',
  photoPos: 'center 30%',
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

/* ---------- BAD (MAQUETA) */
{
  id: 'bad',
  artist: 'Michael Jackson',
  title: 'Bad',
  year: 1987,
  released: '31 de agosto de 1987',
  genre: 'Dance-pop &middot; R&B',
  length: '43 min',
  issue: '',
  navLabel: 'Bad',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Séptimo disco de estudio de Jackson y el tercero y último con Quincy Jones como productor. Tardó dos años, entre 1985 y 1987, con pausas por proyectos como la película «Captain EO» y el video del tema «Bad». Según Wikipedia, Jackson escribió unas sesenta canciones y grabó treinta y tres, y Jones lo convenció de reducirlo a un solo álbum. Compuso todos los temas salvo «Just Good Friends» y «Man in the Mirror».',
    'Cinco sencillos del álbum llegaron al primer lugar del Hot 100, un récord: «I Just Can\'t Stop Loving You», «Bad», «The Way You Make Me Feel», «Man in the Mirror» y «Dirty Diana». Encabezó el Billboard seis semanas seguidas y fue el más vendido de 1987 y 1988. Wikipedia cita más de 35 millones de copias y más de 11 certificaciones de platino en Estados Unidos. La gira Bad recaudó 125 millones de dólares.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Bad', ''],
      ['The Way You Make Me Feel', ''],
      ['Speed Demon', ''],
      ['Liberian Girl', ''],
      ['Just Good Friends', '']
    ]},
    { side: 'Lado B', items: [
      ['Another Part of Me', ''],
      ['Man in the Mirror', ''],
      ['I Just Can\'t Stop Loving You', ''],
      ['Dirty Diana', ''],
      ['Smooth Criminal', '']
    ]}
  ],
  picks: [
    ['Bad', 'Tema que da título al disco, con batería de John Robinson, número uno en Estados Unidos.'],
    ['Man in the Mirror', 'Compuesta por Siedah Garrett y Glen Ballard, fue otro número uno.'],
    ['Smooth Criminal', 'Cierra el álbum y llegó al Top 10 del Hot 100.']
  ],
  cover: 'assets/covers/bad.jpg'
},

/* ---------- SUPERFICIES DE PLACER (MAQUETA) */
{
  id: 'superficiesdeplacer',
  artist: 'Virus',
  title: 'Superficies de placer',
  year: 1987,
  released: '20 de septiembre de 1987',
  genre: 'New wave &middot; Sophisti-pop &middot; New romantic',
  length: '45 min',
  issue: '',
  navLabel: 'Superficies de placer',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Superficies de placer se grabó en abril y julio de 1987 en los estudios Som Livre de Río de Janeiro y se mezcló en Record Plant, en Nueva York. El grupo viajó a Brasil buscando un ambiente relajado tras el éxito de Locura. En plena composición, Federico Moura tuvo una neumonía y supo que era portador del VIH. El disco salió el 20 de septiembre de 1987 por RCA Ariola.',
    'Tiene once canciones, elegidas entre dieciocho posibles, y dura 45 minutos. Vendió más de 30.000 copias en la primera semana y recibió disco de oro. La tapa, de Daniel Melgarejo, muestra unos glúteos azules, causó polémica y le dio el apodo de «el disco del culo». Virus tocó dos noches en Obras Sanitarias en noviembre de 1987. En 2007 Rolling Stone Argentina lo ubicó en el puesto 18 de sus 100 mejores discos.'
  ],
  tracks: [
    { side: null, items: [
      ['Mirada Speed', ''],
      ['Danza narcótica', ''],
      ['Ausencia', ''],
      ['Rumbos secretos', ''],
      ['Epocalipsis', ''],
      ['Polvos de una relación', ''],
      ['Encuentro en el río', ''],
      ['Amores perpetuos', ''],
      ['Superficies de placer', ''],
      ['Transeúnte sin identidad', ''],
      ['Impulsos aleatorios', '']
    ]}
  ],
  picks: [
    ['Mirada Speed', 'Primer single del disco.'],
    ['Encuentro en el río', 'Tuvo un videoclip que se filmó gracias a un premio de Coca-Cola en el programa Badía & Cía.'],
    ['Superficies de placer', 'El tema que da título al álbum también tuvo video y salió como single.']
  ],
  cover: 'assets/covers/superficiesdeplacer.jpg'
},

/* ---------- AFTER CHABÓN (MAQUETA) */
{
  id: 'afterchabon',
  artist: 'Sumo',
  title: 'After Chabón',
  year: 1987,
  released: '',
  genre: 'Post-punk &middot; Punk rock &middot; Ska &middot; Reggae &middot; Ethereal wave &middot; Coldwave',
  length: '39 min',
  issue: '',
  navLabel: 'After Chabón',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'After Chabón es el tercer y último álbum de estudio de Sumo, editado en 1987 por CBS. Se grabó en abril y mayo de 1987 en los Estudios Panda, con producción de Sumo y Timmy McKern. Tiene doce temas y dura 39 minutos. La idea de tapa fue de Roberto Pettinato y el diseño de Daniel Cortondo. Gillespi tocó trompeta como invitado.',
    'Según Luca Prodan, fue el mejor disco del grupo porque no tiene ningún éxito único. Se presentó el 10 de octubre de 1987 en el Estadio Obras Sanitarias ante más de 4.000 personas, con Andrés Calamaro como invitado en el concierto. Entre los temas figuran «Crua Chan», «No tan distintos» y «Mañana en el Abasto», que tienen artículo propio en Wikipedia.'
  ],
  tracks: [
    { side: null, items: [
      ['Crua Chan', ''],
      ['No tan distintos', ''],
      ['Banderitas y globos', ''],
      ['Mañana en el Abasto', ''],
      ['Hola Frank', ''],
      ['Ojos de terciopelo', ''],
      ['Lo quiero ya', ''],
      ['La gota en el ojo', ''],
      ['El cieguito volador', ''],
      ['No te pongas azul', ''],
      ['Noche de paz', ''],
      ['Percusion Baby', '']
    ]}
  ],
  picks: [
    ['Crua Chan', 'Abre el disco, con autoría de Prodan, Mollo, Daffunchio y Troglio.'],
    ['No tan distintos', 'Segundo tema, el más corto de los primeros cinco (2:42).'],
    ['Mañana en el Abasto', 'Es el tema más largo del disco, de 4:08.']
  ],
  cover: 'assets/covers/afterchabon.jpg'
},

/* ---------- THE JOSHUA TREE (MAQUETA) */
{
  id: 'joshuatree',
  artist: 'U2',
  title: 'The Joshua Tree',
  year: 1987,
  released: '9 de marzo de 1987',
  genre: 'Rock',
  length: '50 min',
  issue: '',
  navLabel: 'The Joshua Tree',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'The Joshua Tree, quinto álbum de U2, se publicó el 9 de marzo de 1987 por Island Records, con producción de Daniel Lanois y Brian Eno. Tras el experimento ambiental de The Unforgettable Fire, la banda buscó un sonido más contundente dentro de estructuras de canción convencionales. Grabaron desde enero de 1986, sobre todo en dos casas en Irlanda, y terminaron en noviembre. Las letras parten de sus viajes por Estados Unidos y de su literatura y política.',
    'Recibió elogios de la crítica y fue número uno en más de 20 países, entre ellos Estados Unidos, donde era el primero de la banda. "With or Without You" e "I Still Haven\'t Found What I\'m Looking For" son sus únicos sencillos número uno allí. En 1988 ganó los Grammy a Álbum del Año y a mejor interpretación de rock de dúo o grupo con voz. Wikipedia habla de más de 25 millones de copias vendidas, lo que lo hace el más vendido de U2.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Where the Streets Have No Name', ''],
      ['I Still Haven\'t Found What I\'m Looking For', ''],
      ['With or Without You', ''],
      ['Bullet the Blue Sky', ''],
      ['Running to Stand Still', '']
    ]},
    { side: 'Lado B', items: [
      ['Red Hill Mining Town', ''],
      ['In God\'s Country', ''],
      ['Trip Through Your Wires', ''],
      ['One Tree Hill', ''],
      ['Exit', ''],
      ['Mothers of the Disappeared', '']
    ]}
  ],
  picks: [
    ['Where the Streets Have No Name', 'Abre el disco y fue uno de sus sencillos.'],
    ['I Still Haven\'t Found What I\'m Looking For', 'Sencillo que llegó al primer lugar en Estados Unidos.'],
    ['With or Without You', 'Sencillo que también fue número uno en Estados Unidos.']
  ],
  cover: 'assets/covers/joshuatree.jpg'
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

/* ---------- ...AND JUSTICE FOR ALL (MAQUETA) */
{
  id: 'andjusticeforall',
  artist: 'Metallica',
  title: '...And Justice for All',
  year: 1988,
  released: '7 de septiembre de 1988',
  genre: 'Thrash metal &middot; Metal progresivo &middot; Thrash metal técnico',
  length: '65 min',
  issue: '',
  navLabel: '...And Justice for All',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    '...And Justice for All es el cuarto álbum de Metallica y el primero con el bajista Jason Newsted tras la muerte de Cliff Burton en 1986. Se grabó entre el 30 de enero y el 23 de mayo de 1988 en One on One Recording Studios, en Los Ángeles. Primero trabajaron con Mike Clink, pero no hubo buena química, y Flemming Rasmussen se sumó hacia marzo. Salió el 7 de septiembre de 1988 por Elektra.',
    'Las canciones son largas, con pocas estructuras de verso y estribillo, y tratan injusticias políticas y legales, corrupción, censura y guerra. Se publicaron tres singles, y "One" fue además el primer video de la banda. Llegó al puesto 6 del Billboard 200 y la RIAA lo certificó con ocho veces platino en 2003. La crítica elogió su complejidad, aunque cuestionó la mezcla seca y el bajo casi inaudible.'
  ],
  tracks: [
    { side: 'Lado A', items: [
      ['Blackened', ''],
      ['...And Justice for All', '']
    ]},
    { side: 'Lado B', items: [
      ['Eye of the Beholder', ''],
      ['One', '']
    ]},
    { side: 'Lado C', items: [
      ['The Shortest Straw', ''],
      ['Harvester of Sorrow', ''],
      ['The Frayed Ends of Sanity', '']
    ]},
    { side: 'Lado D', items: [
      ['To Live Is to Die', ''],
      ['Dyers Eve', '']
    ]}
  ],
  picks: [
    ['One', 'Single con el primer video de la banda, que recibió mucha difusión.'],
    ['Harvester of Sorrow', 'Single que llegó al top 20 de la lista británica.'],
    ['To Live Is to Die', 'Lleva a Cliff Burton con crédito póstumo de coautor.']
  ],
  cover: 'assets/covers/andjusticeforall.jpg'
},

/* ---------- PRIMERA SANGRE (MAQUETA) */
{
  id: 'primerasangre',
  artist: 'G.I.T.',
  title: 'Primera sangre',
  year: 1988,
  released: '',
  genre: 'Pop rock &middot; New wave',
  length: '',
  issue: '',
  navLabel: 'Primera sangre',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Primera sangre es el cuarto álbum de estudio de GIT. Se grabó en julio y agosto de 1988 en los Estudios Del Cielito, se mezcló en los Estudios Panda y se publicó en septiembre de ese año por BMG. Lo produjeron la banda y Roberto Fernández. Babu Cerviño tocó sintetizadores como invitado. Tiene ocho canciones.',
    'El disco no logró atraer ni al público ni a la crítica. Tuvo solo dos temas de difusión, «Golpes» y «Tinta invisible» (esta última escrita junto a Andrés Calamaro). Ese año, por el desgaste entre los integrantes, GIT hizo una pausa de cuatro años. Todas las copias traen un error: la gráfica menciona «Fotos reveladas», pero el tema incluido es «Mujer peruana».'
  ],
  tracks: [
    { side: null, items: [
      ['Golpes', ''],
      ['Perdiendo Altura', ''],
      ['Por Poder Gritar', ''],
      ['Las y Media', ''],
      ['Tinta Invisible', ''],
      ['Donde Está el Principio', ''],
      ['Mujer Peruana (Fotos Reveladas)', ''],
      ['Primera Sangre', '']
    ]}
  ],
  picks: [
    ['Golpes', 'Primer corte de difusión del disco.'],
    ['Tinta invisible', 'Segundo corte de difusión, coescrito con Andrés Calamaro.'],
    ['Primera sangre', 'El tema que da título al álbum, cierra la lista.']
  ],
  cover: 'assets/covers/primerasangre.jpg'
},

/* ---------- RATTLE AND HUM (MAQUETA) */
{
  id: 'rattleandhum',
  artist: 'U2',
  title: 'Rattle and Hum',
  year: 1988,
  released: '10 de octubre de 1988',
  genre: 'Roots rock',
  length: '72 min',
  issue: '',
  navLabel: 'Rattle and Hum',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Rattle and Hum es un disco mitad en vivo, mitad de estudio, publicado junto a un documental dirigido por Phil Joanou. Salió el 10 de octubre de 1988, producido por Jimmy Iovine; la película se estrenó el 27. Recoge el contacto de U2 con el rock de raíces estadounidense durante la gira de The Joshua Tree, con blues, folk y gospel. Incluye grabaciones en Sun Studio (Memphis) y colaboraciones con Bob Dylan, B. B. King y el coro New Voices of Freedom.',
    'La recepción fue dividida. Algunos críticos reprocharon a la banda querer ubicarse junto a los músicos a los que homenajeaba, y en Rolling Stone dos editores opinaron distinto. Le fue bien en ventas: fue primero en Estados Unidos, seis semanas, y también en el Reino Unido y Australia, y vendió unos 14 millones de copias. "Desire" fue el primer número uno británico del grupo.'
  ],
  tracks: [
    { side: null, items: [
      ['Helter Skelter', ''],
      ['Van Diemen\'s Land', ''],
      ['Desire', ''],
      ['Hawkmoon 269', ''],
      ['All Along the Watchtower', ''],
      ['I Still Haven\'t Found What I\'m Looking For', ''],
      ['Freedom for My People', ''],
      ['Silver and Gold', ''],
      ['Pride (In the Name of Love)', ''],
      ['Angel of Harlem', ''],
      ['Love Rescue Me', ''],
      ['When Love Comes to Town', ''],
      ['Heartland', ''],
      ['God Part II', ''],
      ['The Star Spangled Banner', ''],
      ['Bullet the Blue Sky', ''],
      ['All I Want Is You', '']
    ]}
  ],
  picks: [
    ['Desire', 'Sencillo principal, primer número uno de U2 en el Reino Unido.'],
    ['Angel of Harlem', 'Otro de los cuatro sencillos del álbum.'],
    ['When Love Comes to Town', 'Sencillo grabado con B. B. King.']
  ],
  cover: 'assets/covers/rattleandhum.jpg'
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
  photo: 'assets/photos/comoconseguirchicas.jpg',
  photoCaption: 'Charly García, hacia 1989',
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

/* ---------- ...BUT SERIOUSLY (MAQUETA) */
{
  id: 'butseriously',
  artist: 'Phil Collins',
  title: '...But Seriously',
  year: 1989,
  released: '20 de noviembre de 1989',
  genre: 'Pop rock &middot; Soft rock &middot; R&B',
  length: '60 min',
  issue: '',
  navLabel: '...But Seriously',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    '...But Seriously es el cuarto disco de estudio de Phil Collins. Tras la gira con Genesis de 1987 y su papel protagónico en la película Buster, escribió canciones con temas más serios, como asuntos sociales y políticos, en contraste con el tono bailable de No Jacket Required. Se grabó entre abril y octubre de 1989 en The Farm (Surrey) y en los estudios A&M de Los Ángeles, con Hugh Padgham como coproductor. David Crosby hace coros en "That\'s Just the Way It Is".',
    'Salió el 20 de noviembre de 1989 y fue número uno en el Reino Unido durante 15 semanas no consecutivas y en Estados Unidos durante cuatro. Fue el disco más vendido del Reino Unido en 1990, con 2,75 millones de copias según Wikipedia, y vendió cuatro millones en Estados Unidos. "Another Day in Paradise" ganó el Grammy a grabación del año, y el álbum también tuvo nominación a álbum del año.'
  ],
  tracks: [
    { side: null, items: [
      ['Hang in Long Enough', ''],
      ['That\'s Just the Way It Is', ''],
      ['Do You Remember?', ''],
      ['Something Happened on the Way to Heaven', ''],
      ['Colours', ''],
      ['I Wish It Would Rain Down', ''],
      ['Another Day in Paradise', ''],
      ['Heat on the Street', ''],
      ['All of My Life', ''],
      ['Saturday Night and Sunday Morning', ''],
      ['Father to Son', ''],
      ['Find a Way to My Heart', '']
    ]}
  ],
  picks: [
    ['Another Day in Paradise', 'Primer sencillo del disco, ganó el Grammy a grabación del año.'],
    ['That\'s Just the Way It Is', 'Tema contra la guerra sobre el conflicto de Irlanda del Norte, con David Crosby en los coros.'],
    ['I Wish It Would Rain Down', 'Segundo sencillo, publicado en enero de 1990.']
  ],
  cover: 'assets/covers/butseriously.jpg'
},

/* ---------- THE SEEDS OF LOVE (MAQUETA) */
{
  id: 'theseedsoflove',
  artist: 'Tears for Fears',
  title: 'The Seeds of Love',
  year: 1989,
  released: '25 de septiembre de 1989',
  genre: 'Pop rock &middot; Neopsicodelia &middot; Pop progresivo &middot; Sophisti-pop &middot; Jazz rock',
  length: '50 min',
  issue: '',
  navLabel: 'The Seeds of Love',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'The Seeds of Love es el tercer disco de Tears for Fears. Su producción fue larga: se descartaron sesiones con Clive Langer y Alan Winstanley y luego con Chris Hughes, hasta que Roland Orzabal y Curt Smith lo produjeron ellos mismos con el ingeniero Dave Bascombe. Incorporaron influencias de jazz, soul y pop a lo Beatles, y sumaron a la cantante Oleta Adams, a quien habían visto tocar en Kansas City. Costó más de un millón de libras, según Wikipedia.',
    'Se grabó con músicos de sesión como los bateristas Manu Katché y Simon Phillips y el bajista Pino Palladino, y con Phil Collins en la batería en una pista. Salió el 25 de septiembre de 1989 por Fontana y debutó en el primer lugar británico, con platino en tres semanas; en Estados Unidos llegó al 8. Las tensiones durante la grabación llevaron a Orzabal y Smith a separarse al terminar la gira de 1990. "Sowing the Seeds of Love" alcanzó el 2 en Estados Unidos.'
  ],
  tracks: [
    { side: null, items: [
      ['Woman in Chains', ''],
      ['Badman\'s Song', ''],
      ['Sowing the Seeds of Love', ''],
      ['Advice for the Young at Heart', ''],
      ['Standing on the Corner of the Third World', ''],
      ['Swords and Knives', ''],
      ['Year of the Knife', ''],
      ['Famous Last Words', '']
    ]}
  ],
  picks: [
    ['Sowing the Seeds of Love', 'Primer sencillo, número 5 en el Reino Unido y 2 en Estados Unidos.'],
    ['Woman in Chains', 'Dueto con Oleta Adams que llegó al top 40 en varios países.'],
    ['Advice for the Young at Heart', 'El único tema del disco con Curt Smith como voz principal.']
  ],
  cover: 'assets/covers/theseedsoflove.jpg'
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
  photo: 'assets/photos/filosofiabarata.jpg',
  photoCaption: 'Charly García, hacia 1990',
  photoPos: 'center 30%',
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

/* ---------- FACELIFT (MAQUETA) */
{
  id: 'facelift',
  artist: 'Alice in Chains',
  title: 'Facelift',
  year: 1990,
  released: '21 de agosto de 1990',
  genre: 'Grunge &middot; Heavy metal &middot; Metal alternativo &middot; Hard rock',
  length: '54 min',
  issue: '',
  navLabel: 'Facelift',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Facelift fue el debut de Alice in Chains y salió el 21 de agosto de 1990 por Columbia. La banda había circulado demos, entre ellas The Treehouse Tapes, que llegaron a la discográfica a través de sus managers y le valieron el contrato en 1989. Antes del disco apareció el EP promocional We Die Young, que sonó en radios de metal, y la compañía aceleró la producción del álbum con Dave Jerden.',
    'Se grabó entre diciembre de 1989 y abril de 1990 en London Bridge Studio, en Seattle, y en Capitol Studios, en Hollywood. De él salieron los singles "We Die Young" y "Man in the Box", este último nominado al Grammy a mejor interpretación de hard rock con voz. Fue el primer disco grunge certificado oro por la RIAA (en 1991) y hoy figura con triple platino en Estados Unidos.'
  ],
  tracks: [
    { side: null, items: [
      ['We Die Young', ''],
      ['Man in the Box', ''],
      ['Sea of Sorrow', ''],
      ['Bleed the Freak', ''],
      ['I Can\'t Remember', ''],
      ['Love, Hate, Love', ''],
      ['It Ain\'t Like That', ''],
      ['Sunshine', ''],
      ['Put You Down', ''],
      ['Confusion', ''],
      ['I Know Somethin (Bout You)', ''],
      ['Real Thing', '']
    ]}
  ],
  picks: [
    ['We Die Young', 'Single del disco; Jerry Cantrell la escribió tras ver niños con beepers vendiendo drogas.'],
    ['Man in the Box', 'Single nominado al Grammy; trata sobre la censura en los medios, según Layne Staley.'],
    ['Sunshine', 'Cantrell la escribió por la muerte de su madre, a quien está dedicado el álbum.']
  ],
  cover: 'assets/covers/facelift.jpg'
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

/* ---------- METALLICA (MAQUETA) */
{
  id: 'metallica',
  artist: 'Metallica',
  title: 'Metallica',
  year: 1991,
  released: '12 de agosto de 1991',
  genre: 'Heavy metal',
  length: '63 min',
  issue: '',
  navLabel: 'Metallica',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Metallica, conocido como Black Album, es el quinto disco de la banda y salió el 12 de agosto de 1991 por Elektra. Se grabó sobre todo en One on One Recording Studios, en Los Ángeles, durante ocho meses y con frecuentes choques con el productor Bob Rock. Rock propuso grabar en conjunto y en vivo, y el sonido pasó del thrash de los cuatro discos anteriores a uno más lento, pesado y refinado.',
    'Los singles fueron "Enter Sandman", "The Unforgiven", "Nothing Else Matters", "Wherever I May Roam" y "Sad but True". Debutó en el primer lugar en diez países y pasó cuatro semanas seguidas en el número 1 del Billboard 200. Superó los 30 millones de copias vendidas en el mundo y la RIAA lo certificó en 2025 con doble disco de diamante; fue el primero de la era SoundScan en pasar los 20 millones en Estados Unidos.'
  ],
  tracks: [
    { side: null, items: [
      ['Enter Sandman', ''],
      ['Sad but True', ''],
      ['Holier than Thou', ''],
      ['The Unforgiven', ''],
      ['Wherever I May Roam', ''],
      ['Don\'t Tread on Me', ''],
      ['Through the Never', ''],
      ['Nothing Else Matters', ''],
      ['Of Wolf and Man', ''],
      ['The God That Failed', ''],
      ['My Friend of Misery', ''],
      ['The Struggle Within', '']
    ]}
  ],
  picks: [
    ['Enter Sandman', 'Primer single; fue la primera canción escrita y la última en recibir letra.'],
    ['The Unforgiven', 'Single del disco; la banda grabó una demo en agosto de 1990.'],
    ['Nothing Else Matters', 'Single y una de las cuatro canciones con demo previa, de agosto de 1990.']
  ],
  cover: 'assets/covers/metallica.jpg'
},

/* ---------- DANGEROUS (MAQUETA) */
{
  id: 'dangerous',
  artist: 'Michael Jackson',
  title: 'Dangerous',
  year: 1991,
  released: '21 de noviembre de 1991',
  genre: 'New jack swing &middot; Pop &middot; R&B &middot; Hip hop',
  length: '77 min',
  issue: '',
  navLabel: 'Dangerous',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Octavo disco de Jackson, cuatro años después de «Bad». Se separó de Quincy Jones y coprodujo con Bill Bottrell, Teddy Riley y Bruce Swedien. Riley, pionero del new jack swing, desarrolló temas como «Remember the Time» e «In the Closet». Entre los invitados están Heavy D, Slash y la princesa Estefanía de Mónaco. Costó 10 millones de dólares y se masterizó en Halloween de 1991, tras grabar entre 60 y 70 canciones.',
    'Debutó en el primer lugar del Billboard y se mantuvo cuatro semanas; en 1992 fue además el álbum más vendido del mundo. «Black or White» llegó al número uno del Hot 100, y «Remember the Time», «In the Closet» y «Will You Be There» al Top 10. Wikipedia cita 32 millones de copias y más de ocho certificaciones de platino en Estados Unidos, además del Grammy a mejor álbum de ingeniería no clásico.'
  ],
  tracks: [
    { side: null, items: [
      ['Jam', ''],
      ['Why You Wanna Trip on Me', ''],
      ['In the Closet', ''],
      ['She Drives Me Wild', ''],
      ['Remember the Time', ''],
      ['Can\'t Let Her Get Away', ''],
      ['Heal the World', ''],
      ['Black or White', ''],
      ['Who Is It', ''],
      ['Give In to Me', ''],
      ['Will You Be There', ''],
      ['Keep the Faith', ''],
      ['Gone Too Soon', ''],
      ['Dangerous', '']
    ]}
  ],
  picks: [
    ['Black or White', 'Sencillo número uno del Hot 100.'],
    ['Remember the Time', 'Desarrollada con Teddy Riley, llegó al Top 10 estadounidense.'],
    ['Give In to Me', 'Colaboración con Slash, publicada como sencillo solo fuera de Norteamérica.']
  ],
  cover: 'assets/covers/dangerous.jpg'
},

/* ---------- ACHTUNG BABY (MAQUETA) */
{
  id: 'achtungbaby',
  artist: 'U2',
  title: 'Achtung Baby',
  year: 1991,
  released: '18 de noviembre de 1991',
  genre: 'Rock alternativo',
  length: '55 min',
  issue: '',
  navLabel: 'Achtung Baby',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Achtung Baby, séptimo disco de U2, salió el 18 de noviembre de 1991 por Island Records, producido por Daniel Lanois y Brian Eno. Tras las críticas a Rattle and Hum y cierto estancamiento creativo, la banda incorporó influencias del rock alternativo, el industrial y la música electrónica de baile. Las letras son más oscuras e introspectivas que las anteriores; Bono se inspiró en parte en los matrimonios fallidos de dos amigos, uno de ellos The Edge.',
    'Empezaron a grabar en los estudios Hansa de Berlín en octubre de 1990, buscando inspiración en la reunificación alemana. Las sesiones fueron tensas, con discusiones sobre el rumbo musical, y casi terminaron con el grupo hasta que improvisaron "One". El álbum se completó en Dublín en 1991. Debutó en el primer lugar de la lista estadounidense, vendió 18 millones de copias y ganó un Grammy en 1993. De él salieron cinco sencillos, todos exitosos en listas.'
  ],
  tracks: [
    { side: null, items: [
      ['Zoo Station', ''],
      ['Even Better Than the Real Thing', ''],
      ['One', ''],
      ['Until the End of the World', ''],
      ['Who\'s Gonna Ride Your Wild Horses', ''],
      ['So Cruel', ''],
      ['The Fly', ''],
      ['Mysterious Ways', ''],
      ['Tryin\' to Throw Your Arms Around the World', ''],
      ['Ultraviolet (Light My Way)', ''],
      ['Acrobat', ''],
      ['Love Is Blindness', '']
    ]}
  ],
  picks: [
    ['One', 'Compuesta de forma improvisada, rescató el ánimo de la banda durante las sesiones.'],
    ['Mysterious Ways', 'Segundo sencillo, número nueve en la lista estadounidense.'],
    ['The Fly', 'Primer sencillo, elegido para anunciar el nuevo rumbo musical.']
  ],
  cover: 'assets/covers/achtungbaby.jpg'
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

/* ---------- DIRT (MAQUETA) */
{
  id: 'dirt',
  artist: 'Alice in Chains',
  title: 'Dirt',
  year: 1992,
  released: '29 de septiembre de 1992',
  genre: 'Grunge &middot; Metal alternativo &middot; Heavy metal &middot; Hard rock',
  length: '58 min',
  issue: '',
  navLabel: 'Dirt',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Dirt, segundo disco de la banda, se grabó entre abril y julio de 1992 en estudios de Burbank, Seattle y Los Ángeles, con Dave Jerden y el propio grupo en la producción. Las sesiones empezaron el mismo día que estallaron los disturbios de Los Ángeles por el caso Rodney King, y la banda se refugió unos días en el desierto de Joshua Tree junto a Tom Araya, de Slayer, quien después cantó en "Iron Gland".',
    'Fue el último álbum con los cuatro integrantes originales, porque el bajista Mike Starr salió del grupo en enero de 1993. Layne Staley firmó por primera vez dos canciones por su cuenta, "Hate to Feel" y "Angry Chair". Del disco salieron cinco singles, llegó al puesto 6 del Billboard 200 y la RIAA lo certificó con cinco veces platino y media, el mayor éxito comercial de la banda.'
  ],
  tracks: [
    { side: null, items: [
      ['Them Bones', ''],
      ['Dam That River', ''],
      ['Rain When I Die', ''],
      ['Down in a Hole', ''],
      ['Sickman', ''],
      ['Rooster', ''],
      ['Junkhead', ''],
      ['Dirt', ''],
      ['God Smack', ''],
      ['Intro (Dream Sequence)/Iron Gland', ''],
      ['Hate to Feel', ''],
      ['Angry Chair', ''],
      ['Would?', '']
    ]}
  ],
  picks: [
    ['Would?', 'Single que la banda grabó para la película Singles, de Cameron Crowe, antes de empezar el álbum.'],
    ['Them Bones', 'Abre el disco y también salió como single, con video.'],
    ['Rooster', 'Otro de los cinco singles del álbum, con video.']
  ],
  cover: 'assets/covers/dirt.jpg'
},

/* ---------- DISTORSIÓN (MAQUETA) */
{
  id: 'distorsion',
  artist: 'G.I.T.',
  title: 'Distorsión',
  year: 1992,
  released: '',
  genre: 'Rock and roll &middot; Hard rock',
  length: '',
  issue: '',
  navLabel: 'Distorsión',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Distorsión es el quinto y último álbum de GIT, grabado y editado en 1992 por EMI. Según la fuente, es el trabajo más elaborado del trío en lo musical, con arreglos de vientos en casi todos los temas y sintetizadores, a cargo del invitado Babu Cerviño. La tapa muestra a los tres integrantes con ropa de cuero junto a motos Harley-Davidson, y anticipa un sonido más duro que el de sus discos anteriores.',
    '«No te portes mal» fue el primer corte de difusión. Su video muestra a los tres miembros como Hells Angels que rescatan a una chica, interpretada por la modelo chilena Ivette Vergara. Nito Mestre hizo coros en «Para Pau». La lista incluye dos versiones de «Ya sé», una de ellas una toma II con la batería en segundo plano.'
  ],
  tracks: [
    { side: null, items: [
      ['No te portes mal', ''],
      ['Nadie más que tú', ''],
      ['Drácula', ''],
      ['La parada final', ''],
      ['No digas nada', ''],
      ['En mi vida nunca lloré', ''],
      ['La sombra de la noche', ''],
      ['Para Pau', ''],
      ['Superman', ''],
      ['Ya sé', ''],
      ['Ya sé (toma II, con batería en segundo plano)', '']
    ]}
  ],
  picks: [
    ['No te portes mal', 'Primer corte de difusión, con un video protagonizado por los tres como Hells Angels.'],
    ['Para Pau', 'Tiene coros de Nito Mestre.'],
    ['Ya sé', 'Aparece dos veces en la lista: la toma original y una toma II con la batería más atrás.']
  ],
  cover: 'assets/covers/distorsion.jpg'
},

/* ---------- COLORES SANTOS (MAQUETA) */
{
  id: 'coloressantos',
  artist: 'Gustavo Cerati',
  title: 'Colores santos',
  year: 1992,
  released: '25 de marzo de 1992',
  genre: 'Rock alternativo &middot; Neopsicodelia &middot; Música electrónica &middot; Música experimental &middot; Dream pop',
  length: '51 min',
  issue: '',
  navLabel: 'Colores santos',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Colores santos es el disco que Gustavo Cerati hizo junto a Daniel Melero, y ambos figuran como autores y productores. Lo grabaron entre 1991 y 1992 en el Estudio Supersónico de Buenos Aires, con Eduardo Bergallo como ingeniero. Sony Music lo publicó el 25 de marzo de 1992. Flavio Etcheto tocó la trompeta y Carola Bony puso su voz en dos temas, entre ellos Pudo ser.',
    'El sonido apoya buena parte de su peso en la electrónica y en los samples, que vienen de artistas como Seal, The Stone Roses y The Beatles. Wikipedia señala que ese camino anticipa lo que Cerati haría después en Dynamo, de Soda Stereo. El crítico Iván Adaime, de Allmusic, lo ubicó como una rareza dentro del rock argentino de comienzos de los noventa. El disco no se presentó formalmente en vivo.'
  ],
  tracks: [
    { side: null, items: [
      ['Vuelta por el universo', ''],
      ['Marea de venus', ''],
      ['Cozumel', ''],
      ['Quatro', ''],
      ['Pudo ser', ''],
      ['Hoy ya no soy yo', ''],
      ['La cuerda planetaria', ''],
      ['Madre tierra', ''],
      ['Tu medicina', ''],
      ['Alborada', ''],
      ['Colores santos', '']
    ]}
  ],
  picks: [
    ['Vuelta por el universo', 'Primer corte del disco, con un sample de Seal y uno de los dos temas que tuvieron video.'],
    ['Hoy ya no soy yo', 'Segundo sencillo y el otro tema del disco con video promocional.'],
    ['Tu medicina', 'Compuesta por Cerati, la tocó en vivo en las giras de Bocanada y Ahí vamos.']
  ],
  cover: 'assets/covers/coloressantos.jpg'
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

/* ---------- AMOR AMARILLO (MAQUETA) */
{
  id: 'amoramarillo',
  artist: 'Gustavo Cerati',
  title: 'Amor amarillo',
  year: 1993,
  released: '1 de noviembre de 1993',
  genre: 'Rock alternativo &middot; Neopsicodelia &middot; Dream pop',
  length: '54 min',
  issue: '',
  navLabel: 'Amor amarillo',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Amor amarillo es el primer disco solista de Cerati, publicado el 1 de noviembre de 1993, cuando su relación con Soda Stereo atravesaba tensiones. Tras la gira de Dynamo se instaló en Santiago de Chile, donde armó un estudio casero llamado Ámbar y grabó las primeras versiones de los temas. Después terminó y mezcló el disco en Buenos Aires. Salió 25 días antes del nacimiento de su hijo Benito.',
    'Cerati produjo el álbum con Zeta Bosio, y su esposa Cecilia Amenábar colaboró y fue una fuente central de inspiración. Incluye una versión de Bajan, de Luis Alberto Spinetta. Wikipedia anota que el título viene de unas piedras amarillas recogidas en Los Roques, Venezuela. Alcanzó disco de platino en Argentina. Cerati lo consideraba un disco íntimo, y su única presentación oficial fue un acústico en la radio FM 100 en 1994.'
  ],
  tracks: [
    { side: null, items: [
      ['Amor amarillo', ''],
      ['Lisa', ''],
      ['Te llevo para que me lleves', ''],
      ['Pulsar', ''],
      ['Cabeza de Medusa', ''],
      ['Av. Alcorta', ''],
      ['Bajan', ''],
      ['Rombos', ''],
      ['Ahora es nunca', ''],
      ['A merced', ''],
      ['Torteval', '']
    ]}
  ],
  picks: [
    ['Te llevo para que me lleves', 'Primer sencillo, cantado a dúo con Cecilia Amenábar.'],
    ['Pulsar', 'Sencillo de 1993 que Cerati recordaría como punto de partida de Bocanada.'],
    ['Lisa', 'Tercer sencillo, editado en 1994.']
  ],
  cover: 'assets/covers/amoramarillo.jpg'
},

/* ---------- ZOOROPA (MAQUETA) */
{
  id: 'zooropa',
  artist: 'U2',
  title: 'Zooropa',
  year: 1993,
  released: '5 de julio de 1993',
  genre: 'Rock alternativo',
  length: '51 min',
  issue: '',
  navLabel: 'Zooropa',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Zooropa, octavo disco de U2, se publicó el 5 de julio de 1993 por Island Records, producido por Flood, Brian Eno y The Edge. Nació de la gira Zoo TV y retoma sus temas de tecnología y exceso de medios. La grabación empezó en Dublín en febrero de 1993, durante una pausa de seis meses entre tramos de la gira. La idea original era un EP para promover la etapa "Zooropa" del tour, que debía comenzar en mayo.',
    'Al decidir convertirlo en un disco completo, grabaron con apuro, con canciones de orígenes diversos, entre ellas material sobrante de Achtung Baby. No estuvo listo cuando se retomó la gira, así que viajaron entre Dublín y las ciudades del tour para terminar la mezcla. Tuvo críticas generalmente favorables, entró al top diez de 26 países y vendió 7 millones de copias, menos que Achtung Baby. Ganó el Grammy a mejor álbum de música alternativa en 1994.'
  ],
  tracks: [
    { side: null, items: [
      ['Zooropa', ''],
      ['Babyface', ''],
      ['Numb', ''],
      ['Lemon', ''],
      ['Stay (Faraway, So Close!)', ''],
      ['Daddy\'s Gonna Pay for Your Crashed Car', ''],
      ['Some Days Are Better Than Others', ''],
      ['The First Time', ''],
      ['Dirty Day', ''],
      ['The Wanderer', '']
    ]}
  ],
  picks: [
    ['Numb', 'Primer sencillo del disco.'],
    ['Lemon', 'Segundo sencillo, con presencia desigual en las listas de cada región.'],
    ['Stay (Faraway, So Close!)', 'Tercer sencillo del álbum.']
  ],
  cover: 'assets/covers/zooropa.jpg'
},

/* ---------- BOTH SIDES (MAQUETA) */
{
  id: 'bothsides',
  artist: 'Phil Collins',
  title: 'Both Sides',
  year: 1993,
  released: '8 de noviembre de 1993',
  genre: 'Art rock',
  length: '67 min',
  issue: '',
  navLabel: 'Both Sides',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Both Sides es el quinto disco de Phil Collins. Lo hizo por su cuenta, sin sus colaboradores habituales, como el productor Hugh Padgham. Después de grabar demos en casa, lo terminó en seis semanas en The Farm con ayuda del productor e ingeniero Paul Gomersall. Escribió notas que explican cada canción, algo nuevo en su obra, y el sonido vuelve al tono oscuro y melancólico de sus primeros discos, en un momento en que su matrimonio con Jill Tavelman también fallaba.',
    'Salió el 8 de noviembre de 1993 por Virgin en el Reino Unido y Atlantic en Estados Unidos. Fue número uno británico, octavo en Australia y decimotercero en Estados Unidos, donde igual llegó a platino. "Both Sides of the Story" subió al 7 en el Reino Unido, y "Everyday" fue su tema más exitoso allá. La crítica inicial fue tibia, sobre todo por el peso de las canciones lentas, y a la salida siguió una gira de más de cien conciertos.'
  ],
  tracks: [
    { side: null, items: [
      ['Both Sides of the Story', ''],
      ['Can\'t Turn Back the Years', ''],
      ['Everyday', ''],
      ['I\'ve Forgotten Everything', ''],
      ['We\'re Sons of Our Fathers', ''],
      ['Can\'t Find My Way', ''],
      ['Survivors', ''],
      ['We Fly So Close', ''],
      ['There\'s a Place for Us', ''],
      ['We Wait and We Wonder', ''],
      ['Please Come Out Tonight', '']
    ]}
  ],
  picks: [
    ['Both Sides of the Story', 'Primer sencillo, llegó al puesto 7 en el Reino Unido.'],
    ['Everyday', 'Balada de 1994 que fue su mayor éxito del disco en Estados Unidos.'],
    ['We Wait and We Wonder', 'Tercer sencillo, un himno político que alude al terrorismo en Gran Bretaña.']
  ],
  cover: 'assets/covers/bothsides.jpg'
},

/* ---------- ELEMENTAL (MAQUETA) */
{
  id: 'elemental',
  artist: 'Tears for Fears',
  title: 'Elemental',
  year: 1993,
  released: '7 de junio de 1993',
  genre: 'New wave &middot; Pop rock &middot; Rock alternativo &middot; Pop progresivo',
  length: '47 min',
  issue: '',
  navLabel: 'Elemental',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Elemental es el cuarto disco de Tears for Fears y el primero tras la salida de Curt Smith en 1991, por lo que mucha gente lo considera un disco solista de Roland Orzabal. Lo grabó en su estudio casero, Neptune\'s Kitchen, y lo coprodujo con Alan Griffiths y Tim Palmer. Orzabal contó que varias canciones surgieron mientras pasaba por una especie de divorcio con Smith. Según Palmer, el disco quedó listo en unos seis meses.',
    'Salió el 7 de junio de 1993 por Phonogram/Mercury. Alcanzó el puesto 5 en el Reino Unido y el 45 en Estados Unidos, además del top 10 en Francia e Italia, y obtuvo disco de plata en el Reino Unido y de oro en Estados Unidos, Canadá y Francia. "Break It Down Again" fue un éxito en Europa y Norteamérica y el último sencillo de la banda en el top 40 estadounidense. Fue su último disco bajo ese sello, con el que estaban desde 1981.'
  ],
  tracks: [
    { side: null, items: [
      ['Elemental', ''],
      ['Cold', ''],
      ['Break It Down Again', ''],
      ['Mr. Pessimist', ''],
      ['Dog\'s a Best Friend\'s Dog', ''],
      ['Fish out of Water', ''],
      ['Gas Giants', ''],
      ['Power', ''],
      ['Brian Wilson Said', ''],
      ['Goodnight Song', '']
    ]}
  ],
  picks: [
    ['Break It Down Again', 'Primer sencillo, el último de la banda en el top 40 de Estados Unidos.'],
    ['Cold', 'Segundo sencillo, solo en el Reino Unido, inspirado en un fotógrafo alemán.'],
    ['Elemental', 'Tema titular; Orzabal dijo que dejó de ir a terapia con regularidad al terminarlo.']
  ],
  cover: 'assets/covers/elemental.jpg'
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
  photo: 'assets/photos/hijalagrima.jpg',
  photoCaption: 'Charly García, hacia 1994',
  photoPos: 'center 25%',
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

/* ---------- JAR OF FLIES (MAQUETA) */
{
  id: 'jarofflies',
  artist: 'Alice in Chains',
  title: 'Jar of Flies',
  year: 1994,
  released: '25 de enero de 1994',
  genre: 'Rock acústico &middot; Grunge &middot; Hard rock',
  length: '31 min',
  issue: '',
  navLabel: 'Jar of Flies',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Jar of Flies es un EP acústico, el segundo del grupo después de Sap (1992). Tras la gira de Dirt y la llegada del bajista Mike Inez, la banda se instaló en London Bridge Studio, en Seattle, y grabó el material en una semana de septiembre de 1993 junto a Toby Wright. No tenían temas preparados al empezar, las jornadas duraban entre 14 y 18 horas y casi todo salió en una o dos tomas.',
    'Salió el 25 de enero de 1994 y fue el primer EP en debutar en el número 1 del Billboard 200, con más de 141.000 copias vendidas en su primera semana en Estados Unidos. "No Excuses", "I Stay Away" y "Don\'t Follow" se difundieron como singles de radio. Obtuvo dos nominaciones al Grammy en 1995 y la RIAA lo certificó con cuatro veces platino.'
  ],
  tracks: [
    { side: null, items: [
      ['Rotten Apple', ''],
      ['Nutshell', ''],
      ['I Stay Away', ''],
      ['No Excuses', ''],
      ['Whale & Wasp', ''],
      ['Don\'t Follow', ''],
      ['Swing on This', '']
    ]}
  ],
  picks: [
    ['No Excuses', 'Single de radio; su ritmo de apertura nació de un experimento de Sean Kinney con el aro de la caja.'],
    ['I Stay Away', 'Single nominado al Grammy a mejor interpretación de hard rock.'],
    ['Don\'t Follow', 'Single en el que Jerry Cantrell canta la voz principal.']
  ],
  cover: 'assets/covers/jarofflies.jpg'
},

/* ---------- DEFINITELY MAYBE (MAQUETA) */
{
  id: 'definitelymaybe',
  artist: 'Oasis',
  title: 'Definitely Maybe',
  year: 1994,
  released: '29 de agosto de 1994',
  genre: 'Britpop &middot; rock',
  length: '52 min',
  issue: '',
  navLabel: 'Definitely Maybe',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Definitely Maybe es el disco debut de Oasis y salió en 1994 por Creation Records. La banda empezó a grabarlo en enero de ese año en Monnow Valley, con Dave Batchelor como productor, pero las sesiones no los convencieron y lo despidieron. Después lo rehicieron en Sawmills, en Cornualles, con Noel Gallagher y Mark Coyle, y al final Owen Morris mezcló el material en Loco Studios y en The Matrix, donde Liam regrabó parte de sus voces.',
    'Llegó precedido por los sencillos Supersonic, Shakermaker y Live Forever, y debutó en el primer lugar de la lista británica. Wikipedia lo describe como el disco debut de venta más rápida en la historia del Reino Unido hasta ese momento, con certificación de más de diez discos de platino de la BPI. Es el único álbum de Oasis con los cinco miembros originales, porque el baterista Tony McCarroll salió del grupo en abril de 1995.'
  ],
  tracks: [
    { side: null, items: [
      ['Rock \'n\' Roll Star', ''],
      ['Shakermaker', ''],
      ['Live Forever', ''],
      ['Up in the Sky', ''],
      ['Columbia', ''],
      ['Supersonic', ''],
      ['Bring It On Down', ''],
      ['Cigarettes & Alcohol', ''],
      ['Digsy\'s Dinner', ''],
      ['Slide Away', ''],
      ['Married with Children', '']
    ]}
  ],
  picks: [
    ['Live Forever', 'Sencillo que entró al top diez británico y también sonó en las radios de rock alternativo de Estados Unidos.'],
    ['Supersonic', 'Fue el primer sencillo del disco, grabado en Liverpool en diciembre de 1993.'],
    ['Rock \'n\' Roll Star', 'Abre el álbum, con más de cinco minutos de duración.']
  ],
  cover: 'assets/covers/definitelymaybe.jpg'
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

/* ---------- HELLO! MTV UNPLUGGED */
{
  id: 'hellomtv',
  artist: 'Charly García',
  title: 'Hello! MTV Unplugged',
  year: 1995,
  released: '',
  genre: 'Rock &middot; Pop',
  length: '62 min',
  issue: '',
  navLabel: 'Hello! MTV Unplugged',
  photo: 'assets/photos/hellomtv.jpg',
  photoCaption: 'Imagen de la época de Hello! MTV Unplugged, 1995',
  photoPos: 'center 35%',
  resena: [
    'Es el tercer disco en vivo de Charly García. Se grabó el 4 de mayo de 1995 en los estudios de MTV en Miami, para el ciclo Unplugged, y lo produjeron el propio Charly y Joe Blaney.',
    'Para el concierto volvió a juntar a su banda y sumó a los hermanos Di Salvo, en violín y chelo, para darle un sonido acústico con cuerdas. El repertorio recorre su obra, con versiones nuevas de «Yendo de la cama al living» y «Rezo por vos», y un medley que reúne tres temas de Serú Girán. En Argentina recibió disco de oro, y tras el show la banda se disolvió después de una pelea.'
  ],
  tracks: [
    { side: null, items: [
      ['Yendo de la cama al living', '4:22'],
      ['Rezo por vos', '4:48'],
      ['Fanky', '4:27'],
      ['Pasajera en trance', '3:23'],
      ['Medley Serú Girán: Serú Girán / Eiti Leda / Viernes 3 AM', '6:56'],
      ['Cerca de la revolución', '5:06'],
      ['Promesas sobre el bidet', '3:06'],
      ['No soy un extraño', '4:22'],
      ['Los dinosaurios', '3:40'],
      ['Chipi Chipi', '3:43'],
      ['La sal no sala', '4:44'],
      ['Nos siguen pegando abajo (Pecado mortal)', '3:21'],
      ['Ojos de videotape', '4:06'],
      ['Demoliendo hoteles', '5:29'],
      ['Fifteen Forever', '2:52']
    ]}
  ],
  picks: [
    ['Yendo de la cama al living', 'Abre el disco con una versión renovada del tema de su primer álbum solista.'],
    ['Rezo por vos', 'Canción que compuso junto a Luis Alberto Spinetta, tocada aquí en formato acústico.'],
    ['Medley Serú Girán: Serú Girán / Eiti Leda / Viernes 3 AM', 'Tres temas de su etapa en Serú Girán unidos en un solo bloque, el más largo del concierto.']
  ],
  cover: 'assets/covers/hellomtv.jpg'
},

/* ---------- ALICE IN CHAINS (MAQUETA) */
{
  id: 'aliceinchains',
  artist: 'Alice in Chains',
  title: 'Alice in Chains',
  year: 1995,
  released: '31 de octubre de 1995',
  genre: 'Grunge &middot; Hard rock &middot; Sludge metal &middot; Doom metal',
  length: '65 min',
  issue: '',
  navLabel: 'Alice in Chains',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'El tercer disco de la banda, conocido como Tripod o Dog Album, llegó tras un largo parón en el que Layne Staley se alejó por su adicción a la heroína y participó en Mad Season. Se grabó entre abril y agosto de 1995 en Bad Animals Studio, en Seattle, con Toby Wright. Fue el primero con el bajista Mike Inez y el último con Staley como cantante original.',
    'Salió en vinilo el 31 de octubre de 1995 y en otros formatos el 7 de noviembre. Debutó en el primer lugar del Billboard 200 y se mantuvo casi un año en la lista. Los singles fueron "Grind", "Heaven Beside You" y "Again"; "Grind" y "Again" fueron nominados al Grammy. La RIAA lo certificó con doble platino. Como Staley no estaba en condiciones de girar, la banda casi no tocó en vivo.'
  ],
  tracks: [
    { side: null, items: [
      ['Grind', ''],
      ['Brush Away', ''],
      ['Sludge Factory', ''],
      ['Heaven Beside You', ''],
      ['Head Creeps', ''],
      ['Again', ''],
      ['Shame in You', ''],
      ['God Am', ''],
      ['So Close', ''],
      ['Nothin\' Song', ''],
      ['Frogs', ''],
      ['Over Now', '']
    ]}
  ],
  picks: [
    ['Grind', 'Primer single del disco, nominado al Grammy a mejor interpretación de hard rock.'],
    ['Heaven Beside You', 'Single del álbum; después la banda la tocó en el MTV Unplugged.'],
    ['Again', 'Single nominado al Grammy en la misma categoría que "Grind".']
  ],
  cover: 'assets/covers/aliceinchains.jpg'
},

/* ---------- (WHAT’S THE STORY) MORNING GLORY? (MAQUETA) */
{
  id: 'morningglory',
  artist: 'Oasis',
  title: '(What’s the Story) Morning Glory?',
  year: 1995,
  released: '2 de octubre de 1995',
  genre: 'Britpop &middot; rock',
  length: '50 min',
  issue: '',
  navLabel: '(What’s the Story) Morning Glory?',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    '(What\'s the Story) Morning Glory? es el segundo álbum de Oasis. Lo produjeron Owen Morris y Noel Gallagher, y se grabó entre febrero y junio de 1995, con sesiones en Loco Studios y luego en Rockfield, en Gales. Fue el primero con el baterista Alan White, que reemplazó a Tony McCarroll, aunque McCarroll sigue tocando en Some Might Say. Las canciones de Noel apostaron más por baladas, estribillos enormes y arreglos de cuerdas que el disco anterior.',
    'En el Reino Unido vendió 345.000 copias en su primera semana y pasó diez semanas en el primer lugar de la lista. En Estados Unidos llegó al cuarto puesto del Billboard 200. De sus sencillos, Some Might Say y Don\'t Look Back in Anger fueron número uno británico, y Wonderwall llegó al segundo lugar. La crítica fue tibia al principio, pero con el tiempo su valoración mejoró, y en los Brit Awards de 2010 fue elegido el mejor álbum británico desde 1980.'
  ],
  tracks: [
    { side: null, items: [
      ['Hello', ''],
      ['Roll with It', ''],
      ['Wonderwall', ''],
      ['Don\'t Look Back in Anger', ''],
      ['Hey Now!', ''],
      ['The Swamp Song (Excerpt 1)', ''],
      ['Some Might Say', ''],
      ['Cast No Shadow', ''],
      ['She\'s Electric', ''],
      ['Morning Glory', ''],
      ['The Swamp Song (Excerpt 2)', ''],
      ['Champagne Supernova', '']
    ]}
  ],
  picks: [
    ['Wonderwall', 'Segundo lugar en el Reino Unido y número uno de la lista alternativa de Billboard.'],
    ['Don\'t Look Back in Anger', 'Sencillo que llegó al primer lugar de la lista británica.'],
    ['Champagne Supernova', 'Cierra el disco con más de siete minutos y también lideró la lista alternativa de Billboard.']
  ],
  cover: 'assets/covers/morningglory.jpg'
},

/* ---------- RAOUL AND THE KINGS OF SPAIN (MAQUETA) */
{
  id: 'raoulandthekings',
  artist: 'Tears for Fears',
  title: 'Raoul and the Kings of Spain',
  year: 1995,
  released: '16 de octubre de 1995',
  genre: 'Pop rock &middot; Rock alternativo &middot; Pop progresivo',
  length: '50 min',
  issue: '',
  navLabel: 'Raoul and the Kings of Spain',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Raoul and the Kings of Spain es el quinto disco de Tears for Fears y el segundo sin Curt Smith. Roland Orzabal lo grabó con Alan Griffiths, el productor Tim Palmer y la banda de la gira de Elemental, en Neptune\'s Kitchen y en el Record Plant de Los Ángeles. Trata sobre relaciones familiares y su herencia española: Raoul fue el nombre de nacimiento de Orzabal. La foto de portada muestra el encierro de Pamplona.',
    'Estaba previsto para Mercury, pero la banda firmó con Epic y el disco apareció el 16 de octubre de 1995. Fue una decepción comercial: llegó al 41 en el Reino Unido y al 79 en Estados Unidos, sus peores posiciones hasta entonces, aunque en Europa continental le fue mejor, con un quinto lugar en Francia. Las críticas fueron mixtas. Oleta Adams vuelve a colaborar y canta a dúo con Orzabal en "Me and My Big Ideas".'
  ],
  tracks: [
    { side: null, items: [
      ['Raoul and the Kings of Spain', ''],
      ['Falling Down', ''],
      ['Secrets', ''],
      ['God\'s Mistake', ''],
      ['Sketches of Pain', ''],
      ['Los Reyes Católicos', ''],
      ['Sorry', ''],
      ['Humdrum and Humble', ''],
      ['I Choose You', ''],
      ['Don\'t Drink the Water', ''],
      ['Me and My Big Ideas', ''],
      ['Los Reyes Católicos (Reprise)', '']
    ]}
  ],
  picks: [
    ['Raoul and the Kings of Spain', 'Tema titular y primer sencillo, con video filmado en el Mission Inn de California.'],
    ['God\'s Mistake', 'Segundo sencillo del disco.'],
    ['Me and My Big Ideas', 'Dueto de Orzabal con Oleta Adams.']
  ],
  cover: 'assets/covers/raoulandthekings.jpg'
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
  photo: 'assets/photos/saynomore.jpg',
  photoCaption: 'Charly García, hacia 1996',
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

/* ---------- MTV UNPLUGGED ALICE IN CHAINS (MAQUETA) */
{
  id: 'mtvunpluggedaic',
  artist: 'Alice in Chains',
  title: 'MTV Unplugged Alice in Chains',
  year: 1996,
  released: '30 de julio de 1996',
  genre: 'Rock acústico &middot; Grunge',
  length: '71 min',
  issue: '',
  navLabel: 'MTV Unplugged Alice in Chains',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Unplugged se grabó el 10 de abril de 1996 en el Majestic Theatre de la Brooklyn Academy of Music para el ciclo MTV Unplugged. Fue el primer concierto del grupo desde comienzos de 1994, después de años en que la heroína de Layne Staley les impidió tocar. MTV llevaba tiempo pidiéndoles participar y la banda había dicho que no, hasta que aceptó. Staley estaba mal de salud y Jerry Cantrell tenía una intoxicación alimentaria.',
    'El repertorio fue sobre todo de temas conocidos en versión acústica, con un estreno, "The Killer Is Me", y breves homenajes a Metallica. Salió el 30 de julio de 1996 y debutó en el tercer puesto del Billboard 200. La crítica reaccionó con opiniones divididas al principio y con los años lo valoró más, y la RIAA lo certificó con doble platino. Fue la última presentación de Staley como figura principal de un show.'
  ],
  tracks: [
    { side: null, items: [
      ['Nutshell', ''],
      ['Brother', ''],
      ['No Excuses', ''],
      ['Sludge Factory', ''],
      ['Down in a Hole', ''],
      ['Angry Chair', ''],
      ['Rooster', ''],
      ['Got Me Wrong', ''],
      ['Heaven Beside You', ''],
      ['Would?', ''],
      ['Frogs', ''],
      ['Over Now', ''],
      ['The Killer Is Me', '']
    ]}
  ],
  picks: [
    ['Over Now', 'Versión acústica lanzada como single en julio de 1996.'],
    ['Would?', 'Su registro salió como single en octubre de 1996.'],
    ['The Killer Is Me', 'Canción nueva que la banda tocó por primera vez en este show.']
  ],
  cover: 'assets/covers/mtvunpluggedaic.jpg'
},

/* ---------- DANCE INTO THE LIGHT (MAQUETA) */
{
  id: 'danceintothelight',
  artist: 'Phil Collins',
  title: 'Dance into the Light',
  year: 1996,
  released: '21 de octubre de 1996',
  genre: 'Rock &middot; Pop &middot; Worldbeat',
  length: '61 min',
  issue: '',
  navLabel: 'Dance into the Light',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Dance into the Light es el sexto disco de Phil Collins y el primero que hizo como solista a tiempo completo, después de dejar Genesis ese mismo año. También fue el primero en salir por Face Value Records. Escribió temas más rítmicos y con más guitarra que teclados, influido por Youssou N\'Dour, Bob Dylan y la música africana que escuchó durante la gira anterior. Contó otra vez con Hugh Padgham como productor.',
    'Se grabó entre 1995 y 1996 en un château de Francia que Collins alquiló, con el estudio móvil de Sting. Quitó las cajas de ritmos y tocó una batería real, y Ronnie Caryl puso guitarra rítmica sobre las demos. Salió el 21 de octubre de 1996 con críticas negativas y vendió menos que sus discos anteriores: llegó al puesto 23 de Estados Unidos y obtuvo disco de oro. El tema titular entró al top 10 británico. Incluye una versión de Bob Dylan.'
  ],
  tracks: [
    { side: null, items: [
      ['Dance into the Light', ''],
      ['That\'s What You Said', ''],
      ['Lorenzo', ''],
      ['Just Another Story', ''],
      ['Love Police', ''],
      ['Wear My Hat', ''],
      ['It\'s in Your Eyes', ''],
      ['Oughta Know by Now', ''],
      ['Take Me Down', ''],
      ['The Same Moon', ''],
      ['River So Wide', ''],
      ['No Matter Who', ''],
      ['The Times They Are a-Changin\'', '']
    ]}
  ],
  picks: [
    ['Dance into the Light', 'Tema titular y primer sencillo, entró al top 10 del Reino Unido.'],
    ['It\'s in Your Eyes', 'Segundo sencillo, uno de los dos que llegaron al top 40 británico.'],
    ['The Times They Are a-Changin\'', 'Versión de la canción de Bob Dylan que cierra el disco.']
  ],
  cover: 'assets/covers/danceintothelight.jpg'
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

/* ---------- BE HERE NOW (MAQUETA) */
{
  id: 'beherenow',
  artist: 'Oasis',
  title: 'Be Here Now',
  year: 1997,
  released: '21 de agosto de 1997',
  genre: 'Britpop',
  length: '72 min',
  issue: '',
  navLabel: 'Be Here Now',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Be Here Now es el tercer álbum de Oasis. Se grabó en estudios de Londres, entre ellos Abbey Road, y en Ridge Farm (Surrey). Las canciones son más largas y llevan muchas guitarras superpuestas, para que sonaran colosales, según Noel Gallagher. Es el último disco de estudio con Paul Arthurs y Paul McGuigan, que se fueron en 1999, y el primero con Alan White en toda la batería.',
    'Tras el éxito de los dos discos anteriores la expectativa era enorme, y el management limitó la difusión previa en radio e hizo firmar cláusulas de confidencialidad a los periodistas. Al salir se convirtió en el álbum de venta más rápida de la historia de las listas británicas y fue primero en 15 países. La recepción inicial fue positiva, pero las reseñas posteriores lo tildan de recargado, y Noel lo ha criticado con dureza mientras Liam lo considera su favorito de la banda.'
  ],
  tracks: [
    { side: null, items: [
      ['D\'You Know What I Mean?', ''],
      ['My Big Mouth', ''],
      ['Magic Pie', ''],
      ['Stand by Me', ''],
      ['I Hope, I Think, I Know', ''],
      ['The Girl in the Dirty Shirt', ''],
      ['Fade In-Out', ''],
      ['Don\'t Go Away', ''],
      ['Be Here Now', ''],
      ['All Around the World', ''],
      ['It\'s Gettin\' Better (Man!!)', ''],
      ['All Around the World (Reprise)', '']
    ]}
  ],
  picks: [
    ['D\'You Know What I Mean?', 'Primer sencillo del disco, lanzado en julio de 1997 y número uno en el Reino Unido.'],
    ['All Around the World', 'Sencillo que también llegó al primer lugar de la lista británica.'],
    ['Stand by Me', 'Segundo sencillo del álbum, publicado en septiembre de 1997.']
  ],
  cover: 'assets/covers/beherenow.jpg'
},

/* ---------- POP (MAQUETA) */
{
  id: 'pop',
  artist: 'U2',
  title: 'Pop',
  year: 1997,
  released: '3 de marzo de 1997',
  genre: 'Rock alternativo &middot; Dance-rock',
  length: '60 min',
  issue: '',
  navLabel: 'Pop',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Pop, noveno disco de U2, salió el 3 de marzo de 1997 por Island Records, producido por Flood, Howie B y Steve Osborne. Siguió la reinvención de la banda en los noventa, con rock alternativo, techno, baile y electrónica, y técnicas nuevas para ellos, como samples, loops y baterías programadas. Las sesiones empezaron en 1995 con varios productores, entre ellos Nellee Hooper. Larry Mullen Jr. estuvo inactivo por una lesión de espalda.',
    'Cuando Mullen volvió, rehicieron buena parte del material pero les costó cerrar canciones. El manager Paul McGuinness reservó la gira PopMart de 1997 antes de que el disco estuviera listo, y eso aumentó la presión. Aunque lo aplazaron de fines de 1996 a marzo, trabajaron hasta el último momento. "Discothèque" fue el primero de seis sencillos. Fue número uno en 35 países, pero sus ventas totales están entre las más bajas del catálogo, y parte de la prensa lo ve como una decepción.'
  ],
  tracks: [
    { side: null, items: [
      ['Discothèque', ''],
      ['Do You Feel Loved', ''],
      ['Mofo', ''],
      ['If God Will Send His Angels', ''],
      ['Staring at the Sun', ''],
      ['Last Night on Earth', ''],
      ['Gone', ''],
      ['Miami', ''],
      ['The Playboy Mansion', ''],
      ['If You Wear That Velvet Dress', ''],
      ['Please', ''],
      ['Wake Up Dead Man', '']
    ]}
  ],
  picks: [
    ['Discothèque', 'Sencillo principal, de corte techno, publicado en febrero de 1997.'],
    ['Staring at the Sun', 'Otro de los seis sencillos del álbum.'],
    ['Last Night on Earth', 'También salió como sencillo.']
  ],
  cover: 'assets/covers/pop.jpg'
},

/* ---------- GARAGE INC. (MAQUETA) */
{
  id: 'garageinc',
  artist: 'Metallica',
  title: 'Garage Inc.',
  year: 1998,
  released: '24 de noviembre de 1998',
  genre: 'Heavy metal',
  length: '137 min',
  issue: '',
  navLabel: 'Garage Inc.',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Garage Inc. es un álbum doble de versiones, mitad estudio y mitad recopilación, publicado el 24 de noviembre de 1998. El primer disco reúne grabaciones nuevas de bandas que influyeron a Metallica, como Black Sabbath, Blue Öyster Cult, Diamond Head y Discharge. Se hicieron en tres semanas, entre septiembre y octubre de 1998, en The Plant Studios, en Sausalito, con Bob Rock. La excepción es "Tuesday\'s Gone", registrada en 1997 para una radio de San José.',
    'El segundo disco junta covers ya editados, como el EP Garage Days Re-Revisited (1987) y varios lados B. Parte de ese material circulaba en bootlegs, lo que motivó la recopilación. Los singles fueron "Turn the Page", "Whiskey in the Jar" y "Die, Die My Darling". La crítica fue favorable, aunque algunos juzgaron obscura la elección de canciones. En "Tuesday\'s Gone" tocaron Jerry Cantrell y Sean Kinney, de Alice in Chains.'
  ],
  tracks: [
    { side: 'Disco 1', items: [
      ['Free Speech for the Dumb', ''],
      ['It\'s Electric', ''],
      ['Sabbra Cadabra', ''],
      ['Turn the Page', ''],
      ['Die, Die My Darling', ''],
      ['Loverman', ''],
      ['Mercyful Fate', ''],
      ['Astronomy', ''],
      ['Whiskey in the Jar', ''],
      ['Tuesday\'s Gone', ''],
      ['The More I See', '']
    ]},
    { side: 'Disco 2', items: [
      ['Helpless', ''],
      ['The Small Hours', ''],
      ['The Wait', ''],
      ['Crash Course in Brain Surgery', ''],
      ['Last Caress/Green Hell', ''],
      ['Am I Evil?', ''],
      ['Blitzkrieg', ''],
      ['Breadfan', ''],
      ['The Prince', ''],
      ['Stone Cold Crazy', ''],
      ['So What', ''],
      ['Killing Time', ''],
      ['Overkill', ''],
      ['Damage Case', ''],
      ['Stone Dead Forever', ''],
      ['Too Late Too Late', '']
    ]}
  ],
  picks: [
    ['Turn the Page', 'Versión de Bob Seger y primer single, con video.'],
    ['Whiskey in the Jar', 'Versión del clásico que popularizó Thin Lizzy; single con video.'],
    ['Die, Die My Darling', 'Versión de Misfits, también publicada como single.']
  ],
  cover: 'assets/covers/garageinc.jpg'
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

/* ---------- BOCANADA (MAQUETA) */
{
  id: 'bocanada',
  artist: 'Gustavo Cerati',
  title: 'Bocanada',
  year: 1999,
  released: '28 de junio de 1999',
  genre: 'Art rock &middot; Rock espacial &middot; Trip hop &middot; Downtempo &middot; Neopsicodelia &middot; Dream pop &middot; Art pop',
  length: '69 min',
  issue: '',
  navLabel: 'Bocanada',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Bocanada es el segundo disco solista de Cerati y el primero tras la separación de Soda Stereo. BMG Ariola lo publicó el 28 de junio de 1999. Se grabó entre fines de 1998 y comienzos de 1999 en Casa Submarina, en Buenos Aires, y las cuerdas de Verbo carne se registraron en Abbey Road, Londres, con una orquesta dirigida por Gavyn Wright. Cerati lo produjo él mismo, apoyándose mucho en un sampler Akai MPC.',
    'El disco gira hacia el trip hop y el downtempo, y muchas canciones parten de samples de artistas como Focus, Saint Etienne y Los Jaivas. Puente es de los pocos temas con base de pop rock más tradicional. Obtuvo disco de platino en Argentina por más de 60 mil copias en los primeros meses. La crítica lo elogió, y Allmusic le dio 4,5 estrellas sobre 5. La portada es de Gaby Herbstein, con diseño de Alejandro Ros.'
  ],
  tracks: [
    { side: null, items: [
      ['Tabú', ''],
      ['Engaña', ''],
      ['Bocanada', ''],
      ['Puente', ''],
      ['Río Babel', ''],
      ['Beautiful', ''],
      ['Perdonar es divino', ''],
      ['Verbo carne', ''],
      ['Raíz', ''],
      ['Y si el humo está en foco...', ''],
      ['Paseo inmoral', ''],
      ['Aquí & ahora (Los primeros tres minutos)', ''],
      ['Aquí & ahora (Y después)', ''],
      ['Alma', ''],
      ['Balsa', '']
    ]}
  ],
  picks: [
    ['Raíz', 'Primer sencillo, con samples de Los Jaivas y una letra inspirada en la ayahuasca.'],
    ['Puente', 'Sencillo de agosto de 1999 y el tema más reconocible del disco.'],
    ['Verbo carne', 'Registrada con una orquesta de 48 músicos en Abbey Road.']
  ],
  cover: 'assets/covers/bocanada.jpg'
},

/* ---------- STANDING ON THE SHOULDER OF GIANTS (MAQUETA) */
{
  id: 'shouldersofgiants',
  artist: 'Oasis',
  title: 'Standing on the Shoulder of Giants',
  year: 2000,
  released: '28 de febrero de 2000',
  genre: 'Rock alternativo &middot; rock psicodélico',
  length: '48 min',
  issue: '',
  navLabel: 'Standing on the Shoulder of Giants',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Standing on the Shoulder of Giants es el cuarto álbum de Oasis y el primero para el sello Big Brother Recordings, después de que Alan McGee cerrara Creation. Llegó tras la salida de Paul Arthurs y Paul McGuigan, y con Mark Stent como productor en lugar de Owen Morris. Se grabó en el Château de La Colle Noire, en Francia, con una política sin drogas impuesta por Noel Gallagher, que había dejado la cocaína tras la gira anterior.',
    'El sonido se alejó del Britpop hacia un rock psicodélico con bucles de batería, samples, sitar eléctrico, Mellotron y sintetizadores. Es además el primer disco con una composición de Liam Gallagher, Little James. Vendió más de 310.000 copias en su primera semana en el Reino Unido, lo que lo ubica en el puesto 16 entre los de venta más rápida de esas listas, y la BPI lo certificó con doble platino.'
  ],
  tracks: [
    { side: null, items: [
      ['Fuckin\' in the Bushes', ''],
      ['Go Let It Out', ''],
      ['Who Feels Love?', ''],
      ['Put Yer Money Where Yer Mouth Is', ''],
      ['Little James', ''],
      ['Gas Panic!', ''],
      ['Where Did It All Go Wrong?', ''],
      ['Sunday Morning Call', ''],
      ['I Can See a Liar', ''],
      ['Roll It Over', '']
    ]}
  ],
  picks: [
    ['Go Let It Out', 'Primer sencillo del disco, publicado en febrero de 2000.'],
    ['Who Feels Love?', 'Tema de aire psicodélico, segundo sencillo.'],
    ['Little James', 'La primera canción de Liam Gallagher que entra en un disco de la banda.']
  ],
  cover: 'assets/covers/shouldersofgiants.jpg'
},

/* ---------- ALL THAT YOU CAN’T LEAVE BEHIND (MAQUETA) */
{
  id: 'allthatyoucantleavebehind',
  artist: 'U2',
  title: 'All That You Can’t Leave Behind',
  year: 2000,
  released: '30 de octubre de 2000',
  genre: 'Pop rock',
  length: '49 min',
  issue: '',
  navLabel: 'All That You Can’t Leave Behind',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'All That You Can\'t Leave Behind, décimo disco de U2, salió el 30 de octubre de 2000 por Island Records en el mundo y por Interscope en Estados Unidos. Tras experimentar en los noventa con rock alternativo y música de baile, y con el recibimiento mixto de Pop, la banda volvió a un sonido más cercano al de sus primeros discos. Se reunió con Brian Eno y Daniel Lanois, que ya habían producido juntos tres de sus álbumes. El título de trabajo era U2000.',
    'Recibió críticas mayormente positivas, fue número uno en 32 países y vendió más de 12 millones de copias. "Beautiful Day", "Walk On", "Elevation" y "Stuck in a Moment You Can\'t Get Out Of" fueron sencillos exitosos. El disco y sus canciones ganaron siete premios Grammy, y es el único álbum con más de un tema ganador del Grammy a Grabación del Año: "Beautiful Day" en 2001 y "Walk On" en 2002. Se reeditó en 2020 por su 20 aniversario.'
  ],
  tracks: [
    { side: null, items: [
      ['Beautiful Day', ''],
      ['Stuck in a Moment You Can\'t Get Out Of', ''],
      ['Elevation', ''],
      ['Walk On', ''],
      ['Kite', ''],
      ['In a Little While', ''],
      ['Wild Honey', ''],
      ['Peace on Earth', ''],
      ['When I Look at the World', ''],
      ['New York', ''],
      ['Grace', '']
    ]}
  ],
  picks: [
    ['Beautiful Day', 'Ganó el Grammy a Grabación del Año en 2001.'],
    ['Walk On', 'Ganó el Grammy a Grabación del Año en 2002.'],
    ['Elevation', 'Otro de los cuatro sencillos exitosos del disco.']
  ],
  cover: 'assets/covers/allthatyoucantleavebehind.jpg'
},

/* ---------- INVINCIBLE (MAQUETA) */
{
  id: 'invincible',
  artist: 'Michael Jackson',
  title: 'Invincible',
  year: 2001,
  released: '30 de octubre de 2001',
  genre: 'R&B &middot; Pop &middot; Soul',
  length: '77 min',
  issue: '',
  navLabel: 'Invincible',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Décimo y último disco de estudio de Jackson, y el último de material original que publicó antes de morir en 2009. Empezó a grabarlo en octubre de 1997 y lo terminó ocho semanas antes del lanzamiento, con «You Are My Life». Participaron diez productores y más de cien músicos, entre ellos Rodney Jerkins, Teddy Riley y Babyface. Con costos cercanos a 30 millones de dólares, Wikipedia lo señala como el álbum más caro jamás hecho.',
    'Debutó en el primer puesto del Billboard 200 con 363.000 copias en la primera semana y también llegó al primero en otros 13 países. «You Rock My World», el sencillo principal, alcanzó el décimo puesto del Hot 100. La crítica inicial fue de regular a negativa, aunque reseñas posteriores lo valoran mejor. En 2002 Jackson criticó a Tommy Mottola, de Sony Music, tras el fin de la promoción, y se negó a salir de gira. Tiene doble platino en Estados Unidos.'
  ],
  tracks: [
    { side: null, items: [
      ['Unbreakable', ''],
      ['Heartbreaker', ''],
      ['Invincible', ''],
      ['Break of Dawn', ''],
      ['Heaven Can Wait', ''],
      ['You Rock My World', ''],
      ['Butterflies', ''],
      ['Speechless', ''],
      ['2000 Watts', ''],
      ['You Are My Life', ''],
      ['Privacy', ''],
      ['Don\'t Walk Away', ''],
      ['Cry', ''],
      ['The Lost Children', ''],
      ['Whatever Happens', ''],
      ['Threatened', '']
    ]}
  ],
  picks: [
    ['You Rock My World', 'Sencillo principal, el último gran éxito de Jackson en su carrera.'],
    ['Cry', 'Segundo sencillo del disco.'],
    ['Speechless', 'Lanzada como sencillo promocional.']
  ],
  cover: 'assets/covers/invincible.jpg'
},

/* ---------- HEATHEN CHEMISTRY (MAQUETA) */
{
  id: 'heathenchemistry',
  artist: 'Oasis',
  title: 'Heathen Chemistry',
  year: 2002,
  released: '1 de julio de 2002',
  genre: 'Rock alternativo &middot; pop rock',
  length: '77 min',
  issue: '',
  navLabel: 'Heathen Chemistry',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Heathen Chemistry es el quinto álbum de Oasis, editado por Big Brother Recordings. Se grabó entre 2001 y comienzos de 2002 en Wheeler End Studios y Olympic Studios, en Londres, y es el primero con el guitarrista Gem Archer y el bajista Andy Bell. También es el primero en que otros integrantes además de Noel Gallagher aportan canciones: Liam escribió tres, y Bell y Archer una cada uno. Noel contó que se enfadó porque Liam tardaba en grabar sus voces.',
    'El disco dejó atrás el sonido psicodélico del anterior y volvió a un rock más directo, parecido al de los dos primeros trabajos. Recibió críticas mixtas, pero llegó al primer lugar en el Reino Unido y al top diez de una docena de países. Sus cuatro sencillos entraron al top cinco británico, y The Hindu Times fue número uno. La BPI lo certificó con cuatro platinos y medio, por 1,2 millones de unidades. Fue el último con Alan White.'
  ],
  tracks: [
    { side: null, items: [
      ['The Hindu Times', ''],
      ['Force of Nature', ''],
      ['Hung in a Bad Place', ''],
      ['Stop Crying Your Heart Out', ''],
      ['Songbird', ''],
      ['Little by Little', ''],
      ['A Quick Peep', ''],
      ['(Probably) All in the Mind', ''],
      ['She Is Love', ''],
      ['Born on a Different Cloud', ''],
      ['Better Man', ''],
      ['The Cage', '']
    ]}
  ],
  picks: [
    ['The Hindu Times', 'Primer sencillo y número uno en el Reino Unido.'],
    ['Stop Crying Your Heart Out', 'Uno de los cuatro sencillos del disco, todos en el top cinco británico.'],
    ['Songbird', 'Primer sencillo de Oasis escrito por Liam Gallagher.']
  ],
  cover: 'assets/covers/heathenchemistry.jpg'
},

/* ---------- SIEMPRE ES HOY (MAQUETA) */
{
  id: 'siempreeshoy',
  artist: 'Gustavo Cerati',
  title: 'Siempre es hoy',
  year: 2002,
  released: '26 de noviembre de 2002',
  genre: 'Dance alternativo &middot; Trip-hop &middot; Pop rock &middot; Rock alternativo',
  length: '71 min',
  issue: '',
  navLabel: 'Siempre es hoy',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Siempre es hoy salió el 26 de noviembre de 2002 y es el tercer disco solista de Cerati. Se grabó entre abril de 2001 y septiembre de 2002 en estudios de Buenos Aires, con Cerati como productor. Nació como un álbum doble, pero la crisis económica argentina lo redujo a un solo CD. De unas 40 canciones, eligió 17, y el resultado supera los 70 minutos.',
    'Sigue la línea electrónica de Bocanada, con más peso del ritmo y de los scratches de Javier Zuker. Charly García tocó piano y Rhodes en Vivo y Sudestada. La crítica se dividió, en parte por la extensión. Fue nominado a un Grammy en la categoría de mejor álbum latino de rock alternativo y consiguió disco de oro en Argentina por 20 mil copias. En 2003 salió Reversiones: Siempre es hoy, con remezclas.'
  ],
  tracks: [
    { side: null, items: [
      ['Cosas imposibles', ''],
      ['No te creo', ''],
      ['Artefacto', ''],
      ['Nací para esto', ''],
      ['Amo dejarte así', ''],
      ['Tu cicatriz en mí', ''],
      ['Señales luminosas', ''],
      ['Karaoke', ''],
      ['Sulky', ''],
      ['Casa', ''],
      ['Camuflaje', ''],
      ['Altar', ''],
      ['Torre de marfil', ''],
      ['Fantasma', ''],
      ['Vivo', ''],
      ['Sudestada', ''],
      ['Especie', '']
    ]}
  ],
  picks: [
    ['Cosas imposibles', 'Primer sencillo, de octubre de 2002, con video.'],
    ['Karaoke', 'Segundo corte, que usa un sample de La carta de Violeta Parra.'],
    ['Vivo', 'Tema con Charly García en piano y un sample de Dazed and Confused de Led Zeppelin.']
  ],
  cover: 'assets/covers/siempreeshoy.jpg'
},

/* ---------- TESTIFY (MAQUETA) */
{
  id: 'testify',
  artist: 'Phil Collins',
  title: 'Testify',
  year: 2002,
  released: '11 de noviembre de 2002',
  genre: 'Pop rock',
  length: '57 min',
  issue: '',
  navLabel: 'Testify',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Testify es el séptimo disco de estudio de Phil Collins. Lo trabajó durante dos años en su casa de Suiza y lo grabó en Francia y Los Ángeles, desde demos hechas en su dormitorio. Las terminó con ayuda de los productores Rob Cavallo y James Sanger, el ingeniero Allen Sides y los músicos Tim Pierce y Paul Bushnell. Tras un disco sin cajas de ritmos, volvió a usarlas y trabajó mucho con computadoras. Varias canciones se inspiraron en su esposa Orianne.',
    'Salió el 11 de noviembre de 2002. Debutó en el puesto 30 de Estados Unidos, su máximo allá, y en el 15 del Reino Unido, el único disco solista suyo que no entró al top 5 británico. En Europa continental le fue mejor: fue número dos en Francia, donde obtuvo doble platino. Las críticas fueron de mixtas a negativas, y Metacritic le da 34 puntos. El primer sencillo, "Can\'t Stop Loving You", fue número uno en la lista de adulto contemporáneo de Estados Unidos.'
  ],
  tracks: [
    { side: null, items: [
      ['Wake Up Call', ''],
      ['Come with Me', ''],
      ['Testify', ''],
      ['Don\'t Get Me Started', ''],
      ['Swing Low', ''],
      ['It\'s Not Too Late', ''],
      ['This Love This Heart', ''],
      ['Driving Me Crazy', ''],
      ['The Least You Can Do', ''],
      ['Can\'t Stop Loving You', ''],
      ['Thru My Eyes', ''],
      ['You Touch My Heart', '']
    ]}
  ],
  picks: [
    ['Can\'t Stop Loving You', 'Primer sencillo, número uno en la lista de adulto contemporáneo.'],
    ['Wake Up Call', 'Abre el disco y nació de un garabato musical de 16 compases.'],
    ['Testify', 'Tema titular, que Collins describió como una de sus canciones de amor más directas.']
  ],
  cover: 'assets/covers/testify.jpg'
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

/* ---------- HOW TO DISMANTLE AN ATOMIC BOMB (MAQUETA) */
{
  id: 'howtodismantle',
  artist: 'U2',
  title: 'How to Dismantle an Atomic Bomb',
  year: 2004,
  released: '22 de noviembre de 2004',
  genre: 'Rock',
  length: '49 min',
  issue: '',
  navLabel: 'How to Dismantle an Atomic Bomb',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'How to Dismantle an Atomic Bomb, undécimo disco de U2, salió el 22 de noviembre de 2004 en el Reino Unido por Island y un día después en Estados Unidos por Interscope. Buscando un sonido más contundente, empezaron a grabar en febrero de 2003 con Chris Thomas. Tras nueve meses había material para un álbum, pero no quedaron conformes, y en enero de 2004 llamaron a Steve Lillywhite, que con su asistente Jacknife Lee pasó seis meses reelaborando canciones.',
    'Bono lo describió como el primer disco de rock de la banda. Recibió críticas generalmente positivas, fue número uno en 34 países y vendió 840.000 copias en su primera semana en Estados Unidos, casi el doble de su mejor marca anterior. El álbum y sus sencillos ganaron los ocho Grammy para los que estaban nominados. Fue el cuarto disco más vendido de 2004, con casi diez millones de copias. En su 20 aniversario tuvo una reedición remasterizada.'
  ],
  tracks: [
    { side: null, items: [
      ['Vertigo', ''],
      ['Miracle Drug', ''],
      ['Sometimes You Can\'t Make It on Your Own', ''],
      ['Love and Peace or Else', ''],
      ['City of Blinding Lights', ''],
      ['All Because of You', ''],
      ['A Man and a Woman', ''],
      ['Crumbs from Your Table', ''],
      ['One Step Closer', ''],
      ['Original of the Species', ''],
      ['Yahweh', '']
    ]}
  ],
  picks: [
    ['Vertigo', 'Sencillo principal del álbum.'],
    ['City of Blinding Lights', 'Uno de los sencillos exitosos del disco.'],
    ['Sometimes You Can\'t Make It on Your Own', 'Sencillo exitoso, tercera pista del álbum.']
  ],
  cover: 'assets/covers/howtodismantle.jpg'
},

/* ---------- EVERYBODY LOVES A HAPPY ENDING (MAQUETA) */
{
  id: 'everybodylovesahappyending',
  artist: 'Tears for Fears',
  title: 'Everybody Loves a Happy Ending',
  year: 2004,
  released: '7 de marzo de 2005',
  genre: 'Pop rock &middot; Art pop',
  length: '55 min',
  issue: '',
  navLabel: 'Everybody Loves a Happy Ending',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Everybody Loves a Happy Ending es el sexto disco de Tears for Fears y marca el regreso de Curt Smith tras su reconciliación con Roland Orzabal. El trabajo empezó en el año 2000 y se grabó entre 2001 y 2004. Lo produjeron la banda y Charlton Pettus, que además tocó teclados y guitarras. Iba a salir por Arista, pero el sello cambió de directivos y Orzabal y Smith, dueños del copyright, lo licenciaron a sellos independientes en distintos países.',
    'Salió el 14 de septiembre de 2004 en Estados Unidos por New Door y el 7 de marzo de 2005 en el Reino Unido y Europa. Tuvo un desempeño modesto en las listas comparado con sus discos anteriores y, según SoundScan, vendió 99.000 copias en Estados Unidos hasta enero de 2008. En Metacritic tiene 65 puntos sobre 12 reseñas. Después, la banda se dedicó sobre todo a girar, y pasaron casi dieciocho años hasta su siguiente disco.'
  ],
  tracks: [
    { side: null, items: [
      ['Everybody Loves a Happy Ending', ''],
      ['Closest Thing to Heaven', ''],
      ['Call Me Mellow', ''],
      ['Size of Sorrow', ''],
      ['Who Killed Tangerine?', ''],
      ['Quiet Ones', ''],
      ['Who You Are', ''],
      ['The Devil', ''],
      ['Secret World', ''],
      ['Killing with Kindness', ''],
      ['Ladybird', ''],
      ['Last Days on Earth', '']
    ]}
  ],
  picks: [
    ['Closest Thing to Heaven', 'Primer sencillo del disco.'],
    ['Everybody Loves a Happy Ending', 'Tema titular, que abre el disco y salió como sencillo junto a "Call Me Mellow".'],
    ['Size of Sorrow', 'Una de las dos canciones con Curt Smith como voz principal.']
  ],
  cover: 'assets/covers/everybodylovesahappyending.jpg'
},

/* ---------- DON’T BELIEVE THE TRUTH (MAQUETA) */
{
  id: 'dontbelievethetruth',
  artist: 'Oasis',
  title: 'Don’t Believe the Truth',
  year: 2005,
  released: '30 de mayo de 2005',
  genre: 'Rock',
  length: '43 min',
  issue: '',
  navLabel: 'Don’t Believe the Truth',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Don\'t Believe the Truth es el sexto álbum de Oasis y salió en mayo de 2005. La grabación se alargó: las primeras sesiones, con Death in Vegas como productores, empezaron en diciembre de 2003 en Sawmills, en Cornualles, pero la banda no quedó satisfecha. Noel Gallagher llamó entonces a Dave Sardy, que acababa de producir el debut de Jet, y le recordó una técnica suya de componer, la de dar más peso a los estribillos que a las estrofas.',
    'Fue el primer disco con el baterista Zak Starkey, tras la salida de Alan White, y repartió las tareas entre todos los miembros: en algunas canciones Andy Bell toca guitarra, y Gem Archer o Noel ponen el bajo. Debutó en el primer lugar de la lista británica y llegó al puesto 12 del Billboard 200. Varias críticas lo vieron como lo mejor de Oasis en una década, y Wikipedia cita siete millones de copias vendidas.'
  ],
  tracks: [
    { side: null, items: [
      ['Turn Up the Sun', ''],
      ['Mucky Fingers', ''],
      ['Lyla', ''],
      ['Love Like a Bomb', ''],
      ['The Importance of Being Idle', ''],
      ['The Meaning of Soul', ''],
      ['Guess God Thinks I\'m Abel', ''],
      ['Part of the Queue', ''],
      ['Keep the Dream Alive', ''],
      ['A Bell Will Ring', ''],
      ['Let There Be Love', '']
    ]}
  ],
  picks: [
    ['Lyla', 'Primer sencillo del álbum, publicado en mayo de 2005.'],
    ['The Importance of Being Idle', 'Segundo sencillo del álbum, publicado en agosto de 2005.'],
    ['Let There Be Love', 'Cierra el disco y salió como tercer sencillo.']
  ],
  cover: 'assets/covers/dontbelievethetruth.jpg'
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

/* ---------- AHÍ VAMOS (MAQUETA) */
{
  id: 'ahivamos',
  artist: 'Gustavo Cerati',
  title: 'Ahí vamos',
  year: 2006,
  released: '4 de abril de 2006',
  genre: 'Rock alternativo &middot; Hard rock &middot; Pop rock',
  length: '56 min',
  issue: '',
  navLabel: 'Ahí vamos',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Ahí vamos es el cuarto disco solista de Cerati y salió el 4 de abril de 2006, a la vez en Argentina y México. Lo grabó en octubre de 2005 en el Estudio Unísono de Buenos Aires y se masterizó en Nueva York. Cerati lo produjo junto a Tweety González. Con él volvió a un sonido más rockero y directo, cercano al de Canción animal y Dynamo, de Soda Stereo.',
    'En Argentina alcanzó disco de platino antes de salir, por los pedidos anticipados, y en México llegó a disco de oro. Crimen, su primer sencillo, ganó el Grammy Latino a mejor canción de rock. En los mismos premios de 2006 el disco ganó el de mejor álbum de rock solista. La gira pasó por Latinoamérica, España y Estados Unidos, y Cerati tocó por primera vez en Londres.'
  ],
  tracks: [
    { side: null, items: [
      ['Al fin sucede', ''],
      ['La excepción', ''],
      ['Uno entre 1000', ''],
      ['Caravana', ''],
      ['Adiós', ''],
      ['Me quedo aquí', ''],
      ['Lago en el cielo', ''],
      ['Dios nos libre', ''],
      ['Otra piel', ''],
      ['Médium', ''],
      ['Bomba de tiempo', ''],
      ['Crimen', ''],
      ['Jugo de luna', '']
    ]}
  ],
  picks: [
    ['Crimen', 'Primer sencillo, popular en Latinoamérica y España, ganó el Grammy Latino a mejor canción de rock.'],
    ['La excepción', 'Segundo sencillo, lanzado en el segundo semestre de 2006.'],
    ['Adiós', 'Tercer sencillo, escrito junto a su hijo Benito Cerati.']
  ],
  cover: 'assets/covers/ahivamos.jpg'
},

/* ---------- DIG OUT YOUR SOUL (MAQUETA) */
{
  id: 'digoutyoursoul',
  artist: 'Oasis',
  title: 'Dig Out Your Soul',
  year: 2008,
  released: '6 de octubre de 2008',
  genre: 'Rock alternativo &middot; rock psicodélico &middot; hard rock',
  length: '46 min',
  issue: '',
  navLabel: 'Dig Out Your Soul',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Dig Out Your Soul es el séptimo álbum de Oasis. Se grabó entre agosto y diciembre de 2007 en Abbey Road, en Londres, con Dave Sardy otra vez como productor, y se mezcló en The Village Recorder, en Los Ángeles. Noel Gallagher escribió la mayoría de las canciones, tres son de Liam y hay una de Gem Archer y otra de Andy Bell. Zak Starkey pasó a ser miembro oficial durante las sesiones, y la portada la hizo el artista Julian House.',
    'El primer sencillo, The Shock of the Lightning, salió el 29 de septiembre de 2008, poco antes del disco, que además tuvo una caja limitada con un disco extra, un DVD, cuatro vinilos y un libro. Las críticas elogiaron su sonido más duro y psicodélico, y fue un éxito comercial. La gira posterior duró dieciocho meses y se cortó en agosto de 2009, cuando los hermanos discutieron en París y Noel anunció que dejaba la banda.'
  ],
  tracks: [
    { side: null, items: [
      ['Bag It Up', ''],
      ['The Turning', ''],
      ['Waiting for the Rapture', ''],
      ['The Shock of the Lightning', ''],
      ['I\'m Outta Time', ''],
      ['(Get Off Your) High Horse Lady', ''],
      ['Falling Down', ''],
      ['To Be Where There\'s Life', ''],
      ['Ain\'t Got Nothin\'', ''],
      ['The Nature of Reality', ''],
      ['Soldier On', '']
    ]}
  ],
  picks: [
    ['The Shock of the Lightning', 'Primer sencillo, publicado en septiembre de 2008.'],
    ['I\'m Outta Time', 'Segundo sencillo, lanzado el 1 de diciembre de 2008.'],
    ['Falling Down', 'Tercer sencillo del álbum.']
  ],
  cover: 'assets/covers/digoutyoursoul.jpg'
},

/* ---------- FUERZA NATURAL (MAQUETA) */
{
  id: 'fuerzanatural',
  artist: 'Gustavo Cerati',
  title: 'Fuerza natural',
  year: 2009,
  released: '1 de septiembre de 2009',
  genre: 'Rock alternativo &middot; Art rock &middot; Folk rock &middot; Indie rock &middot; Folklore &middot; Country alternativo &middot; Blues rock &middot; Pop rock',
  length: '56 min',
  issue: '',
  navLabel: 'Fuerza natural',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Fuerza natural salió el 1 de septiembre de 2009 y es el quinto y último disco de estudio de Cerati como solista. Se grabó entre noviembre de 2008 y agosto de 2009 en el Estudio Unísono de Buenos Aires y en estudios de Nueva York. Lo produjo Cerati con Héctor Castillo como coproductor. Escribió gran parte de las letras en una chacra de José Ignacio, Uruguay, y lo pensó como un disco de ruta y de campo.',
    'El sonido deja de lado los riffs de Ahí vamos y apuesta por guitarras acústicas, mandolinas y toques de folk e indie rock. Los sencillos fueron Déjà vu, Rapto y Magia. En Argentina pasó de oro a platino. En los Premios Gardel 2010 ganó las siete categorías en que estaba nominado, incluido Álbum del Año, y en los Grammy Latinos de 2010 se llevó tres premios. Fue lo último que publicó antes de su accidente cerebrovascular.'
  ],
  tracks: [
    { side: null, items: [
      ['Fuerza natural', ''],
      ['Déjà vu', ''],
      ['Magia', ''],
      ['Amor sin rodeos', ''],
      ['Tracción a sangre', ''],
      ['Desastre', ''],
      ['Rapto', ''],
      ['Cactus', ''],
      ['Naturaleza muerta', ''],
      ['Dominó', ''],
      ['Sal', ''],
      ['Convoy', ''],
      ['He visto a Lucy', ''],
      ['# - Numeral', '']
    ]}
  ],
  picks: [
    ['Déjà vu', 'Primer corte, ganó Canción del Año en los Premios Gardel 2010.'],
    ['Rapto', 'Segundo sencillo, lanzado en noviembre de 2009.'],
    ['Magia', 'Tercer corte de difusión, de abril de 2010.']
  ],
  cover: 'assets/covers/fuerzanatural.jpg'
},

/* ---------- NO LINE ON THE HORIZON (MAQUETA) */
{
  id: 'nolinehorizon',
  artist: 'U2',
  title: 'No Line on the Horizon',
  year: 2009,
  released: '27 de febrero de 2009',
  genre: 'Rock',
  length: '54 min',
  issue: '',
  navLabel: 'No Line on the Horizon',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'No Line on the Horizon, duodécimo disco de U2, salió el 27 de febrero de 2009 en Irlanda (el 2 de marzo en el Reino Unido y el 3 en Norteamérica). Fue su primer álbum desde How to Dismantle an Atomic Bomb, el intervalo más largo entre discos de su carrera hasta entonces. En 2006 trabajaron con Rick Rubin, pero dejaron casi todo ese material de lado. En mayo de 2007 empezaron nuevas sesiones con Brian Eno y Daniel Lanois en Fez, Marruecos.',
    'Pasaron dos semanas grabando en un riad, con la idea de escribir "himnos del futuro". Bono, cansado de escribir en primera persona, redactó las letras desde la perspectiva de distintos personajes. La grabación siguió hasta diciembre de 2008, con entre 50 y 60 canciones compuestas. Tuvo críticas generalmente favorables y debutó número uno en 30 países, pero vendió unos cinco millones de copias, menos de lo esperado, y la banda lo reconoció. La gira U2 360° recaudó más de 736 millones de dólares.'
  ],
  tracks: [
    { side: null, items: [
      ['No Line on the Horizon', ''],
      ['Magnificent', ''],
      ['Moment of Surrender', ''],
      ['Unknown Caller', ''],
      ['I\'ll Go Crazy If I Don\'t Go Crazy Tonight', ''],
      ['Get On Your Boots', ''],
      ['Stand Up Comedy', ''],
      ['Fez – Being Born', ''],
      ['White as Snow', ''],
      ['Breathe', ''],
      ['Cedars of Lebanon', '']
    ]}
  ],
  picks: [
    ['Get On Your Boots', 'Primer sencillo del álbum.'],
    ['Magnificent', 'Segunda pista del disco y uno de sus tres sencillos.'],
    ['I\'ll Go Crazy If I Don\'t Go Crazy Tonight', 'Otro de los tres sencillos del álbum.']
  ],
  cover: 'assets/covers/nolinehorizon.jpg'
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

/* ---------- GOING BACK (MAQUETA) */
{
  id: 'goingback',
  artist: 'Phil Collins',
  title: 'Going Back',
  year: 2010,
  released: '13 de septiembre de 2010',
  genre: 'Pop &middot; Soul &middot; R&B &middot; Motown &middot; Rock',
  length: '57 min',
  issue: '',
  navLabel: 'Going Back',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Going Back reúne versiones de canciones de Motown y soul de los años sesenta. Collins quiso recrear el sonido de los originales, no reinterpretarlos, y lo presentó como su último disco. Una lesión en las vértebras del cuello, tras la gira de Genesis de 2007, le quitó movilidad en las manos, y para grabar la batería tuvo que atarse la mano izquierda a la baqueta. Hizo demos en su estudio de Ginebra y lo coprodujo con el ingeniero suizo Yvan Bing.',
    'Participaron tres músicos de los Funk Brothers, Bob Babbitt, Eddie Willis y Ray Monette, que habían tocado en grabaciones de Motown. Salió el 13 de septiembre de 2010 por Atlantic y fue número uno en el Reino Unido, su primer disco de estudio en lograrlo desde Both Sides (1993). Estuvo entre los cinco primeros de 16 países. La edición estándar trae 18 temas, y hubo otra limitada con 25. Collins dijo que sería su despedida, pero retomó su carrera en 2015.'
  ],
  tracks: [
    { side: null, items: [
      ['Girl (Why You Wanna Make Me Blue)', ''],
      ['(Love Is Like a) Heatwave', ''],
      ['Uptight (Everything\'s Alright)', ''],
      ['Some of Your Lovin\'', ''],
      ['In My Lonely Room', ''],
      ['Take Me in Your Arms (Rock Me for a Little While)', ''],
      ['Blame It on the Sun', ''],
      ['Papa Was a Rolling Stone', ''],
      ['Never Dreamed You\'d Leave in Summer', ''],
      ['Standing in the Shadows of Love', ''],
      ['Do I Love You', ''],
      ['Jimmy Mack', ''],
      ['Something About You', ''],
      ['Love Is Here and Now You\'re Gone', ''],
      ['Loving You Is Sweeter Than Ever', ''],
      ['Going to a Go-Go', ''],
      ['Talkin\' About My Baby', ''],
      ['Going Back', '']
    ]}
  ],
  picks: [
    ['(Love Is Like a) Heatwave', 'Primer sencillo, con tres músicos de los Funk Brothers en la grabación.'],
    ['Going Back', 'Tema titular, segundo sencillo y cierre de la edición estándar.'],
    ['Jimmy Mack', 'Dos de los hijos menores de Collins marcan el ritmo con los pies en la grabacion.']
  ],
  cover: 'assets/covers/goingback.jpg'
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

/* ---------- XSCAPE (MAQUETA) */
{
  id: 'xscape',
  artist: 'Michael Jackson',
  title: 'Xscape',
  year: 2014,
  released: '9 de mayo de 2014',
  genre: 'Pop &middot; Funk &middot; R&B',
  length: '34 min',
  issue: '',
  navLabel: 'Xscape',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Álbum póstumo de Jackson, publicado por Epic, MJJ Music y Sony cuatro años después de «Michael» (2010). L.A. Reid, presidente de Epic, fue productor ejecutivo y encargó a Timbaland liderar un equipo (con J-Roc, Rodney Jerkins, Stargate y John McClain) para modernizar ocho temas inéditos. La edición estándar trae esas ocho versiones; la deluxe agrega las originales, una remezcla y dos videos.',
    '«Love Never Felt So Good», con una versión nueva junto a Justin Timberlake, llegó al noveno puesto del Hot 100 y fue el primer Top 10 póstumo de Jackson. El disco debutó segundo en el Billboard 200 y primero en el Reino Unido, su décimo número uno allí. La RIAA lo certificó oro a fines de 2014. Las reseñas fueron en general positivas.'
  ],
  tracks: [
    { side: null, items: [
      ['Love Never Felt So Good', ''],
      ['Chicago', ''],
      ['Loving You', ''],
      ['A Place with No Name', ''],
      ['Slave to the Rhythm', ''],
      ['Do You Know Where Your Children Are', ''],
      ['Blue Gangsta', ''],
      ['Xscape', '']
    ]}
  ],
  picks: [
    ['Love Never Felt So Good', 'Sencillo principal, con una versión nueva junto a Justin Timberlake.'],
    ['A Place with No Name', 'Segundo sencillo, publicado más tarde en 2014.'],
    ['Slave to the Rhythm', 'Un fragmento se usó en una campaña de Sony Mobile y un holograma lo interpretó en los Billboard Music Awards.']
  ],
  cover: 'assets/covers/xscape.jpg'
},

/* ---------- SONGS OF INNOCENCE (MAQUETA) */
{
  id: 'songsofinnocence',
  artist: 'U2',
  title: 'Songs of Innocence',
  year: 2014,
  released: '9 de septiembre de 2014',
  genre: 'Rock',
  length: '48 min',
  issue: '',
  navLabel: 'Songs of Innocence',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Songs of Innocence, decimotercer disco de U2, se anunció el 9 de septiembre de 2014 en un evento de Apple y ese mismo día se entregó gratis a todos los clientes de iTunes Store. Lo produjo Danger Mouse, con Paul Epworth, Ryan Tedder, Declan Gaffney y Flood en producción adicional. Fue exclusivo de iTunes y Beats Music hasta el 13 de octubre, cuando llegó a las tiendas. Repasa su juventud en la Irlanda de los setenta y homenajea a los Ramones y The Clash.',
    'Recibió reseñas mixtas y críticas por la forma de distribución: se añadió automáticamente a las cuentas de iTunes y provocó descargas no solicitadas en muchos dispositivos. Unos 81 millones de usuarios lo escucharon durante el primer mes, y 26 millones lo descargaron completo. Al salir a las tiendas vendió 101.000 copias en Norteamérica. Tuvo una nominación al Grammy a Mejor Álbum de Rock. Bono sufrió un grave accidente en bicicleta durante la promoción, y después vino la gira Innocence + Experience.'
  ],
  tracks: [
    { side: null, items: [
      ['The Miracle (of Joey Ramone)', ''],
      ['Every Breaking Wave', ''],
      ['California (There Is No End to Love)', ''],
      ['Song for Someone', ''],
      ['Iris (Hold Me Close)', ''],
      ['Volcano', ''],
      ['Raised by Wolves', ''],
      ['Cedarwood Road', ''],
      ['Sleep Like a Baby Tonight', ''],
      ['This Is Where You Can Reach Me Now', ''],
      ['The Troubles', '']
    ]}
  ],
  picks: [
    ['The Miracle (of Joey Ramone)', 'Sencillo principal del disco, usado en una campaña publicitaria de Apple.'],
    ['Every Breaking Wave', 'Segundo sencillo del álbum.'],
    ['Song for Someone', 'Tercer sencillo del álbum.']
  ],
  cover: 'assets/covers/songsofinnocence.jpg'
},

/* ---------- SONGS OF EXPERIENCE (MAQUETA) */
{
  id: 'songsofexperience',
  artist: 'U2',
  title: 'Songs of Experience',
  year: 2017,
  released: '1 de diciembre de 2017',
  genre: 'Pop rock',
  length: '51 min',
  issue: '',
  navLabel: 'Songs of Experience',
  oculto: true,
  photo: '',
  photoCaption: '',
  resena: [
    'Songs of Experience, decimocuarto disco de U2, salió el 1 de diciembre de 2017 y se pensó como complemento de Songs of Innocence. Si aquel volvía a la adolescencia en Irlanda, este reúne cartas de Bono a personas y lugares cercanos. Entre los invitados están Haim, Kendrick Lamar y Lady Gaga. Lo produjeron Jacknife Lee y Ryan Tedder, entre otros.',
    'Empezó a gestarse mientras Bono se recuperaba de su accidente en bicicleta de 2014, y se trabajó en serio durante la gira de 2015. La banda lo planeaba para fines de 2016, pero tras el Brexit y la elección estadounidense lo detuvo para replantear el tono. Bono reescribió letras tras su cirugía a corazón abierto. Con críticas mixtas, debutó número uno en Estados Unidos, en parte por venderse junto con las entradas de la gira. Vendió 1,3 millones de copias en 2017.'
  ],
  tracks: [
    { side: null, items: [
      ['Love Is All We Have Left', ''],
      ['Lights of Home', ''],
      ['You\'re the Best Thing About Me', ''],
      ['Get Out of Your Own Way', ''],
      ['American Soul', ''],
      ['Summer of Love', ''],
      ['Red Flag Day', ''],
      ['The Showman (Little More Better)', ''],
      ['The Little Things That Give You Away', ''],
      ['Landlady', ''],
      ['The Blackout', ''],
      ['Love Is Bigger Than Anything in Its Way', ''],
      ['13 (There Is a Light)', '']
    ]}
  ],
  picks: [
    ['You\'re the Best Thing About Me', 'Sencillo principal del álbum.'],
    ['Get Out of Your Own Way', 'Segundo sencillo, estrenado en plataformas antes del disco.'],
    ['Love Is Bigger Than Anything in Its Way', 'Tercer sencillo del álbum.']
  ],
  cover: 'assets/covers/songsofexperience.jpg'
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
