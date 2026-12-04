import {
  Archive,
  ArrowLeftRight,
  BarChart3,
  BookOpenCheck,
  Bot,
  Brain,
  BriefcaseBusiness,
  Bug,
  Building2,
  CalendarClock,
  Cloud,
  CloudCog,
  Coins,
  Container,
  CreditCard,
  DatabaseBackup,
  FileCheck,
  FileSearch,
  FileText,
  FlaskConical,
  GraduationCap,
  HardDrive,
  HeartPulse,
  Landmark,
  LandPlot,
  Languages,
  LineChart,
  ListChecks,
  LockKeyhole,
  Mail,
  Map,
  MapPinned,
  MessagesSquare,
  Pill,
  Plane,
  Receipt,
  Scale,
  ScanEye,
  ScanSearch,
  ScrollText,
  Server,
  ShieldCheck,
  Sprout,
  Stethoscope,
  Truck,
  UserRoundCheck,
  Users,
  Video,
  WifiOff,
  type LucideIcon,
} from "lucide-react"

export type Feature = {
  title: string
  text: string
  icon: LucideIcon
}

export type SolutionSlug =
  | "drones-agricoles"
  | "gestion-scolaire"
  | "gestion-hospitaliere"
  | "intelligence-artificielle"
  | "cloud-souverain"
  | "gestion-domaniale"
  | "gestion-douaniere"

// Stock photos from Unsplash (free commercial use, https://unsplash.com/license),
// illustrating each sector: they do not show SoluTech TD's own projects.
// Each comment gives the source page: unsplash.com/photos/<id>.
export type Photo = { src: string; alt: string }

export type Solution = {
  slug: SolutionSlug
  name: string
  sector: string
  icon: LucideIcon
  headline: string
  summary: string
  intro: string
  /** Cards and the top of the solution page. */
  cover: Photo
  /** Home page tabs and the "En pratique" section of the solution page. */
  scene: Photo
  challenge: string
  approach: string
  features: Feature[]
  tracks?: { title: string; lead: string; features: Feature[] }[]
  advantages: string[]
  impacts: string[]
  audiences: string[]
  highlights: [string, string, string]
}

