/*
  CONTENU DU PORTFOLIO — c'est le seul fichier à modifier.

  - Les textes ci-dessous sont des EXEMPLES : réécris-les avec tes mots et tes vraies expériences.
  - Un champ laissé vide ("" ou []) s'affiche automatiquement « à rédiger » sur le site.
  - statut : "fait" → [x]   "en-cours" → [~]   "a-faire" → [ ]
  - Dans les textes, `entre accents graves` s'affiche comme du code,
    et ==entre doubles égals== est surligné en jaune (à garder pour 1 idée clé par paragraphe).
  - Les compétences sont reliées par leur id : "c1" … "c6".
*/
window.PORTFOLIO = {
  etudiant: {
    prenom: "Mohamed",
    nom: "Messaoudi",
    formation: "BTS SIO option SISR",
    annee: "2e année",
    session: "session 2027",
    etablissement: "Lycée de la CCI, Nîmes",
    presentation:
      "Étudiant en BTS SIO option SISR, je m'intéresse à ==l'administration des systèmes et à la cybersécurité==. Mon stage en Norvège m'a permis de mettre en pratique mes compétences dans un environnement professionnel international. Rigoureux, autonome et méthodique, je veux continuer à apprendre à travers des projets concrets.",
    projet_pro:
      "Après le BTS, je veux ==continuer mes études en alternance==, dans l'administration des systèmes et des réseaux ou la cybersécurité. Je n'ai pas encore choisi la formation. C'est mon stage en Norvège, et le travail sur les réseaux et les serveurs, qui m'ont montré que c'est ce que j'aime faire.",
    email: "Messaoudi.13mohamed@gmail.com",
    linkedin: "", // ex. "https://www.linkedin.com/in/ton-profil"
    github: "https://github.com/Escolait",
    cv: "assets/CV.pdf",
    photo: "assets/photo.jpg" // photo du CV ; laisser "" pour ne pas l'afficher
  },

  /* ---------- Bloc 1 : Support et mise à disposition de services informatiques ---------- */
  competences: [
    {
      id: "c1",
      titre: "Gérer le patrimoine informatique",
      definition: [
        "Le patrimoine informatique, c'est tout ce que l'organisation utilise pour travailler avec le numérique : les postes, les serveurs, les équipements réseau, les logiciels et leurs licences, les comptes et les données. Le gérer, c'est ==savoir ce qu'on a, où c'est, qui l'utilise et dans quel état c'est==.",
        "C'est la base de tout le reste. Sans inventaire à jour, on ne sait pas quels postes mettre à jour, quelles licences payer ni quel matériel remplacer. Un appareil oublié est aussi un risque : personne ne le surveille et personne ne corrige ses failles.",
        "Cette compétence suit le matériel pendant toute sa vie : achat, installation, utilisation, réparation, puis mise au rebut avec effacement des données."
      ],
      referentiel: [
        { critere: "Recenser et identifier les ressources numériques", explication: "Tenir un inventaire : nom, numéro de série, emplacement, utilisateur, système et logiciels installés. Un outil comme GLPI le remplit automatiquement grâce à un agent posé sur chaque poste." },
        { critere: "Exploiter des référentiels, normes et standards adoptés par le prestataire informatique", explication: "Travailler avec des règles communes plutôt que chacun à sa façon. ITIL décrit les bonnes pratiques des services informatiques, ISO 27001 la gestion de la sécurité, et les guides de l'ANSSI donnent des recommandations concrètes." },
        { critere: "Mettre en place et vérifier les niveaux d'habilitation associés à un service", explication: "Donner à chacun les droits dont il a besoin, et pas plus : c'est le principe du moindre privilège. On range les utilisateurs dans des groupes, on donne les droits aux groupes, puis on vérifie régulièrement et on ferme les comptes de ceux qui partent." },
        { critere: "Vérifier les conditions de la continuité d'un service informatique", explication: "S'assurer que le service continue même si un élément tombe en panne : deux serveurs au lieu d'un, un onduleur, de la supervision. On prévoit aussi la marche à suivre pour redémarrer après un gros incident." },
        { critere: "Gérer des sauvegardes", explication: "Choisir quoi sauvegarder, à quelle fréquence et où. La règle 3-2-1 sert de repère : trois copies, sur deux supports différents, dont une hors du site. Une sauvegarde n'est utile que si on a testé sa restauration." },
        { critere: "Vérifier le respect des règles d'utilisation des ressources numériques", explication: "Contrôler que la charte informatique, les licences et le RGPD sont respectés : pas de logiciel sans licence, pas d'appareil inconnu sur le réseau, pas de données personnelles gardées sans raison." }
      ],
      exemples: [
        "En Norvège, j'ajoutais chaque appareil autorisé à la ==liste blanche du Wi-Fi== à partir de son adresse MAC : les autres ne pouvaient pas se connecter.",
        "Dans mon lab, un script lancé par `cron` sauvegarde automatiquement mes données dans le cloud."
      ]
    },
    {
      id: "c2",
      titre: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
      definition: [
        "C'est le support informatique : aider les utilisateurs quand quelque chose ne marche pas, ou quand ils ont besoin de quelque chose de nouveau. Le but est de ==remettre la personne au travail le plus vite possible==, puis d'éviter que le problème revienne.",
        "On distingue trois cas. Un incident est une panne : « je n'ai plus Internet ». Une demande d'assistance est un besoin d'aide : « comment installer l'imprimante ? ». Une demande d'évolution est un changement : « il nous faudrait un dossier partagé pour l'équipe ».",
        "Le support est organisé en niveaux. Le niveau 1 reçoit la demande et règle les cas courants. Si c'est trop complexe, il la transmet à un technicien spécialisé (niveau 2), puis à un expert ou à l'éditeur (niveau 3).",
        "La technique ne suffit pas : il faut écouter, poser les bonnes questions, rester calme et expliquer sans jargon."
      ],
      referentiel: [
        { critere: "Collecter, suivre et orienter des demandes", explication: "Créer un ticket pour chaque demande, avec le demandeur, le problème et l'urgence. On fixe la priorité selon l'impact et l'urgence, on confie le ticket à la bonne personne et on le suit jusqu'à sa clôture. L'historique aide à résoudre plus vite un problème déjà rencontré." },
        { critere: "Traiter des demandes concernant les services réseau et système, applicatifs", explication: "Dépanner ce qui fait tourner l'ensemble : connexion, adresse IP, DNS, Wi-Fi, ouverture de session, droits, serveur arrêté. On avance par étapes, du câble jusqu'au service, avec des outils comme `ping`, `ipconfig` ou les journaux du serveur." },
        { critere: "Traiter des demandes concernant les applications", explication: "Aider sur les logiciels : installation, mise à jour, message d'erreur, réglage, compatibilité. On cherche si le problème vient du logiciel, du poste ou de l'utilisation, puis on note la solution dans une base de connaissances." }
      ],
      exemples: [
        "Ma méthode : j'écoute l'utilisateur, je reproduis la panne et je cherche la cause du plus simple au plus compliqué (câble, configuration, compte).",
        "Pendant les examens en Norvège, des élèves ne pouvaient pas ouvrir leur session : nous leur avons donné des ==comptes de secours préparés à l'avance== pour qu'ils ne perdent pas de temps.",
        "Là-bas, je suivais aussi les demandes sous forme de tickets dans GLPI."
      ]
    },
    {
      id: "c3",
      titre: "Développer la présence en ligne de l'organisation",
      definition: [
        "La présence en ligne, c'est tout ce qu'on trouve d'une organisation sur Internet : son site, ses réseaux sociaux, sa fiche sur les moteurs de recherche, les avis des clients. C'est souvent ==la première image que les gens ont d'elle==.",
        "La développer, c'est faire en sorte que l'organisation soit facile à trouver, que les informations soient justes et à jour, et que le site soit agréable à utiliser sur ordinateur comme sur téléphone.",
        "Le rôle de l'informaticien va de la technique (nom de domaine, hébergement, certificat HTTPS, mises à jour, sauvegardes) au conseil : proposer une solution adaptée au budget et respecter la loi."
      ],
      referentiel: [
        { critere: "Participer à la valorisation de l'image de l'organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques", explication: "Publier un contenu clair et cohérent avec l'identité de l'organisation. La loi impose des règles : mentions légales, RGPD pour les données personnelles, accord pour certains cookies, droit d'auteur et droit à l'image pour les photos. Il faut aussi tenir compte du coût et de ce que le site rapporte." },
        { critere: "Référencer les services en ligne de l'organisation et mesurer leur visibilité", explication: "Aider les moteurs de recherche à comprendre et à classer le site : titres de pages parlants, contenu utile, liens, site rapide et accessible. On mesure ensuite le résultat : nombre de visites, position dans les recherches, pages les plus vues." },
        { critere: "Participer à l'évolution d'un site Web exploitant les données de l'organisation", explication: "Faire évoluer un site relié à une base de données, par exemple un catalogue, un agenda ou un formulaire d'inscription. On ajoute ou on corrige une page, on teste avant de mettre en ligne, et on protège les données saisies." }
      ],
      exemples: [
        "En cours de CEJM, j'ai étudié le ==RGPD==, qui encadre les données personnelles collectées par un site, par exemple avec un formulaire d'inscription.",
        "Ce portfolio est aussi ma propre présence en ligne : il est publié sur Internet avec GitHub Pages."
      ]
    },
    {
      id: "c4",
      titre: "Travailler en mode projet",
      definition: [
        "Un projet, c'est un travail avec un objectif précis, un début, une fin et des moyens limités : par exemple, installer une nouvelle infrastructure avant une date donnée. Travailler en mode projet, c'est ==avancer en équipe vers cet objectif avec une organisation claire==.",
        "On doit tenir trois choses en même temps : le résultat attendu, le délai et le coût. Si l'une change, les autres bougent aussi. Ajouter une demande en cours de route, par exemple, prend du temps en plus.",
        "Il y a deux grandes façons de s'organiser. Dans un cycle classique (cycle en V), on prévoit tout au début puis on avance étape par étape. Avec les méthodes agiles, comme Scrum, on livre par petites parties et on ajuste régulièrement avec le client."
      ],
      referentiel: [
        { critere: "Analyser les objectifs et les modalités d'organisation d'un projet", explication: "Comprendre le besoin avant de commencer : lire le cahier des charges, poser des questions, repérer les contraintes et les risques. On décide ensuite qui fait quoi, avec quels outils, et comment l'équipe communique." },
        { critere: "Planifier les activités", explication: "Découper le projet en tâches, estimer leur durée et les mettre dans l'ordre, car certaines dépendent d'autres : on installe le réseau avant les serveurs. Un diagramme de Gantt montre les tâches dans le temps, un tableau Kanban montre ce qui est à faire, en cours et terminé." },
        { critere: "Évaluer les indicateurs de suivi d'un projet et analyser les écarts", explication: "Comparer ce qui était prévu et ce qui est fait : pourcentage d'avancement, retard, temps passé, budget. Quand il y a un écart, on cherche pourquoi et on réagit : redistribuer les tâches, simplifier ou revoir la date." }
      ],
      exemples: [
        "Dans notre projet d'infrastructure à 5, on fait le point ==au début de chaque séance== et on suit chaque tâche en pourcentage dans un tableau partagé.",
        "On a aussi choisi que tout le monde touche à toutes les parties, pour que chacun comprenne l'ensemble du projet."
      ]
    },
    {
      id: "c5",
      titre: "Mettre à disposition des utilisateurs un service informatique",
      definition: [
        "Un service informatique, c'est quelque chose que les utilisateurs utilisent sans voir ce qu'il y a derrière : le Wi-Fi, la messagerie, un dossier partagé, un logiciel, l'accès à Internet. Le mettre à disposition, c'est l'installer, le tester, le mettre en route et aider les gens à s'en servir.",
        "Un service est prêt ==quand il marche pour l'utilisateur, pas seulement sur le serveur==. Un serveur peut être allumé et bien configuré alors que le poste client n'y a pas accès, à cause du pare-feu, du DNS ou d'un droit manquant.",
        "Le travail suit toujours le même chemin : comprendre le besoin, préparer, tester, déployer, vérifier, former et documenter. On prévoit aussi un retour en arrière si la mise en service se passe mal."
      ],
      referentiel: [
        { critere: "Réaliser les tests d'intégration et d'acceptation d'un service", explication: "Le test d'intégration vérifie que le service fonctionne avec le reste : réseau, annuaire, pare-feu, autres serveurs. Le test d'acceptation vérifie qu'il répond au besoin de l'utilisateur. On écrit pour chaque test ce qu'on fait, le résultat attendu et le résultat obtenu." },
        { critere: "Déployer un service", explication: "Installer le service dans l'environnement réel. Sur beaucoup de postes, on automatise avec une image système, une stratégie de groupe (GPO) ou un script. On commence par un petit groupe, on choisit un moment qui gêne peu et on fait une sauvegarde avant." },
        { critere: "Accompagner les utilisateurs dans la mise en place d'un service", explication: "Prévenir du changement, montrer comment faire, écrire une procédure simple avec des captures d'écran et rester disponible les premiers jours. Un bon service que personne ne sait utiliser ne sert à rien." }
      ],
      exemples: [
        "Avant de livrer un service, je le ==teste comme un utilisateur== : le poste client reçoit-il son adresse du DHCP, la page de GLPI s'ouvre-t-elle, le Wi-Fi demande-t-il bien le mot de passe ?",
        "En Norvège, j'ai installé les logiciels d'examen sur 15 postes et vérifié chacun avant l'épreuve.",
        "Mes tutos servent ensuite à expliquer la marche à suivre."
      ]
    },
    {
      id: "c6",
      titre: "Organiser son développement professionnel",
      definition: [
        "L'informatique change vite : un logiciel, une faille ou une méthode peut devenir important en quelques mois. Organiser son développement professionnel, c'est ==continuer à apprendre par soi-même==, pendant les études et tout au long de sa carrière.",
        "Cela veut dire savoir où trouver une information fiable, s'entraîner régulièrement, garder une trace de ce qu'on apprend et faire le point sur ce qu'il reste à travailler.",
        "C'est aussi se faire connaître et savoir où l'on va : montrer ses compétences avec un CV, un portfolio ou un profil en ligne, et choisir ses études, ses stages et ses certifications en fonction du métier visé."
      ],
      referentiel: [
        { critere: "Mettre en place son environnement d'apprentissage personnel", explication: "Réunir ce qui aide à apprendre : cours, documentation officielle, vidéos, forums, et surtout un endroit pour s'exercer sans risque. Un lab avec des machines virtuelles permet de casser, de réparer et de recommencer." },
        { critere: "Mettre en œuvre des outils et stratégies de veille informationnelle", explication: "Suivre un sujet dans la durée : choisir un thème, sélectionner des sources sérieuses, recevoir les nouveautés (flux RSS, alertes, newsletters), vérifier l'information, puis la classer et la résumer." },
        { critere: "Gérer son identité professionnelle", explication: "Contrôler l'image que l'on donne en ligne : CV à jour, portfolio, profil LinkedIn, dépôt GitHub. On vérifie aussi ce qui apparaît quand on cherche son nom et on règle la confidentialité de ses comptes personnels." },
        { critere: "Développer son projet professionnel", explication: "Se fixer un objectif et les étapes pour l'atteindre : se renseigner sur les métiers et les formations, échanger avec des professionnels, choisir des stages utiles et faire le bilan de ce qu'on a aimé ou non." }
      ],
      exemples: [
        "J'apprends surtout en pratiquant : des vidéos YouTube et les articles d'IT-Connect pour comprendre, puis ==mon lab perso== pour tester.",
        "Chez moi, j'ai un serveur Proxmox avec un serveur DNS qui bloque les publicités et un serveur VPN.",
        "Quand une installation marche, j'en fais un tuto : c'est comme ça que sont nés ceux de ce portfolio."
      ]
    }
  ],

  /* ---------- Réalisations en formation (AP = ateliers de professionnalisation) ---------- */
  realisations: [
    {
      id: "ap1-mdc",
      titre: "Site vitrine pour la Maison de la Culture",
      cadre: "AP 1 · 1re année · en équipe, avec un chef de projet",
      periode: "2025",
      statut: "fait",
      contexte:
        "La Maison de la Culture (MDC) accueille de nombreuses activités culturelles et sportives et veut mieux les faire connaître. Elle confie à la société INFO+ son site principal et un site par activité. Le chef de projet développe le site global ; chaque étudiant choisit une activité et réalise son site de plusieurs pages, intégré ensuite au site global.",
      objectifs: [
        "Créer un site vitrine de plusieurs pages en HTML5 et CSS3, avec des scripts JavaScript",
        "Respecter le guide de qualité : ergonomie, standards du W3C, accessibilité",
        "Suivre l'architecture de dossiers commune à l'équipe pour réussir l'intégration finale",
        "Documenter le site : activité, arborescence des pages, structure des fichiers, techniques utilisées"
      ],
      actions: [
        "Choisi l'activité ==Théâtre== et créé son site de 6 pages : accueil, présentation, galerie, planning, inscription, contact",
        "Respecté l'arborescence commune à l'équipe (`styles`, `images`, `javascript`, `pages`) pour l'intégration au site global",
        "Structuré les pages en HTML5 sémantique (`header`, `nav`, `main`, `section`, `footer`), avec un menu principal et un menu secondaire",
        "Écrit une feuille de style commune à toutes les pages, avec le logo de la MDC et le nom de l'activité bien visibles",
        "Planning en JavaScript : un clic sur un événement ouvre une fenêtre avec la date, le lieu et le tarif",
        "Galerie en JavaScript : les photos s'agrandissent avec leur légende",
        "Contrôle des formulaires d'inscription et de contact : champs obligatoires, format de l'e-mail et du téléphone, message de confirmation"
      ],
      outils: ["HTML5", "CSS3", "JavaScript", "Validateurs du W3C", "Firefox et Chrome (console de débogage)", "Retouche d'images"],
      competences: {
        c3: "Création du site de l'atelier Théâtre de la MDC, conforme au guide de qualité (ergonomie, accessibilité, validation W3C).",
        c4: "Travail en équipe avec un chef de projet : architecture de dossiers commune et intégration de mes pages dans le site global."
      },
      captures: [
        { src: "assets/realisations/ap1/accueil.png", alt: "Page d'accueil du site de l'atelier Théâtre : logo MDC, menu et actualités", w: 1280, h: 800, legende: "La page d'accueil" },
        { src: "assets/realisations/ap1/planning.png", alt: "Page planning avec la fenêtre de détails du stage d'improvisation ouverte", w: 1280, h: 800, legende: "Le planning : détails d'un événement en JavaScript" }
      ],
      livrables: [
        { label: "Voir le site de l'atelier Théâtre", href: "projets/ap1-mdc/index.html" }
      ]
    },
    {
      id: "ap2-infra",
      titre: "Infrastructure virtuelle avec GLPI et WordPress",
      cadre: "AP 2 · 1re année · seul",
      periode: "2025",
      statut: "fait",
      contexte:
        "Un environnement entièrement virtuel sous VMware : un routeur OPNsense et un switch virtuel relient, dans un réseau privé, des machines clientes, un serveur GLPI et un serveur WordPress.",
      objectifs: [
        "Monter un réseau privé virtuel complet",
        "Mettre en service un outil de gestion de parc (GLPI) et un site web (WordPress)",
        "Inventorier automatiquement les machines clientes"
      ],
      actions: [
        "Créé les machines virtuelles et le réseau privé sous VMware",
        "Installé OPNsense comme routeur et pare-feu : affectation des cartes réseau, adressage, règles de filtrage",
        "Installé le socle LAMP (Apache, PHP 8.4-FPM, MariaDB) sur les serveurs",
        "Installé et sécurisé GLPI 11 : base de données dédiée, dossiers de configuration et de données hors de la racine web",
        "Déployé l'agent GLPI sur les clients pour l'inventaire automatique",
        "Installé WordPress avec sa base de données et son utilisateur dédiés"
      ],
      outils: ["VMware", "OPNsense", "Switch virtuel", "Linux", "Apache", "PHP 8.4", "MariaDB", "GLPI 11", "Agent GLPI", "WordPress"],
      competences: {
        c1: "Inventaire automatique des machines clientes dans GLPI.",
        c3: "Mise en ligne d'un site WordPress sur le réseau de l'organisation.",
        c5: "Mise en service et test des serveurs GLPI et WordPress pour les utilisateurs du réseau."
      },
      schema:
        "     [ Routeur OPNsense ]\n               |\n       [ Switch virtuel ]    réseau privé\n               |\n   +--------+--------+-------------+\n   |        |        |             |\n[Client] [Client] [GLPI]     [WordPress]",
      livrables: [
        { label: "Tuto : installer et configurer OPNsense", href: "tuto.html?id=opnsense" },
        { label: "Tuto : installer le socle LAMP", href: "tuto.html?id=lamp" },
        { label: "Tuto : installer un serveur GLPI 11", href: "tuto.html?id=glpi" },
        { label: "Tuto : installer l'agent GLPI", href: "tuto.html?id=glpi-agent" },
        { label: "Tuto : installer WordPress", href: "tuto.html?id=wordpress" }
      ]
    },
    {
      id: "ap3-infra-physique",
      titre: "Infrastructure physique redondante",
      cadre: "AP 3 · 2e année · en équipe de 5",
      periode: "depuis sept. 2026",
      statut: "en-cours",
      contexte:
        "Projet de classe sur toute la 2e année : monter une vraie infrastructure physique, raccordée au réseau du lycée. Un routeur Cisco relie le lycée au pare-feu OPNsense, hébergé avec tous les serveurs sur un hôte VMware ESXi. OPNsense sépare deux zones : le LAN (`192.168.1.0/24`) avec l'Active Directory, le DNS et le DHCP, et la DMZ (`192.168.2.0/24`) avec le serveur web Nginx et GLPI. Un switch Cisco et deux bornes Wi-Fi raccordent les postes clients.",
      objectifs: [
        "Installer et câbler le matériel : serveur ESXi, routeur, switch, bornes Wi-Fi",
        "Héberger les services en VM : Active Directory, DHCP Kea, DNS Bind9, pare-feu OPNsense, Nginx, GLPI",
        "Rendre l'Active Directory et le DHCP ==redondants==",
        "Organiser le travail à 5 sur toute l'année"
      ],
      actions: [
        "Créé des machines virtuelles sur l'hôte ESXi avec l'équipe",
        "Installé le serveur DNS ==Bind9== (`SRV-DNS`, `192.168.1.243`)",
        "Mis en place les deux serveurs DHCP Kea et leur redondance hot-standby (`192.168.1.20` et `192.168.1.21`)",
        "Installé le serveur GLPI dans la DMZ (`192.168.2.3`) et déployé l'agent GLPI sur les VM clientes",
        "Configuré avec toute l'équipe les VLAN du switch Cisco et la borne Wi-Fi",
        "Participé à l'installation de l'Active Directory redondant (`SRV-AD-01` et `SRV-AD-02`), encore en cours",
        "Rédigé les tutos des parties sur lesquelles j'ai travaillé"
      ],
      outils: ["VMware ESXi", "Routeur Cisco", "Switch Cisco", "Borne Wi-Fi Cisco", "OPNsense", "Active Directory", "Kea DHCP", "Bind9", "Ubuntu Server", "Nginx", "GLPI"],
      competences: {
        c1: "Continuité de service : Active Directory et DHCP doublés, pour qu'une panne de serveur ne coupe pas le réseau. Inventaire du parc avec GLPI.",
        c4: "À chaque début de séance, on décide ensemble qui fait quoi, et on suit l'avancement de chaque tâche en pourcentage dans un tableau partagé. Tout le monde travaille sur toutes les parties pour que chacun comprenne l'ensemble du projet. Pas de retard jusqu'ici.",
        c5: "Mise en service du DNS, du DHCP redondant et de GLPI, testés depuis les postes clients."
      },
      captures: [
        { src: "assets/realisations/ap3/schema-reseau.png", alt: "Schéma du réseau : réseau du lycée, routeur Cisco, OPNsense sur ESXi avec un switch virtuel LAN (deux AD, DNS, deux DHCP Kea) et un switch virtuel DMZ (Nginx, GLPI), puis switch Cisco, bornes Wi-Fi et postes clients", w: 671, h: 811, legende: "Le schéma du réseau, réalisé par l'équipe" }
      ],
      livrables: [
        { label: "Tuto : installer un serveur DHCP avec Kea", href: "tuto.html?id=kea-dhcp" },
        { label: "Tuto : redondance DHCP avec Kea", href: "tuto.html?id=kea-ha" },
        { label: "Tuto : installer un serveur GLPI 11", href: "tuto.html?id=glpi" },
        { label: "Tuto : installer l'agent GLPI", href: "tuto.html?id=glpi-agent" },
        { label: "Tuto : créer des VLAN sur un switch Cisco", href: "tuto.html?id=vlan-cisco" },
        { label: "Tuto : configurer une borne Wi-Fi Cisco", href: "tuto.html?id=wifi-cisco" },
        { label: "Tuto : installer et configurer OPNsense", href: "tuto.html?id=opnsense" }
      ]
    }
  ],

  /* ---------- Stages ---------- */
  stages: [
    {
      id: "stage-1",
      titre: "Stage de 1re année",
      entreprise_nom: "Alta videregående skole",
      dates: "27 avril – 25 juin 2026 · 2 mois · mobilité Erasmus",
      tuteur: "",
      statut: "fait",
      rapport: "assets/Rapport_stage_Mohamed_Messaoudi.pdf",
      entreprise: {
        activite: "Lycée public norvégien.",
        secteur: "Public · éducation",
        effectif: "Environ 700 élèves et 200 membres du personnel",
        localisation: "Alta, Norvège"
      },
      service: {
        organisation:
          "Deux équipes. Une équipe informatique de proximité, dans le lycée : assistance aux utilisateurs, préparation du matériel, incidents courants. C'est dans cette équipe que j'étais, dans un open space partagé. Une seconde équipe, extérieure, gère l'infrastructure réseau.",
        parc: "Postes Windows, ordinateurs portables prêtés aux élèves, imprimantes réseau, tableaux numériques interactifs, vidéoprojecteurs, et même une tondeuse connectée.",
        infrastructure:
          "Wi-Fi avec contrôle d'accès par liste blanche d'adresses MAC. Le cœur du réseau est géré par l'équipe extérieure : je n'ai donc pas de schéma détaillé.",
        outils: "GLPI pour les tickets et le suivi des demandes."
      },
      schema: "",
      missions: [
        {
          titre: "Préparer les postes pour les examens",
          description:
            "Le 29 avril, j'ai installé Microsoft Office 2016, GeoGebra et Safe Exam Browser sur ==15 postes==, puis mis à jour Windows. J'ai vérifié chaque application après installation, pour que tous les postes soient identiques le jour de l'épreuve.",
          competences: {
            c5: "Déploiement des logiciels sur 15 postes et vérification avant leur utilisation aux examens."
          }
        },
        {
          titre: "Assistance dans les salles pendant les examens",
          description:
            "L'équipe était présente dans les salles. Lors d'une épreuve, des élèves ne pouvaient pas ouvrir leur session : nous avons utilisé 7 comptes de secours préparés à l'avance. Le Wi-Fi saturait aussi, car trop d'appareils étaient connectés au même point d'accès : nous avons réparti les utilisateurs pour stabiliser les connexions.",
          competences: {
            c2: "Diagnostic et résolution rapide de problèmes de connexion et de Wi-Fi, avec un temps limité."
          }
        },
        {
          titre: "Gérer les accès au Wi-Fi",
          description:
            "Pour chaque demande (élève, personnel, intervenant), je récupérais l'adresse MAC de l'appareil et je l'ajoutais à la liste blanche dans l'outil d'administration réseau. Cas particulier : une tondeuse connectée, dont l'interface n'affichait que l'adresse MAC Bluetooth. J'ai dû chercher l'adresse Wi-Fi dans les informations techniques de l'appareil.",
          competences: {
            c1: "Contrôle des appareils autorisés sur le réseau et suivi des équipements connectés."
          }
        },
        {
          titre: "Dépannages matériels et réseau",
          description:
            "Un clavier défectueux, diagnostiqué puis remplacé. Un portable d'élève bruyant : après démontage, un morceau de plastique touchait le ventilateur, je l'ai retiré. Un poste sans Internet : carte réseau désactivée puis réactivée. Un tableau numérique qui demandait un code PIN : j'ai contacté la personne qui l'avait configuré, puis désactivé la demande.",
          competences: {
            c2: "Diagnostic avant d'agir, du plus simple au plus technique, puis test après chaque réparation."
          }
        },
        {
          titre: "Prêt et suivi du matériel",
          description:
            "Distribution d'ordinateurs portables aux élèves pour les examens, puis récupération et contrôle de chaque appareil, chargeur et multiprise. Pour une activité de la bibliothèque, j'ai préparé 7 portables, une clé USB et un projecteur, et ==créé 10 comptes temporaires== pour ne pas utiliser les comptes permanents.",
          competences: {
            c1: "Suivi du parc prêté et comptes temporaires limités au besoin de l'activité."
          }
        },
        {
          titre: "Audit des imprimantes et installation de postes",
          description:
            "Avant les examens, contrôle des imprimantes : connexion réseau, consommables, files d'impression. J'ai aussi installé le poste d'un nouvel employé, un nouvel écran et un vidéoprojecteur pour un événement, avec des tests à chaque fois.",
          competences: {
            c1: "Maintenance préventive du parc d'imprimantes pour assurer la continuité de service.",
            c5: "Installation et test des postes et périphériques avant de les remettre aux utilisateurs."
          }
        }
      ],
      bilan:
        "J'ai compris qu'un service informatique, c'est autant ==prévenir les pannes que les réparer==. J'ai pris l'habitude d'une méthode : observer, vérifier les causes, tester une solution, confirmer que ça marche. J'ai aussi assisté à la réunion qui prépare l'année suivante (couverture Wi-Fi, budget, cybersécurité) : elle m'a montré le lien entre les problèmes de terrain et les décisions. Le contexte Erasmus m'a rendu plus autonome."
    },
    {
      id: "stage-2",
      titre: "Stage de 2e année",
      entreprise_nom: "Entreprise à renseigner",
      dates: "janv. – févr. 2027 · 7 semaines",
      tuteur: "",
      statut: "a-faire",
      entreprise: { activite: "", secteur: "", effectif: "", localisation: "" },
      service: { organisation: "", parc: "", infrastructure: "", outils: "" },
      schema: "",
      missions: [],
      bilan: ""
    }
  ],

  /* ---------- Tutos (productions personnelles) ----------
     Repris des documents du dossier TUTOS/. Captures dans assets/tutos/<id>/.
     Étape : { titre, texte, code, images: [{ src, alt, w, h }] } */
  tutos: [
    {
      id: "lamp",
      titre: "Installer le socle LAMP",
      niveau: "",
      duree: "",
      teste: "Apache 2, PHP 8.4-FPM, MariaDB",
      statut: "fait",
      date: "",
      objectif: "Préparer un serveur Linux à héberger une application web PHP (GLPI, WordPress…).",
      prerequis: ["Un serveur Linux avec un accès sudo", "PHP 8.4 disponible dans les dépôts"],
      etapes: [
        {
          titre: "Mettre les paquets à jour",
          code: "sudo apt-get update && sudo apt-get upgrade"
        },
        {
          titre: "Installer Apache, PHP-FPM et MariaDB",
          code: "sudo apt-get install apache2 php8.4-fpm mariadb-server"
        },
        {
          titre: "Installer les extensions PHP",
          texte: "Celles dont GLPI a besoin ; `php8.4-ldap` sert à connecter GLPI à un annuaire.",
          code: "sudo apt install php8.4-{curl,gd,intl,mysql,zip,bcmath,mbstring,xml,bz2}\nsudo apt install php8.4-ldap"
        },
        {
          titre: "Vérifier les services",
          code: "systemctl status apache2 php8.4-fpm mariadb"
        }
      ],
      competences: {
        c5: "Préparer le serveur qui hébergera un service web."
      },
      a_savoir: "Suite logique : sécuriser MariaDB avec `mariadb-secure-installation`, puis installer GLPI ou WordPress.",
      sources: []
    },
    {
      id: "glpi",
      titre: "Installer un serveur GLPI 11",
      niveau: "",
      duree: "",
      teste: "GLPI 11.0.4, Apache 2, PHP 8.4-FPM, MariaDB",
      statut: "fait",
      date: "",
      objectif: "Installer GLPI 11 sur un serveur Linux, avec ses dossiers de configuration et de données ==sortis de la racine web==.",
      prerequis: [
        "Un serveur Linux à jour avec un accès sudo",
        "PHP 8.4 disponible dans les dépôts",
        "Un nom de site (ici `Projet3.fr`) pour l'hôte virtuel Apache"
      ],
      etapes: [
        {
          titre: "Préparer le serveur et installer le socle LAMP",
          texte: "Mettre le système à jour, puis installer Apache, PHP-FPM, MariaDB et les extensions PHP dont GLPI a besoin.",
          code: "sudo apt-get update && sudo apt-get upgrade -y\nsudo apt-get install apache2 php8.4-fpm mariadb-server\nsudo apt install php8.4-{curl,gd,intl,mysql,zip,bcmath,mbstring,xml,bz2}\nsudo apt install php8.4-ldap"
        },
        {
          titre: "Sécuriser MariaDB",
          texte: "Le script pose les bonnes questions : changer le mot de passe root, supprimer les utilisateurs anonymes, interdire la connexion root à distance, supprimer la base de test, recharger les privilèges.",
          code: "sudo mariadb-secure-installation"
        },
        {
          titre: "Créer la base de données et son utilisateur",
          texte: "Un utilisateur dédié à GLPI, avec des droits uniquement sur sa base.",
          code: 'sudo mysql -u root\nCREATE DATABASE db26_glpi;\nGRANT ALL PRIVILEGES ON db26_glpi.* TO glpi_adm@localhost IDENTIFIED BY "MotDePasseRobuste";\nFLUSH PRIVILEGES;\nEXIT'
        },
        {
          titre: "Télécharger GLPI",
          code: "cd /tmp\nwget https://github.com/glpi-project/glpi/releases/download/11.0.4/glpi-11.0.4.tgz\nsudo tar -xzvf glpi-11.0.4.tgz -C /var/www/"
        },
        {
          titre: "Déplacer la configuration, les données et les journaux",
          texte: "On sort `config`, `files` et les logs du dossier web : ils ne sont plus accessibles depuis le navigateur.",
          code: "sudo chown www-data /var/www/glpi/ -R\nsudo mkdir /etc/glpi\nsudo chown www-data /etc/glpi/\nsudo mv /var/www/glpi/config /etc/glpi\nsudo mkdir /var/lib/glpi\nsudo chown www-data /var/lib/glpi/\nsudo mv /var/www/glpi/files /var/lib/glpi\nsudo mkdir /var/log/glpi\nsudo chown www-data /var/log/glpi"
        },
        {
          titre: "Indiquer à GLPI les nouveaux emplacements",
          texte: "Dans `/var/www/glpi/inc/downstream.php` :",
          code: "<?php\ndefine('GLPI_CONFIG_DIR', '/etc/glpi/');\nif (file_exists(GLPI_CONFIG_DIR . '/local_define.php')) {\n    require_once GLPI_CONFIG_DIR . '/local_define.php';\n}"
        },
        {
          titre: "Créer le fichier local_define.php",
          texte: "Dans `/etc/glpi/local_define.php` :",
          code: "<?php\ndefine('GLPI_VAR_DIR', '/var/lib/glpi/files');\ndefine('GLPI_LOG_DIR', '/var/log/glpi');"
        },
        {
          titre: "Configurer l'hôte virtuel Apache",
          texte: "Créer `/etc/apache2/sites-available/Projet3.fr.conf`. La racine du site pointe sur `/var/www/glpi/public` ; le bloc `FilesMatch` envoie les fichiers PHP à PHP-FPM.",
          code: `<VirtualHost *:80>
    ServerName Projet3

    DocumentRoot /var/www/glpi/public

    <Directory /var/www/glpi/public>
        Require all granted
        RewriteEngine On

        # Transmettre les en-têtes d'autorisation à PHP
        RewriteCond %{HTTP:Authorization} ^(.+)$
        RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]

        # Tout envoyer au routeur de GLPI, sauf les fichiers existants
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteRule ^(.*)$ index.php [QSA,L]
    </Directory>

    <FilesMatch \\.php$>
        SetHandler "proxy:unix:/run/php/php8.4-fpm.sock|fcgi://localhost/"
    </FilesMatch>
</VirtualHost>`
        },
        {
          titre: "Activer le site et PHP-FPM",
          code: "sudo a2ensite Projet3.fr.conf\nsudo a2dissite 000-default.conf\nsudo a2enmod rewrite\nsudo a2enmod proxy_fcgi setenvif\nsudo a2enconf php8.4-fpm\nsudo systemctl restart apache2"
        },
        {
          titre: "Sécuriser les cookies de session",
          texte: "Dans `/etc/php/8.4/fpm/php.ini`, renseigner la ligne suivante, puis redémarrer PHP-FPM.",
          code: "session.cookie_samesite = Lax\n\nsudo systemctl restart php8.4-fpm.service"
        },
        {
          titre: "Lancer l'installation web",
          texte: "Ouvrir le site dans un navigateur, choisir la langue puis « Installer ». GLPI vérifie d'abord que PHP a toutes les extensions nécessaires.",
          images: [
            { src: "assets/tutos/glpi/06.png", alt: "Écran de début d'installation de GLPI avec les boutons Installer et Mettre à jour", w: 800, h: 363 },
            { src: "assets/tutos/glpi/08.png", alt: "Étape 0 : liste des tests de compatibilité PHP, tous validés", w: 800, h: 713 }
          ]
        },
        {
          titre: "Connecter GLPI à la base de données",
          texte: "Serveur `localhost`, utilisateur `glpi_adm` et son mot de passe, puis choisir la base créée plus haut. GLPI crée ensuite les tables.",
          images: [
            { src: "assets/tutos/glpi/09.png", alt: "Étape 1 : formulaire de connexion SQL avec localhost et l'utilisateur glpi_adm", w: 800, h: 504 },
            { src: "assets/tutos/glpi/10.png", alt: "Étape 2 : connexion réussie et choix de la base existante", w: 800, h: 580 },
            { src: "assets/tutos/glpi/12.png", alt: "Étape 3 : base de données initialisée, toutes les étapes cochées", w: 800, h: 514 }
          ]
        },
        {
          titre: "Terminer et se connecter",
          texte: "Les comptes créés par défaut sont `glpi`, `tech`, `normal` et `post-only` : changer leurs mots de passe dès la première connexion.",
          images: [
            { src: "assets/tutos/glpi/14.png", alt: "Étape 6 : installation terminée, liste des identifiants par défaut", w: 734, h: 423 },
            { src: "assets/tutos/glpi/15.png", alt: "Tableau de bord de GLPI après la première connexion", w: 762, h: 438 }
          ]
        }
      ],
      competences: {
        c1: "Mettre en place l'outil qui sert à inventorier le parc et à suivre les demandes."
      },
      a_savoir:
        "Une fois l'installation finie, supprimer le fichier `install/install.php`, sinon GLPI affiche une alerte de sécurité.",
      sources: [{ label: "Documentation officielle de GLPI", href: "https://glpi-install.readthedocs.io/" }]
    },
    {
      id: "glpi-agent",
      titre: "Installer l'agent GLPI sous Linux et Windows",
      niveau: "",
      duree: "",
      teste: "Agent GLPI 1.19 (Linux) et 1.17 (Windows)",
      statut: "fait",
      date: "",
      objectif: "Faire remonter automatiquement l'inventaire d'un poste dans GLPI.",
      prerequis: ["Un serveur GLPI accessible sur le réseau", "L'inventaire activé dans GLPI"],
      etapes: [
        {
          titre: "Linux : installer les dépendances",
          code: "sudo apt update && sudo apt install -y wget perl dmidecode"
        },
        {
          titre: "Linux : télécharger et installer l'agent",
          texte: "On indique l'adresse du serveur GLPI pendant l'installation.",
          code: "wget https://github.com/glpi-project/glpi-agent/releases/download/1.19/glpi-agent-1.19-x86_64.AppImage\nchmod +x glpi-agent-1.19-x86_64.AppImage\nsudo ./glpi-agent-1.19-x86_64.AppImage --install --server http://192.168.2.251"
        },
        {
          titre: "Linux : forcer un premier inventaire",
          code: "sudo glpi-agent --force"
        },
        {
          titre: "Windows : télécharger l'installeur",
          texte: "Sur la page des versions de l'agent sur GitHub, prendre le fichier `.msi` en 64 bits.",
          images: [{ src: "assets/tutos/glpi-agent/01.png", alt: "Page GitHub de l'agent GLPI 1.17, le fichier msi 64 bits entouré", w: 819, h: 386 }]
        },
        {
          titre: "Windows : installer et indiquer le serveur",
          texte: "Choisir l'installation complète, puis saisir l'adresse du serveur GLPI dans « Remote Targets » (ici `192.168.2.3/glpi`).",
          images: [{ src: "assets/tutos/glpi-agent/02.png", alt: "Fenêtre Choose Targets de l'installeur, champ Remote Targets", w: 388, h: 308 }]
        },
        {
          titre: "Windows : redémarrer le service",
          texte: "Dans `services.msc`, redémarrer le service `glpi-agent`.",
          images: [{ src: "assets/tutos/glpi-agent/04.png", alt: "Console Services de Windows, menu contextuel du service glpi-agent", w: 702, h: 521 }]
        },
        {
          titre: "Activer l'inventaire dans GLPI",
          texte: "Dans l'interface web : Administration › Inventaire, cocher « Activer l'inventaire ».",
          images: [{ src: "assets/tutos/glpi-agent/05.png", alt: "Page de configuration de l'inventaire dans GLPI", w: 844, h: 348 }]
        },
        {
          titre: "Forcer l'inventaire depuis le poste",
          texte: "Ouvrir `http://127.0.0.1:62354` sur le poste et cliquer sur « Force an inventory » jusqu'à ce que le PC apparaisse dans GLPI.",
          images: [{ src: "assets/tutos/glpi-agent/06.png", alt: "Page locale de l'agent GLPI avec le lien Force an inventory", w: 811, h: 640 }]
        }
      ],
      competences: {
        c1: "Recenser automatiquement le matériel et les logiciels de chaque poste dans GLPI."
      },
      a_savoir: "",
      sources: [{ label: "Versions de l'agent GLPI (GitHub)", href: "https://github.com/glpi-project/glpi-agent/releases" }]
    },
    {
      id: "kea-dhcp",
      titre: "Installer un serveur DHCP avec Kea",
      niveau: "",
      duree: "",
      teste: "Kea DHCPv4 sur Linux, interface `ens33`",
      statut: "fait",
      date: "",
      objectif: "Distribuer automatiquement des adresses IP sur le réseau `192.168.1.0/24` avec Kea, le successeur d'ISC DHCP.",
      prerequis: ["Un serveur Linux avec une adresse IP fixe", "Aucun autre serveur DHCP actif sur le même réseau"],
      etapes: [
        {
          titre: "Installer Kea",
          code: "sudo apt update && sudo apt upgrade -y\nsudo apt-get install kea-dhcp4-server -y"
        },
        {
          titre: "Repérer la carte réseau",
          texte: "Noter le nom de la carte et son adresse IP : le DHCP écoutera sur cette carte.",
          code: "ip a",
          images: [{ src: "assets/tutos/kea/01.png", alt: "Résultat de ip a : carte ens33 en 192.168.14.99/24", w: 790, h: 287 }]
        },
        {
          titre: "Repartir d'un fichier vierge",
          texte: "Le fichier fourni contient beaucoup d'exemples : on le garde en sauvegarde et on écrit le nôtre.",
          code: "sudo mv /etc/kea/kea-dhcp4.conf /etc/kea/kea-dhcp4.conf.bkp\nsudo nano /etc/kea/kea-dhcp4.conf"
        },
        {
          titre: "Écrire la configuration générale",
          texte: "`valid-lifetime` : durée du bail en secondes (ici 8 jours). `renew-timer` : moment où le client demande à renouveler. `rebind-timer` : moment où il s'adresse à n'importe quel serveur DHCP si le sien ne répond pas (87,5 % du bail). `authoritative` : le serveur refuse un renouvellement si l'adresse du client n'appartient pas au réseau. Les baux sont gardés en mémoire et écrits dans un fichier (`persist`).",
          code: `{
"Dhcp4": {
    "interfaces-config": {
        "interfaces": [ "ens33" ]
    },
    "valid-lifetime": 691200,
    "renew-timer": 345600,
    "rebind-timer": 604800,
    "authoritative": true,
    "lease-database": {
        "type": "memfile",
        "persist": true,
        "name": "/var/lib/kea/kea-leases4.csv",
        "lfc-interval": 3600
    }
    // ajouter ici une virgule, puis l'étendue de l'étape suivante
}
}`
        },
        {
          titre: "Créer l'étendue",
          texte: "`subnet` : le réseau et son masque. `pools` : la plage distribuée. `option-data` : le DNS, le domaine de recherche et la passerelle donnés aux clients. `reservations` : une adresse fixe pour une machine, à partir de son adresse MAC.",
          code: `"subnet4": [
    {
        "id": 1,
        "subnet": "192.168.1.0/24",
        "pools": [ { "pool": "192.168.1.100 - 192.168.1.120" } ],
        "option-data": [
            { "name": "domain-name-servers", "data": "192.168.1.201" },
            { "name": "domain-search", "data": "projet.local" },
            { "name": "routers", "data": "192.168.1.2" }
        ],
        "reservations": [
            {
                "hw-address": "00:0c:29:0a:6f:c3",
                "ip-address": "192.168.1.50",
                "hostname": "Ubuntu2404"
            }
        ]
    }
]`
        },
        {
          titre: "Redémarrer et vérifier",
          texte: "Si la configuration contient une erreur, le service ne redémarre pas : les journaux indiquent la ligne en cause.",
          code: "sudo systemctl restart kea-dhcp4-server.service\nsudo journalctl -xe | grep -e kea"
        }
      ],
      competences: {
        c5: "Mettre en service le DHCP d'un réseau et le vérifier avant de le laisser aux utilisateurs."
      },
      a_savoir:
        "L'adresse réservée doit appartenir au réseau de l'étendue, de préférence en dehors de la plage `pools`, pour qu'elle ne soit jamais donnée à une autre machine.",
      sources: [{ label: "Documentation de Kea (ISC)", href: "https://kea.readthedocs.io/" }]
    },
    {
      id: "kea-ha",
      titre: "Redondance DHCP avec Kea (hot-standby)",
      niveau: "",
      duree: "",
      teste: "Deux serveurs Kea DHCPv4, `192.168.1.20` et `192.168.1.21`",
      statut: "fait",
      date: "",
      objectif: "Garder le DHCP en service si le serveur principal tombe : un second serveur prend le relais et connaît déjà tous les baux.",
      prerequis: [
        "Deux serveurs Linux : `server1` (principal, `192.168.1.20`) et `server2` (secours, `192.168.1.21`)",
        "Le tuto « Installer un serveur DHCP avec Kea » fait sur le principal"
      ],
      etapes: [
        {
          titre: "Installer l'agent de contrôle sur les deux serveurs",
          texte: "Les deux serveurs Kea se parlent par une API REST, exposée par `kea-ctrl-agent`.",
          code: "sudo apt update\nsudo apt install kea-ctrl-agent kea-dhcp4-server"
        },
        {
          titre: "Configurer l'agent de contrôle",
          texte: "Dans `/etc/kea/kea-ctrl-agent.conf`. L'agent doit écouter sur l'adresse du serveur (`192.168.1.21` sur `server2`) : avec `127.0.0.1`, l'autre serveur ne pourrait pas le joindre.",
          code: `{
"Control-agent": {
    "http-host": "192.168.1.20",
    "http-port": 8000,
    "control-sockets": {
        "dhcp4": {
            "socket-type": "unix",
            "socket-name": "/run/kea/kea4-ctrl-socket"
        }
    }
}
}`
        },
        {
          titre: "Créer le mot de passe de l'API",
          texte: "Les versions récentes refusent de démarrer l'agent sans ce fichier.",
          code: "sudo bash -c 'echo -n \"votre_mot_de_passe\" > /etc/kea/kea-api-password'\nsudo chown root:_kea /etc/kea/kea-api-password\nsudo chmod 0640 /etc/kea/kea-api-password\nsudo systemctl daemon-reload\nsudo systemctl enable --now kea-ctrl-agent"
        },
        {
          titre: "Charger les modules de haute disponibilité",
          texte: "Dans `/etc/kea/kea-dhcp4.conf`, à ajouter dans `Dhcp4` sur les deux serveurs. Seule la ligne `this-server-name` change : `server1` sur le principal, `server2` sur le secours. Le reste (baux, étendue, réservations) est identique au tuto Kea.",
          code: `"hooks-libraries": [
    { "library": "/usr/lib/x86_64-linux-gnu/kea/hooks/libdhcp_lease_cmds.so" },
    {
        "library": "/usr/lib/x86_64-linux-gnu/kea/hooks/libdhcp_ha.so",
        "parameters": {
            "high-availability": [ {
                "this-server-name": "server1",
                "mode": "hot-standby",
                "heartbeat-delay": 3000,
                "max-response-delay": 10000,
                "max-unacked-clients": 0,
                "max-ack-delay": 2000,
                "auto-failover": true,
                "peers": [
                    { "name": "server1", "url": "http://192.168.1.20:8000/", "role": "primary" },
                    { "name": "server2", "url": "http://192.168.1.21:8000/", "role": "standby" }
                ]
            } ]
        }
    }
]`
        },
        {
          titre: "Redémarrer et vérifier les battements de cœur",
          texte: "Si le message `Received command 'ha-heartbeat'` apparaît, les deux serveurs communiquent.",
          code: "sudo systemctl restart kea-dhcp4-server\nsudo journalctl -u kea-dhcp4-server -f"
        }
      ],
      competences: {
        c1: "Assurer la continuité du service DHCP en cas de panne du serveur principal."
      },
      a_savoir:
        "Pour vérifier le basculement, arrêter `kea-dhcp4-server` sur le principal : après le délai `max-response-delay` (10 s), le secours distribue les adresses.",
      sources: [
        { label: "IT-Connect : redondance de serveurs DHCP sous Linux", href: "https://www.it-connect.fr/redondance-de-serveurs-dhcp-sous-linux/" },
        { label: "Documentation de Kea : haute disponibilité", href: "https://kea.readthedocs.io/en/latest/arm/hooks.html#libdhcp-ha-so-high-availability-outage-resilience-for-kea-servers" }
      ]
    },
    {
      id: "vlan-cisco",
      titre: "Créer des VLAN sur un switch Cisco",
      niveau: "",
      duree: "",
      teste: "Switch Cisco Small Business, PuTTY en SSH",
      statut: "fait",
      date: "",
      objectif: "Créer un VLAN, lui donner un nom et y placer un port du switch.",
      prerequis: ["L'adresse IP du switch et un compte administrateur", "PuTTY"],
      etapes: [
        {
          titre: "Se connecter au switch",
          texte: "Dans PuTTY : l'adresse IP du switch, port `22`, protocole SSH."
        },
        {
          titre: "Passer en mode privilégié puis en configuration",
          code: "enable\nconfigure terminal"
        },
        {
          titre: "Créer et nommer le VLAN",
          texte: "Exemple : VLAN 30 nommé « malak ».",
          code: "interface vlan 30\nname malak\nexit"
        },
        {
          titre: "Mettre un port dans le VLAN",
          texte: "Exemple : le port `gigabitethernet1/1/9`, en mode accès.",
          code: "interface gigabitethernet1/1/9\nswitchport mode access\nswitchport access vlan 30\nexit"
        },
        {
          titre: "Vérifier",
          texte: "Le VLAN 30 apparaît avec son nom et le port `gi1/1/9`.",
          code: "show vlan",
          images: [{ src: "assets/tutos/vlan/03.png", alt: "Résultat de show vlan : VLAN 15, 20 et 30 avec leurs ports", w: 762, h: 482 }]
        }
      ],
      competences: {
        c5: "Configurer le switch pour séparer les postes en réseaux distincts."
      },
      a_savoir:
        "Sur un switch Cisco Catalyst (IOS classique), on crée le VLAN avec `vlan 30` et non `interface vlan 30`, qui crée une interface de routage. Les switchs Small Business acceptent les deux.",
      sources: []
    },
    {
      id: "opnsense",
      titre: "Installer et configurer le pare-feu OPNsense",
      niveau: "",
      duree: "",
      teste: "OPNsense en machine virtuelle, interfaces WAN, LAN, DMZ et PUB",
      statut: "fait",
      date: "",
      objectif: "Installer OPNsense, lui affecter ses cartes réseau et écrire les premières règles de filtrage entre les zones.",
      prerequis: ["Une VM avec une carte réseau par zone (WAN, LAN, DMZ, PUB…)", "L'ISO d'OPNsense"],
      etapes: [
        {
          titre: "Installer le système",
          texte: "Se connecter avec le compte d'installation (`installer` / `opnsense`), puis : Install (ZFS) › Stripe (pas de redondance) › choisir le disque `da0` › Yes. Définir le mot de passe root, terminer l'installation, éteindre et retirer l'ISO."
        },
        {
          titre: "Affecter les cartes réseau",
          texte: "Noter la fin de l'adresse MAC de chaque carte dans les paramètres de la VM, pour savoir laquelle est le WAN, le LAN, etc. Dans le menu console : `1) Assign interfaces`, répondre No aux deux premières questions, puis indiquer la carte du WAN, celle du LAN, etc."
        },
        {
          titre: "Donner une adresse IP à chaque carte",
          texte: "Menu `2) Set interface IP address` : refuser le DHCP, saisir l'adresse IP et le masque (`/24`). Pour le WAN, indiquer aussi la passerelle (l'adresse du routeur)."
        },
        {
          titre: "Mettre à jour",
          texte: "Menu `12) Update from console`, ou depuis l'interface web : System › Firmware › Status › Check for updates."
        },
        {
          titre: "Renommer les interfaces",
          texte: "Interfaces › [nom de la carte] › Description : DMZ, PUB, etc."
        },
        {
          titre: "Définir les serveurs DNS",
          texte: "System › Settings › General › DNS Servers : supprimer l'adresse du routeur, mettre `8.8.8.8` puis `1.1.1.1`, Save. Ensuite, Services › Unbound DNS › General : décocher « Enable Unbound » et Apply."
        },
        {
          titre: "Autoriser le LAN",
          texte: "Firewall › Rules › LAN : Action `pass`, Direction `in`, Protocol `any`, Source `LAN net`, Destination `any`, Description « LAN – Accès total »."
        },
        {
          titre: "Filtrer le réseau public",
          texte: "Firewall › Rules › PUB, trois règles en IPv4, Direction `in`, Protocole `any`, Source `PUB net`. L'ordre compte : OPNsense applique la première règle qui correspond.",
          code: "1  block  PUB net -> LAN net   Block public vers LAN\n2  block  PUB net -> DMZ net   Block public vers DMZ\n3  pass   PUB net -> any       Allow PUB Internet"
        },
        {
          titre: "Faire de même pour la DMZ",
          texte: "Même logique : bloquer la DMZ vers le LAN, puis autoriser la sortie vers Internet."
        }
      ],
      competences: {
        c5: "Installer le pare-feu et filtrer les flux entre les zones du réseau."
      },
      a_savoir:
        "Ports utiles pour écrire des règles plus fines : `443` HTTPS, `80` HTTP, `53` DNS, `22` SSH.",
      sources: []
    },
    {
      id: "wifi-cisco",
      titre: "Configurer une borne Wi-Fi Cisco en WPA2",
      niveau: "",
      duree: "",
      teste: "Borne Cisco Aironet (IOS autonome), PuTTY sous Windows",
      statut: "fait",
      date: "",
      objectif: "Remettre une borne Cisco à zéro, lui donner une adresse IP et diffuser un réseau Wi-Fi protégé en WPA2.",
      prerequis: ["Un câble console et un câble RJ45", "PuTTY", "Un serveur DHCP sur le réseau, ou une adresse IP libre"],
      etapes: [
        {
          titre: "Brancher la borne",
          texte: "Relier la borne au switch en RJ45, et au PC avec le câble console.",
          images: [{ src: "assets/tutos/wifi-cisco/01.jpg", alt: "Arrière de la borne Cisco avec le câble console et le câble Ethernet branchés", w: 300, h: 400 }]
        },
        {
          titre: "Ouvrir la console",
          texte: "Dans le Gestionnaire de périphériques, regarder quel port COM utilise le câble console (ici `COM6`). Dans PuTTY, choisir Serial et ce port.",
          images: [{ src: "assets/tutos/wifi-cisco/02.png", alt: "Gestionnaire de périphériques montrant le port COM6 et PuTTY configuré en Serial sur COM6", w: 885, h: 600 }]
        },
        {
          titre: "Remettre la borne à zéro",
          texte: "Rester appuyé sur le bouton Mode pendant environ 20 secondes, jusqu'à ce que la LED passe à l'ambre. La console affiche le redémarrage.",
          images: [{ src: "assets/tutos/wifi-cisco/03.png", alt: "Console PuTTY pendant la remise à zéro de la borne", w: 957, h: 538 }]
        },
        {
          titre: "Donner une adresse IP à la borne",
          texte: "Si aucun serveur DHCP ne lui en donne une, la fixer à la main (mot de passe par défaut : `Cisco`).",
          code: "enable\nshow ip interface brief\nconfigure terminal\ninterface bvi 1\nip address <adresse IP> <masque>\nno shutdown\nexit\nexit\nshow ip interface brief"
        },
        {
          titre: "Configurer le réseau",
          texte: "Se connecter à l'interface web avec l'adresse de la borne (`cisco` / `Cisco`). Dans Network Configuration : choisir un nom d'hôte et un SSID, cocher « Broadcast SSID in Beacon », mettre l'Universal Admin Mode sur Disable, puis Apply.",
          images: [{ src: "assets/tutos/wifi-cisco/04.png", alt: "Page Network Configuration de la borne avec le nom d'hôte et le SSID", w: 1370, h: 673 }]
        },
        {
          titre: "Activer le chiffrement",
          texte: "Security › Encryption Manager : cocher Cipher, choisir `AES CCMP + TKIP`, puis Apply-All.",
          images: [{ src: "assets/tutos/wifi-cisco/05.png", alt: "Encryption Manager avec Cipher AES CCMP + TKIP sélectionné", w: 1267, h: 402 }]
        },
        {
          titre: "Protéger le SSID par un mot de passe",
          texte: "Security › SSID Manager : sélectionner le SSID et cocher les deux radios (2,4 GHz et 5 GHz). Plus bas : Key Management sur Mandatory, cocher Enable WPA, choisir WPAv2 et saisir le mot de passe dans WPA Pre-shared Key. Apply.",
          images: [
            { src: "assets/tutos/wifi-cisco/06.png", alt: "SSID Manager avec les deux interfaces radio cochées", w: 1282, h: 355 },
            { src: "assets/tutos/wifi-cisco/07.png", alt: "Key Management en Mandatory, WPAv2 et clé pré-partagée", w: 1188, h: 234 }
          ]
        },
        {
          titre: "Allumer les radios",
          texte: "Home › Radio0-802.11N 2.4GHz › Settings : Enable Radio, puis Apply. Refaire la même chose pour la radio 5 GHz. Enfin, sauvegarder la configuration (en haut à droite).",
          images: [{ src: "assets/tutos/wifi-cisco/09.png", alt: "Réglages de la radio 2,4 GHz avec Enable Radio sélectionné", w: 847, h: 290 }]
        },
        {
          titre: "Tester",
          texte: "Se connecter au Wi-Fi depuis un PC avec le mot de passe choisi.",
          images: [{ src: "assets/tutos/wifi-cisco/11.png", alt: "Windows connecté au réseau WIFI-TUTO, connexion sécurisée", w: 371, h: 120 }]
        }
      ],
      competences: {
        c5: "Mettre en service un réseau Wi-Fi chiffré et vérifier qu'un poste s'y connecte."
      },
      a_savoir:
        "TKIP est ancien et peu sûr : si tous les appareils le permettent, choisir `AES CCMP` seul.",
      sources: []
    },
    {
      id: "wordpress",
      titre: "Installer WordPress sur un serveur LAMP",
      niveau: "",
      duree: "",
      teste: "",
      statut: "fait",
      date: "",
      objectif: "Installer WordPress à la racine d'un site Apache, avec sa propre base de données.",
      prerequis: ["Un serveur LAMP déjà installé (Apache, MariaDB, PHP)"],
      etapes: [
        {
          titre: "Télécharger WordPress",
          code: "cd /tmp\nwget https://wordpress.org/latest.zip"
        },
        {
          titre: "Créer la base de données",
          code: "mysql -u root -p\nCREATE DATABASE wordpress;\nSHOW DATABASES;"
        },
        {
          titre: "Créer l'utilisateur et lui donner les droits",
          code: "CREATE USER 'adminwp'@'localhost' IDENTIFIED BY 'MotDePasseRobuste';\nGRANT ALL PRIVILEGES ON wordpress.* TO 'adminwp'@'localhost';\nFLUSH PRIVILEGES;\nexit"
        },
        {
          titre: "Décompresser WordPress à la racine du site",
          texte: "On retire la page par défaut d'Apache, on décompresse, puis on remonte les fichiers d'un niveau.",
          code: "sudo rm /var/www/html/index.html\nsudo apt update\nsudo apt install zip\nsudo unzip latest.zip -d /var/www/html\ncd /var/www/html\nsudo mv wordpress/* /var/www/html/\nsudo rm wordpress/ -Rf"
        },
        {
          titre: "Donner les fichiers à Apache",
          code: "sudo chown -R www-data:www-data /var/www/html/"
        },
        {
          titre: "Terminer dans le navigateur",
          texte: "Ouvrir l'adresse du serveur : l'assistant de WordPress demande le nom de la base (`wordpress`), l'utilisateur (`adminwp`) et son mot de passe."
        }
      ],
      competences: {
        c3: "Mettre en ligne le site d'une organisation avec un CMS."
      },
      a_savoir: "",
      sources: []
    },
    {
      id: "tester-internet",
      titre: "Diagnostiquer une coupure d'accès à Internet",
      niveau: "",
      duree: "",
      teste: "",
      statut: "fait",
      date: "",
      objectif: "Trouver pourquoi un poste n'accède pas à Internet, en partant du câble pour remonter jusqu'au DNS.",
      prerequis: [
        "Un accès au poste en panne et à son invite de commandes",
        "L'adresse de la passerelle (box ou routeur) du réseau"
      ],
      etapes: [
        {
          titre: "Vérifier le matériel (ou le virtuel)",
          texte: "Le câble est-il branché ? Le poste est-il sur le même switch (ou le même réseau virtuel) que la passerelle ?"
        },
        {
          titre: "Vérifier l'adressage",
          texte: "Le poste est-il dans la même plage d'adresses que la passerelle ? Faire un ping vers la passerelle.",
          code: "ipconfig /all\nping <adresse de la passerelle>"
        },
        {
          titre: "Vérifier la passerelle et le DNS",
          texte: "Si un ping vers une adresse IP publique répond mais pas vers un nom, le problème vient du DNS.",
          code: "ping 8.8.8.8\nping google.fr"
        }
      ],
      competences: {
        c2: "Diagnostiquer un incident réseau avec une méthode, couche par couche."
      },
      a_savoir:
        "Toujours aller du plus simple au plus technique : un câble débranché se voit en 10 secondes, inutile de commencer par la configuration.",
      sources: [
        { label: "Microsoft Learn : commande ipconfig", href: "https://learn.microsoft.com/fr-fr/windows-server/administration/windows-commands/ipconfig" },
        { label: "Microsoft Learn : commande ping", href: "https://learn.microsoft.com/fr-fr/windows-server/administration/windows-commands/ping" }
      ]
    },
    {
      id: "debian-ad",
      titre: "Intégrer un poste Debian à un domaine Active Directory",
      niveau: "",
      duree: "",
      teste: "Debian, domaine `AP2.local`, contrôleur de domaine `192.168.100.10`",
      statut: "fait",
      date: "",
      objectif: "Joindre un poste Linux au domaine pour que les utilisateurs s'y connectent avec leur compte Active Directory.",
      prerequis: [
        "Un domaine Active Directory qui fonctionne (ici `AP2.local`)",
        "Un compte du domaine autorisé à joindre des machines",
        "Un accès sudo sur le poste Debian"
      ],
      etapes: [
        {
          titre: "Mettre à jour et nommer le poste",
          texte: "Le nom du poste doit être différent du nom du domaine, par exemple `deb-01`.",
          code: "sudo apt -y update\nsudo hostnamectl set-hostname deb-01.AP2.local"
        },
        {
          titre: "Pointer le DNS vers le contrôleur de domaine",
          texte: "Sans cela, le poste ne trouve pas le domaine. Contenu attendu de `/etc/resolv.conf` :",
          code: "nameserver 192.168.100.10\nsearch AP2.local"
        },
        {
          titre: "Synchroniser l'heure avec le contrôleur de domaine",
          texte: "Kerberos refuse l'authentification si l'heure du poste et celle du contrôleur diffèrent de plus de 5 minutes. Dans `/etc/systemd/timesyncd.conf`, mettre `NTP=192.168.100.10`, puis redémarrer le service.",
          code: "sudo nano /etc/systemd/timesyncd.conf\nsudo systemctl restart systemd-timesyncd\nsudo systemctl status systemd-timesyncd"
        },
        {
          titre: "Installer les paquets nécessaires",
          code: "sudo apt -y install realmd sssd sssd-tools libnss-sss libpam-sss adcli samba-common-bin oddjob oddjob-mkhomedir packagekit"
        },
        {
          titre: "Vérifier que le domaine est visible",
          texte: "On peut aussi indiquer le système dans `/etc/realmd.conf` : il sera affiché dans la fiche de l'ordinateur dans l'Active Directory.",
          code: "realm discover AP2.local --verbose\n\n# /etc/realmd.conf\n[active-directory]\nos-name = Debian GNU/Linux"
        },
        {
          titre: "Joindre le domaine",
          texte: "Saisir le mot de passe du compte du domaine quand il est demandé. La seconde commande place l'ordinateur directement dans une OU choisie.",
          code: 'sudo realm join -U k.USER AP2.local\n\n# ou, dans une OU précise :\nsudo realm join --verbose --user=user --computer-ou="OU=LinuxServers,OU=HQ,DC=AP2,DC=local" AP2.local\n\nsudo realm list'
        },
        {
          titre: "Créer le dossier personnel à la première connexion",
          texte: "Créer le profil PAM ci-dessous, puis lancer `pam-auth-update` et cocher « activate mkhomedir ».",
          code: 'sudo bash -c "cat > /usr/share/pam-configs/mkhomedir" <<EOF\nName: activate mkhomedir\nDefault: yes\nPriority: 900\nSession-Type: Additional\nSession:\n        required pam_mkhomedir.so umask=0022 skel=/etc/skel\nEOF\n\nsudo pam-auth-update',
          images: [{ src: "assets/tutos/debian-ad/01.png", alt: "Écran PAM configuration avec activate mkhomedir coché", w: 563, h: 193 }]
        },
        {
          titre: "Vérifier SSSD et se connecter",
          code: "sudo cat /etc/sssd/sssd.conf\nsystemctl status sssd\nsu - user@AP2.local"
        }
      ],
      competences: {
        c5: "Intégrer un poste Linux au domaine pour qu'il utilise les mêmes comptes que les postes Windows."
      },
      a_savoir:
        "`.local` est réservé au mDNS : pour un vrai domaine d'entreprise, on préfère un sous-domaine d'un nom qu'on possède, par exemple `ad.entreprise.fr`.",
      sources: []
    }
  ],

  /* ---------- Veille technologique ---------- */
  veille: {
    sujet: "Souveraineté numérique : comment une entreprise peut-elle réduire sa dépendance aux clouds et aux éditeurs américains ?",
    competences: {
      c6: "Veille sur la souveraineté numérique : sources datées et vérifiées, rangées dans une frise chronologique."
    },
    pourquoi: [
      "La souveraineté numérique, c'est garder le contrôle de ses données et de ses outils. ==Stocker ses données en France ne suffit pas== si le fournisseur dépend d'une loi étrangère.",
      "C'est un sujet d'administrateur : c'est lui qui installe l'hyperviseur, choisit l'hébergement et prépare les migrations.",
      "Ça rejoint mes projets : l'AP3 tourne sur VMware ESXi, un produit américain, alors que mon lab utilise Proxmox, un logiciel libre autrichien. GLPI et OPNsense sont aussi des logiciels libres européens."
    ],
    outils: [
      { nom: "Sites officiels", usage: "Légifrance, Sénat, ANSSI, CNIL, Commission européenne : les textes d'origine." },
      { nom: "IT-Connect", usage: "Actualités et tutos en français, avec le point de vue de l'administrateur." },
      { nom: "Presse informatique", usage: "Le Monde Informatique, pour suivre les éditeurs comme Broadcom (VMware)." },
      { nom: "Lab Proxmox", usage: "Essayer des logiciels libres que j'héberge moi-même." }
    ],
    methode: [
      { etape: "Collecter", detail: "Je lis les actus informatiques et je note ce qui touche au cloud, aux licences et aux lois." },
      { etape: "Vérifier", detail: "Je remonte à la source d'origine (loi, compte rendu, communiqué) et je note sa date." },
      { etape: "Ranger", detail: "Chaque source va dans la frise ci-dessous, avec ce qu'elle m'a appris et le lien pour la consulter." },
      { etape: "Relier", detail: "Je me demande ce que ça change pour un administrateur, et je compare avec les outils de mes projets." }
    ],
    decouvertes: [
      {
        date: "2018-03-23",
        titre: "Le Cloud Act est voté aux États-Unis",
        resume: "La justice américaine peut demander des données à un fournisseur soumis au droit américain, ==même si elles sont stockées hors des États-Unis==. C'est le point de départ de mon sujet.",
        source: { label: "Texte de loi, 18 U.S.C. § 2713 (en anglais)", href: "https://www.law.cornell.edu/uscode/text/18/2713", type: "Texte de loi" }
      },
      {
        date: "2020-07-16",
        titre: "La justice européenne annule le Privacy Shield",
        resume: "Cet accord permettait d'envoyer des données personnelles vers les États-Unis. L'arrêt « Schrems II » l'annule. Un nouvel accord l'a remplacé en juillet 2023 : les règles peuvent donc changer d'un coup.",
        source: { label: "CNIL : invalidation du Privacy Shield", href: "https://www.cnil.fr/fr/le-privacy-shield", type: "Organisme officiel" }
      },
      {
        date: "2024-04-04",
        titre: "VMware : les grandes entreprises alertent l'Europe",
        resume: "Après le rachat de VMware par Broadcom, le Cigref dénonce les hausses de tarifs et les changements de licences. La dépendance n'est pas que juridique : ==un éditeur peut aussi changer ses prix==.",
        source: { label: "Le Monde Informatique : le Cigref interpelle la Commission", href: "https://www.lemondeinformatique.fr/actualites/lire-le-cigref-interpelle-la-ce-pour-contrecarrer-broadcom-93412.html", type: "Presse" }
      },
      {
        date: "2025-06-10",
        titre: "Microsoft France ne peut pas garantir",
        resume: "Au Sénat, on demande à Microsoft si les données des Français peuvent partir aux États-Unis sans l'accord de la France. Réponse sous serment : ==« Non, je ne peux pas le garantir »==, en précisant que ce n'est jamais arrivé.",
        source: { label: "Sénat : compte rendu de l'audition", href: "https://www.senat.fr/compte-rendu-commissions/20250609/ce_commande_publique.html", type: "Organisme officiel" }
      },
      {
        date: "2025-12-17",
        titre: "Un cloud à technologie Google est qualifié SecNumCloud",
        resume: "SecNumCloud est la qualification de sécurité de l'ANSSI pour le cloud. S3NS, contrôlée par Thales, l'obtient avec la technologie de Google. Les données sont protégées des lois étrangères, mais la technologie reste américaine.",
        source: { label: "S3NS : annonce de la qualification", href: "https://s3ns.io/actualite/s3ns-annonce-qualification-sec-num-cloud", type: "Éditeur" }
      },
      {
        date: "2026-03-19",
        titre: "Les hébergeurs européens portent plainte contre Broadcom",
        resume: "Le CISPE, qui réunit des fournisseurs de cloud en Europe, parle de coûts VMware en hausse de plus de 1 000 %. C'est le chiffre du plaignant, à prendre avec prudence.",
        source: { label: "CISPE : communiqué de la plainte (en anglais)", href: "https://www.cispe.cloud/cispe-files-competition-complaint-against-broadcom", type: "Association professionnelle" }
      },
      {
        date: "2026-04-09",
        titre: "L'État veut sortir de ses dépendances",
        resume: "La DINUM, qui pilote le numérique de l'État, annonce qu'elle quitte Windows pour Linux. Chaque ministère doit préparer un plan : postes, antivirus, bases de données, ==virtualisation et équipements réseau==.",
        source: { label: "Ministère de l'Économie : communiqué de presse", href: "https://presse.economie.gouv.fr/souverainete-numerique-letat-accelere-la-reduction-de-ses-dependances-extra-europeennes/", type: "Organisme officiel" }
      },
      {
        date: "2026-04-14",
        titre: "Un décret protège les données sensibles de l'État",
        resume: "Pour ses données les plus sensibles, l'État doit choisir un cloud privé protégé contre l'accès d'un pays étranger. Cela se prouve par une qualification de l'ANSSI ou un équivalent européen.",
        source: { label: "Légifrance : décret n° 2026-272", href: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053900789", type: "Texte de loi" }
      },
      {
        date: "2026-04-24",
        titre: "Les données de santé quittent Microsoft pour Scaleway",
        resume: "La Plateforme des données de santé choisit un hébergeur français, avec 350 exigences techniques. La migration est prévue entre fin 2026 et début 2027 : ==changer de cloud prend des mois==.",
        source: { label: "IT-Connect : Scaleway remplace Microsoft", href: "https://www.it-connect.fr/la-france-remplace-microsoft-par-scaleway-pour-heberger-les-donnees-de-sante/", type: "Presse" }
      },
      {
        date: "2026-06-03",
        titre: "L'Europe propose quatre niveaux de souveraineté",
        resume: "Le projet de loi européen CADA classe les clouds de 1 (données stockées en Europe) à 4 (contrôle complet, sans influence d'un autre pays). C'est une proposition, pas encore une loi.",
        source: { label: "Commission européenne : Cloud and AI Development Act (en anglais)", href: "https://digital-strategy.ec.europa.eu/en/policies/cloud-and-ai-development-act", type: "Organisme officiel" }
      }
    ],
    references: [
      { label: "ANSSI : sa position sur le cloud et SecNumCloud", href: "https://cyber.gouv.fr/secnumcloud-pour-les-fournisseurs-de-services-cloud" },
      { label: "ANSSI : clouds en cours de qualification SecNumCloud", href: "https://cyber.gouv.fr/offre-de-service/solutions-certifiees-et-qualifiees/services-de-securite-evalue/solutions-en-cours-de-qualification/prestataires-secnumcloud" }
    ],
    synthese:
      "Il y a deux dépendances : la loi (qui peut accéder à mes données ?) et l'éditeur (que faire s'il change ses prix ?). Une entreprise ne peut pas tout remplacer d'un coup. Je commencerais par ==lister les outils et repérer les données sensibles==, puis je choisirais pour elles un hébergeur européen. Pour le reste, je préférerais des logiciels dont on peut sortir facilement, comme Proxmox ou GLPI. Mais un logiciel libre n'est pas gratuit à gérer : il faut des personnes formées, des mises à jour et des sauvegardes."
  }
};
