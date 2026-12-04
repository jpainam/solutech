import {
  Archive,
  BarChart3,
  BookOpenCheck,
  Bot,
  Brain,
  BriefcaseBusiness,
  Bug,
  CalendarClock,
  Cloud,
  CloudCog,
  DatabaseBackup,
  FileSearch,
  FileText,
  FlaskConical,
  GraduationCap,
  HardDrive,
  HeartPulse,
  Landmark,
  Languages,
  LineChart,
  LockKeyhole,
  Mail,
  Map,
  MessagesSquare,
  Pill,
  Plane,
  Receipt,
  ScanEye,
  Server,
  ShieldCheck,
  Sprout,
  Stethoscope,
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

export type Tone = "agri" | "edu" | "health" | "ai" | "cloud"

export type Solution = {
  slug: SolutionSlug
  name: string
  sector: string
  tone: Tone
  icon: LucideIcon
  headline: string
  summary: string
  intro: string
  image?: { src: string; alt: string }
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
    tone: "agri",
    icon: Plane,
    headline: "L'agriculture de précision, du ciel au champ",
    summary:
      "Pulvérisation ciblée, cartographie et suivi des cultures par drone, pour les projets agricoles publics et privés.",
    intro:
      "Nous fournissons, déployons et opérons des drones agricoles adaptés aux conditions du Sahel, avec des pilotes formés et une plateforme de suivi des missions.",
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
      "Traitements ciblés au bon endroit et à la bonne dose",
      "Imagerie multispectrale pour suivre la santé des cultures",
      "Pilotes formés et maintenance assurée au Tchad",
    ],
  },
  {
    slug: "gestion-scolaire",
    name: "Gestion scolaire nationale",
    sector: "Éducation",
    tone: "edu",
    icon: GraduationCap,
    headline:
      "Un système d'information unique pour toute l'éducation nationale",
    summary:
      "Une plateforme pour le ministère de l'Éducation : établissements, élèves, enseignants, examens et statistiques en temps réel.",
    intro:
      "De l'école de village jusqu'au ministère, une même plateforme relie établissements, délégations provinciales et administration centrale.",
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
      "Un identifiant unique pour chaque élève et chaque enseignant",
      "Des statistiques nationales consolidées en temps réel",
      "Saisie hors ligne, en français ou en arabe",
    ],
  },
  {
    slug: "gestion-hospitaliere",
    name: "Gestion hospitalière",
    sector: "Santé",
    tone: "health",
    icon: HeartPulse,
    headline:
      "Un dossier patient unique, du centre de santé à l'hôpital national",
    summary:
      "Dossier médical électronique, pharmacie, laboratoire et pilotage sanitaire pour le ministère de la Santé publique.",
    intro:
      "Un système d'information hospitalier complet et interopérable, déployable dans un établissement ou à l'échelle de tout le pays.",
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
      "Un dossier médical unique, partagé entre établissements",
      "Pharmacie, laboratoire et facturation reliés au dossier",
      "Indicateurs sanitaires transmis au ministère en temps réel",
    ],
  },
  {
    slug: "intelligence-artificielle",
    name: "Intelligence artificielle",
    sector: "IA",
    tone: "ai",
    icon: Brain,
    headline: "Une IA souveraine, au service de l'État et des entreprises",
    summary:
      "IA gouvernementale hébergée au Tchad, respectueuse de la confidentialité des données publiques, et IA sur mesure pour les entreprises.",
    intro:
      "Des assistants et des modèles d'IA qui travaillent sur vos données sans qu'elles quittent votre périmètre : sur vos serveurs, ou dans notre cloud souverain au Tchad.",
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
      "Des modèles hébergés au Tchad ou dans vos locaux",
      "Assistants en français et en arabe, sans fuite de données",
      "Numérisation des archives et aide à la décision",
    ],
  },
  {
    slug: "cloud-souverain",
    name: "Cloud souverain",
    sector: "Cloud",
    tone: "cloud",
    icon: Cloud,
    headline: "Les données de l'État, hébergées et protégées au Tchad",
    summary:
      "Stockage privé et cloud gouvernemental conçus, déployés et gérés par SoluTech TD, avec des données qui ne quittent pas le pays.",
    intro:
      "Nous concevons, déployons et gérons des clouds privés pour l'administration et les entreprises : une infrastructure dédiée, hébergée au Tchad et supervisée par des équipes locales.",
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
      "Un cloud privé dédié, hébergé au Tchad",
      "Sauvegardes sur plusieurs sites et plan de reprise",
      "Supervision et support assurés par des équipes locales",
    ],
  },
]

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug)
}
