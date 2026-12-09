const STORAGE_KEY = "via-italia-mvp-v1";
const ACCOUNTS_STORAGE_KEY = "via-italia-local-accounts-v1";
const SESSION_STORAGE_KEY = "via-italia-local-session-v1";
let currentStorageKey = STORAGE_KEY;
let currentAccount = null;

const phases = {
  brazil: {
    number: "01",
    eyebrow: "FASE 01 · BRASIL",
    title: "Primeiro, deixe<br><em>tudo pronto por aqui.</em>",
    description: "Você vai como cidadão italiano e, depois, sua família. Vamos organizar os documentos e as confirmações na ordem certa.",
    checklistTitle: "Antes de sair do Brasil",
    subtitle: "Comece pelas confirmações que podem mudar todo o seu planejamento.",
  },
  italy: {
    number: "02",
    eyebrow: "FASE 02 · ITÁLIA",
    title: "Chegue com calma.<br><em>Resolva uma coisa por vez.</em>",
    description: "Depois da chegada, confirme os passos com o Comune e os serviços locais para estabelecer sua residência.",
    checklistTitle: "Seus primeiros passos na Itália",
    subtitle: "A ordem e os documentos exatos devem ser confirmados com o Comune escolhido.",
  },
  family: {
    number: "03",
    eyebrow: "FASE 03 · FAMÍLIA",
    title: "Sua família também<br><em>vai ter um plano.</em>",
    description: "Prepare cada caso com antecedência: nacionalidade, vínculo familiar e regras aplicáveis podem mudar o procedimento.",
    checklistTitle: "Preparar a chegada da família",
    subtitle: "Confirme o caminho oficial para cada familiar antes de solicitar documentos ou comprar passagens.",
  },
  other: {
    number: "04",
    eyebrow: "OUTRAS SITUAÇÕES",
    title: "Uma pendência de cada vez.<br><em>Você também consegue.</em>",
    description: "Use este espaço para organizar outros assuntos da mudança ou tarefas pessoais, com notas, documentos e lembretes.",
    checklistTitle: "Suas tarefas personalizadas",
    subtitle: "Adicione qualquer pendência e organize-a como preferir.",
  }
};

const references = {
  consular: {
    label: "Localizar consulado italiano",
    url: "https://www.esteri.it/it/ministero/struttura/laretediplomatica/"
  },
  services: {
    label: "Serviços consulares italianos",
    url: "https://www.esteri.it/it/servizi-consolari-e-visti/"
  },
  euFamily: {
    label: "Direitos de residência da família na UE",
    url: "https://europa.eu/youreurope/citizens/residence/family-residence-rights/index_en.htm"
  },
  apostille: {
    label: "Orientações sobre Apostila da Haia · CNJ",
    url: "https://www.cnj.jus.br/poder-judiciario/relacoes-internacionais/apostila-da-haia/"
  },
  euResidence: {
    label: "Guia da UE: residência e formalidades",
    url: "https://europa.eu/youreurope/citizens/residence/documents-formalities/index_en.htm"
  },
  anpr: {
    label: "Portal oficial ANPR",
    url: "https://www.anagrafenazionale.interno.it/"
  },
  taxAgency: {
    label: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/home"
  },
  aire: {
    label: "AIRE · Ministério das Relações Exteriores da Itália",
    url: "https://www.esteri.it/it/servizi-opportunita/italiani-all-estero/aire_0/"
  },
  fastIt: {
    label: "Portal consular FAST IT",
    url: "https://serviziconsolarionline.esteri.it/ScoFE/index.sco"
  },
  citizenship: {
    label: "Cidadania italiana · Ministério das Relações Exteriores",
    url: "https://www.esteri.it/it/servizi-opportunita/servizi-per-il-cittadino-straniero/cittadinanza/"
  },
  juntas: {
    label: "Juntas Comerciais · Governo Federal",
    url: "https://www.gov.br/empresas-e-negocios/pt-br/drei/juntas-comerciais"
  }
};

const taskCatalog = {
  brazil: [
    {
      id: "confirm-case",
      title: "Confirme seu caso com o Comune de destino",
      description: "Pergunte quais comprovantes e documentos são exigidos para declarar residência, se há formulário local e se é necessário agendamento. Anote a resposta e a data.",
      stage: "Faça isso antes de pedir certidões",
      priority: "Comece por aqui",
      source: "consular"
    },
    {
      id: "check-passports",
      title: "Confira passaporte e documentos de viagem",
      description: "Verifique a validade e a documentação de viagem exigida para você. Para familiares, confirme individualmente as regras de entrada conforme a nacionalidade e o vínculo.",
      stage: "Antes de comprar passagens",
      priority: "Importante",
      source: "services"
    },
    {
      id: "ask-records",
      title: "Peça a lista escrita de registros civis necessários",
      description: "Confirme com o Comune ou consulado quais certidões são necessárias, de quem, em qual formato e se há limite de emissão. Não presuma que uma lista genérica serve para todos.",
      stage: "Depois de confirmar o caso",
      priority: "Importante",
      source: "consular"
    },
    {
      id: "verify-apostille-translation",
      title: "Confirme apostila e tradução antes de contratar",
      description: "Pergunte à autoridade que receberá cada documento se exige Apostila da Haia, tradução para italiano e qual método de tradução aceita. Requisitos e ordem podem variar.",
      stage: "Antes de apostilar ou traduzir",
      priority: "Importante",
      source: "apostille"
    },
    {
      id: "organize-records",
      title: "Organize originais, cópias e comprovantes",
      description: "Monte uma pasta por pessoa com originais, cópias digitais legíveis e comprovantes de agendamentos. Mantenha cópias protegidas e não envie documentos pessoais para serviços desconhecidos.",
      stage: "Enquanto prepara os documentos",
      priority: "Planejamento",
      source: "consular"
    },
    {
      id: "check-tax-code",
      title: "Verifique se você já tem codice fiscale",
      description: "Se já possui um código fiscal italiano, localize o comprovante. Caso não tenha, confirme com o consulado ou com a Agenzia delle Entrate como e quando solicitá-lo para a sua situação.",
      stage: "Antes da mudança, se aplicável",
      priority: "Planejamento",
      source: "services"
    },
    {
      id: "check-aire",
      title: "Confira ou atualize seu cadastro AIRE antes da mudança",
      description: "Se sua cidadania italiana já foi reconhecida e você mora fora da Itália, confira no FAST IT ou no consulado competente se o AIRE e seus dados civis estão atualizados. O AIRE organiza o registro consular; não substitui passaporte, não é visto e não concede cidadania aos familiares.",
      stage: "Antes de embarcar, se aplicável",
      priority: "Importante",
      source: "aire"
    }
  ],
  italy: [
    {
      id: "secure-address",
      title: "Confirme uma moradia e quais comprovantes terá",
      description: "Pergunte ao Comune que prova de moradia aceita para o pedido de residência e quais condições se aplicam ao seu endereço. A lista pode depender do caso.",
      stage: "Antes do pedido de residência",
      priority: "Comece por aqui",
      source: "anpr"
    },
    {
      id: "register-residence",
      title: "Solicite a inscrição de residência no Comune",
      description: "Consulte o Ufficio Anagrafe do Comune sobre formulário, documentos, agendamento e verificação do endereço. Como você está se mudando para seu próprio país, confirme as regras nacionais aplicáveis; guarde o protocolo e acompanhe eventuais pedidos complementares.",
      stage: "Após estabelecer moradia",
      priority: "Importante",
      source: "anpr"
    },
    {
      id: "verify-fiscal-code",
      title: "Confirme seus dados fiscais e codice fiscale",
      description: "Verifique se o código fiscal existente está correto e quais comprovantes serão necessários para os serviços que pretende utilizar. Procure a Agenzia delle Entrate se precisar corrigir ou obter informações.",
      stage: "Na chegada ou quando necessário",
      priority: "Importante",
      source: "taxAgency"
    },
    {
      id: "health-service",
      title: "Consulte a inscrição no serviço de saúde local",
      description: "Pergunte à ASL competente quais documentos e critérios se aplicam à sua situação para acessar o Servizio Sanitario Nazionale e escolher um médico, quando elegível.",
      stage: "Depois de confirmar sua residência",
      priority: "Planejamento",
      source: "euResidence"
    },
    {
      id: "identity-card",
      title: "Pergunte como solicitar sua carta d'identità",
      description: "Após confirmar sua residência, consulte o Comune sobre elegibilidade, agendamento e documentos para emitir ou renovar a identidade italiana. Não confunda este documento com passaporte.",
      stage: "Depois de confirmar a residência",
      priority: "Planejamento",
      source: "anpr"
    },
    {
      id: "update-registration",
      title: "Confira a atualização do seu registro consular",
      description: "Se você estava inscrito no AIRE, pergunte ao Comune e ao consulado como a mudança de volta à Itália afeta seu registro e se alguma ação adicional é necessária.",
      stage: "Após a mudança de residência",
      priority: "Planejamento",
      source: "consular"
    }
  ],
  family: [
    {
      id: "map-family-case",
      title: "Mapeie cada familiar e confirme o procedimento aplicável",
      description: "Registre para cada pessoa a nacionalidade, o vínculo com você e a situação atual. Confirme com o consulado italiano competente se há visto, documentação ou procedimento prévio para o caso.",
      stage: "Antes de emitir documentos ou comprar passagens",
      priority: "Comece por aqui",
      source: "consular"
    },
    {
      id: "family-entry",
      title: "Peça orientação oficial sobre entrada e residência",
      description: "Confirme o que cada familiar precisa fazer antes da viagem e depois da chegada. Como o cidadão italiano se muda para o próprio país, pergunte se se aplicam regras nacionais ou de livre circulação da UE; o vínculo, a nacionalidade e as circunstâncias podem mudar o procedimento.",
      stage: "Antes de definir a data da mudança",
      priority: "Importante",
      source: "euFamily"
    },
    {
      id: "family-records",
      title: "Solicite apenas os registros civis confirmados",
      description: "Com a lista oficial em mãos, peça certidões no formato indicado para cada familiar e verifique requisitos de emissão, apostila e tradução com a autoridade que receberá os documentos.",
      stage: "Depois de confirmar o procedimento",
      priority: "Importante",
      source: "apostille"
    },
    {
      id: "family-travel",
      title: "Confira passaporte e autorização de viagem de cada pessoa",
      description: "Verifique validade dos passaportes, requisitos de entrada e documentos de viagem de menores, se aplicável, com fontes oficiais e antes de comprar as passagens.",
      stage: "Antes de comprar passagens",
      priority: "Importante",
      source: "services"
    },
    {
      id: "family-arrival",
      title: "Prepare a etapa de residência da família na Itália",
      description: "Pergunte ao Comune e às autoridades competentes quais registros devem ser feitos após a chegada, qual documentação levar e se existe prazo ou agendamento para o seu caso.",
      stage: "Antes da chegada da família",
      priority: "Planejamento",
      source: "euFamily"
    }
  ],
  other: []
};