export const solutions: Solution[] = [
  {
    slug: "drones-agricoles",
    name: "Drones agricoles",
    sector: "Agriculture",
    icon: Plane,
    headline: "Suivre et traiter les cultures depuis le ciel",
    summary:
      "Nos drones traitent et surveillent les cultures, parcelle par parcelle.",
    intro:
      "Nous fournissons, déployons et opérons des drones agricoles adaptés aux conditions du Sahel, avec des pilotes formés et une plateforme de suivi des missions.",
    cover: {
      // nMDwrS1NsIE, DRONE EFT
      src: "/images/solutions/drones-agricoles-cover.jpg",
      alt: "Un drone agricole pulvérise un champ cultivé en rangs",
    },
    scene: {
      // oosrKe_BcbQ, Michel Isamuna (fleuve Niger)
      src: "/images/solutions/drones-agricoles-scene.jpg",
      alt: "Vue aérienne de cultures irriguées le long d'un fleuve, dans le Sahel",
    },
    challenge:
      "L'agriculture et l'élevage font vivre la majorité de la population tchadienne. Pourtant, les campagnes agricoles restent exposées aux pluies irrégulières, aux ravageurs et aux criquets, avec des parcelles difficiles d'accès et peu de données fiables pour décider. Les traitements manuels sont lents, coûteux et exposent les agriculteurs aux produits phytosanitaires.",
    approach:
      "SoluTech TD accompagne les projets agricoles de bout en bout : diagnostic des parcelles, planification des vols, traitements, analyse des images et rapports d'intervention. Le matériel, les pilotes et la maintenance sont assurés localement.",
    features: [
      {
        title: "Pulvérisation de précision",
        text: "Épandage ciblé d'engrais et de produits de traitement, au bon endroit et à la bonne dose.",
        icon: Sprout,
      },
      {
        title: "Cartographie des parcelles",
        text: "Orthophotos haute résolution et modèles de terrain pour délimiter les parcelles et planifier l'irrigation.",
        icon: Map,
      },
      {
        title: "Santé des cultures",
        text: "Imagerie multispectrale (NDVI) pour repérer le stress hydrique, les maladies et les carences avant qu'ils ne se voient.",
        icon: ScanEye,
      },
      {
        title: "Surveillance des ravageurs",
        text: "Repérage rapide des foyers de ravageurs, dont les criquets, pour intervenir plus tôt et sur une zone plus réduite.",
        icon: Bug,
      },
      {
        title: "Suivi des missions",
        text: "Tableau de bord des vols, des surfaces traitées et des rapports, consultable par le ministère ou le bailleur.",
        icon: BarChart3,
      },
      {
        title: "Formation des équipes",
        text: "Formation de techniciens et de coopératives au pilotage et à l'entretien, pour que les compétences restent au Tchad.",
        icon: Users,
      },
    ],
    advantages: [
      "Une offre clé en main : drones, pilotes formés, pièces détachées et maintenance locale.",
      "Des interventions adaptées aux grandes cultures du pays : sorgho, mil, riz, coton, arachide.",
      "Des cartes et des données de vol qui appartiennent au client et restent hébergées au Tchad.",
      "Des rapports clairs, utilisables pour le suivi des projets et la redevabilité envers les bailleurs.",
    ],
    impacts: [
      "Moins d'intrants gaspillés grâce aux traitements ciblés",
      "Des agriculteurs moins exposés aux produits chimiques",
      "Des interventions rapides sur de grandes surfaces",
      "Des données fiables pour piloter les politiques agricoles",
    ],
    audiences: [
      "Ministère de l'Agriculture",
      "Projets de développement rural",
      "ONG et bailleurs de fonds",
      "Coopératives agricoles",
      "Sociétés agro-industrielles",
    ],
    highlights: [
      "Traitements ciblés, à la bonne dose",
      "Imagerie multispectrale pour suivre la santé des cultures",
      "Pilotes formés et maintenance assurée au Tchad",
    ],
  },
  {
    slug: "gestion-scolaire",
    name: "Gestion scolaire nationale",
    sector: "Éducation",
    icon: GraduationCap,
    headline:
      "Une seule plateforme pour toutes les écoles du pays",
    summary:
      "Le ministère suit ses écoles, ses élèves et ses examens au même endroit.",
    intro:
      "De l'école de village jusqu'au ministère, une même plateforme relie établissements, délégations provinciales et administration centrale.",
    cover: {
      // FMk_-rH3zjg, Fatima Yusuf
      src: "/images/solutions/gestion-scolaire-cover.jpg",
      alt: "Trois écolières lisent ensemble un manuel en classe",
    },
    scene: {
      // VC6MGt9ZoBA, Emmanuel Ikwuegbu
      src: "/images/solutions/gestion-scolaire-scene.jpg",
      alt: "Une classe nombreuse pendant un cours de lecture",
    },
    challenge:
      "Des milliers d'établissements répartis dans les 23 provinces, et un pilotage qui repose encore largement sur des registres papier et des remontées tardives. Effectifs, notes, affectations d'enseignants, examens : les données arrivent incomplètes, et trop tard pour éclairer les décisions.",
    approach:
      "Chaque élève et chaque enseignant reçoit un identifiant unique. Les établissements saisissent leurs données, même sans connexion, et les informations remontent automatiquement vers les délégations provinciales et le ministère.",
    features: [
      {
        title: "Identifiant unique élève",
        text: "Inscriptions, transferts et parcours scolaire suivis du primaire au secondaire.",
        icon: UserRoundCheck,
      },
      {
        title: "Notes et bulletins",
        text: "Saisie des évaluations, calcul des moyennes et édition des bulletins en quelques clics.",
        icon: FileText,
      },
      {
        title: "Gestion des enseignants",
        text: "Affectations, carrières, présences et besoins en personnel, établissement par établissement.",
        icon: Users,
      },
      {
        title: "Examens nationaux",
        text: "Inscriptions des candidats, centres d'examen, saisie et publication sécurisée des résultats.",
        icon: BookOpenCheck,
      },
      {
        title: "Statistiques en temps réel",
        text: "Tableaux de bord pour le ministère et les délégations : effectifs, réussite, parité filles-garçons.",
        icon: LineChart,
      },
      {
        title: "Fonctionne hors ligne",
        text: "Saisie sans réseau dans les zones isolées, synchronisation dès que la connexion revient.",
        icon: WifiOff,
      },
      {
        title: "Bilingue français et arabe",
        text: "Interface disponible dans les deux langues officielles du Tchad.",
        icon: Languages,
      },
      {
        title: "Lien avec les familles",
        text: "Messages SMS aux parents pour les absences, les résultats et les informations de l'établissement.",
        icon: MessagesSquare,
      },
    ],
    advantages: [
      "Pensée pour l'échelle nationale, de l'école rurale à l'administration centrale.",
      "Mode hors ligne et faible consommation de données pour les zones mal couvertes.",
      "Données hébergées au Tchad, sous le contrôle du ministère.",
      "Déploiement progressif : un pilote dans une province, puis l'extension nationale.",
      "Formation des chefs d'établissement, des enseignants et des agents des délégations.",
    ],
    impacts: [
      "Des statistiques fiables et à jour pour planifier recrutements et constructions",
      "Des examens mieux sécurisés grâce à des résultats tracés",
      "Moins de charge administrative pour les enseignants et les directeurs",
      "Un meilleur suivi de la scolarisation des filles et des abandons",
    ],
    audiences: [
      "Ministère de l'Éducation nationale",
      "Délégations provinciales",
      "Directions des examens",
      "Établissements publics et privés",
      "Partenaires de l'éducation",
    ],
    highlights: [
      "Un identifiant unique par élève et par enseignant",
      "Statistiques nationales consolidées automatiquement",
      "Saisie hors ligne, en français ou en arabe",
    ],
  },
  {
    slug: "gestion-hospitaliere",
    name: "Gestion hospitalière",
    sector: "Santé",
    icon: HeartPulse,
    headline:
      "Un dossier médical qui suit le patient d'un établissement à l'autre",
    summary:
      "Un seul dossier par patient, relié à la pharmacie et au laboratoire.",
    intro:
      "Un système d'information hospitalier complet et interopérable, déployable dans un établissement ou à l'échelle de tout le pays.",
    cover: {
      // BsboLMESZg8, Ninthgrid
      src: "/images/solutions/gestion-hospitaliere-cover.jpg",
      alt: "Un médecin prend la tension d'un patient en consultation",
    },
    scene: {
      // XzHAcQoxngk, Ninthgrid
      src: "/images/solutions/gestion-hospitaliere-scene.jpg",
      alt: "Un médecin s'entretient avec un patient, un ordinateur portable sur le bureau",
    },
    challenge:
      "Dossiers papier dispersés, examens refaits faute de résultats disponibles, ruptures de médicaments repérées trop tard : l'information de santé est fragmentée entre les services et les établissements. Les soignants perdent du temps, et le ministère manque de données à jour pour décider.",
    approach:
      "Chaque patient dispose d'un dossier médical électronique unique, accessible aux seuls soignants habilités, quel que soit l'établissement. Pharmacie, laboratoire, facturation et statistiques sanitaires sont reliés au même dossier.",
    features: [
      {
        title: "Dossier médical électronique",
        text: "Antécédents, consultations, prescriptions et comptes rendus réunis dans un dossier unique par patient.",
        icon: Stethoscope,
      },
      {
        title: "Admissions et rendez-vous",
        text: "Accueil, orientation, hospitalisation et planification des consultations.",
        icon: CalendarClock,
      },
      {
        title: "Pharmacie et stocks",
        text: "Suivi des médicaments et consommables, alertes de rupture et de péremption.",
        icon: Pill,
      },
      {
        title: "Laboratoire et imagerie",
        text: "Demandes d'examens et résultats versés directement au dossier du patient.",
        icon: FlaskConical,
      },
      {
        title: "Facturation et prise en charge",
        text: "Actes, tarifs, assurances et gratuités appliqués automatiquement.",
        icon: Receipt,
      },
      {
        title: "Surveillance épidémiologique",
        text: "Indicateurs transmis automatiquement au ministère pour repérer plus tôt les épidémies.",
        icon: LineChart,
      },
      {
        title: "Rappels et suivi",
        text: "Rappels de rendez-vous et de traitements par SMS, suivi des maladies chroniques.",
        icon: MessagesSquare,
      },
      {
        title: "Télémédecine",
        text: "Téléconsultation et avis de spécialistes pour les hôpitaux de district.",
        icon: Video,
      },
    ],
    advantages: [
      "Interopérable : standards ouverts (HL7 FHIR) et connecteurs vers les systèmes existants.",
      "Sécurisé : chiffrement, accès par rôle et journal de chaque consultation de dossier.",
      "Des données de santé hébergées au Tchad.",
      "Une interface simple, pensée pour alléger la charge administrative des soignants.",
      "Un mode dégradé qui permet de continuer à travailler pendant une coupure réseau.",
    ],
    impacts: [
      "Moins d'examens répétés et d'erreurs de traitement grâce à une vision complète du patient",
      "Une meilleure continuité des soins, en particulier pour les maladies chroniques",
      "Moins de ruptures de médicaments essentiels",
      "Des données sanitaires fiables pour les décisions du ministère",
    ],
    audiences: [
      "Ministère de la Santé publique",
      "Hôpitaux nationaux et provinciaux",
      "Hôpitaux de district et centres de santé",
      "Cliniques privées",
      "Programmes de santé et partenaires",
    ],
    highlights: [
      "Accès réservé aux soignants habilités",
      "Alertes de rupture de médicaments",
      "Indicateurs transmis automatiquement au ministère",
    ],
  },
  {
    slug: "intelligence-artificielle",
    name: "Intelligence artificielle",
    sector: "IA",
    icon: Brain,
    headline: "L'IA, sans envoyer vos données à l'étranger",
    summary:
      "Des assistants et des modèles d'IA pour l'administration et les entreprises.",
    intro:
      "Des assistants et des modèles d'IA qui travaillent sur vos données sans qu'elles quittent votre périmètre : sur vos serveurs, ou dans notre cloud souverain au Tchad.",
    cover: {
      // K-ZsC7YdJ6Y, Sear Greyson
      src: "/images/solutions/intelligence-artificielle-cover.jpg",
      alt: "Des piles de dossiers papier attachés par des rubans",
    },
    scene: {
      // IgUR1iX0mqM, @disruptxn (NESA by Makers)
      src: "/images/solutions/intelligence-artificielle-scene.jpg",
      alt: "Deux collègues travaillent ensemble devant un écran d'ordinateur",
    },
    challenge:
      "L'intelligence artificielle transforme l'administration et l'économie. Mais les outils grand public envoient les données vers des serveurs à l'étranger, soumis à d'autres lois. Pour un État, y confier des documents sensibles revient à perdre le contrôle de ses informations.",
    approach:
      "Nous concevons des solutions d'IA sur mesure, déployées dans des infrastructures maîtrisées. Les modèles sont choisis pour être auditables, adaptés au français et à l'arabe, et ils ne servent jamais à entraîner des systèmes tiers.",
    features: [
      {
        title: "Hébergement maîtrisé",
        text: "Sur les serveurs de l'administration ou dans notre cloud souverain, sans dépendre d'un service étranger.",
        icon: Server,
      },
      {
        title: "Aucune réutilisation des données",
        text: "Vos documents ne servent jamais à entraîner des modèles tiers.",
        icon: LockKeyhole,
      },
      {
        title: "Traçabilité complète",
        text: "Chiffrement, accès par rôle et journal de chaque requête, consultable lors des audits.",
        icon: ShieldCheck,
      },
      {
        title: "Français et arabe",
        text: "Des modèles ouverts et adaptables aux deux langues officielles du pays.",
        icon: Languages,
      },
    ],
    tracks: [
      {
        title: "IA gouvernementale",
        lead: "Pour les ministères, les agences et les collectivités, dans le respect de la confidentialité des données publiques.",
        features: [
          {
            title: "Assistant administratif souverain",
            text: "Rédaction, synthèse et recherche dans les textes officiels, sans qu'aucune donnée ne sorte du pays.",
            icon: Landmark,
          },
          {
            title: "Numérisation des archives",
            text: "Reconnaissance de documents (OCR) pour transformer les archives papier en données exploitables.",
            icon: Archive,
          },
          {
            title: "Aide à la décision",
            text: "Analyse des données de l'éducation, de la santé ou de l'agriculture, et prévisions pour mieux planifier.",
            icon: LineChart,
          },
          {
            title: "Accueil des usagers",
            text: "Assistants conversationnels qui orientent les citoyens dans leurs démarches administratives.",
            icon: Bot,
          },
        ],
      },
      {
        title: "IA pour les entreprises",
        lead: "Pour les banques, les assurances, les télécoms, les ONG et les PME qui veulent gagner en efficacité.",
        features: [
          {
            title: "Traitement des documents",
            text: "Extraction automatique des données de factures, contrats et formulaires.",
            icon: FileSearch,
          },
          {
            title: "Analyse et prévisions",
            text: "Prévision des ventes et des stocks, détection d'anomalies et de fraudes.",
            icon: BarChart3,
          },
          {
            title: "Assistants métiers",
            text: "Des assistants internes qui connaissent vos procédures et votre documentation.",
            icon: BriefcaseBusiness,
          },
          {
            title: "Formation des équipes",
            text: "Accompagnement de vos collaborateurs pour adopter l'IA en toute sécurité.",
            icon: Users,
          },
        ],
      },
    ],
    advantages: [
      "Des données qui restent au Tchad, ou dans vos propres locaux.",
      "Des modèles ouverts et auditables plutôt que des boîtes noires.",
      "Des solutions conçues pour respecter la législation tchadienne sur les données personnelles.",
      "Une équipe qui accompagne vos agents, de l'expérimentation à la mise en production.",
    ],
    impacts: [
      "Des agents publics libérés des tâches répétitives",
      "Des archives enfin consultables et exploitables",
      "Des décisions publiques fondées sur les données",
      "Des informations sensibles qui ne quittent plus le pays",
    ],
    audiences: [
      "Ministères et administrations",
      "Agences publiques et collectivités",
      "Banques et assurances",
      "Opérateurs télécoms",
      "Entreprises, ONG et PME",
    ],
    highlights: [
      "Modèles hébergés au Tchad ou dans vos locaux",
      "Assistants en français et en arabe",
      "Numérisation des archives et aide à la décision",
    ],
  },
  {
    slug: "cloud-souverain",
    name: "Cloud souverain",
    sector: "Cloud",
    icon: Cloud,
    headline: "Les données de l'État, hébergées au Tchad",
    summary:
      "Stockage privé et cloud gouvernemental, installés et gérés par nos équipes.",
    intro:
      "Nous concevons, déployons et gérons des clouds privés pour l'administration et les entreprises : une infrastructure dédiée, hébergée au Tchad et supervisée par des équipes locales.",
    cover: {
      // M5tzZtFCOfs, Taylor Vick
      src: "/images/solutions/cloud-souverain-cover.jpg",
      alt: "Baies de serveurs et câbles réseau dans un centre de données",
    },
    scene: {
      // ufT32_VFS-I, Valentin Lacoste
      src: "/images/solutions/cloud-souverain-scene.jpg",
      alt: "Un technicien intervient sur une baie de serveurs",
    },
    challenge:
      "Messageries, sauvegardes, applications métiers : une grande partie des données publiques est hébergée à l'étranger ou sur des serveurs isolés, sans plan de sauvegarde. Une panne, une cyberattaque ou une décision prise hors du pays peut les rendre inaccessibles du jour au lendemain.",
    approach:
      "SoluTech TD met en place un cloud privé gouvernemental et des solutions de stockage sécurisées, puis en assure l'exploitation : supervision, mises à jour, sauvegardes et support, avec une réversibilité garantie.",
    features: [
      {
        title: "Cloud privé gouvernemental",
        text: "Machines virtuelles, conteneurs et réseaux isolés pour héberger les applications de l'État.",
        icon: CloudCog,
      },
      {
        title: "Stockage privé",
        text: "Stockage de fichiers et d'objets chiffré, partage sécurisé entre services.",
        icon: HardDrive,
      },
      {
        title: "Sauvegarde et reprise",
        text: "Copies sur plusieurs sites et plan de reprise d'activité testé régulièrement.",
        icon: DatabaseBackup,
      },
      {
        title: "Messagerie souveraine",
        text: "Messagerie, agendas et documents partagés hébergés au Tchad.",
        icon: Mail,
      },
      {
        title: "Gestion et supervision",
        text: "Surveillance, mises à jour, correctifs de sécurité et support assurés par nos équipes.",
        icon: Server,
      },
      {
        title: "Sécurité et conformité",
        text: "Chiffrement, gestion des identités, journalisation et audits de sécurité.",
        icon: ShieldCheck,
      },
    ],
    advantages: [
      "Souveraineté : des données hébergées au Tchad, sous juridiction tchadienne.",
      "Réversibilité : formats ouverts et aucune dépendance à un fournisseur unique.",
      "Accompagnement : migration des applications existantes et formation des équipes informatiques.",
      "Évolutivité : une infrastructure qui grandit avec les besoins des ministères.",
    ],
    impacts: [
      "Des services publics qui restent disponibles en cas d'incident",
      "Moins de dépendance aux hébergeurs étrangers",
      "Des coûts maîtrisés grâce à la mutualisation des infrastructures",
      "Un socle commun pour les plateformes d'éducation, de santé et d'IA",
    ],
    audiences: [
      "Ministères et agences publiques",
      "Collectivités territoriales",
      "Banques et assurances",
      "Opérateurs et grandes entreprises",
    ],
    highlights: [
      "Un cloud privé dédié",
      "Sauvegardes sur plusieurs sites et plan de reprise",
      "Supervision et support assurés localement",
    ],
  },
  {
    slug: "gestion-domaniale",
    name: "Gestion domaniale et foncière",
    sector: "Foncier",
    icon: LandPlot,
    headline: "Chaque parcelle a sa place sur la carte et un seul titre",
    summary: "Titres fonciers, cadastre et biens de l'État dans un même registre.",
    intro:
      "Un système d'information foncier qui relie les Domaines, le Cadastre et la Conservation foncière, en complément des outils déjà en place.",
    cover: {
      // 2-uiKu8K7eM, Tumureebire Onesmus (Ibanda, Ouganda), cropped to remove the photographer's watermark
      src: "/images/solutions/gestion-domaniale-cover.jpg",
      alt: "Vue aérienne d'une ville dense, avec ses rues en terre et ses parcelles bâties",
    },
    scene: {
      // AZzGbdlPE18, Scott Blake
      src: "/images/solutions/gestion-domaniale-scene.jpg",
      alt: "Un géomètre relève un terrain avec une station totale",
    },
    challenge:
      "Au Tchad, une même parcelle est parfois vendue ou attribuée deux fois, et les conflits fonciers restent fréquents. Les dossiers circulent entre plusieurs services, et l'État peine à tenir à jour l'inventaire de ses terrains et de ses bâtiments.",
    approach:
      "Chaque parcelle reçoit un identifiant unique, relié à ses limites sur la carte et à l'historique de ses titres. Les services fonciers travaillent sur les mêmes données, et chaque opération y laisse une trace.",
    features: [
      {
        title: "Registre foncier numérique",
        text: "Titres, mutations et hypothèques inscrits dans un registre unique et sécurisé.",
        icon: ScrollText,
      },
      {
        title: "Cadastre géoréférencé",
        text: "Des limites relevées au GPS ou par drone, reportées sur une carte commune à tous les services.",
        icon: MapPinned,
      },
      {
        title: "Contrôle des attributions",
        text: "Une parcelle déjà attribuée, titrée ou en litige est signalée avant toute nouvelle opération.",
        icon: ShieldCheck,
      },
      {
        title: "Patrimoine de l'État",
        text: "Inventaire des terrains, bâtiments et logements publics, avec leurs occupants et leurs baux.",
        icon: Building2,
      },
      {
        title: "Archives numérisées",
        text: "Registres et plans anciens scannés, indexés et retrouvés en quelques secondes.",
        icon: Archive,
      },
      {
        title: "Suivi des demandes",
        text: "Chaque dossier suit un circuit tracé, et le demandeur est prévenu par SMS à chaque étape.",
        icon: ListChecks,
      },
      {
        title: "Recettes domaniales",
        text: "Loyers, redevances et droits calculés automatiquement, puis suivis jusqu'à leur encaissement.",
        icon: Coins,
      },
      {
        title: "Vérification des titres",
        text: "Les notaires et les banques habilités vérifient un titre avant une vente ou un prêt.",
        icon: FileSearch,
      },
    ],
    advantages: [
      "Les données des outils existants sont reprises, sans tout ressaisir.",
      "Des relevés de terrain réalisés par nos propres équipes, au GPS et par drone.",
      "Des données foncières hébergées au Tchad, sous le contrôle de l'administration.",
      "Un démarrage dans une commune pilote, avant l'extension au reste du pays.",
    ],
    impacts: [
      "Moins de doubles attributions et de litiges fonciers",
      "Des titres délivrés plus rapidement",
      "Des recettes domaniales mieux recouvrées",
      "Un patrimoine de l'État connu et protégé",
    ],
    audiences: [
      "Direction générale des Domaines",
      "Cadastre et Conservation foncière",
      "Ministère de l'Aménagement du territoire",
      "Communes et collectivités",
      "Notaires, géomètres et banques",
    ],
    highlights: [
      "Chaque parcelle identifiée et délimitée sur la carte",
      "Alerte sur les parcelles déjà attribuées ou en litige",
      "Registres et plans anciens numérisés",
    ],
  },
  {
    slug: "gestion-douaniere",
    name: "Gestion douanière",
    sector: "Douanes",
    icon: Container,
    headline: "Suivre les marchandises et sécuriser les recettes douanières",
    summary: "La douane suit les marchandises en transit et voit ses recettes au jour le jour.",
    intro:
      "Des outils pour la douane et ses partenaires, conçus pour fonctionner avec SYDONIA World, le système de dédouanement déjà en place.",
    cover: {
      // 5k68xh2BS3g, Sweder Breet (Kenya)
      src: "/images/solutions/gestion-douaniere-cover.jpg",
      alt: "Deux camions porte-conteneurs roulent sur une route nationale",
    },
    scene: {
      // Annl9CjEaEs, Ali Mkumbwa (port de Dar es Salaam), slightly desaturated to match the other photos
      src: "/images/solutions/gestion-douaniere-scene.jpg",
      alt: "Des conteneurs empilés et des portiques de chargement sur les quais d'un port",
    },
    challenge:
      "Le Tchad n'a pas d'accès à la mer : l'essentiel de ses importations parcourt plus de mille kilomètres de route depuis des ports comme Douala. En chemin, des marchandises peuvent sortir du circuit sans payer de droits, et certains postes frontières restent mal connectés.",
    approach:
      "Les camions en transit, les postes frontières et les bureaux de dédouanement partagent une même plateforme. La Direction générale voit en temps réel où se trouvent les marchandises et ce qui a été encaissé.",
    features: [
      {
        title: "Suivi du transit",
        text: "Scellés électroniques et suivi GPS des camions, avec une alerte en cas d'arrêt suspect ou de détour.",
        icon: Truck,
      },
      {
        title: "Contrôles ciblés",
        text: "Un score de risque par déclaration, pour concentrer les contrôles physiques là où ils sont utiles.",
        icon: ScanSearch,
      },
      {
        title: "Valeur en douane",
        text: "Des prix de référence pour repérer les marchandises sous-évaluées.",
        icon: Scale,
      },
      {
        title: "Documents dématérialisés",
        text: "Manifestes, factures et certificats déposés et vérifiés en ligne.",
        icon: FileCheck,
      },
      {
        title: "Paiement électronique",
        text: "Droits et taxes payés en ligne, avec une quittance immédiate.",
        icon: CreditCard,
      },
      {
        title: "Recettes en temps réel",
        text: "Droits liquidés et encaissés, suivis chaque jour par bureau et par type de marchandise.",
        icon: LineChart,
      },
      {
        title: "Postes frontières connectés",
        text: "Saisie hors ligne dans les postes isolés, synchronisation dès que le réseau revient.",
        icon: WifiOff,
      },
      {
        title: "Échanges de données",
        text: "Liaison avec SYDONIA World, les banques et les douanes des pays de transit.",
        icon: ArrowLeftRight,
      },
    ],
    advantages: [
      "Une équipe basée au Tchad pour l'installation, la maintenance et le support.",
      "Des données douanières hébergées au Tchad, sous le contrôle de la Direction générale.",
      "Un démarrage sur un corridor pilote, comme Douala–N'Djamena, avant l'extension aux autres axes.",
      "La formation des agents, des transitaires et des transporteurs.",
    ],
    impacts: [
      "Moins de marchandises qui échappent aux droits pendant le transit",
      "Des contrôles plus rapides pour les opérateurs en règle",
      "Des recettes mieux recouvrées",
      "Des statistiques du commerce extérieur fiables et à jour",
    ],
    audiences: [
      "Direction générale des douanes et droits indirects",
      "Ministère des Finances",
      "Commissionnaires en douane et transitaires",
      "Transporteurs et chargeurs",
      "Importateurs et exportateurs",
    ],
    highlights: [
      "Suivi GPS des camions en transit",
      "Contrôles ciblés selon le risque",
      "Recettes consolidées chaque jour",
    ],
  },
]

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug)
}
