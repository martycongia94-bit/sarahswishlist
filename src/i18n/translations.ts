export type Language = 'it' | 'en' | 'ro';

export type CategoryId =
  | 'all'
  | 'funko'
  | 'plush'
  | 'gaming'
  | 'streaming'
  | 'accessories'
  | 'favorites';

export type SortOrder = 'default' | 'az' | 'za';

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    catalog: string;
    favorites: string;
    howItWorks: string;
    languageLabel: string;
  };
  hero: {
    kickerPrefix: string;
    wishlistCountUnit: string;
    savedCountUnit: string;
    subtitle: string;
    intro: string;
    exploreCta: string;
    favoritesCta: string;
    imageAlt: string;
  };
  categories: Record<CategoryId, string>;
  statuses: {
    available: string;
    reserved: string;
    purchase_declared: string;
    confirmed: string;
    received: string;
  };
  controls: {
    searchPlaceholder: string;
    searchLabel: string;
    clearSearch: string;
    sortLabel: string;
    sortDefault: string;
    sortAz: string;
    sortZa: string;
    showingPrefix: string;
    showingMiddle: string;
    showingSuffix: string;
    resetFilters: string;
    myReservationsButton: string;
  };
  card: {
    reserveButton: string;
    reservingButton: string;
    buyButton: string;
    buyAriaPrefix: string;
    linkUpdating: string;
    storePending: string;
    addFavorite: string;
    removeFavorite: string;
    imagePendingNote: string;
    receivedLabel: string;
  };
  reservation: {
    modalTitle: string;
    modalSubtitle: string;
    codeLabel: string;
    copyCode: string;
    copiedCode: string;
    expiresLabel: string;
    expiryRule: string;
    goToStore: string;
    noteLabel: string;
    notePlaceholder: string;
    declareBoughtButton: string;
    cancelReservationButton: string;
    declaredSuccessTitle: string;
    declaredSuccessBody: string;
    cancelledSuccess: string;
    lookupHeading: string;
    lookupPlaceholder: string;
    lookupButton: string;
    lookupNotFound: string;
    activeBannerTitle: string;
    manageButton: string;
    errorAlreadyReserved: string;
    errorLimitReached: string;
    errorNotSynced: string;
    errorExpired: string;
    close: string;
  };
  favoritesBar: {
    title: string;
    copyList: string;
    copied: string;
    clearAll: string;
    confirmClear: string;
    cancelClear: string;
  };
  empty: {
    searchTitle: string;
    searchBody: string;
    favoritesTitle: string;
    favoritesBody: string;
    backToAll: string;
  };
  deliverySection: {
    heading: string;
      point1: "Gli acquisti si completano su Throne.",
      point2: "Throne gestisce il pagamento e le modalità di consegna.",
      point3: "L’indirizzo privato di Sarah non viene mostrato nella wishlist.",
      point4: "Controlla il prezzo finale e le eventuali spese su Throne.",
      point5: "Non occorre chiedere a Sarah il suo indirizzo.",
      amazonCta: "Open Sarah's Amazon Wishlist",
      authorizedNoteTitle: 'Public instructions authorized by Sarah',
    },
    howItWorks: {
      heading: 'How it works',
      lead: "Choose a gift from the catalog. Buy it directly from the cart or reserve it to help avoid duplicates.",
      step1Title: "01. Choose and reserve ♡",
      step1Body: "Reservations are optional: hold the gift for 24 hours and keep your private code.",
      step2Title: "02. Buy on Throne",
      step2Body: "Open Throne from your cart or reservation. Gifts are purchased individually; final prices and shipping are shown on Throne.",
      step3Title: "03. Report your purchase",
      step3Body: "If you reserved a gift, return with your code and tap “I bought this gift” only after payment. Sarah can review your declaration.",
      privacyNote:
        "Privacy notice: this site processes no payments and never exposes other visitors' data or Sarah's private addresses.",
    },
    footer: {
      tagline: 'A little world of wishes, all for Sarah ♡',
      disclaimer:
        'External links direct to official brands or third-party retailers responsible for stock, pricing, and fulfillment.',
      localPrivacy:
        'Favorites and your own reservation codes are stored locally on your device.',
      privateAreaButton: "Sarah's private area ♡",
    },
    admin: {
      title: "Sarah's private area ♡",
      subtitle:
        'Manage wishes, store links, reservations, purchase confirmations, private addresses, and public instructions.',
      close: 'Back to wishlist',
      signOut: 'Sign out',
      loginTitle: 'Private sign-in for Sarah',
      loginSubtitle:
        'Sign in with your authorized account to manage the wishlist, reservations, and private delivery details.',
      googleLogin: 'Sign in with Google',
      emailLabel: 'Email',
      passwordLabel: 'Password',
      signInEmail: 'Sign in with Email & Password',
      registerInvite: 'First sign-in via invite (set password)',
      forgotPassword: 'Forgot password? Send reset email',
      resetSent: 'Password reset email sent.',
      providerNotice:
        'Note: Email/Password sign-in requires the Email/Password provider to be enabled in the Firebase Console; Google Sign-In works immediately.',
      verifyEmailTitle: 'Verify your email address',
      verifyEmailBody:
        'To protect private addresses, Firebase requires email verification before unlocking the private dashboard.',
      resendVerification: 'Resend verification email',
      verificationSent: 'Verification email sent! Please check your inbox.',
      refreshStatus: 'I verified, refresh status',
      unauthorizedTitle: 'Account not authorized',
      unauthorizedBody:
        "This account is not authorized as an administrator of Sarah's Wishlist ♡.",
      tabs: {
        products: 'Products & Links',
        reservations: 'Reservations & Purchases',
        addresses: 'Private Addresses',
        publicNotes: 'Public Guidance',
        security: 'Security & Password',
      },
      productsPanel: {
        addNew: 'Add new wish',
        syncInitial: 'Sync catalog & new links to database',
        syncedSuccess: 'Catalog updated in Firestore successfully.',
        editItem: 'Edit',
        receivedToggle: 'Mark as received ♡',
        receivedBadge: 'Received ♡',
        pendingBadge: 'Available',
        deleteConfirm: 'Confirm delete',
        deleteAction: 'Delete',
        cancel: 'Cancel',
        save: 'Save product',
        nameLabel: 'Product name',
        brandLabel: 'Brand / Series',
        categoryLabel: 'Category',
        storeLabel: 'Store name (e.g. Amazon.it, Elgato)',
        urlLabel: 'Product URL (https://...)',
        imageLabel: 'Image URL (https://... or /products/...)',
        imageHint:
          'Leave empty to display the graphic placeholder with the product name.',
        descItLabel: 'Description (Italian)',
        descEnLabel: 'Description (English)',
        descRoLabel: 'Description (Romanian)',
        savedMessage: 'Product saved.',
      },
      reservationsPanel: {
        heading: 'Active reservations, purchase declarations & received gifts',
        empty: 'No active reservations or declared purchases right now.',
        confirmPurchase: 'Confirm purchase',
        rejectDeclaration: 'Reject & restore',
        restoreAvailable: 'Restore available',
        markReceived: 'Mark as received ♡',
        buyerNotePrefix: 'Visitor note:',
        expiresAtPrefix: 'Reservation expires:',
        declaredAtPrefix: 'Declared at:',
      },
      addressesPanel: {
        heading: 'Private delivery addresses (visible only to Sarah)',
        privacyBanner:
          'This data is protected by server-side Firestore rules and is never exposed to visitors, public code, or external stores.',
        recipientName: 'Recipient name',
        streetAddress: 'Delivery address (street, number, apartment)',
        cityAndPostal: 'City and postal code',
        country: 'Country',
        amazonLockerName: 'Amazon Locker or pickup point name',
        amazonLockerAddress: 'Pickup point / Locker address',
        privateInstructions: 'Additional private gift delivery instructions',
        saveButton: 'Save private addresses',
        savedMessage: 'Private addresses saved securely.',
      },
      publicPanel: {
        heading: 'Public instructions for visitors',
        intro:
          'Explicitly choose what visitors may see in the "How to get a gift to Sarah ♡" section. Never enter a private home address here unless you intend to share it publicly.',
        amazonWishlistUrl: 'Link to your Amazon Wishlist (optional)',
        showAmazonWishlist: 'Show Amazon Wishlist link to visitors',
        publicDeliveryNote:
          'Non-sensitive public delivery instructions or private contact method (optional)',
        showPublicDeliveryNote: 'Show these instructions to visitors',
        hideReceivedFromVisitors:
          'Keep gifts marked as Received hidden from visitors',
        saveButton: 'Save public settings',
        savedMessage: 'Public settings updated.',
      },
      securityPanel: {
        heading: "Account security & Sarah's access",
        signedInAs: 'Signed in as:',
        changePasswordHeading: 'Change password',
        currentPassword: 'Current password',
        newPassword: 'New password (minimum 8 characters)',
        confirmPassword: 'Confirm new password',
        updatePasswordButton: 'Update password',
        passwordUpdated: 'Password updated successfully.',
        passwordMismatch: 'The new passwords do not match.',
        passwordTooShort: 'New password must be at least 8 characters.',
        googleAccountNotice:
          'You are signed in with Google: your password is managed through your Google Account.',
        sendResetEmail: 'Send password reset link by email',
        inviteHeading: "Sarah's authorized personal email",
        inviteHelp:
          "Set Sarah's personal email so she can sign in independently without relying on the site creator.",
        inviteEmailLabel: "Sarah's authorized email",
        saveInviteButton: 'Save authorized email',
        inviteSaved: 'Authorized email updated.',
      },
    },
  },
  ro: {
    meta: {
      title: "Sarah's Wishlist ♡",
      description: 'O mică lume de dorințe, toată pentru Sarah ♡',
    },
    nav: {
      catalog: 'Catalog',
      favorites: 'Favorite ♡',
      howItWorks: 'Cum funcționează',
      languageLabel: 'Selectează limba',
    },
    hero: {
      kickerPrefix: 'Colecție selectată',
      wishlistCountUnit: 'dorințe disponibile',
      savedCountUnit: 'favorite',
      subtitle: 'O mică lume de dorințe, toată pentru Sarah ♡',
      intro:
        'De la figurine de colecție și plușuri anime până la componente PC pentru gaming și streaming: rezervă o dorință pentru a evita cadourile duble și cumpără direct din magazine oficiale sau de încredere.',
      exploreCta: 'Explorează dorințele',
      favoritesCta: 'Vezi favorite ♡',
      imageAlt:
        'Compoziție pastelată pentru lista de dorințe a lui Sarah cu accesorii anime și gaming',
    },
    categories: {
      all: 'Toate dorințele',
      funko: 'Funko Pop! Anime',
      plush: 'Plușuri Anime',
      gaming: 'Gaming și PC',
      streaming: 'Streaming și Live',
      accessories: 'Accesorii și Cadouri',
      favorites: 'Favorite ♡',
    },
    statuses: {
      available: 'Disponibil',
      reserved: 'Rezervat',
      purchase_declared: 'Achiziție declarată',
      confirmed: 'Achiziție confirmată',
      received: 'Primit',
    },
    controls: {
      searchPlaceholder: 'Caută o dorință, model sau magazin...',
      searchLabel: 'Caută produse în wishlist',
      clearSearch: 'Șterge căutarea',
      sortLabel: 'Sortare',
      sortDefault: 'Ordine selectată',
      sortAz: 'Alfabetic (A → Z)',
      sortZa: 'Alfabetic (Z → A)',
      showingPrefix: 'Se afișează',
      showingMiddle: 'din',
      showingSuffix: 'dorințe disponibile',
      resetFilters: 'Resetează filtrele',
      myReservationsButton: 'Gestionează rezervarea',
    },
    card: {
      reserveButton: 'Rezervă acest cadou ♡',
      reservingButton: 'Se rezervă...',
      buyButton: 'Cumpără din magazin',
      buyAriaPrefix: 'Cumpără din magazin (se deschide într-o filă nouă):',
      linkUpdating: 'Link în actualizare',
      storePending: 'Magazin în curs de verificare',
      addFavorite: 'Adaugă la favorite',
      removeFavorite: 'Elimină de la favorite',
      imagePendingNote: 'Previzualizare grafică a modelului',
      receivedLabel: 'Primit ♡',
    },
    reservation: {
      modalTitle: 'Cadou rezervat pentru 24 de ore ♡',
      modalSubtitle:
        'Acest produs a fost ascuns temporar pentru ceilalți vizitatori. Păstrează codul privat pentru a declara achiziția sau a anula rezervarea.',
      codeLabel: 'Codul tău privat de rezervare',
      copyCode: 'Copiază codul',
      copiedCode: 'Cod copiat',
      expiresLabel: 'Expirare automată:',
      expiryRule:
        'Dacă nu declari achiziția în 24 de ore, produsul devine automat disponibil din nou.',
      goToStore: 'Cumpără din magazin',
      noteLabel: 'Mesaj scurt pentru Sarah (opțional, nu introduce date personale)',
      notePlaceholder: 'Ex. La mulți ani, Sarah! — Un prieten',
      declareBoughtButton: 'Am cumpărat acest cadou ♡',
      cancelReservationButton: 'Anulează rezervarea',
      declaredSuccessTitle: 'Declarație trimisă către Sarah ♡',
      declaredSuccessBody:
        'Sarah a fost notificată în zona sa privată și va confirma cadoul manual. Mulțumim!',
      cancelledSuccess:
        'Rezervare anulată: produsul este din nou disponibil în wishlist.',
      lookupHeading: 'Ai deja un cod de rezervare?',
      lookupPlaceholder: 'Ex. SARAH-XXXX-XXXX-XXXX',
      lookupButton: 'Deschide rezervarea',
      lookupNotFound: 'Nu a fost găsită nicio rezervare activă pentru acest cod.',
      activeBannerTitle: 'Ai rezervări active salvate pe acest dispozitiv',
      manageButton: 'Gestionează',
      errorAlreadyReserved:
        'Această dorință a fost tocmai rezervată sau cumpărată de alt vizitator.',
      errorLimitReached:
        'Poți avea maximum 3 rezervări active simultan pe acest dispozitiv.',
      errorNotSynced:
        'Rezervările partajate devin active imediat ce Sarah sincronizează catalogul din zona privată.',
      errorExpired:
        'Această rezervare a expirat după 24 de ore și produsul este din nou disponibil.',
      close: 'Închide',
    },
    favoritesBar: {
      title: 'Dorințele tale favorite salvate în browser',
      copyList: 'Copiază lista',
      copied: 'Listă copiată',
      clearAll: 'Golește favoritele',
      confirmClear: 'Confirmă golirea',
      cancelClear: 'Anulează',
    },
    empty: {
      searchTitle: 'Nicio dorință găsită',
      searchBody:
        'Încearcă să modifici cuvintele căutate sau să selectezi o altă categorie.',
      favoritesTitle: 'Nicio dorință favorită salvată încă ♡',
      favoritesBody:
        'Apasă inima ♡ pe orice produs pentru a salva ideile de cadouri local pe dispozitivul tău.',
      backToAll: 'Înapoi la toate dorințele',
    },
    deliverySection: {
      heading: 'Cum să îi trimiți un cadou lui Sarah ♡',
      point1: "Purchases are completed on Throne.",
      point2: "Throne handles payment and delivery arrangements.",
      point3: "Sarah’s private address is not displayed on the wishlist.",
      point4: "Check the final price and any fees on Throne.",
      point5: "You do not need to ask Sarah for her address.",
      amazonCta: 'Deschide Lista de Dorințe Amazon a lui Sarah',
      authorizedNoteTitle: 'Instrucțiuni publice autorizate de Sarah',
    },
    howItWorks: {
      heading: 'Cum funcționează',
      lead: "Alege un cadou din catalog. Îl poți cumpăra direct din coș sau îl poți rezerva pentru a evita dublurile.",
      step1Title: "01. Alege și rezervă ♡",
      step1Body: "Rezervarea este opțională: blochează cadoul pentru 24 de ore și păstrează codul privat.",
      step2Title: "02. Cumpără pe Throne",
      step2Body: "Deschide Throne din coș sau din rezervare. Cadourile se cumpără individual; prețul final și livrarea sunt afișate pe Throne.",
      step3Title: "03. Declară achiziția",
      step3Body: "Dacă ai rezervat cadoul, revino cu codul și apasă „Am cumpărat acest cadou” doar după plată. Sarah poate verifica declarația.",
      privacyNote:
        'Notă de confidențialitate: acest site nu procesează plăți și nu afișează datele altor vizitatori sau adresele private ale lui Sarah.',
    },
    footer: {
      tagline: 'O mică lume de dorințe, toată pentru Sarah ♡',
      disclaimer:
        'Linkurile externe trimit către branduri oficiale sau comercianți terți responsabili pentru stoc, preț și livrare.',
      localPrivacy:
        'Favoritele și codurile tale de rezervare sunt salvate local pe dispozitiv.',
      privateAreaButton: 'Zona privată Sarah ♡',
    },
    admin: {
      title: 'Zona privată Sarah ♡',
      subtitle:
        'Gestionează dorințele, linkurile magazinelor, rezervările, confirmările de achiziție, adresele private și indicațiile publice.',
      close: 'Înapoi la wishlist',
      signOut: 'Deconectare',
      loginTitle: 'Autentificare securizată pentru Sarah',
      loginSubtitle:
        'Conectează-te cu contul tău autorizat pentru a gestiona lista, rezervările și adresele private de livrare.',
      googleLogin: 'Conectare cu Google',
      emailLabel: 'Email',
      passwordLabel: 'Parolă',
      signInEmail: 'Conectare cu Email și Parolă',
      registerInvite: 'Prima conectare prin invitație (creează parolă)',
      forgotPassword: 'Ai uitat parola? Trimite email de resetare',
      resetSent: 'Emailul de resetare a parolei a fost trimis.',
      providerNotice:
        'Notă: pentru autentificarea cu Email și Parolă, providerul Email/Password trebuie activat în Firebase Console; conectarea cu Google este deja activă.',
      verifyEmailTitle: 'Verifică adresa de email',
      verifyEmailBody:
        'Pentru protejarea adreselor private, Firebase solicită verificarea emailului înainte de a debloca zona privată.',
      resendVerification: 'Retrimite emailul de verificare',
      verificationSent: 'Email de verificare trimis! Verifică căsuța poștală.',
      refreshStatus: 'Am verificat, actualizează starea',
      unauthorizedTitle: 'Cont neautorizat',
      unauthorizedBody:
        'Acest cont nu este autorizat ca administrator pentru Sarah’s Wishlist ♡.',
      tabs: {
        products: 'Produse și Linkuri',
        reservations: 'Rezervări și Achiziții',
        addresses: 'Adrese private',
        publicNotes: 'Indicații publice',
        security: 'Securitate și Parolă',
      },
      productsPanel: {
        addNew: 'Adaugă dorință nouă',
        syncInitial: 'Sincronizează catalogul și linkurile noi în baza de date',
        syncedSuccess: 'Catalogul a fost actualizat în Firestore cu succes.',
        editItem: 'Editează',
        receivedToggle: 'Marchează ca primit ♡',
        receivedBadge: 'Primit ♡',
        pendingBadge: 'Disponibil',
        deleteConfirm: 'Confirmă ștergerea',
        deleteAction: 'Șterge',
        cancel: 'Anulează',
        save: 'Salvează produsul',
        nameLabel: 'Numele produsului',
        brandLabel: 'Brand / Serie',
        categoryLabel: 'Categorie',
        storeLabel: 'Nume magazin (ex. Amazon.it, Elgato)',
        urlLabel: 'URL pagină produs (https://...)',
        imageLabel: 'URL imagine (https://... sau /products/...)',
        imageHint:
          'Lasă gol pentru a afișa cadrul grafic elegant cu numele produsului.',
        descItLabel: 'Descriere (Italiană)',
        descEnLabel: 'Descriere (Engleză)',
        descRoLabel: 'Descriere (Română)',
        savedMessage: 'Produs salvat.',
      },
      reservationsPanel: {
        heading: 'Rezervări active, achiziții declarate și cadouri primite',
        empty: 'Nu există rezervări active sau achiziții declarate momentan.',
        confirmPurchase: 'Confirmă achiziția',
        rejectDeclaration: 'Respinge și restaurează',
        restoreAvailable: 'Restaurează disponibil',
        markReceived: 'Marchează ca primit ♡',
        buyerNotePrefix: 'Mesaj vizitator:',
        expiresAtPrefix: 'Expiră la:',
        declaredAtPrefix: 'Declarat la:',
      },
      addressesPanel: {
        heading: 'Adrese private de livrare (vizibile doar pentru Sarah)',
        privacyBanner:
          'Aceste date sunt protejate prin reguli Firestore pe server și nu sunt expuse niciodată vizitatorilor, codului public sau magazinelor externe.',
        recipientName: 'Numele destinatarului',
        streetAddress: 'Adresa de livrare (stradă, număr, apartament)',
        cityAndPostal: 'Oraș și cod poștal',
        country: 'Țară',
        amazonLockerName: 'Nume Amazon Locker sau punct de ridicare',
        amazonLockerAddress: 'Adresa punctului de ridicare / Locker',
        privateInstructions: 'Instrucțiuni private suplimentare pentru livrare',
        saveButton: 'Salvează adresele private',
        savedMessage: 'Adresele private au fost salvate în siguranță.',
      },
      publicPanel: {
        heading: 'Indicații publice pentru vizitatori',
        intro:
          'Alege explicit ce pot vedea vizitatorii în secțiunea „Cum să îi trimiți un cadou lui Sarah ♡”. Nu introduce aici adresa privată de acasă decât dacă vrei să fie publică.',
        amazonWishlistUrl: 'Link către Lista de Dorințe Amazon (opțional)',
        showAmazonWishlist: 'Afișează vizitatorilor linkul către Lista Amazon',
        publicDeliveryNote:
          'Instrucțiuni publice nesensibile sau metodă privată de contact (opțional)',
        showPublicDeliveryNote: 'Afișează aceste instrucțiuni vizitatorilor',
        hideReceivedFromVisitors:
          'Păstrează cadourile marcate ca Primit ascunse pentru vizitatori',
        saveButton: 'Salvează setările publice',
        savedMessage: 'Setările publice au fost actualizate.',
      },
      securityPanel: {
        heading: 'Securitatea contului și accesul lui Sarah',
        signedInAs: 'Conectat ca:',
        changePasswordHeading: 'Schimbă parola',
        currentPassword: 'Parola curentă',
        newPassword: 'Parola nouă (minim 8 caractere)',
        confirmPassword: 'Confirmă parola nouă',
        updatePasswordButton: 'Actualizează parola',
        passwordUpdated: 'Parola a fost actualizată cu succes.',
        passwordMismatch: 'Cele două parole noi nu coincid.',
        passwordTooShort: 'Parola nouă trebuie să aibă cel puțin 8 caractere.',
        googleAccountNotice:
          'Ești conectat cu Google: parola este gestionată direct din Contul tău Google.',
        sendResetEmail: 'Trimite link de resetare a parolei pe email',
        inviteHeading: 'Emailul personal autorizat al lui Sarah',
        inviteHelp:
          'Specifică emailul personal al lui Sarah pentru ca ea să se poată conecta independent fără a depinde de creatorul site-ului.',
        inviteEmailLabel: 'Email autorizat pentru Sarah',
        saveInviteButton: 'Salvează emailul autorizat',
        inviteSaved: 'Emailul autorizat a fost actualizat.',
      },
    },
  },
};