const taskGuides = {
  "confirm-case": {
    where: "Comece pelo Ufficio Anagrafe do Comune onde pretende morar. Se ainda estiver no Brasil, use o site oficial do Comune ou peça ao consulado que indique o contato correto.",
    steps: [
      "Informe sua situação como cidadão italiano que pretende estabelecer residência.",
      "Peça por escrito a lista de documentos, formulários, agendamentos e comprovantes de endereço.",
      "Anote o setor, o contato e a data da resposta."
    ]
  },
  "ask-records": {
    where: "Solicite a certidão ao Cartório de Registro Civil que guarda o registro. A certidão de inteiro teor só deve ser pedida se a autoridade que receber o documento confirmar que esse formato é necessário.",
    steps: [
      "Localize o cartório na certidão atual ou no registro original e peça uma cotação pelo tipo de certidão confirmado.",
      "Pergunte o preço, os documentos para solicitar, o prazo de emissão e se há custo de envio.",
      "Depois da confirmação oficial, cadastre cada certidão e registre a cotação no Orçamento."
    ],
    timing: "O prazo depende do cartório, da modalidade e da entrega. Use a previsão informada pelo próprio cartório, sem assumir um prazo padrão."
  },
  "verify-apostille-translation": {
    where: "A Apostila da Haia é feita em cartório autorizado pelo CNJ. Para tradução pública/juramentada, consulte a Junta Comercial do estado e confirme com o Comune ou consulado qual tipo de tradução e sequência aceita.",
    steps: [
      "Confirme quais documentos precisam de apostila, tradução e em qual ordem antes de contratar.",
      "Consulte a lista de cartórios autorizados no CNJ e peça cotação por documento.",
      "Localize um tradutor público/juramentado na Junta Comercial do seu estado e peça preço por página, prazo e formato de entrega.",
      "Registre cotações e prazos informados no Orçamento."
    ],
    timing: "Preço e prazo variam por cartório, estado, idioma, volume e urgência. A autoridade recebedora define se a tradução precisa vir antes ou depois da apostila.",
    links: [references.apostille, references.juntas]
  },
  "check-tax-code": {
    where: "Consulte o consulado italiano competente ou a Agenzia delle Entrate. Confirme se você já possui codice fiscale antes de solicitar outro.",
    steps: [
      "Localize o comprovante caso já tenha um código fiscal.",
      "Confirme com a autoridade o canal, os documentos e o momento adequado para solicitar ou corrigir seus dados."
    ]
  },
  "check-aire": {
    where: "Use o portal consular FAST IT ou o consulado italiano responsável pela sua residência no Brasil. A inscrição AIRE é para cidadãos italianos residentes fora da Itália.",
    steps: [
      "Confirme primeiro que a cidadania foi reconhecida e que os atos civis estão registrados.",
      "Entre no FAST IT e confira situação, endereço e estado civil; siga as instruções do consulado competente.",
      "Registre no Orçamento eventuais custos de emissão ou envio de documentos, se houver."
    ],
    timing: "O prazo de análise e atualização depende do consulado e da documentação. Consulte o andamento no portal e não conte com o AIRE como substituto de passaporte."
  },
  "check-aire": {
    where: "Para quem já é cidadão italiano e reside fora da Itália, o cadastro/atualização é tratado pelo consulado competente e pelo portal FAST IT. AIRE não é requisito de entrada nem substitui documento de viagem.",
    steps: [
      "Entre no FAST IT e confira se seu cadastro e os atos civis estão atualizados.",
      "Se não conseguir confirmar a situação, use o consulado italiano responsável pela sua residência no Brasil.",
      "Ao estabelecer residência na Itália, informe-se com o Comune sobre a atualização do registro; o procedimento depende da mudança efetiva."
    ],
    timing: "O portal e o consulado informam os próximos passos e prazos aplicáveis ao seu pedido. Não conte com o AIRE como emissão automática de passaporte."
  },
  "secure-address": {
    where: "Converse com o proprietário ou anfitrião e confirme com o Ufficio Anagrafe do Comune quais comprovantes de endereço são aceitos para o seu caso.",
    steps: [
      "Pergunte ao Comune quais documentos e declarações de moradia exige.",
      "Guarde contrato, autorização ou comprovante somente se a autoridade confirmar que são necessários."
    ]
  },
  "family-records": {
    where: "Os registros brasileiros são emitidos pelo cartório responsável. Confirme previamente com o consulado e a autoridade italiana que fará a análise.",
    steps: [
      "Confirme a lista por pessoa, o formato e as regras de tradução/apostila.",
      "Registre cada certidão confirmada na lista de documentos desta tarefa."
    ]
  }
};

const phaseElements = {
  title: document.querySelector("#phase-title"),
  description: document.querySelector("#phase-description"),
  eyebrow: document.querySelector("#phase-eyebrow"),
  checklistTitle: document.querySelector("#checklist-title"),
  subtitle: document.querySelector("#checklist-subtitle"),
  breadcrumb: document.querySelector("#breadcrumb-phase")
};

const defaultState = {
  profile: {
    citizenshipStatus: "unknown",
    citizenshipRoute: "unknown",
    aireStatus: "unknown",
    childrenSituation: "unknown",
    destination: "",
    family: [],
    onboardingComplete: false
  },
  activePhase: "brazil",
  completed: [],
  showCompletedLast: false,
  taskData: {},
  appointments: [],
  budgetItems: [],
  customTasks: []
};

let state = structuredClone(defaultState);
let toastTimer;
let attachmentsDatabasePromise;
let attachmentDatabase;
let fileLibraryItems = [];
let fileLibraryObjectUrls = [];
let calendarCursor = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let selectedCalendarDate = toDateKey(new Date());
let attachmentObjectUrls = [];

function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function toDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function createId(prefix) {
  const id = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}-${id}`;
}

function loadState(storageKey = currentStorageKey) {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return structuredClone(defaultState);
    const parsed = JSON.parse(saved);
    const profile = parsed.profile || {};
    const activePhase = Object.hasOwn(phases, parsed.activePhase) ? parsed.activePhase : "brazil";
    const taskData = {};
    if (parsed.taskData && typeof parsed.taskData === "object" && !Array.isArray(parsed.taskData)) {
      Object.entries(parsed.taskData).slice(0, 300).forEach(([id, value]) => {
        if (!value || typeof value !== "object") return;
        taskData[id] = {
          status: ["todo", "in_progress", "completed"].includes(value.status) ? value.status : "todo",
          notes: typeof value.notes === "string" ? value.notes.slice(0, 2000) : "",
          reminderDate: isValidDate(value.reminderDate) ? value.reminderDate : "",
          requestDate: isValidDate(value.requestDate) ? value.requestDate : "",
          expectedDays: Number.isInteger(value.expectedDays) && value.expectedDays >= 0 && value.expectedDays <= 3650
            ? value.expectedDays
            : "",
          documents: Array.isArray(value.documents)
            ? value.documents.filter((item) => item && typeof item.id === "string" && typeof item.name === "string")
              .slice(0, 30)
              .map((item) => ({ id: item.id.slice(0, 100), name: item.name.slice(0, 120) }))
            : []
        };
      });
    }
    const appointments = Array.isArray(parsed.appointments)
      ? parsed.appointments.filter((item) => item && typeof item.id === "string" && typeof item.title === "string" && isValidDate(item.date))
        .slice(0, 300)
        .map((item) => ({
          id: item.id.slice(0, 100),
          title: item.title.slice(0, 100),
          date: item.date,
          time: typeof item.time === "string" && /^\d{2}:\d{2}$/.test(item.time) ? item.time : "",
          notes: typeof item.notes === "string" ? item.notes.slice(0, 240) : ""
        }))
      : [];
    const customTasks = Array.isArray(parsed.customTasks)
      ? parsed.customTasks.filter((item) =>
        item && typeof item.id === "string" && typeof item.title === "string" && Object.hasOwn(phases, item.phase)
      ).slice(0, 300).map((item) => ({
        id: item.id.slice(0, 100),
        title: item.title.slice(0, 100),
        description: typeof item.description === "string" ? item.description.slice(0, 500) : "",
        phase: item.phase,
        stage: "Tarefa personalizada",
        priority: "Sua tarefa"
      }))
      : [];
    return {
      profile: {
        citizenshipStatus: ["citizen", "pending", "relative", "unknown"].includes(profile.citizenshipStatus)
          ? profile.citizenshipStatus
          : defaultState.profile.citizenshipStatus,
        citizenshipRoute: ["descent", "marriage", "judicial", "naturalization", "other", "unknown"].includes(profile.citizenshipRoute)
          ? profile.citizenshipRoute
          : defaultState.profile.citizenshipRoute,
        aireStatus: ["registered", "not_registered", "unknown", "not_applicable"].includes(profile.aireStatus)
          ? profile.aireStatus
          : defaultState.profile.aireStatus,
        childrenSituation: ["minors", "adults", "both", "unknown"].includes(profile.childrenSituation)
          ? profile.childrenSituation
          : defaultState.profile.childrenSituation,
        destination: typeof profile.destination === "string" ? profile.destination.slice(0, 80) : "",
        family: Array.isArray(profile.family)
          ? profile.family.filter((item) => ["spouse", "children", "parents"].includes(item))
          : defaultState.profile.family.slice(),
        onboardingComplete: profile.onboardingComplete === true
      },
      activePhase,
      completed: Array.isArray(parsed.completed) ? parsed.completed.filter((id) => typeof id === "string") : [],
      showCompletedLast: parsed.showCompletedLast === true,
      taskData,
      appointments,
      budgetItems: Array.isArray(parsed.budgetItems)
        ? parsed.budgetItems.filter((item) =>
          item
          && typeof item.id === "string"
          && typeof item.title === "string"
          && ["certidao", "apostila", "traducao", "documentos", "viagem", "moradia", "outros"].includes(item.category)
          && ["pending", "estimate", "quoted", "unpaid", "paid"].includes(item.status)
        ).slice(0, 500).map((item) => ({
          id: item.id.slice(0, 100),
          title: item.title.slice(0, 100),
          category: item.category,
          amount: Number.isFinite(item.amount) && item.amount >= 0 && item.amount <= 10000000 ? item.amount : null,
          currency: ["BRL", "EUR"].includes(item.currency) ? item.currency : "BRL",
          provider: typeof item.provider === "string" ? item.provider.slice(0, 100) : "",
          status: item.status === "paid" ? "paid" : "unpaid",
          timing: typeof item.timing === "string" ? item.timing.slice(0, 100) : "",
          notes: typeof item.notes === "string" ? item.notes.slice(0, 240) : ""
        }))
        : [],
      customTasks
    };
  } catch (error) {
    window.addEventListener("DOMContentLoaded", () => {
      showToast("Não foi possível ler o plano salvo. Um novo plano foi carregado neste navegador.");
    }, { once: true });
    return structuredClone(defaultState);
  }
}

function persistState() {
  try {
    localStorage.setItem(currentStorageKey, JSON.stringify(state));
    return true;
  } catch (error) {
    showToast("Não foi possível salvar neste navegador. Confira o espaço disponível ou as configurações de privacidade.");
    return false;
  }
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 4300);
}

function bytesToHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function derivePasswordHash(password, saltHex) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Este navegador não oferece os recursos necessários para criar uma senha local.");
  }
  const salt = Uint8Array.from(saltHex.match(/.{2}/g), (pair) => Number.parseInt(pair, 16));
  const key = await window.crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await window.crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt,
    iterations: 120000,
    hash: "SHA-256"
  }, key, 256);
  return bytesToHex(new Uint8Array(bits));
}

function getLocalAccounts() {
  try {
    const stored = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!stored) return [];
    const accounts = JSON.parse(stored);
    if (!Array.isArray(accounts)) throw new Error("O cadastro local está em um formato inválido.");
    return accounts.filter((account) =>
      account
      && typeof account.id === "string"
      && typeof account.email === "string"
      && typeof account.name === "string"
      && typeof account.salt === "string"
      && typeof account.passwordHash === "string"
    ).slice(0, 100);
  } catch (error) {
    throw new Error(`Não foi possível ler os cadastros locais: ${error.message}`);
  }
}

function saveLocalAccounts(accounts) {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
    return true;
  } catch (error) {
    document.querySelector("#register-error").textContent = `Não foi possível salvar o cadastro neste navegador: ${error.message}`;
    document.querySelector("#register-error").hidden = false;
    return false;
  }
}

function setAuthError(id, message) {
  const error = document.querySelector(id);
  error.textContent = message;
  error.hidden = !message;
}

function showAuthPanel(panelId) {
  document.querySelector("#login-panel").hidden = panelId !== "login-panel";
  document.querySelector("#register-panel").hidden = panelId !== "register-panel";
  setAuthError("#login-error", "");
  setAuthError("#register-error", "");
}

function activateAccount(account) {
  currentAccount = account;
  currentStorageKey = account.id === "admin" ? STORAGE_KEY : `via-italia-account-${account.id}`;
  if (attachmentDatabase) attachmentDatabase.close();
  attachmentDatabase = null;
  attachmentsDatabasePromise = null;
  fileLibraryItems = [];
  fileLibraryObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  fileLibraryObjectUrls = [];
  attachmentObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  attachmentObjectUrls = [];
  state = loadState(currentStorageKey);
  document.querySelector("#auth-gate").hidden = true;
  document.querySelector(".app-shell").hidden = false;
  renderPhase();
  if (!state.profile.onboardingComplete) openProfileDialog(true);
}

function restoreLocalSession() {
  let accountId = "";
  try {
    accountId = sessionStorage.getItem(SESSION_STORAGE_KEY) || "";
  } catch (error) {
    setAuthError("#login-error", "Não foi possível restaurar a sessão deste navegador.");
    return;
  }
  try {
    const account = getLocalAccounts().find((item) => item.id === accountId);
    if (account) activateAccount(account);
  } catch (error) {
    setAuthError("#login-error", error.message);
  }
}

function logout() {
  try {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } catch (error) {
    showToast("Não foi possível encerrar a sessão. Feche esta aba para sair.");
    return;
  }
  currentAccount = null;
  if (attachmentDatabase) attachmentDatabase.close();
  attachmentDatabase = null;
  attachmentsDatabasePromise = null;
  fileLibraryItems = [];
  fileLibraryObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  fileLibraryObjectUrls = [];
  attachmentObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  attachmentObjectUrls = [];
  state = structuredClone(defaultState);
  document.querySelector(".app-shell").hidden = true;
  document.querySelector("#auth-gate").hidden = false;
  document.querySelector("#login-form").reset();
  document.querySelector("#register-form").reset();
  showAuthPanel("login-panel");
  document.querySelector("#login-username").focus();
}

async function handleLogin(event) {
  event.preventDefault();
  const submitButton = event.currentTarget.querySelector('button[type="submit"]');
  const originalButtonContent = submitButton.innerHTML;
  submitButton.disabled = true;
  submitButton.textContent = "Entrando…";
  setAuthError("#login-error", "");
  try {
    const formData = new FormData(event.currentTarget);
    const username = String(formData.get("username") || "").trim();
    const password = String(formData.get("password") || "");
    let account;
    try {
      account = getLocalAccounts().find((item) => item.email.toLowerCase() === username.toLowerCase());
    } catch (error) {
      setAuthError("#login-error", error.message);
      return;
    }
    if (!account) {
      setAuthError("#login-error", "Usuário ou senha não reconhecidos neste navegador.");
      return;
    }

    try {
      const passwordHash = await derivePasswordHash(password, account.salt);
      if (passwordHash !== account.passwordHash) {
        setAuthError("#login-error", "Usuário ou senha não reconhecidos neste navegador.");
        return;
      }
      sessionStorage.setItem(SESSION_STORAGE_KEY, account.id);
    } catch (error) {
      setAuthError("#login-error", error.message);
      return;
    }
    activateAccount(account);
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonContent;
  }
}

async function handleRegistration(event) {
  event.preventDefault();
  const submitButton = event.currentTarget.querySelector('button[type="submit"]');
  const originalButtonContent = submitButton.innerHTML;
  submitButton.disabled = true;
  submitButton.textContent = "Criando perfil…";
  setAuthError("#register-error", "");
  try {
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim().slice(0, 60);
    const email = String(formData.get("email") || "").trim().toLowerCase();
    const password = String(formData.get("password") || "");
    const confirmation = String(formData.get("confirm") || "");
    if (!name || !email || password.length < 8) {
      setAuthError("#register-error", "Preencha seu nome, um e-mail válido e uma senha de pelo menos 8 caracteres.");
      return;
    }
    if (password !== confirmation) {
      setAuthError("#register-error", "As senhas não correspondem.");
      return;
    }
    let accounts;
    try {
      accounts = getLocalAccounts();
    } catch (error) {
      setAuthError("#register-error", error.message);
      return;
    }
    if (accounts.some((account) => account.email.toLowerCase() === email)) {
      setAuthError("#register-error", "Já existe um cadastro com esse e-mail neste navegador.");
      return;
    }
    if (accounts.length >= 100) {
      setAuthError("#register-error", "Este protótipo aceita até 100 perfis locais.");
      return;
    }
    const salt = bytesToHex(window.crypto.getRandomValues(new Uint8Array(16)));
    const passwordHash = await derivePasswordHash(password, salt);
    const account = { id: createId("user"), name, email, salt, passwordHash };
    if (!saveLocalAccounts([...accounts, account])) return;
    sessionStorage.setItem(SESSION_STORAGE_KEY, account.id);
    activateAccount(account);
  } catch (error) {
    setAuthError("#register-error", error.message);
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonContent;
  }
}

function activeTasks(phaseName = state.activePhase) {
  let base = taskCatalog[phaseName].slice().concat(
    state.customTasks.filter((task) => task.phase === phaseName)
  );
  const citizenshipStatus = state.profile.citizenshipStatus;

  if (phaseName === "brazil" && citizenshipStatus !== "citizen") {
    base = base.filter((task) => task.id !== "check-aire");
  }
  if (phaseName === "brazil" && citizenshipStatus !== "citizen") {
    const pending = citizenshipStatus === "pending";
    const relative = citizenshipStatus === "relative";
    base.unshift({
      id: pending ? "confirm-citizenship-pending" : relative ? "confirm-family-entry-brazil" : "confirm-citizenship-route",
      title: pending
        ? "Confirme o andamento e os prazos da cidadania"
        : relative
          ? "Confirme seu procedimento como familiar de cidadão italiano"
          : "Entenda qual caminho de cidadania se aplica",
      description: pending
        ? "Converse com a autoridade responsável sobre a etapa atual, documentos pendentes e impacto no seu planejamento. Não presuma que o pedido em andamento já concede direitos de cidadão."
        : relative
          ? "Confirme com o consulado italiano competente quais documentos de entrada e residência se aplicam à sua nacionalidade e ao vínculo com o cidadão italiano."
          : "Se ainda está avaliando se tem direito, confirme o fundamento e os documentos com o consulado antes de contratar serviços ou organizar a mudança.",
      stage: "Antes de definir a mudança",
      priority: "Comece por aqui",
      source: relative ? "euFamily" : "consular"
    });
  }

  if (
    phaseName === "family"
    && state.profile.family.length === 0
    && !state.customTasks.some((task) => task.phase === phaseName)
  ) return [];

  if (phaseName === "italy" && citizenshipStatus !== "citizen") {
    const pending = citizenshipStatus === "pending";
    const relative = citizenshipStatus === "relative";
    return [{
      id: pending ? "confirm-italy-pending" : relative ? "confirm-italy-relative" : "confirm-italy-route",
      title: pending
        ? "Confirme sua via de residência antes de seguir"
        : relative
          ? "Confirme seu processo como familiar de cidadão italiano"
          : "Confirme sua situação antes de iniciar procedimentos",
      description: pending
        ? "Um pedido de cidadania em andamento não significa, por si só, que ela já foi reconhecida. Confirme com as autoridades qual é sua situação e quais regras de entrada e residência se aplicam antes de seguir tarefas destinadas a cidadãos italianos."
        : relative
          ? "Confirme com o consulado e as autoridades italianas os documentos de entrada, a autorização ou o registro de residência exigidos para seu vínculo e nacionalidade."
          : "Antes de usar procedimentos destinados a cidadãos italianos, confirme o reconhecimento da cidadania ou as regras aplicáveis à sua nacionalidade e situação.",
      stage: "Antes de iniciar procedimentos na Itália",
      priority: "Comece por aqui",
      source: relative ? "euFamily" : "consular"
    }];
  }

  if (phaseName === "family" && citizenshipStatus !== "citizen") {
    const pending = citizenshipStatus === "pending";
    const relative = citizenshipStatus === "relative";
    return [{
      id: pending ? "confirm-family-pending" : relative ? "confirm-family-relative" : "confirm-family-route",
      title: pending
        ? "Confirme o reconhecimento antes de planejar a mudança da família"
        : relative
          ? "Confirme quem será o responsável pelo processo da família"
          : "Confirme a rota antes de organizar a mudança da família",
      description: pending
        ? "A cidadania em processo pode alterar a rota e os documentos da família. Confirme o resultado e as regras aplicáveis a cada familiar com as autoridades antes de solicitar certidões ou comprar passagens."
        : relative
          ? "Esta etapa foi pensada para quem prepara a chegada de familiares como cidadão italiano. Como você vai acompanhar um cidadão italiano, confirme com o consulado qual procedimento se aplica a você e aos demais familiares."
          : "A rota da família depende de quem tem cidadania reconhecida, da nacionalidade e dos vínculos. Confirme o caso de cada pessoa antes de solicitar documentos ou comprar passagens.",
      stage: "Antes de organizar a mudança de outras pessoas",
      priority: "Comece por aqui",
      source: citizenshipStatus === "pending" ? "consular" : "euFamily"
    }];
  }
  return base;
}

function renderPhase() {
  const phase = phases[state.activePhase];
  phaseElements.title.innerHTML = phase.title;
  phaseElements.description.textContent = phase.description;
  phaseElements.eyebrow.textContent = phase.eyebrow;
  phaseElements.checklistTitle.textContent = phase.checklistTitle;
  phaseElements.subtitle.textContent = phase.subtitle;
  phaseElements.breadcrumb.textContent = `FASE ${phase.number}`;

  document.querySelectorAll(".nav-item").forEach((button) => {
    const isActive = button.dataset.phase === state.activePhase;
    button.classList.toggle("active", isActive);
    if (isActive) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });

  const destination = state.profile.destination.trim();
  document.querySelector("#destination-label").textContent = destination || "adicione o Comune";
  document.querySelector("#profile-summary").textContent = profileSummary();
  renderTasks();
}

function profileSummary() {
  const labels = {
    citizen: "Cidadão italiano",
    pending: "Cidadania em processo",
    relative: "Familiar de cidadão italiano",
    unknown: "Situação a confirmar"
  };
  return `${labels[state.profile.citizenshipStatus]} · ${state.profile.family.length ? "família depois" : "sem familiares por enquanto"}`;
}

function renderTasks() {
  const list = document.querySelector("#task-list");
  const tasks = activeTasks();
  const tasksToRender = state.showCompletedLast
    ? tasks.slice().sort((a, b) => Number(getTaskStatus(a.id) === "completed") - Number(getTaskStatus(b.id) === "completed"))
    : tasks;
  attachmentObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  attachmentObjectUrls = [];
  list.replaceChildren();

  if (!tasks.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const heading = document.createElement("strong");
    const description = document.createElement("p");
    if (state.activePhase === "family" && state.profile.family.length === 0) {
      heading.textContent = "Família depois, quando fizer sentido.";
      description.textContent = "Edite seu plano e selecione quem pretende se mudar para ver as etapas desta fase.";
    } else {
      heading.textContent = "Este espaço está pronto para você.";
      description.textContent = "Adicione uma tarefa para qualquer outro assunto que queira acompanhar.";
    }
    empty.append(heading, description);
    list.append(empty);
  } else {
    tasksToRender.forEach((task, index) => {
      const status = getTaskStatus(task.id);
      const completed = status === "completed";
      const source = references[task.source];
      const card = document.createElement("article");
      card.className = `task-card${completed ? " completed" : ""}`;
      card.dataset.taskId = task.id;
      const checkbox = document.createElement("input");
      checkbox.className = "task-check";
      checkbox.type = "checkbox";
      checkbox.checked = completed;
      checkbox.setAttribute("aria-label", `${completed ? "Marcar como pendente" : "Marcar como concluída"}: ${task.title}`);
      checkbox.addEventListener("change", () => changeTaskStatus(task.id, checkbox.checked ? "completed" : "todo"));

      const main = document.createElement("div");
      main.className = "task-main";
      const titleRow = document.createElement("div");
      titleRow.className = "task-title-row";
      const title = document.createElement("h3");
      title.className = "task-title";
      title.textContent = task.title;
      const priority = document.createElement("span");
      priority.className = `priority-tag${task.priority === "Importante" ? " important" : ""}`;
      priority.textContent = task.priority;
      titleRow.append(title, priority);

      const description = document.createElement("p");
      description.className = "task-description";
      description.textContent = task.description;
      const meta = document.createElement("div");
      meta.className = "task-meta";
      const stage = document.createElement("span");
      stage.className = "task-stage";
      stage.textContent = task.stage;
      meta.append(stage);
      if (source) {
        const sourceLink = document.createElement("a");
        sourceLink.className = "task-source";
        sourceLink.href = source.url;
        sourceLink.target = "_blank";
        sourceLink.rel = "noreferrer";
        sourceLink.textContent = `${source.label} ↗`;
        meta.append(sourceLink);
      }
      main.append(titleRow, description, meta);

      const number = document.createElement("span");
      number.className = "task-number";
      number.textContent = String(index + 1).padStart(2, "0");
      card.append(checkbox, main, number);
      const details = createTaskDetails(task);
      card.append(details);
      list.append(card);
      refreshTaskFiles(task.id, details.querySelector(".document-list"), details.querySelector(".attachment-list"));
    });
  }

  const completedInPhase = tasks.filter((task) => getTaskStatus(task.id) === "completed").length;
  const percent = tasks.length ? Math.round((completedInPhase / tasks.length) * 100) : 0;
  document.querySelector("#progress-count").textContent = `${completedInPhase} de ${tasks.length} tarefas concluídas`;
  document.querySelector("#progress-percent").textContent = `${percent}%`;
  document.querySelector("#progress-fill").style.width = `${percent}%`;
  const progressBar = document.querySelector("#progress-bar");
  progressBar.setAttribute("aria-valuenow", String(percent));
  progressBar.setAttribute("aria-valuetext", `${percent}% concluído`);
  document.querySelector("#phase-task-count").textContent = `${tasks.length} ${tasks.length === 1 ? "tarefa" : "tarefas"}`;
  document.querySelector("#sort-label").textContent = state.showCompletedLast ? "Ordem original" : "Concluídas por último";
  updateNextStep(tasks);
  updateAgendaCount();
}

function getTaskStatus(taskId) {
  const data = state.taskData[taskId];
  if (data && ["todo", "in_progress", "completed"].includes(data.status)) return data.status;
  return state.completed.includes(taskId) ? "completed" : "todo";
}

function getTaskData(taskId) {
  if (!state.taskData[taskId]) {
    state.taskData[taskId] = {
      status: state.completed.includes(taskId) ? "completed" : "todo",
      notes: "",
      reminderDate: "",
      requestDate: "",
      expectedDays: "",
      documents: []
    };
  }
  return state.taskData[taskId];
}

function setTaskStatus(taskId, status) {
  getTaskData(taskId).status = status;
  state.completed = status === "completed"
    ? [...new Set([...state.completed, taskId])]
    : state.completed.filter((id) => id !== taskId);
  persistState();
}

function createTaskDetails(task) {
  const data = getTaskData(task.id);
  const details = document.createElement("details");
  details.className = "task-details";
  const summary = document.createElement("summary");
  summary.textContent = "Dicas, documentos, notas e lembretes";
  const body = document.createElement("div");
  body.className = "task-details-body";

  const guide = taskGuides[task.id] || {
    where: "Confirme o procedimento com o Comune, consulado ou autoridade responsável pelo seu caso antes de contratar serviços.",
    steps: ["Anote a resposta oficial e a data em que recebeu a orientação.", "Adicione abaixo os documentos que a autoridade confirmar como necessários."]
  };
  const guidanceSection = document.createElement("section");
  guidanceSection.className = "task-detail-section";
  const guidanceTitle = document.createElement("h4");
  guidanceTitle.textContent = "Dica prática";
  const where = document.createElement("div");
  where.className = "where-to-do";
  where.textContent = guide.where;
  const steps = document.createElement("ul");
  steps.className = "task-guidance";
  guide.steps.forEach((step) => {
    const item = document.createElement("li");
    item.textContent = step;
    steps.append(item);
  });
  guidanceSection.append(guidanceTitle, where, steps);
  if (guide.timing) {
    const timing = document.createElement("p");
    timing.className = "task-guidance-timing";
    timing.textContent = guide.timing;
    guidanceSection.append(timing);
  }
  if (guide.links && guide.links.length) {
    const links = document.createElement("div");
    links.className = "task-guidance-links";
    guide.links.forEach((reference) => {
      const link = document.createElement("a");
      link.href = reference.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = `${reference.label} ↗`;
      links.append(link);
    });
    guidanceSection.append(links);
  }
  body.append(guidanceSection);

  const statusSection = document.createElement("section");
  statusSection.className = "task-detail-section";
  const statusFields = document.createElement("div");
  statusFields.className = "task-detail-fields";
  const statusLabel = document.createElement("label");
  statusLabel.textContent = "Andamento";
  const statusSelect = document.createElement("select");
  statusSelect.setAttribute("aria-label", `Andamento: ${task.title}`);
  [
    ["todo", "Não iniciada"],
    ["in_progress", "Em andamento"],
    ["completed", "Concluída"]
  ].forEach(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    statusSelect.append(option);
  });
  statusSelect.value = getTaskStatus(task.id);
  statusSelect.addEventListener("change", () => changeTaskStatus(task.id, statusSelect.value));
  statusLabel.append(statusSelect);

  const reminderLabel = document.createElement("label");
  reminderLabel.textContent = "Data do compromisso/lembrete";
  const reminderInput = document.createElement("input");
  reminderInput.type = "date";
  reminderInput.value = data.reminderDate;
  reminderInput.setAttribute("aria-label", `Data do compromisso ou lembrete: ${task.title}`);
  reminderInput.addEventListener("change", () => {
    data.reminderDate = isValidDate(reminderInput.value) ? reminderInput.value : "";
    persistState();
    updateAgendaCount();
    refreshAgendaIfOpen();
  });
  reminderLabel.append(reminderInput);

  const requestLabel = document.createElement("label");
  requestLabel.textContent = "Data em que enviou/solicitou";
  const requestInput = document.createElement("input");
  requestInput.type = "date";
  requestInput.value = data.requestDate;
  requestInput.setAttribute("aria-label", `Data em que enviou ou solicitou: ${task.title}`);
  requestInput.addEventListener("change", () => {
    data.requestDate = isValidDate(requestInput.value) ? requestInput.value : "";
    persistState();
    updateExpectedDate(expectedOutput, data);
    updateAgendaCount();
    refreshAgendaIfOpen();
  });
  requestLabel.append(requestInput);

  const daysLabel = document.createElement("label");
  daysLabel.textContent = "Previsão de recebimento (dias)";
  const daysInput = document.createElement("input");
  daysInput.type = "number";
  daysInput.min = "0";
  daysInput.max = "3650";
  daysInput.step = "1";
  daysInput.value = data.expectedDays;
  daysInput.placeholder = "Ex.: 30";
  daysInput.setAttribute("aria-label", `Previsão em dias para receber: ${task.title}`);
  daysInput.addEventListener("change", () => {
    const rawDays = daysInput.value.trim();
    const days = Number(rawDays);
    data.expectedDays = rawDays !== "" && Number.isInteger(days) && days >= 0 && days <= 3650 ? days : "";
    daysInput.value = data.expectedDays;
    persistState();
    updateExpectedDate(expectedOutput, data);
    updateAgendaCount();
    refreshAgendaIfOpen();
  });
  daysLabel.append(daysInput);
  statusFields.append(statusLabel, reminderLabel, requestLabel);
  const expectedFields = document.createElement("div");
  expectedFields.className = "expected-fields";
  expectedFields.append(daysLabel);
  const expectedOutput = document.createElement("p");
  expectedOutput.className = "expected-date";
  updateExpectedDate(expectedOutput, data);
  expectedFields.append(expectedOutput);
  statusSection.append(statusFields, expectedFields);
  const statusCopy = document.createElement("p");
  statusCopy.className = "status-copy";
  statusCopy.textContent = "Ao anexar todos os documentos exigidos que você cadastrar abaixo, a tarefa será marcada como concluída. Também é possível alterar o andamento manualmente.";
  statusSection.append(statusCopy);
  body.append(statusSection);

  const notesSection = document.createElement("section");
  notesSection.className = "task-detail-section";
  const notesLabel = document.createElement("label");
  notesLabel.className = "task-detail-section";
  const notesTitle = document.createElement("h4");
  notesTitle.textContent = "Anotações desta tarefa";
  const notesInput = document.createElement("textarea");
  notesInput.maxLength = 2000;
  notesInput.value = data.notes;
  notesInput.placeholder = "Registre protocolo, resposta recebida, pessoa de contato ou próximo passo.";
  notesInput.setAttribute("aria-label", `Anotações: ${task.title}`);
  notesInput.addEventListener("input", () => {
    data.notes = notesInput.value.slice(0, 2000);
    persistState();
  });
  notesLabel.append(notesTitle, notesInput);
  notesSection.append(notesLabel);
  body.append(notesSection);

  const documentsSection = document.createElement("section");
  documentsSection.className = "task-detail-section";
  const documentsTitle = document.createElement("h4");
  documentsTitle.textContent = "Documentos exigidos / enviados";
  const documentsHint = document.createElement("p");
  documentsHint.className = "field-hint";
  documentsHint.textContent = "Confirme a lista com a autoridade responsável e cadastre abaixo cada item.";
  const documentList = document.createElement("div");
  documentList.className = "document-list";
  data.documents.forEach((item) => {
    const label = document.createElement("span");
    label.className = "field-hint";
    label.textContent = item.name;
    documentList.append(label);
  });
  const documentForm = document.createElement("form");
  documentForm.className = "document-form";
  const documentInput = document.createElement("input");
  documentInput.className = "document-name-input";
  documentInput.type = "text";
  documentInput.maxLength = 120;
  documentInput.required = true;
  documentInput.placeholder = "Ex.: certidão em inteiro teor";
  documentInput.setAttribute("aria-label", `Novo documento exigido para ${task.title}`);
  const addDocumentButton = document.createElement("button");
  addDocumentButton.className = "small-primary-button";
  addDocumentButton.type = "submit";
  addDocumentButton.textContent = "Adicionar";
  documentForm.append(documentInput, addDocumentButton);
  documentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addRequiredDocument(task.id, documentInput.value);
  });
  documentsSection.append(documentsTitle, documentsHint, documentList, documentForm);
  body.append(documentsSection);

  const attachmentsSection = document.createElement("section");
  attachmentsSection.className = "task-detail-section";
  const attachmentsTitle = document.createElement("h4");
  attachmentsTitle.textContent = "Arquivos anexados";
  const attachmentsHint = document.createElement("p");
  attachmentsHint.className = "local-storage-note";
  attachmentsHint.textContent = "Arquivos guardados neste navegador, sem envio a um servidor. Evite dispositivos compartilhados; quem tiver acesso a este perfil do navegador poderá ver os arquivos.";
  const attachmentList = document.createElement("div");
  attachmentList.className = "attachment-list";
  const generalUpload = createFilePicker("Anexar arquivo", task.id, "");
  attachmentsSection.append(attachmentsTitle, attachmentsHint, attachmentList, generalUpload);
  body.append(attachmentsSection);

  details.append(summary, body);
  details.querySelector(".document-list").replaceChildren();
  details.querySelector(".attachment-list").replaceChildren();
  details.dataset.documentListReady = "true";
  details.dataset.attachmentListReady = "true";
  return details;
}

function updateExpectedDate(output, data) {
  const expectedDate = calculateExpectedDate(data.requestDate, data.expectedDays);
  output.textContent = expectedDate
    ? `Previsão de recebimento: ${formatDate(expectedDate)} · lembrete na agenda`
    : "Informe a data do pedido e o prazo estimado para criar uma previsão.";
  output.dataset.expectedDate = expectedDate;
}

function calculateExpectedDate(startDate, days) {
  if (!isValidDate(startDate) || days === "" || days === null || !Number.isInteger(Number(days)) || Number(days) < 0 || Number(days) > 3650) return "";
  const [year, month, day] = startDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + Number(days));
  return toDateKey(date);
}

function formatDate(value) {
  if (!isValidDate(value)) return value;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function createFilePicker(labelText, taskId, documentId) {
  const label = document.createElement("label");
  label.className = "file-picker-label";
  label.textContent = labelText;
  const input = document.createElement("input");
  input.type = "file";
  input.multiple = true;
  input.accept = ".pdf,.png,.jpg,.jpeg,.webp,.heic,.heif,.doc,.docx";
  input.className = "upload-input";
  input.setAttribute("aria-label", `${labelText} para ${taskId}`);
  input.addEventListener("change", async () => {
    const selectedFiles = Array.from(input.files || []);
    if (selectedFiles.length) await uploadTaskFiles(taskId, documentId, selectedFiles);
    input.value = "";
  });
  label.append(input);
  return label;
}

function openAttachmentDatabase() {
  if (attachmentsDatabasePromise) return attachmentsDatabasePromise;
  if (!window.indexedDB) {
    return Promise.reject(new Error("Este navegador não oferece armazenamento local de arquivos."));
  }
  attachmentsDatabasePromise = new Promise((resolve, reject) => {
    const databaseName = currentAccount && currentAccount.id !== "admin"
      ? `via-italia-documents-${currentAccount.id}`
      : "via-italia-documents";
    const request = window.indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains("attachments")) {
        database.createObjectStore("attachments", { keyPath: "id" });
      }
    };
    request.onsuccess = () => {
      const database = request.result;
      attachmentDatabase = database;
      database.onversionchange = () => {
        database.close();
        if (attachmentDatabase === database) {
          attachmentDatabase = null;
          attachmentsDatabasePromise = null;
        }
      };
      resolve(database);
    };
    request.onerror = () => {
      attachmentsDatabasePromise = null;
      reject(request.error || new Error("Falha ao abrir o armazenamento local."));
    };
    request.onblocked = () => {
      attachmentsDatabasePromise = null;
      reject(new Error("Feche outras abas do app e tente novamente."));
    };
  });
  return attachmentsDatabasePromise;
}

async function getTaskAttachments(taskId) {
  const database = await openAttachmentDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("attachments", "readonly");
    const request = transaction.objectStore("attachments").getAll();
    request.onsuccess = () => resolve(request.result.filter((item) => item.taskId === taskId));
    request.onerror = () => reject(request.error || new Error("Falha ao ler os arquivos deste item."));
  });
}

async function getAllAttachments() {
  const database = await openAttachmentDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("attachments", "readonly");
    const request = transaction.objectStore("attachments").getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Falha ao ler seus arquivos."));
  });
}

async function refreshTaskFiles(taskId, documentList, attachmentList) {
  try {
    const files = await getTaskAttachments(taskId);
    if (!documentList.isConnected || !attachmentList.isConnected) return;
    documentList.replaceChildren();
    const documentItems = getTaskData(taskId).documents;
    if (!documentItems.length) {
      const hint = document.createElement("p");
      hint.className = "field-hint";
      hint.textContent = "Nenhum documento específico cadastrado. Confirme os requisitos e adicione-os acima.";
      documentList.append(hint);
    }
    documentItems.forEach((item) => {
      const row = document.createElement("div");
      row.className = "document-slot";
      const main = document.createElement("div");
      main.className = "document-slot-main";
      const name = document.createElement("span");
      name.className = "document-slot-name";
      name.textContent = item.name;
      const slotFiles = files.filter((file) => file.documentId === item.id);
      const slotList = document.createElement("div");
      slotList.className = "attachment-list";
      slotFiles.forEach((file) => slotList.append(createAttachmentRow(file)));
      main.append(name, slotList);
      const actions = document.createElement("div");
      actions.className = "document-slot-actions";
      actions.append(createFilePicker(slotFiles.length ? "Adicionar arquivo" : "Enviar arquivo", taskId, item.id));
      const removeButton = document.createElement("button");
      removeButton.className = "small-action danger";
      removeButton.type = "button";
      removeButton.textContent = "Remover";
      removeButton.setAttribute("aria-label", `Remover documento exigido: ${item.name}`);
      removeButton.addEventListener("click", () => removeRequiredDocument(taskId, item.id));
      actions.append(removeButton);
      row.append(main, actions);
      documentList.append(row);
    });

    attachmentList.replaceChildren();
    const generalFiles = files.filter((file) => !file.documentId);
    if (!generalFiles.length) {
      const hint = document.createElement("p");
      hint.className = "field-hint";
      hint.textContent = "Ainda não há arquivos anexados a esta tarefa.";
      attachmentList.append(hint);
    } else {
      generalFiles.forEach((file) => attachmentList.append(createAttachmentRow(file)));
    }
  } catch (error) {
    showToast(`Não foi possível carregar os anexos: ${error.message}`);
  }
}

function createAttachmentRow(file) {
  const row = document.createElement("div");
  row.className = "attachment-item";
  const link = document.createElement("a");
  link.className = "attachment-link";
  link.href = URL.createObjectURL(file.blob);
  attachmentObjectUrls.push(link.href);
  link.download = file.name;
  link.textContent = file.name;
  const size = document.createElement("span");
  size.className = "attachment-meta";
  size.textContent = `${Math.max(1, Math.round(file.size / 1024))} KB`;
  const remove = document.createElement("button");
  remove.className = "small-action danger";
  remove.type = "button";
  remove.textContent = "Excluir";
  remove.setAttribute("aria-label", `Excluir arquivo ${file.name}`);
  remove.addEventListener("click", () => removeTaskFile(file));
  row.append(link, size, remove);
  return row;
}

function getTaskLibraryIndex() {
  const tasks = new Map();
  Object.entries(taskCatalog).forEach(([phaseName, phaseTasks]) => {
    phaseTasks.forEach((task) => tasks.set(task.id, { ...task, phaseName }));
  });
  state.customTasks.forEach((task) => {
    tasks.set(task.id, { ...task, phaseName: task.phase });
  });
  Object.keys(phases).forEach((phaseName) => {
    activeTasks(phaseName).forEach((task) => tasks.set(task.id, { ...task, phaseName }));
  });
  return tasks;
}

function openFileLibrary() {
  const dialog = document.querySelector("#file-library-dialog");
  dialog.showModal();
  loadFileLibrary();
}

async function loadFileLibrary() {
  const accountId = currentAccount?.id;
  const dialog = document.querySelector("#file-library-dialog");
  const list = document.querySelector("#file-library-list");
  list.replaceChildren();
  const loading = document.createElement("p");
  loading.className = "agenda-empty";
  loading.textContent = "Carregando seus arquivos…";
  list.append(loading);
  try {
    const files = await getAllAttachments();
    if (!dialog.open || currentAccount?.id !== accountId) return;
    fileLibraryItems = files;
    renderFileLibraryRows();
  } catch (error) {
    if (!dialog.open || currentAccount?.id !== accountId) return;
    list.replaceChildren();
    const message = document.createElement("p");
    message.className = "agenda-empty";
    message.textContent = `Não foi possível carregar seus arquivos: ${error.message}`;
    list.append(message);
  }
}

function renderFileLibraryRows() {
  const list = document.querySelector("#file-library-list");
  const query = document.querySelector("#file-library-search").value.trim().toLocaleLowerCase();
  fileLibraryObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  fileLibraryObjectUrls = [];
  list.replaceChildren();
  const taskIndex = getTaskLibraryIndex();
  const files = fileLibraryItems
    .filter((file) => file && typeof file.id === "string" && file.blob instanceof Blob)
    .map((file) => {
      const task = taskIndex.get(file.taskId);
      const documentName = file.documentId
        ? (state.taskData[file.taskId]?.documents || []).find((item) => item.id === file.documentId)?.name
        : "";
      return { file, task, documentName };
    })
    .filter(({ file, task, documentName }) =>
      [file.name, task?.title, documentName].some((value) => String(value || "").toLocaleLowerCase().includes(query))
    )
    .sort((a, b) => String(b.file.addedAt || "").localeCompare(String(a.file.addedAt || "")));

  if (!files.length) {
    const empty = document.createElement("p");
    empty.className = "agenda-empty";
    empty.textContent = query
      ? "Nenhum arquivo corresponde à busca."
      : "Ainda não há arquivos. Anexe um documento dentro de qualquer tarefa para encontrá-lo aqui.";
    list.append(empty);
    return;
  }

  files.forEach(({ file, task, documentName }) => {
    const row = document.createElement("article");
    row.className = "file-library-item";
    const details = document.createElement("div");
    details.className = "file-library-details";
    const name = document.createElement("strong");
    name.textContent = file.name;
    const taskLabel = document.createElement("span");
    taskLabel.textContent = task
      ? `${phases[task.phaseName].checklistTitle} · ${task.title}${documentName ? ` · ${documentName}` : ""}`
      : "Tarefa não disponível neste plano";
    const metadata = document.createElement("span");
    const addedDate = file.addedAt && !Number.isNaN(Date.parse(file.addedAt))
      ? new Date(file.addedAt).toLocaleDateString("pt-BR")
      : "";
    metadata.textContent = [
      `${Math.max(1, Math.round(file.size / 1024))} KB`,
      addedDate
    ].filter(Boolean).join(" · ");
    details.append(name, taskLabel, metadata);

    const url = URL.createObjectURL(file.blob);
    fileLibraryObjectUrls.push(url);
    const actions = document.createElement("div");
    actions.className = "file-library-actions";
    const preview = document.createElement("a");
    preview.className = "small-action";
    preview.href = url;
    preview.target = "_blank";
    preview.rel = "noreferrer";
    preview.textContent = "Visualizar";
    preview.setAttribute("aria-label", `Abrir arquivo ${file.name}`);
    const download = document.createElement("a");
    download.className = "small-action";
    download.href = url;
    download.download = file.name;
    download.textContent = "Baixar";
    download.setAttribute("aria-label", `Baixar arquivo ${file.name}`);
    const remove = document.createElement("button");
    remove.className = "small-action danger";
    remove.type = "button";
    remove.textContent = "Excluir";
    remove.setAttribute("aria-label", `Excluir arquivo ${file.name}`);
    remove.addEventListener("click", () => removeTaskFile(file));
    actions.append(preview, download, remove);
    row.append(details, actions);
    list.append(row);
  });
}

async function uploadTaskFiles(taskId, documentId, files) {
  const supportedExtensions = /\.(pdf|png|jpe?g|webp|heic|heif|docx?)$/i;
  const maxBytes = 25 * 1024 * 1024;
  let savedCount = 0;
  try {
    const database = await openAttachmentDatabase();
    for (const file of files) {
      if (file.size > maxBytes) {
        showToast(`"${file.name}" excede o limite de 25 MB e não foi salvo.`);
        continue;
      }
      if (!supportedExtensions.test(file.name)) {
        showToast(`O formato de "${file.name}" não é aceito. Use PDF, imagem ou documento Word.`);
        continue;
      }
      await new Promise((resolve, reject) => {
        const transaction = database.transaction("attachments", "readwrite");
        const attachment = {
          id: createId("file"),
          taskId,
          documentId: documentId || "",
          name: file.name.slice(0, 255),
          type: file.type || "application/octet-stream",
          size: file.size,
          addedAt: new Date().toISOString(),
          blob: file
        };
        transaction.objectStore("attachments").add(attachment);
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error || new Error("Não foi possível salvar o arquivo."));
        transaction.onabort = () => reject(transaction.error || new Error("O armazenamento local recusou o arquivo."));
      });
      savedCount += 1;
    }
    if (savedCount) {
      await updateTaskStatusFromDocuments(taskId);
      showToast(`${savedCount} arquivo(s) salvo(s) neste navegador.`);
      renderTasks();
      if (document.querySelector("#file-library-dialog").open) await loadFileLibrary();
    }
  } catch (error) {
    showToast(`Não foi possível salvar o arquivo localmente: ${error.message}`);
  }
}

async function updateTaskStatusFromDocuments(taskId) {
  const documents = getTaskData(taskId).documents;
  const files = await getTaskAttachments(taskId);
  const complete = documents.length
    ? documents.every((item) => files.some((file) => file.documentId === item.id))
    : files.some((file) => !file.documentId);
  setTaskStatus(taskId, complete ? "completed" : "in_progress");
}

async function changeTaskStatus(taskId, requestedStatus) {
  if (requestedStatus === "completed") {
    const documents = getTaskData(taskId).documents;
    if (documents.length) {
      try {
        const files = await getTaskAttachments(taskId);
        const missing = documents.filter((item) => !files.some((file) => file.documentId === item.id));
        if (missing.length) {
          showToast(`Faltam ${missing.length} documento(s) cadastrado(s). Anexe-os ou deixe a tarefa em andamento.`);
          renderTasks();
          return;
        }
      } catch (error) {
        showToast(`Não foi possível conferir os documentos: ${error.message}`);
        renderTasks();
        return;
      }
    }
  }
  setTaskStatus(taskId, requestedStatus);
  renderTasks();
}

function addRequiredDocument(taskId, name) {
  const trimmedName = name.trim().slice(0, 120);
  if (!trimmedName) return;
  const data = getTaskData(taskId);
  if (data.documents.some((item) => item.name.toLocaleLowerCase() === trimmedName.toLocaleLowerCase())) {
    showToast("Esse documento já está na lista desta tarefa.");
    return;
  }
  data.documents.push({ id: createId("doc"), name: trimmedName });
  if (getTaskStatus(taskId) !== "completed") data.status = "in_progress";
  persistState();
  renderTasks();
}

async function deleteAttachments(taskId, documentId) {
  const database = await openAttachmentDatabase();
  const files = await getTaskAttachments(taskId);
  const matchingFiles = files.filter((file) => !documentId || file.documentId === documentId);
  await new Promise((resolve, reject) => {
    const transaction = database.transaction("attachments", "readwrite");
    const store = transaction.objectStore("attachments");
    matchingFiles.forEach((file) => store.delete(file.id));
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || new Error("Não foi possível excluir os arquivos."));
    transaction.onabort = () => reject(transaction.error || new Error("A exclusão foi cancelada pelo navegador."));
  });
  return matchingFiles.length;
}

async function removeRequiredDocument(taskId, documentId) {
  if (!window.confirm("Remover este requisito e os arquivos anexados a ele?")) return;
  try {
    const removed = await deleteAttachments(taskId, documentId);
    const data = getTaskData(taskId);
    data.documents = data.documents.filter((item) => item.id !== documentId);
    if (getTaskStatus(taskId) !== "completed") data.status = "in_progress";
    persistState();
    renderTasks();
    showToast(`Requisito removido. ${removed} arquivo(s) excluído(s) do armazenamento local.`);
  } catch (error) {
    showToast(`Não foi possível remover este requisito: ${error.message}`);
  }
}

async function removeTaskFile(file) {
  if (!window.confirm(`Excluir "${file.name}" do armazenamento deste navegador?`)) return;
  try {
    const database = await openAttachmentDatabase();
    await new Promise((resolve, reject) => {
      const transaction = database.transaction("attachments", "readwrite");
      transaction.objectStore("attachments").delete(file.id);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error || new Error("Não foi possível excluir o arquivo."));
      transaction.onabort = () => reject(transaction.error || new Error("A exclusão foi cancelada pelo navegador."));
    });
    const currentStatus = getTaskStatus(file.taskId);
    if (currentStatus === "completed") await updateTaskStatusFromDocuments(file.taskId);
    renderTasks();
    if (document.querySelector("#file-library-dialog").open) await loadFileLibrary();
    showToast("Arquivo removido do armazenamento local.");
  } catch (error) {
    showToast(`Não foi possível excluir o arquivo: ${error.message}`);
  }
}

const IMPORT_MANIFEST_NAME = "via-italia-importar.json";

function findCatalogTask(taskId) {
  return Object.values(taskCatalog).flat().find((task) => task.id === taskId) || null;
}

function isTaskVisible(taskId) {
  return Object.keys(phases).some((phaseName) => activeTasks(phaseName).some((task) => task.id === taskId));
}

async function importOrganizedFolder(fileList) {
  const output = document.querySelector("#import-result");
  const files = Array.from(fileList || []);
  const report = (lines) => {
    output.hidden = false;
    output.textContent = lines.join("\n");
  };
  const manifestFile = files
    .filter((file) => file.name.toLocaleLowerCase() === IMPORT_MANIFEST_NAME)
    .sort((a, b) => (a.webkitRelativePath || "").split("/").length - (b.webkitRelativePath || "").split("/").length)[0];
  if (!manifestFile) {
    report([`Não encontrei o arquivo ${IMPORT_MANIFEST_NAME} nesta pasta. Nada foi importado.`]);
    return;
  }

  let manifest;
  try {
    manifest = JSON.parse(await manifestFile.text());
  } catch (error) {
    report([`O roteiro ${IMPORT_MANIFEST_NAME} não pôde ser lido: ${error.message}`]);
    return;
  }
  if (!manifest || manifest.versao !== 1 || !Array.isArray(manifest.itens)) {
    report(["O roteiro de importação não está no formato esperado (versao 1 com a lista \"itens\"). Nada foi importado."]);
    return;
  }

  const filesByName = new Map();
  files.forEach((file) => {
    const relative = (file.webkitRelativePath || file.name).split("/").slice(1).join("/") || file.name;
    filesByName.set(relative.toLocaleLowerCase(), file);
    if (!filesByName.has(file.name.toLocaleLowerCase())) filesByName.set(file.name.toLocaleLowerCase(), file);
  });

  const customKeys = new Map();
  let createdTasks = 0;
  (Array.isArray(manifest.tarefasPersonalizadas) ? manifest.tarefasPersonalizadas : []).forEach((item) => {
    if (!item || typeof item.chave !== "string" || typeof item.titulo !== "string" || !Object.hasOwn(phases, item.fase)) return;
    const title = item.titulo.trim().slice(0, 100);
    if (!title) return;
    let task = state.customTasks.find((existing) =>
      existing.phase === item.fase && existing.title.toLocaleLowerCase() === title.toLocaleLowerCase()
    );
    if (!task) {
      task = {
        id: createId("task"),
        title,
        description: typeof item.descricao === "string" ? item.descricao.trim().slice(0, 500) : "",
        phase: item.fase,
        stage: "Tarefa personalizada",
        priority: "Sua tarefa"
      };
      state.customTasks.push(task);
      createdTasks += 1;
    }
    customKeys.set(item.chave, task.id);
  });

  const resolveTask = (reference) => {
    if (typeof reference !== "string") return null;
    if (reference.startsWith("custom:")) return customKeys.get(reference.slice(7)) || null;
    return findCatalogTask(reference) ? reference : null;
  };

  const touchedTasks = new Set();
  if (manifest.notas && typeof manifest.notas === "object") {
    Object.entries(manifest.notas).forEach(([reference, text]) => {
      const taskId = resolveTask(reference);
      if (!taskId || typeof text !== "string" || !text.trim()) return;
      const data = getTaskData(taskId);
      if (data.notes.includes(text.trim())) return;
      data.notes = [data.notes.trim(), text.trim()].filter(Boolean).join("\n\n").slice(0, 2000);
      touchedTasks.add(taskId);
    });
  }

  const supportedExtensions = /\.(pdf|png|jpe?g|webp|heic|heif|docx?)$/i;
  const maxBytes = 25 * 1024 * 1024;
  const problems = [];
  let saved = 0;
  let skipped = 0;
  let database;
  try {
    database = await openAttachmentDatabase();
  } catch (error) {
    report([`Não foi possível abrir o armazenamento local: ${error.message}`]);
    return;
  }

  for (const item of manifest.itens) {
    if (!item || typeof item.arquivo !== "string") continue;
    const taskId = resolveTask(item.tarefa);
    if (!taskId) {
      problems.push(`"${item.arquivo}": tarefa "${item.tarefa}" não existe no app.`);
      continue;
    }
    const file = filesByName.get(item.arquivo.toLocaleLowerCase());
    if (!file) {
      problems.push(`"${item.arquivo}" não está na pasta.`);
      continue;
    }
    if (file.size > maxBytes || !supportedExtensions.test(file.name)) {
      problems.push(`"${file.name}" não foi salvo (formato não aceito ou acima de 25 MB).`);
      continue;
    }

    const data = getTaskData(taskId);
    let documentId = "";
    if (typeof item.documento === "string" && item.documento.trim()) {
      const documentName = item.documento.trim().slice(0, 120);
      let slot = data.documents.find((doc) => doc.name.toLocaleLowerCase() === documentName.toLocaleLowerCase());
      if (!slot) {
        slot = { id: createId("doc"), name: documentName };
        data.documents.push(slot);
      }
      documentId = slot.id;
    }
    touchedTasks.add(taskId);

    const existing = await getTaskAttachments(taskId);
    if (existing.some((stored) => stored.name === file.name && stored.size === file.size && stored.documentId === documentId)) {
      skipped += 1;
      continue;
    }
    try {
      await new Promise((resolve, reject) => {
        const transaction = database.transaction("attachments", "readwrite");
        transaction.objectStore("attachments").add({
          id: createId("file"),
          taskId,
          documentId,
          name: file.name.slice(0, 255),
          type: file.type || "application/octet-stream",
          size: file.size,
          addedAt: new Date().toISOString(),
          blob: file
        });
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error || new Error("Não foi possível salvar o arquivo."));
        transaction.onabort = () => reject(transaction.error || new Error("O armazenamento local recusou o arquivo."));
      });
      saved += 1;
    } catch (error) {
      problems.push(`"${file.name}": ${error.message}`);
    }
  }

  touchedTasks.forEach((taskId) => {
    if (getTaskStatus(taskId) === "todo") setTaskStatus(taskId, "in_progress");
  });
  persistState();
  renderPhase();
  if (document.querySelector("#file-library-dialog").open) await loadFileLibrary();

  const hidden = [...touchedTasks].filter((taskId) => !isTaskVisible(taskId)).map((taskId) => findCatalogTask(taskId)?.title || taskId);
  const lines = [
    `${saved} arquivo(s) anexado(s)${skipped ? `, ${skipped} já estavam no app` : ""}${createdTasks ? ` e ${createdTasks} tarefa(s) criada(s)` : ""}.`,
    "As tarefas tocadas ficaram \"em andamento\"; marque como concluída quando a autoridade confirmar."
  ];
  if (hidden.length) {
    lines.push(`Estas tarefas não aparecem com o seu perfil atual (os arquivos estão em Meus arquivos): ${hidden.join("; ")}.`);
  }
  if (problems.length) lines.push("Não importados:", ...problems.map((problem) => `• ${problem}`));
  report(lines);
  showToast(`${saved} arquivo(s) importado(s) para este navegador.`);
}

function getAllScheduledEvents() {
  const events = state.appointments.map((appointment) => ({
    id: appointment.id,
    title: appointment.title,
    date: appointment.date,
    time: appointment.time,
    notes: appointment.notes,
    appointment: true
  }));
  Object.keys(phases).forEach((phase) => {
    const tasks = activeTasks(phase);
    tasks.forEach((task) => {
      const data = state.taskData[task.id];
      if (!data) return;
      if (isValidDate(data.reminderDate)) {
        events.push({
          id: `${task.id}-reminder`,
          taskId: task.id,
          phase,
          title: `Lembrete: ${task.title}`,
          date: data.reminderDate,
          time: "",
          notes: "Data marcada para esta tarefa.",
          appointment: false
        });
      }
      const expectedDate = calculateExpectedDate(data.requestDate, data.expectedDays);
      if (expectedDate) {
        events.push({
          id: `${task.id}-expected`,
          taskId: task.id,
          phase,
          title: `Previsão: ${task.title}`,
          date: expectedDate,
          time: "",
          notes: `Previsão calculada com ${data.expectedDays} dias a partir do envio/solicitação.`,
          appointment: false
        });
      }
    });
  });
  return events.sort((left, right) => left.date.localeCompare(right.date) || left.time.localeCompare(right.time));
}

function updateAgendaCount() {
  const today = toDateKey(new Date());
  const upcoming = getAllScheduledEvents().filter((event) => event.date >= today).length;
  document.querySelector("#agenda-count").textContent = upcoming > 99 ? "99+" : String(upcoming);
}

function refreshAgendaIfOpen() {
  const dialog = document.querySelector("#agenda-dialog");
  if (dialog.open) renderAgenda();
}

function openAgenda() {
  const dialog = document.querySelector("#agenda-dialog");
  const dateInput = document.querySelector('#appointment-form input[name="date"]');
  if (!dateInput.value) dateInput.value = toDateKey(new Date());
  if (!isValidDate(selectedCalendarDate)) selectedCalendarDate = toDateKey(new Date());
  const [year, month] = selectedCalendarDate.split("-").map(Number);
  calendarCursor = new Date(year, month - 1, 1);
  renderAgenda();
  dialog.showModal();
}

function renderAgenda() {
  const allEvents = getAllScheduledEvents();
  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  document.querySelector("#calendar-month-label").textContent = calendarCursor.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric"
  });
  const grid = document.querySelector("#calendar-grid");
  grid.replaceChildren();
  const firstDay = new Date(year, month, 1).getDay();
  const today = toDateKey(new Date());
  for (let index = 0; index < 42; index += 1) {
    const date = new Date(year, month, 1 - firstDay + index);
    const dateKey = toDateKey(date);
    const hasEvent = allEvents.some((event) => event.date === dateKey);
    const dayButton = document.createElement("button");
    dayButton.className = "calendar-day";
    dayButton.type = "button";
    dayButton.setAttribute("role", "gridcell");
    dayButton.textContent = String(date.getDate());
    if (date.getMonth() !== month) dayButton.classList.add("outside-month");
    if (dateKey === today) dayButton.classList.add("today");
    if (dateKey === selectedCalendarDate) dayButton.classList.add("selected");
    if (hasEvent) dayButton.classList.add("has-events");
    dayButton.setAttribute("aria-label", `${formatDate(dateKey)}${hasEvent ? ", há compromissos ou lembretes" : ""}`);
    dayButton.setAttribute("aria-selected", String(dateKey === selectedCalendarDate));
    dayButton.addEventListener("click", () => {
      selectedCalendarDate = dateKey;
      if (date.getMonth() !== month) calendarCursor = new Date(date.getFullYear(), date.getMonth(), 1);
      renderAgenda();
    });
    grid.append(dayButton);
  }

  document.querySelector("#agenda-date-title").textContent = formatDate(selectedCalendarDate);
  const eventContainer = document.querySelector("#agenda-events");
  eventContainer.replaceChildren();
  const eventsForDay = allEvents.filter((event) => event.date === selectedCalendarDate);
  if (!eventsForDay.length) {
    const empty = document.createElement("p");
    empty.className = "agenda-empty";
    empty.textContent = "Nenhum compromisso ou lembrete nesta data.";
    eventContainer.append(empty);
  }
  eventsForDay.forEach((event) => {
    const card = document.createElement("article");
    card.className = `agenda-event${event.taskId ? " task-event" : ""}`;
    const title = document.createElement("div");
    title.className = "agenda-event-title";
    title.textContent = event.title;
    const details = document.createElement("div");
    details.className = "agenda-event-meta";
    details.textContent = [event.time, event.notes].filter(Boolean).join(" · ");
    const actions = document.createElement("div");
    actions.className = "agenda-event-actions";
    actions.append(details);
    if (event.taskId) {
      const openTask = document.createElement("button");
      openTask.className = "small-action";
      openTask.type = "button";
      openTask.textContent = "Abrir tarefa";
      openTask.addEventListener("click", () => openScheduledTask(event));
      actions.append(openTask);
    } else {
      const remove = document.createElement("button");
      remove.className = "small-action danger";
      remove.type = "button";
      remove.textContent = "Excluir";
      remove.setAttribute("aria-label", `Excluir compromisso ${event.title}`);
      remove.addEventListener("click", () => removeAppointment(event.id));
      actions.append(remove);
    }
    card.append(title, actions);
    eventContainer.append(card);
  });
  updateAgendaCount();
}

function openScheduledTask(event) {
  document.querySelector("#agenda-dialog").close();
  switchPhase(event.phase);
  window.setTimeout(() => {
    const card = Array.from(document.querySelectorAll(".task-card")).find((item) => item.dataset.taskId === event.taskId);
    if (!card) return;
    card.querySelector(".task-details").open = true;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("highlight");
    window.setTimeout(() => card.classList.remove("highlight"), 1200);
  }, 50);
}

function saveAppointment(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const title = String(formData.get("title") || "").trim();
  const date = String(formData.get("date") || "");
  if (!title || !isValidDate(date)) {
    showToast("Informe um título e uma data válida para o compromisso.");
    return;
  }
  state.appointments.push({
    id: createId("appointment"),
    title: title.slice(0, 100),
    date,
    time: String(formData.get("time") || ""),
    notes: String(formData.get("notes") || "").trim().slice(0, 240)
  });
  if (persistState()) {
    form.reset();
    document.querySelector('#appointment-form input[name="date"]').value = toDateKey(new Date());
    selectedCalendarDate = date;
    const [year, month] = date.split("-").map(Number);
    calendarCursor = new Date(year, month - 1, 1);
    renderAgenda();
    showToast("Compromisso adicionado à agenda interna.");
  }
}

function removeAppointment(id) {
  state.appointments = state.appointments.filter((item) => item.id !== id);
  persistState();
  renderAgenda();
  showToast("Compromisso removido da agenda.");
}

function formatBudgetAmount(amount, currency) {
  if (!Number.isFinite(amount)) return "Sem valor informado";
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(amount);
}

function sumBudgetByCurrency(items, statuses) {
  const totals = { BRL: 0, EUR: 0 };
  items.forEach((item) => {
    if (statuses.includes(item.status) && Number.isFinite(item.amount)) {
      totals[item.currency] += item.amount;
    }
  });
  return `${formatBudgetAmount(totals.BRL, "BRL")} · ${formatBudgetAmount(totals.EUR, "EUR")}`;
}

function renderBudget() {
  const list = document.querySelector("#budget-list");
  list.replaceChildren();
  document.querySelector("#budget-unpaid-total").textContent = sumBudgetByCurrency(state.budgetItems, ["unpaid"]);
  document.querySelector("#budget-paid-total").textContent = sumBudgetByCurrency(state.budgetItems, ["paid"]);
  document.querySelector("#budget-unpriced-count").textContent = String(
    state.budgetItems.filter((item) => item.status === "unpaid" && item.amount === null).length
  );
  if (!state.budgetItems.length) {
    const empty = document.createElement("p");
    empty.className = "agenda-empty";
    empty.textContent = "Seu orçamento está vazio. Cadastre uma despesa para começar.";
    list.append(empty);
    return;
  }
  const categories = {
    certidao: "Certidões e cartório",
    apostila: "Apostila da Haia",
    traducao: "Tradução juramentada",
    documentos: "Documentos e taxas",
    viagem: "Viagem e mudança",
    moradia: "Moradia",
    outros: "Outros"
  };
  const tableWrapper = document.createElement("div");
  tableWrapper.className = "budget-table-wrap";
  const table = document.createElement("table");
  table.className = "budget-table";
  const head = document.createElement("thead");
  const headerRow = document.createElement("tr");
  ["Despesa", "Valor", "Moeda", "Status", "Prazo", ""].forEach((label) => {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = label;
    headerRow.append(cell);
  });
  head.append(headerRow);
  const body = document.createElement("tbody");
  state.budgetItems.forEach((item) => {
    const row = document.createElement("tr");
    row.className = `budget-row ${item.status}`;
    const descriptionCell = document.createElement("td");
    const description = document.createElement("div");
    description.className = "budget-description";
    const title = document.createElement("strong");
    title.textContent = item.title;
    const meta = document.createElement("small");
    meta.textContent = [
      categories[item.category],
      item.provider,
      item.notes
    ].filter(Boolean).join(" · ");
    description.append(title, meta);
    descriptionCell.append(description);

    const amountCell = document.createElement("td");
    const amount = document.createElement("input");
    amount.className = "budget-cell-input budget-amount-input";
    amount.type = "number";
    amount.min = "0";
    amount.max = "10000000";
    amount.step = "0.01";
    amount.value = item.amount === null ? "" : String(item.amount);
    amount.placeholder = "Sem valor";
    amount.setAttribute("aria-label", `Valor de ${item.title}`);
    amount.addEventListener("change", () => updateBudgetItem(item.id, "amount", amount.value));
    amountCell.append(amount);

    const currencyCell = document.createElement("td");
    const currency = document.createElement("select");
    currency.className = "budget-cell-input";
    currency.setAttribute("aria-label", `Moeda de ${item.title}`);
    [["BRL", "BRL"], ["EUR", "EUR"]].forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      currency.append(option);
    });
    currency.value = item.currency;
    currency.addEventListener("change", () => updateBudgetItem(item.id, "currency", currency.value));
    currencyCell.append(currency);

    const statusCell = document.createElement("td");
    const status = document.createElement("select");
    status.className = "budget-cell-input budget-status-select";
    status.setAttribute("aria-label", `Status de pagamento de ${item.title}`);
    [["unpaid", "A pagar"], ["paid", "Pago"]].forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      status.append(option);
    });
    status.value = item.status;
    status.addEventListener("change", () => updateBudgetItem(item.id, "status", status.value));
    statusCell.append(status);

    const timingCell = document.createElement("td");
    timingCell.className = "budget-timing";
    timingCell.textContent = item.timing || "—";
    const actionsCell = document.createElement("td");
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "budget-remove";
    remove.textContent = "Remover";
    remove.setAttribute("aria-label", `Remover item ${item.title}`);
    remove.addEventListener("click", () => {
      state.budgetItems = state.budgetItems.filter((entry) => entry.id !== item.id);
      if (persistState()) {
        renderBudget();
        showToast("Item removido do orçamento.");
      }
    });
    actionsCell.append(remove);
    row.append(descriptionCell, amountCell, currencyCell, statusCell, timingCell, actionsCell);
    body.append(row);
  });
  table.append(head, body);
  tableWrapper.append(table);
  list.append(tableWrapper);
}

function updateBudgetItem(itemId, field, value) {
  const item = state.budgetItems.find((entry) => entry.id === itemId);
  if (!item) return;

  if (field === "amount") {
    const rawAmount = String(value).trim();
    const amount = rawAmount ? Number(rawAmount) : null;
    if (rawAmount && (!Number.isFinite(amount) || amount < 0 || amount > 10000000)) {
      showToast("Informe um valor válido de até 10 milhões.");
      renderBudget();
      return;
    }
    if (item.status === "paid" && amount === null) {
      showToast("Informe o valor pago antes de limpar este campo.");
      renderBudget();
      return;
    }
    item.amount = amount;
  } else if (field === "currency" && ["BRL", "EUR"].includes(value)) {
    item.currency = value;
  } else if (field === "status" && ["unpaid", "paid"].includes(value)) {
    if (value === "paid" && item.amount === null) {
      showToast("Informe o valor antes de marcar esta despesa como paga.");
      renderBudget();
      return;
    }
    item.status = value;
  } else {
    return;
  }

  if (persistState()) {
    renderBudget();
    showToast("Orçamento atualizado.");
  }
}

function openBudgetDialog() {
  renderBudget();
  document.querySelector("#budget-dialog").showModal();
}

function saveBudgetItem(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const title = String(formData.get("title") || "").trim();
  const rawAmount = String(formData.get("amount") || "").trim();
  const amount = rawAmount ? Number(rawAmount) : null;
  const status = String(formData.get("status") || "");
  const currency = String(formData.get("currency") || "");
  const category = String(formData.get("category") || "");
  if (
    !title
    || !["unpaid", "paid"].includes(status)
    || !["BRL", "EUR"].includes(currency)
    || !["certidao", "apostila", "traducao", "documentos", "viagem", "moradia", "outros"].includes(category)
  ) {
    showToast("Confira o nome, a situação e a moeda do item.");
    return;
  }
  if (rawAmount && (!Number.isFinite(amount) || amount < 0 || amount > 10000000)) {
    showToast("Informe um valor válido de até 10 milhões.");
    return;
  }
  if (status === "paid" && amount === null) {
    showToast("Informe o valor antes de marcar a despesa como paga.");
    return;
  }
  state.budgetItems.unshift({
    id: createId("budget"),
    title: title.slice(0, 100),
    category,
    amount,
    currency,
    provider: String(formData.get("provider") || "").trim().slice(0, 100),
    status,
    timing: String(formData.get("timing") || "").trim().slice(0, 100),
    notes: String(formData.get("notes") || "").trim().slice(0, 240)
  });
  if (persistState()) {
    form.reset();
    renderBudget();
    showToast("Item salvo no orçamento deste perfil.");
  }
}

function openAssistant() {
  document.querySelector("#assistant-answer").hidden = true;
  document.querySelector("#assistant-answer").replaceChildren();
  document.querySelector("#assistant-dialog").showModal();
  document.querySelector("#assistant-input").focus();
}

function getAssistantGuidance(topic) {
  if (topic === "citizenship") {
    let routeText = "O caminho depende do fundamento e do status do processo. Confirme se a cidadania já foi formalmente reconhecida e registrada antes de seguir etapas destinadas a cidadãos.";
    if (state.profile.citizenshipRoute === "marriage") {
      routeText = "A via por casamento/união civil tem critérios próprios, que podem envolver vínculo registrado, idioma e outras condições. A cidadania do cônjuge não torna o outro cônjuge italiano automaticamente; confira requisitos e exceções atuais.";
    } else if (state.profile.citizenshipRoute === "judicial") {
      routeText = "Um processo judicial em andamento não equivale a cidadania reconhecida. Acompanhe decisão final e registro dos atos com o profissional responsável e a autoridade italiana.";
    } else if (state.profile.citizenshipRoute === "descent") {
      routeText = "A via por descendência depende da linha familiar, documentos e regras atuais. Mudanças legislativas podem alterar a análise, então confirme a elegibilidade da sua linha com o consulado competente.";
    }
    return {
      title: "Cidadania e direitos dos filhos",
      paragraphs: [
        routeText,
        "Para filhos, idade, local e data de nascimento e a situação do pai/mãe quando a criança nasceu podem mudar o procedimento. Não presuma transmissão automática, especialmente quando o pai/mãe adquiriu cidadania depois do nascimento.",
        "Peça orientação individual antes de emitir certidões ou pagar intermediários. Esta orientação é geral e não determina elegibilidade."
      ],
      references: [references.citizenship, references.consular]
    };
  }
  if (topic === "aire") {
    return {
      title: "AIRE: o que conferir",
      paragraphs: [
        state.profile.citizenshipStatus === "citizen"
          ? "Se sua cidadania já foi reconhecida e você mora fora da Itália, confira no FAST IT ou com o consulado competente se seu cadastro e atos civis estão atualizados."
          : "O AIRE é um registro para cidadãos italianos residentes fora da Itália. Se seu reconhecimento ainda está em análise, confirme primeiro a conclusão e o registro antes de usar esse serviço.",
        "AIRE não é visto, não substitui passaporte e não concede cidadania ou direito de residência aos familiares. Ao mudar sua residência para a Itália, confirme no Comune como atualizar seu registro."
      ],
      references: [references.fastIt, references.aire]
    };
  }
  if (topic === "documents") {
    return {
      title: "Onde normalmente resolver cada etapa",
      paragraphs: [
        "Certidão de inteiro teor: solicite ao Cartório de Registro Civil que guarda o registro. Confirme antes o tipo, o formato e se a autoridade italiana aceita a emissão digital ou exige outra forma.",
        "Apostila da Haia: procure um cartório habilitado na lista do CNJ. Tradução: consulte tradutor público/juramentado inscrito na Junta Comercial do estado e confirme com quem receberá o documento qual formato e sequência aceita.",
        "Prazos e custos variam por cartório, estado, páginas e urgência. Peça valor e data estimada ao prestador e registre-os no Orçamento; não há um prazo único confiável para todos."
      ],
      references: [references.apostille, references.juntas, references.consular]
    };
  }
  return {
    title: "Cotações, custos e prazos",
    paragraphs: [
      "Registre o item antes de ligar, depois anote o prestador, o valor informado, a validade da cotação e o prazo que ele estimou. Marque como pago somente depois de realizar o pagamento.",
      "Para cartório, apostila e tradução, confirme se o preço inclui taxas, páginas, envio e urgência. Use o botão abaixo para abrir seu orçamento; valores e prazos devem vir do prestador, não de uma estimativa genérica."
    ],
    references: [references.apostille, references.juntas]
  };
}

function renderAssistantGuidance(topic) {
  const content = getAssistantGuidance(topic);
  const target = document.querySelector("#assistant-answer");
  const heading = document.createElement("h3");
  heading.textContent = content.title;
  target.replaceChildren(heading);
  content.paragraphs.forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    target.append(paragraph);
  });
  const linkList = document.createElement("div");
  linkList.className = "assistant-reference-links";
  content.references.forEach((reference) => {
    const link = document.createElement("a");
    link.href = reference.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = `${reference.label} ↗`;
    linkList.append(link);
  });
  target.append(linkList);
  if (topic === "budget") {
    const openBudgetButton = document.createElement("button");
    openBudgetButton.className = "text-button";
    openBudgetButton.type = "button";
    openBudgetButton.textContent = "Abrir orçamento";
    openBudgetButton.addEventListener("click", () => {
      document.querySelector("#assistant-dialog").close();
      openBudgetDialog();
    });
    target.append(openBudgetButton);
  }
  target.hidden = false;
}

function openCustomTask(prefill = "") {
  const dialog = document.querySelector("#custom-task-dialog");
  const form = document.querySelector("#custom-task-form");
  form.reset();
  document.querySelector("#custom-task-name").value = prefill.slice(0, 100);
  document.querySelector("#custom-task-phase").value = state.activePhase;
  dialog.showModal();
  document.querySelector("#custom-task-name").focus();
}

function createCustomTask(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const title = String(formData.get("title") || "").trim();
  const phase = String(formData.get("phase") || "");
  if (!title || !Object.hasOwn(phases, phase)) {
    showToast("Informe um título e escolha uma etapa válida para a tarefa.");
    return;
  }
  state.customTasks.push({
    id: createId("task"),
    title: title.slice(0, 100),
    description: String(formData.get("description") || "").trim().slice(0, 500),
    phase,
    stage: "Tarefa personalizada",
    priority: "Sua tarefa"
  });
  state.activePhase = phase;
  if (persistState()) {
    document.querySelector("#custom-task-dialog").close();
    renderPhase();
    showToast("Tarefa adicionada ao seu plano.");
  }
}

function createTaskFromAssistant() {
  const question = document.querySelector("#assistant-input").value.trim();
  if (!question) {
    showToast("Descreva primeiro o que você precisa resolver.");
    return;
  }
  document.querySelector("#assistant-dialog").close();
  openCustomTask(question);
}

function updateNextStep(tasks) {
  const nextTask = tasks.find((task) => getTaskStatus(task.id) !== "completed");
  const title = document.querySelector("#next-title");
  const description = document.querySelector("#next-description");
  const action = document.querySelector("#next-action");
  if (!nextTask) {
    title.textContent = tasks.length ? "Etapa concluída — bom trabalho." : "Seu espaço está pronto para novas tarefas.";
    description.textContent = tasks.length
      ? "Antes de seguir, confira se suas informações e exigências continuam atualizadas com as autoridades oficiais."
      : "Adicione uma tarefa para qualquer assunto que queira acompanhar.";
    action.textContent = tasks.length ? "Revisar as tarefas" : "Criar uma tarefa";
    action.dataset.task = "";
    return;
  }
  title.textContent = nextTask.title;
  description.textContent = nextTask.description;
  action.innerHTML = 'Ver esta tarefa <span aria-hidden="true">→</span>';
  action.dataset.task = nextTask.id;
}

function openProfileDialog(isFirstSetup = false) {
  const dialog = document.querySelector("#profile-dialog");
  document.querySelector("#citizenship-status").value = state.profile.citizenshipStatus;
  document.querySelector("#citizenship-route").value = state.profile.citizenshipRoute;
  document.querySelector("#aire-status").value = state.profile.aireStatus;
  document.querySelector("#children-situation").value = state.profile.childrenSituation;
  document.querySelector("#destination-input").value = state.profile.destination;
  document.querySelectorAll('input[name="family"]').forEach((checkbox) => {
    checkbox.checked = checkbox.value === "none"
      ? state.profile.family.length === 0
      : state.profile.family.includes(checkbox.value);
  });
  document.querySelector("#dialog-title").textContent = isFirstSetup
    ? "Vamos preparar seu ponto de partida."
    : "Vamos ajustar o seu plano.";
  document.querySelector("#profile-dialog .dialog-intro").textContent = isFirstSetup
    ? "Responda o que souber. Isso adapta as orientações; você pode editar depois. Não informe números de documentos."
    : "Essas informações ajudam a organizar as etapas. Evite inserir números de documentos ou dados sensíveis.";
  renderProfileGuidance();
  dialog.showModal();
}

function renderProfileGuidance() {
  const target = document.querySelector("#profile-guidance");
  const status = document.querySelector("#citizenship-status").value;
  const route = document.querySelector("#citizenship-route").value;
  const children = document.querySelector("#children-situation").value;
  const aireStatus = document.querySelector("#aire-status").value;
  const blocks = [];

  if (status === "pending") {
    const routeAdvice = {
      marriage: "A via por casamento ou união civil tem critérios próprios, que podem envolver vínculo registrado, idioma e outras condições. A elegibilidade e os prazos dependem do caso; confira a lista oficial antes de contratar ajuda.",
      judicial: "Ter um processo judicial em andamento não significa que a cidadania já foi reconhecida. Acompanhe a decisão final e a transcrição/registro dos atos antes de usar procedimentos destinados a cidadãos italianos.",
      descent: "A via por descendência depende da linha familiar, documentos e regras vigentes. Mudanças recentes podem alterar quem é elegível; confira a orientação consular atual para sua linha específica.",
      naturalization: "A naturalização por residência ou outro fundamento tem requisitos próprios. Confirme a categoria correta, os documentos e o status do processo com a autoridade responsável.",
      other: "Os requisitos dependem do fundamento do pedido. Confirme por escrito a categoria, os documentos e o que indica que o reconhecimento foi concluído.",
      unknown: "Identifique primeiro o fundamento do pedido e se já houve reconhecimento formal. Um protocolo ou ação em andamento não deve ser tratado como cidadania reconhecida."
    }[route];
    blocks.push({
      title: "Cidadania ainda em processo",
      text: routeAdvice,
      reference: references.citizenship
    });
  } else if (status === "relative") {
    blocks.push({
      title: "Você vai acompanhar um cidadão italiano",
      text: "Regras de entrada e residência dependem da sua nacionalidade, do vínculo familiar e da situação do cidadão. A cidadania do familiar não se transfere automaticamente para você; confirme vistos e procedimentos antes de comprar passagens.",
      reference: references.euFamily
    });
  } else if (route === "marriage") {
    blocks.push({
      title: "Cidadania por casamento ou união civil",
      text: "Existe uma via própria para cônjuges/companheiros que atendam aos critérios legais. O estado civil precisa estar devidamente registrado e requisitos como idioma e período de vínculo podem ser aplicáveis; confirme regras e exceções atuais no portal oficial.",
      reference: references.citizenship
    });
  }

  if (children !== "unknown" || state.profile.family.includes("children")) {
    blocks.push({
      title: "Filhos e cidadania",
      text: "Não presuma que todos os filhos recebam cidadania automaticamente. Idade, local e data de nascimento, situação do pai/mãe quando a criança nasceu e o fundamento da cidadania podem mudar o procedimento. Peça análise individual ao consulado antes de organizar documentos ou viagens.",
      reference: references.citizenship
    });
  }

  if (status === "citizen" && aireStatus !== "not_applicable") {
    blocks.push({
      title: "AIRE: confira antes da mudança",
      text: aireStatus === "registered"
        ? "Se você mora fora da Itália, confira se endereço e estado civil continuam atualizados no registro consular. O cadastro não substitui passaporte nem registro de residência no Comune."
        : "Se sua cidadania já foi reconhecida e você reside fora da Itália, confira no FAST IT ou no consulado competente se precisa se inscrever ou atualizar seus dados. AIRE não é visto, não substitui documento de viagem e não concede cidadania à família.",
      reference: references.fastIt
    });
  } else if (status !== "citizen" && aireStatus !== "not_applicable") {
    blocks.push({
      title: "AIRE",
      text: status === "pending"
        ? "O AIRE é voltado a cidadãos italianos residentes no exterior. Se sua cidadania ainda está em análise, confirme primeiro o reconhecimento e o registro antes de tentar usar os serviços destinados a cidadãos."
        : "O AIRE é voltado a cidadãos italianos residentes no exterior. Se você ainda está avaliando sua elegibilidade ou acompanha um cidadão italiano, confirme primeiro quem pode se inscrever e quais serviços se aplicam ao seu caso.",
      reference: references.aire
    });
  }

  target.replaceChildren();
  blocks.forEach((block) => {
    const article = document.createElement("article");
    const heading = document.createElement("strong");
    heading.textContent = block.title;
    const paragraph = document.createElement("p");
    paragraph.textContent = block.text;
    const link = document.createElement("a");
    link.href = block.reference.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = `${block.reference.label} ↗`;
    article.append(heading, paragraph, link);
    target.append(article);
  });
}

function saveProfile(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const selectedFamily = formData.getAll("family").filter((value) => value !== "none");
  state.profile = {
    citizenshipStatus: formData.get("citizenshipStatus"),
    citizenshipRoute: formData.get("citizenshipRoute"),
    aireStatus: formData.get("aireStatus"),
    childrenSituation: formData.get("childrenSituation"),
    destination: String(formData.get("destination") || "").trim().slice(0, 80),
    family: formData.getAll("family").includes("none") ? [] : selectedFamily,
    onboardingComplete: true
  };
  if (persistState()) {
    document.querySelector("#profile-dialog").close();
    renderPhase();
    showToast("Seu plano foi atualizado neste dispositivo.");
  }
}

function switchPhase(phaseName) {
  if (!Object.hasOwn(phases, phaseName)) return;
  state.activePhase = phaseName;
  persistState();
  renderPhase();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function changeCalendarMonth(offset) {
  const selectedDay = Number(selectedCalendarDate.slice(-2));
  calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + offset, 1);
  const lastDay = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 0).getDate();
  selectedCalendarDate = toDateKey(new Date(
    calendarCursor.getFullYear(),
    calendarCursor.getMonth(),
    Math.min(selectedDay, lastDay)
  ));
  renderAgenda();
}

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => switchPhase(button.dataset.phase));
});
document.querySelector("#login-form").addEventListener("submit", handleLogin);
document.querySelector("#register-form").addEventListener("submit", handleRegistration);
document.querySelector("#show-register").addEventListener("click", () => showAuthPanel("register-panel"));
document.querySelector("#show-login").addEventListener("click", () => showAuthPanel("login-panel"));
document.querySelector("#logout-button").addEventListener("click", logout);
document.querySelector("#open-profile").addEventListener("click", () => openProfileDialog());
document.querySelector("#open-profile-top").addEventListener("click", () => openProfileDialog());
document.querySelector("#edit-destination").addEventListener("click", () => openProfileDialog());
document.querySelector("#profile-form").addEventListener("submit", saveProfile);
["#citizenship-status", "#citizenship-route", "#aire-status", "#children-situation"].forEach((selector) => {
  document.querySelector(selector).addEventListener("change", renderProfileGuidance);
});
document.querySelector("#open-agenda").addEventListener("click", openAgenda);
document.querySelector("#open-files").addEventListener("click", openFileLibrary);
document.querySelector("#file-library-search").addEventListener("input", renderFileLibraryRows);
document.querySelector("#import-folder-input").addEventListener("change", async (event) => {
  const input = event.currentTarget;
  await importOrganizedFolder(input.files);
  input.value = "";
});
document.querySelector("#file-library-dialog").addEventListener("close", () => {
  fileLibraryObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  fileLibraryObjectUrls = [];
});
document.querySelector("#calendar-prev").addEventListener("click", () => changeCalendarMonth(-1));
document.querySelector("#calendar-next").addEventListener("click", () => changeCalendarMonth(1));
document.querySelector("#appointment-form").addEventListener("submit", saveAppointment);
document.querySelector("#open-budget").addEventListener("click", openBudgetDialog);
document.querySelector("#budget-form").addEventListener("submit", saveBudgetItem);
document.querySelector("#new-task").addEventListener("click", () => openCustomTask());
document.querySelector("#open-assistant").addEventListener("click", openAssistant);
document.querySelector("#assistant-create-task").addEventListener("click", createTaskFromAssistant);
document.querySelectorAll("[data-assistant-topic]").forEach((button) => {
  button.addEventListener("click", () => renderAssistantGuidance(button.dataset.assistantTopic));
});
document.querySelector("#custom-task-form").addEventListener("submit", createCustomTask);
document.querySelector("#sort-button").addEventListener("click", () => {
  state.showCompletedLast = !state.showCompletedLast;
  persistState();
  renderTasks();
});
document.querySelector("#next-action").addEventListener("click", () => {
  const taskId = document.querySelector("#next-action").dataset.task;
  if (!taskId) {
    if (state.activePhase === "family" && state.profile.family.length === 0) openProfileDialog();
    else if (!activeTasks().length) openCustomTask();
    else document.querySelector("#task-list").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const target = Array.from(document.querySelectorAll(".task-card")).find((card) => card.dataset.taskId === taskId);
  target?.scrollIntoView({ behavior: "smooth", block: "center" });
  if (target) target.querySelector(".task-details").open = true;
  target?.classList.add("highlight");
  window.setTimeout(() => target?.classList.remove("highlight"), 1200);
});
document.querySelector("#reset-progress").addEventListener("click", () => {
  const confirmed = window.confirm("Quer mesmo desmarcar todas as tarefas concluídas? Seu perfil e destino serão mantidos.");
  if (!confirmed) return;
  state.completed = [];
  Object.values(state.taskData).forEach((data) => {
    if (data.status === "completed") data.status = "todo";
  });
  persistState();
  renderTasks();
  showToast("O progresso foi reiniciado.");
});
document.querySelectorAll('input[name="family"]').forEach((checkbox) => {
  checkbox.addEventListener("change", (event) => {
    const checkboxes = Array.from(document.querySelectorAll('input[name="family"]'));
    if (event.target.value === "none" && event.target.checked) {
      checkboxes.filter((item) => item.value !== "none").forEach((item) => { item.checked = false; });
    } else if (event.target.value !== "none" && event.target.checked) {
      const noneCheckbox = checkboxes.find((item) => item.value === "none");
      noneCheckbox.checked = false;
    }
  });
});

restoreLocalSession();
