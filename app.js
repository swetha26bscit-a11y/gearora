/* ============================================================
   Gearora — Sports Equipment Stock Checking App Logic
   ============================================================ */

(() => {
  const STORAGE_KEY = "gearora_inventory_v2";
  const HISTORY_KEY = "gearora_history_v2";

  const CATEGORIES = [
    { id: "All", label: "All Sports" },
    { id: "Cricket", label: "Cricket" },
    { id: "Football", label: "Football" },
    { id: "Badminton", label: "Badminton" },
    { id: "Basketball", label: "Basketball" },
    { id: "Fitness", label: "Gym" },
    { id: "Tennis", label: "Tennis" },
    { id: "Athletics", label: "Athletics" },
    { id: "Protective", label: "Protective Gear" },
  ];

  const HOME_FEATURED_CATEGORIES = [
    { id: "Cricket", title: "Cricket", desc: "Bats, leather balls, pads & kit bags" },
    { id: "Football", title: "Football", desc: "Match balls, training bibs & field gear" },
    { id: "Badminton", title: "Badminton", desc: "Carbon rackets & feather shuttlecocks" },
    { id: "Basketball", title: "Basketball", desc: "Composite balls, hoops & court gear" },
    { id: "Fitness", title: "Gym", desc: "Dumbbells, bands & strength equipment" },
  ];

  const CATEGORY_ICONS = {
    All: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    Football: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5 15.6 10l-1.4 4.2H9.8L8.4 10 12 7.5Z"/><path d="M12 3v4.5M19.8 9l-4.2 1M17.2 19l-3-4.8M6.8 19l3-4.8M4.2 9l4.2 1"/></svg>`,
    Basketball: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3.8 3.6 3.8 9.2 0 12.8M18.4 5.6c-3.8 3.6-3.8 9.2 0 12.8"/></svg>`,
    Cricket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 3.5 6 6L9 21H3v-6L14.5 3.5Z"/><path d="m12.5 5.5 6 6"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
    Tennis: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M5.5 5.5a9 9 0 0 1 0 13M18.5 5.5a9 9 0 0 0 0 13"/></svg>`,
    Badminton: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 17-3 3"/><path d="m9.5 14.5 5-5"/><path d="M12 4a6 6 0 0 1 8 8l-6.5 3.5L8.5 10.5 12 4Z"/></svg>`,
    Fitness: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>`,
    Athletics: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="5.5" r="2"/><path d="m9 20 2.5-5.5 3.5 2V21M6 12l4.5-2.5 3 2.5 4.5-1"/></svg>`,
    Protective: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4.5 6v6c0 4.6 3.2 7.8 7.5 9 4.3-1.2 7.5-4.4 7.5-9V6L12 3Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  };

  function hoursAgo(h) {
    return Date.now() - h * 3600 * 1000;
  }

  const DEFAULT_ITEMS = [
    // Cricket (4)
    {
      id: "eq-01",
      name: "English Willow Cricket Bat",
      sku: "CR-BAT-EW",
      brand: "SG",
      category: "Cricket",
      qty: 6,
      min: 4,
      max: 12,
      location: "Pavilion • Rack C-2",
      condition: "New",
      price: 145.0,
      notes: "Senior short-handle bats; oiled and knocked in.",
      updatedAt: hoursAgo(2),
    },
    {
      id: "eq-02",
      name: "Leather Cricket Match Ball",
      sku: "CR-BAL-RD",
      brand: "Kookaburra",
      category: "Cricket",
      qty: 5,
      min: 10,
      max: 36,
      location: "Pavilion • Drawer C-1",
      condition: "New",
      price: 22.0,
      notes: "Four-piece red alum-tanned leather match balls.",
      updatedAt: hoursAgo(5),
    },
    {
      id: "eq-03",
      name: "Cricket Batting Pads (Pair)",
      sku: "CR-PAD-PR",
      brand: "SS",
      category: "Cricket",
      qty: 9,
      min: 4,
      max: 16,
      location: "Pavilion • Shelf C-4",
      condition: "Good",
      price: 68.0,
      notes: "Lightweight molded leg guards with breathable knee roll.",
      updatedAt: hoursAgo(10),
    },
    {
      id: "eq-04",
      name: "Cricket Stumps & Bails Set",
      sku: "CR-STM-WD",
      brand: "Gray-Nicolls",
      category: "Cricket",
      qty: 2,
      min: 5,
      max: 12,
      location: "Pavilion • Bin C-3",
      condition: "Good",
      price: 39.0,
      notes: "Ash wood full-size stumps with matching orange bails.",
      updatedAt: hoursAgo(7),
    },
    // Football (3)
    {
      id: "eq-05",
      name: "Match Football (Size 5)",
      sku: "FB-PRO-05",
      brand: "Nike",
      category: "Football",
      qty: 24,
      min: 8,
      max: 30,
      location: "Main Store • Rack A-1",
      condition: "New",
      price: 38.0,
      notes: "FIFA quality match balls. Keep inflated at 8–10 PSI.",
      updatedAt: hoursAgo(1.5),
    },
    {
      id: "eq-06",
      name: "Training Bibs Set (12-Pack)",
      sku: "FB-BIB-12",
      brand: "Adidas",
      category: "Football",
      qty: 4,
      min: 6,
      max: 16,
      location: "Main Store • Bin A-4",
      condition: "Good",
      price: 26.5,
      notes: "Mixed neon orange and navy blue breathable mesh vests.",
      updatedAt: hoursAgo(9),
    },
    {
      id: "eq-07",
      name: "Pro Goalkeeper Gloves",
      sku: "FB-GKG-09",
      brand: "Puma",
      category: "Football",
      qty: 7,
      min: 4,
      max: 14,
      location: "Main Store • Shelf A-3",
      condition: "New",
      price: 52.0,
      notes: "4mm latex grip palm with wrist strap support.",
      updatedAt: hoursAgo(13),
    },
    // Badminton (3)
    {
      id: "eq-08",
      name: "Carbon Badminton Racket",
      sku: "BD-RKT-CB",
      brand: "Yonex",
      category: "Badminton",
      qty: 14,
      min: 6,
      max: 20,
      location: "Indoor Hall • Wall E-2",
      condition: "New",
      price: 78.0,
      notes: "Lightweight 4U frames suited for doubles and training.",
      updatedAt: hoursAgo(8),
    },
    {
      id: "eq-09",
      name: "Feather Shuttlecocks (Tube/12)",
      sku: "BD-SHT-12",
      brand: "Yonex",
      category: "Badminton",
      qty: 0,
      min: 8,
      max: 24,
      location: "Indoor Hall • Cabinet E-1",
      condition: "New",
      price: 29.0,
      notes: "Sold out after inter-college tournament; urgent restock queued.",
      updatedAt: hoursAgo(0.5),
    },
    {
      id: "eq-10",
      name: "Badminton Net (Tournament)",
      sku: "BD-NET-TR",
      brand: "Li-Ning",
      category: "Badminton",
      qty: 5,
      min: 3,
      max: 10,
      location: "Indoor Hall • Locker E-3",
      condition: "Good",
      price: 34.0,
      notes: "Official 20ft nylon mesh net with steel top cable.",
      updatedAt: hoursAgo(19),
    },
    // Basketball (3)
    {
      id: "eq-11",
      name: "Indoor Composite Basketball",
      sku: "BB-IND-07",
      brand: "Wilson",
      category: "Basketball",
      qty: 15,
      min: 6,
      max: 20,
      location: "Court Locker • Rack B-1",
      condition: "New",
      price: 54.0,
      notes: "Official Size 7 microfiber composite for wooden courts.",
      updatedAt: hoursAgo(4),
    },
    {
      id: "eq-12",
      name: "Breakaway Basketball Rim",
      sku: "BB-RIM-01",
      brand: "Spalding",
      category: "Basketball",
      qty: 0,
      min: 2,
      max: 6,
      location: "Court Locker • Cage B-3",
      condition: "Maintenance",
      price: 112.0,
      notes: "Awaiting replacement shipment for outdoor court 2.",
      updatedAt: hoursAgo(1),
    },
    {
      id: "eq-13",
      name: "Basketball Air Pump Kit",
      sku: "BB-PMP-02",
      brand: "Molten",
      category: "Basketball",
      qty: 11,
      min: 4,
      max: 18,
      location: "Court Locker • Drawer B-2",
      condition: "Good",
      price: 16.5,
      notes: "Dual-action hand pump with pressure gauge & 3 steel needles.",
      updatedAt: hoursAgo(22),
    },
    // Gym (3)
    {
      id: "eq-14",
      name: "Hex Rubber Dumbbell (10 kg)",
      sku: "GY-DMB-10",
      brand: "Rogue",
      category: "Fitness",
      qty: 16,
      min: 6,
      max: 20,
      location: "Gym Zone • Rack F-2",
      condition: "Good",
      price: 34.0,
      notes: "Knurled chrome handle with anti-roll rubber-coated heads.",
      updatedAt: hoursAgo(26),
    },
    {
      id: "eq-15",
      name: "Heavy Resistance Bands Kit",
      sku: "GY-RSB-05",
      brand: "Theraband",
      category: "Fitness",
      qty: 19,
      min: 6,
      max: 25,
      location: "Gym Zone • Drawer F-4",
      condition: "New",
      price: 24.0,
      notes: "5-level loop set for warmup, strength, and mobility.",
      updatedAt: hoursAgo(16),
    },
    {
      id: "eq-16",
      name: "Kettlebell Cast Iron (16 kg)",
      sku: "GY-KTB-16",
      brand: "Bowflex",
      category: "Fitness",
      qty: 3,
      min: 5,
      max: 14,
      location: "Gym Zone • Rack F-1",
      condition: "Good",
      price: 58.0,
      notes: "Powder-coated flat base kettlebell for conditioning drills.",
      updatedAt: hoursAgo(11),
    },
    // Tennis (2)
    {
      id: "eq-17",
      name: "Graphite Tennis Racket (290g)",
      sku: "TN-RKT-290",
      brand: "Babolat",
      category: "Tennis",
      qty: 11,
      min: 4,
      max: 16,
      location: "Racket Room • Wall D-1",
      condition: "Good",
      price: 168.0,
      notes: "Strung at 54 lbs. Check overgrip wear before tournaments.",
      updatedAt: hoursAgo(15),
    },
    {
      id: "eq-18",
      name: "Pressurized Tennis Balls (Can)",
      sku: "TN-BAL-03",
      brand: "Penn",
      category: "Tennis",
      qty: 3,
      min: 8,
      max: 30,
      location: "Racket Room • Shelf D-3",
      condition: "New",
      price: 6.5,
      notes: "Extra-duty felt cans (3 balls each). Reorder before league.",
      updatedAt: hoursAgo(3),
    },
    // Athletics (1)
    {
      id: "eq-19",
      name: "Agility Cones (Set of 50)",
      sku: "AT-CON-50",
      brand: "Puma",
      category: "Athletics",
      qty: 12,
      min: 5,
      max: 18,
      location: "Track Shed • Shelf T-2",
      condition: "Good",
      price: 19.0,
      notes: "High-visibility orange & blue saucer cones with carry strap.",
      updatedAt: hoursAgo(14),
    },
    // Protective Gear (1)
    {
      id: "eq-20",
      name: "Multi-Sport Safety Helmet",
      sku: "PG-HLM-MS",
      brand: "Giro",
      category: "Protective",
      qty: 0,
      min: 5,
      max: 15,
      location: "Main Store • Shelf P-1",
      condition: "Maintenance",
      price: 64.0,
      notes: "All units out for annual chin-strap safety inspection.",
      updatedAt: hoursAgo(6),
    },
  ];

  const DEFAULT_HISTORY = [
    {
      id: "h-1",
      itemId: "eq-09",
      itemName: "Feather Shuttlecocks (Tube/12)",
      message: "Checked out 4 tubes for finals",
      delta: -4,
      timestamp: hoursAgo(0.5),
    },
    {
      id: "h-2",
      itemId: "eq-12",
      itemName: "Breakaway Basketball Rim",
      message: "Marked damaged during court check",
      delta: -1,
      timestamp: hoursAgo(1),
    },
    {
      id: "h-3",
      itemId: "eq-05",
      itemName: "Match Football (Size 5)",
      message: "Restocked shipment batch #412",
      delta: 6,
      timestamp: hoursAgo(1.5),
    },
    {
      id: "h-4",
      itemId: "eq-18",
      itemName: "Pressurized Tennis Balls (Can)",
      message: "Issued to afternoon clinic",
      delta: -5,
      timestamp: hoursAgo(3),
    },
  ];

  // State
  const state = {
    items: loadJson(STORAGE_KEY, DEFAULT_ITEMS),
    history: loadJson(HISTORY_KEY, DEFAULT_HISTORY),
    page: "home",
    search: "",
    category: "All",
    status: "all",
    sort: "name-asc",
    view: "grid",
    activeDrawerItemId: null,
    deleteArmedId: null,
  };

  // DOM References
  const el = {
    brandHomeLink: document.getElementById("brandHomeLink"),
    navHomeBtn: document.getElementById("navHomeBtn"),
    navInventoryBtn: document.getElementById("navInventoryBtn"),
    homeView: document.getElementById("homeView"),
    inventoryView: document.getElementById("inventoryView"),
    heroBrowseBtn: document.getElementById("heroBrowseBtn"),
    heroAddBtn: document.getElementById("heroAddBtn"),
    heroTotalSkus: document.getElementById("heroTotalSkus"),
    heroTotalUnits: document.getElementById("heroTotalUnits"),
    heroLowStock: document.getElementById("heroLowStock"),
    heroOutStock: document.getElementById("heroOutStock"),
    homeStatTiles: document.querySelectorAll("[data-home-status]"),
    homeCategoryGrid: document.getElementById("homeCategoryGrid"),
    homeOtherCategories: document.getElementById("homeOtherCategories"),
    homeCatalogCount: document.getElementById("homeCatalogCount"),
    homeCatalogGrid: document.getElementById("homeCatalogGrid"),
    homeOpenInventoryBtn: document.getElementById("homeOpenInventoryBtn"),
    homeAlertsGrid: document.getElementById("homeAlertsGrid"),
    viewAllCategoriesBtn: document.getElementById("viewAllCategoriesBtn"),
    viewAlertsBtn: document.getElementById("viewAlertsBtn"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    categoryTabs: document.getElementById("categoryTabs"),
    statusPills: document.querySelectorAll(".status-pill"),
    kpiCards: document.querySelectorAll(".kpi-card"),
    kpiTotalSkus: document.getElementById("kpiTotalSkus"),
    kpiTotalUnits: document.getElementById("kpiTotalUnits"),
    kpiInStockSub: document.getElementById("kpiInStockSub"),
    kpiLowStock: document.getElementById("kpiLowStock"),
    kpiOutStock: document.getElementById("kpiOutStock"),
    resultCount: document.getElementById("resultCount"),
    sortSelect: document.getElementById("sortSelect"),
    gridViewBtn: document.getElementById("gridViewBtn"),
    tableViewBtn: document.getElementById("tableViewBtn"),
    inventoryGrid: document.getElementById("inventoryGrid"),
    inventoryTableWrap: document.getElementById("inventoryTableWrap"),
    inventoryTableBody: document.getElementById("inventoryTableBody"),
    emptyState: document.getElementById("emptyState"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    activeFilterNote: document.getElementById("activeFilterNote"),
    activeFilterText: document.getElementById("activeFilterText"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    exportCsvBtn: document.getElementById("exportCsvBtn"),
    openAddModalBtn: document.getElementById("openAddModalBtn"),
    openHistoryBtn: document.getElementById("openHistoryBtn"),
    resetDemoBtn: document.getElementById("resetDemoBtn"),

    // Modal
    itemModalBackdrop: document.getElementById("itemModalBackdrop"),
    itemModalTitle: document.getElementById("itemModalTitle"),
    closeItemModalBtn: document.getElementById("closeItemModalBtn"),
    cancelItemModalBtn: document.getElementById("cancelItemModalBtn"),
    itemForm: document.getElementById("itemForm"),
    editItemId: document.getElementById("editItemId"),
    fieldName: document.getElementById("fieldName"),
    fieldSku: document.getElementById("fieldSku"),
    fieldBrand: document.getElementById("fieldBrand"),
    fieldCategory: document.getElementById("fieldCategory"),
    fieldCondition: document.getElementById("fieldCondition"),
    fieldQty: document.getElementById("fieldQty"),
    fieldMin: document.getElementById("fieldMin"),
    fieldMax: document.getElementById("fieldMax"),
    fieldPrice: document.getElementById("fieldPrice"),
    fieldLocation: document.getElementById("fieldLocation"),
    fieldNotes: document.getElementById("fieldNotes"),
    formError: document.getElementById("formError"),
    deleteItemBtn: document.getElementById("deleteItemBtn"),

    // Detail drawer
    detailDrawerBackdrop: document.getElementById("detailDrawerBackdrop"),
    closeDrawerBtn: document.getElementById("closeDrawerBtn"),
    drawerCategoryBadge: document.getElementById("drawerCategoryBadge"),
    drawerStatusBadge: document.getElementById("drawerStatusBadge"),
    drawerPhotoWrap: document.getElementById("drawerPhotoWrap"),
    drawerItemName: document.getElementById("drawerItemName"),
    drawerMeta: document.getElementById("drawerMeta"),
    drawerQty: document.getElementById("drawerQty"),
    drawerMinLabel: document.getElementById("drawerMinLabel"),
    drawerMaxLabel: document.getElementById("drawerMaxLabel"),
    drawerBarFill: document.getElementById("drawerBarFill"),
    drawerSku: document.getElementById("drawerSku"),
    drawerBrand: document.getElementById("drawerBrand"),
    drawerLocation: document.getElementById("drawerLocation"),
    drawerCondition: document.getElementById("drawerCondition"),
    drawerPrice: document.getElementById("drawerPrice"),
    drawerUpdated: document.getElementById("drawerUpdated"),
    drawerNotes: document.getElementById("drawerNotes"),
    drawerHistoryList: document.getElementById("drawerHistoryList"),
    drawerEditBtn: document.getElementById("drawerEditBtn"),
    adjustBtns: document.querySelectorAll("[data-adjust]"),

    // History drawer
    historyDrawerBackdrop: document.getElementById("historyDrawerBackdrop"),
    closeHistoryDrawerBtn: document.getElementById("closeHistoryDrawerBtn"),
    globalHistoryList: document.getElementById("globalHistoryList"),
    clearHistoryBtn: document.getElementById("clearHistoryBtn"),

    toastStack: document.getElementById("toastStack"),
  };

  // Helpers
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return structuredClone(fallback);
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : structuredClone(fallback);
    } catch {
      return structuredClone(fallback);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
      localStorage.setItem(HISTORY_KEY, JSON.stringify(state.history.slice(0, 80)));
    } catch {
      // Ignore quota errors in restricted environments
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getStockStatus(item) {
    if (item.qty <= 0) return "out";
    if (item.qty <= item.min) return "low";
    return "in";
  }

  function getStatusMeta(status) {
    if (status === "out") return { label: "Out of Stock", badge: "status-out", fill: "fill-out" };
    if (status === "low") return { label: "Low Stock", badge: "status-low", fill: "fill-low" };
    return { label: "In Stock", badge: "status-in", fill: "fill-in" };
  }

  function getCategoryLabel(catId) {
    const found = CATEGORIES.find((c) => c.id === catId);
    return found ? found.label : catId;
  }

  function formatRelativeTime(ts) {
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 60) return "Just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay < 7) return `${diffDay}d ago`;
    return new Date(ts).toLocaleDateString();
  }

  function formatPrice(val) {
    const num = Number(val);
    if (!Number.isFinite(num) || num <= 0) return "—";
    return `$${num.toFixed(2)}`;
  }

  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();

    const filtered = state.items.filter((item) => {
      if (state.category !== "All" && item.category !== state.category) return false;
      if (state.status !== "all" && getStockStatus(item) !== state.status) return false;
      if (q) {
        const haystack = [
          item.name,
          item.sku,
          item.brand,
          item.category,
          getCategoryLabel(item.category),
          item.location,
          item.condition,
          item.notes,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      switch (state.sort) {
        case "price-asc":
          return (Number(a.price) || 0) - (Number(b.price) || 0) || a.name.localeCompare(b.name);
        case "price-desc":
          return (Number(b.price) || 0) - (Number(a.price) || 0) || a.name.localeCompare(b.name);
        case "qty-asc":
          return a.qty - b.qty || a.name.localeCompare(b.name);
        case "qty-desc":
          return b.qty - a.qty || a.name.localeCompare(b.name);
        case "updated-desc":
          return (b.updatedAt || 0) - (a.updatedAt || 0);
        case "category-asc":
          return a.category.localeCompare(b.category) || a.name.localeCompare(b.name);
        case "name-asc":
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }

  function addHistory(itemId, itemName, message, delta = 0) {
    state.history.unshift({
      id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      itemId,
      itemName,
      message,
      delta,
      timestamp: Date.now(),
    });
    if (state.history.length > 80) state.history.length = 80;
  }

  function showToast(text) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHtml(text)}</span>`;
    el.toastStack.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  // Populate category select in modal
  function populateCategorySelect() {
    el.fieldCategory.innerHTML = CATEGORIES.filter((c) => c.id !== "All")
      .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.label)}</option>`)
      .join("");
  }

  // Renderers
  function renderKPIs() {
    const totalSkus = state.items.length;
    const totalUnits = state.items.reduce((sum, i) => sum + Number(i.qty || 0), 0);
    let inCount = 0;
    let lowCount = 0;
    let outCount = 0;

    state.items.forEach((i) => {
      const s = getStockStatus(i);
      if (s === "in") inCount++;
      else if (s === "low") lowCount++;
      else outCount++;
    });

    el.kpiTotalSkus.textContent = totalSkus.toLocaleString();
    el.kpiTotalUnits.textContent = totalUnits.toLocaleString();
    el.kpiInStockSub.textContent = `${inCount} SKU${inCount === 1 ? "" : "s"} healthy`;
    el.kpiLowStock.textContent = lowCount.toLocaleString();
    el.kpiOutStock.textContent = outCount.toLocaleString();

    el.kpiCards.forEach((card) => {
      card.classList.toggle("active", card.dataset.statusFilter === state.status && state.status !== "all");
    });
  }

  function renderCategoryTabs() {
    const counts = { All: state.items.length };
    state.items.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });

    el.categoryTabs.innerHTML = CATEGORIES.map((cat) => {
      const active = state.category === cat.id;
      const count = counts[cat.id] || 0;
      const icon = CATEGORY_ICONS[cat.id] || CATEGORY_ICONS.All;
      return `
        <button
          class="cat-tab ${active ? "active" : ""}"
          type="button"
          role="tab"
          aria-selected="${active}"
          data-category="${escapeHtml(cat.id)}"
        >
          <span class="cat-tab-icon" aria-hidden="true">${icon}</span>
          <span>${escapeHtml(cat.label)}</span>
          <span class="cat-tab-count">${count}</span>
        </button>
      `;
    }).join("");
  }

  function renderInventory() {
    const items = getFilteredItems();

    el.statusPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.status === state.status);
    });

    el.resultCount.textContent = `${items.length} item${items.length === 1 ? "" : "s"}`;

    const hasFilters = state.search.trim() !== "" || state.category !== "All" || state.status !== "all";
    el.activeFilterNote.classList.toggle("hidden", !hasFilters);
    if (hasFilters) {
      const parts = [];
      if (state.category !== "All") parts.push(`Category: ${getCategoryLabel(state.category)}`);
      if (state.status !== "all") parts.push(`Status: ${getStatusMeta(state.status).label}`);
      if (state.search.trim()) parts.push(`Search: "${state.search.trim()}"`);
      el.activeFilterText.textContent = `Showing ${items.length} of ${state.items.length} items • ${parts.join("  |  ")}`;
    }

    el.clearSearchBtn.classList.toggle("hidden", state.search.length === 0);

    if (items.length === 0) {
      el.inventoryGrid.classList.add("hidden");
      el.inventoryTableWrap.classList.add("hidden");
      el.emptyState.classList.remove("hidden");
      return;
    }

    el.emptyState.classList.add("hidden");

    if (state.view === "grid") {
      el.inventoryGrid.classList.remove("hidden");
      el.inventoryTableWrap.classList.add("hidden");
      el.inventoryGrid.innerHTML = items.map(renderCardHtml).join("");
    } else {
      el.inventoryGrid.classList.add("hidden");
      el.inventoryTableWrap.classList.remove("hidden");
      el.inventoryTableBody.innerHTML = items.map(renderTableRowHtml).join("");
    }
  }

  function renderCardHtml(item) {
    const status = getStockStatus(item);
    const meta = getStatusMeta(status);
    const maxCap = Math.max(1, Number(item.max) || Math.max(item.min * 2, item.qty, 10));
    const pct = Math.min(100, Math.round((item.qty / maxCap) * 100));
    const icon = CATEGORY_ICONS[item.category] || CATEGORY_ICONS.All;
    const photoHtml = window.GearoraPhotos ? window.GearoraPhotos.getPhotoHtml(item) : "";
    const priceText = formatPrice(item.price);

    return `
      <article class="gear-card gear-card-${status}" data-id="${escapeHtml(item.id)}">
        <button class="card-photo-btn" type="button" data-action="inspect" data-id="${escapeHtml(item.id)}" aria-label="View details for ${escapeHtml(item.name)}">
          ${photoHtml}
          <span class="cat-badge photo-cat-overlay">
            ${icon}
            <span>${escapeHtml(getCategoryLabel(item.category))}</span>
          </span>
          <span class="status-badge photo-status-overlay ${meta.badge}">${meta.label}</span>
        </button>

        <button class="card-title-btn" type="button" data-action="inspect" data-id="${escapeHtml(item.id)}">
          <h3 class="card-title">${escapeHtml(item.name)}</h3>
          <div class="card-meta">
            <span class="sku-tag">${escapeHtml(item.sku)}</span>
            ${item.brand ? `<span>• ${escapeHtml(item.brand)}</span>` : ""}
          </div>
        </button>

        <div class="price-row">
          <span class="card-price">${priceText}</span>
          <span class="card-price-label">per unit</span>
        </div>

        <div class="stock-meter-box">
          <div class="stock-numbers">
            <div class="qty-display">
              <span class="qty-num">${item.qty}</span>
              <span class="qty-unit">available</span>
            </div>
            <span class="qty-target">Min ${item.min} / Max ${maxCap}</span>
          </div>
          <div class="stock-bar" aria-label="Stock level ${pct}%">
            <div class="stock-bar-fill ${meta.fill}" style="width: ${pct}%;"></div>
          </div>
        </div>

        <div class="card-footer">
          <div class="stepper" role="group" aria-label="Adjust quantity for ${escapeHtml(item.name)}">
            <button
              class="step-btn"
              type="button"
              data-action="dec"
              data-id="${escapeHtml(item.id)}"
              ${item.qty <= 0 ? "disabled" : ""}
              title="Remove 1 unit"
              aria-label="Decrease stock by 1"
            >−</button>
            <button
              class="step-btn plus"
              type="button"
              data-action="inc"
              data-id="${escapeHtml(item.id)}"
              title="Add 1 unit"
              aria-label="Increase stock by 1"
            >+</button>
          </div>

          <div class="card-action-btns">
            <button class="mini-btn" type="button" data-action="edit" data-id="${escapeHtml(item.id)}">Edit</button>
            <button class="mini-btn mini-btn-accent" type="button" data-action="inspect" data-id="${escapeHtml(item.id)}">Check</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderTableRowHtml(item) {
    const status = getStockStatus(item);
    const meta = getStatusMeta(status);
    const icon = CATEGORY_ICONS[item.category] || CATEGORY_ICONS.All;
    const photoHtml = window.GearoraPhotos ? window.GearoraPhotos.getPhotoHtml(item) : "";

    return `
      <tr data-id="${escapeHtml(item.id)}">
        <td>
          <div class="tbl-product-cell">
            <div class="tbl-thumb" aria-hidden="true">${photoHtml}</div>
            <button class="tbl-item-btn" type="button" data-action="inspect" data-id="${escapeHtml(item.id)}">
              <span class="tbl-item-name">${escapeHtml(item.name)}</span>
              <span class="tbl-item-sub">${escapeHtml(item.sku)}${item.brand ? ` • ${escapeHtml(item.brand)}` : ""}</span>
            </button>
          </div>
        </td>
        <td>
          <span class="cat-badge">${icon}<span>${escapeHtml(getCategoryLabel(item.category))}</span></span>
        </td>
        <td class="tbl-price">${formatPrice(item.price)}</td>
        <td><span class="status-badge ${meta.badge}">${meta.label}</span></td>
        <td>
          <div class="tbl-qty-wrap">
            <button class="step-btn" type="button" data-action="dec" data-id="${escapeHtml(item.id)}" ${item.qty <= 0 ? "disabled" : ""} aria-label="Decrease stock">−</button>
            <span class="tbl-qty-num">${item.qty}</span>
            <button class="step-btn plus" type="button" data-action="inc" data-id="${escapeHtml(item.id)}" aria-label="Increase stock">+</button>
          </div>
        </td>
        <td>${escapeHtml(item.location)}</td>
        <td class="col-actions">
          <div class="card-action-btns" style="justify-content: flex-end;">
            <button class="mini-btn" type="button" data-action="edit" data-id="${escapeHtml(item.id)}">Edit</button>
            <button class="mini-btn mini-btn-accent" type="button" data-action="inspect" data-id="${escapeHtml(item.id)}">Check</button>
          </div>
        </td>
      </tr>
    `;
  }

  function renderHistoryList(targetEl, entries) {
    if (!entries.length) {
      targetEl.innerHTML = `<li class="history-item"><span class="history-msg" style="color: var(--text-muted);">No activity recorded yet.</span></li>`;
      return;
    }
    targetEl.innerHTML = entries
      .map((entry) => {
        const deltaClass = entry.delta > 0 ? "delta-pos" : entry.delta < 0 ? "delta-neg" : "delta-neutral";
        const deltaText = entry.delta > 0 ? `+${entry.delta}` : entry.delta < 0 ? `${entry.delta}` : "Info";
        return `
          <li class="history-item">
            <div>
              <div class="history-msg">${escapeHtml(entry.message)}</div>
              <span class="history-time">${escapeHtml(entry.itemName)} • ${formatRelativeTime(entry.timestamp)}</span>
            </div>
            <span class="history-delta ${deltaClass}">${deltaText}</span>
          </li>
        `;
      })
      .join("");
  }

  function setPage(page, options = {}) {
    state.page = page === "inventory" ? "inventory" : "home";
    if (options.category !== undefined) state.category = options.category;
    if (options.status !== undefined) state.status = options.status;

    const isHome = state.page === "home";
    el.homeView.classList.toggle("hidden", !isHome);
    el.inventoryView.classList.toggle("hidden", isHome);
    el.navHomeBtn.classList.toggle("active", isHome);
    el.navInventoryBtn.classList.toggle("active", !isHome);
    el.navHomeBtn.setAttribute("aria-current", isHome ? "page" : "false");
    el.navInventoryBtn.setAttribute("aria-current", !isHome ? "page" : "false");

    renderAll();
    if (options.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function renderHome() {
    const totalSkus = state.items.length;
    const totalUnits = state.items.reduce((sum, i) => sum + Number(i.qty || 0), 0);
    const lowItems = state.items.filter((i) => getStockStatus(i) === "low");
    const outItems = state.items.filter((i) => getStockStatus(i) === "out");

    el.heroTotalSkus.textContent = totalSkus.toLocaleString();
    el.heroTotalUnits.textContent = totalUnits.toLocaleString();
    el.heroLowStock.textContent = lowItems.length.toLocaleString();
    el.heroOutStock.textContent = outItems.length.toLocaleString();

    // 5 Featured Sport Category Cards
    el.homeCategoryGrid.innerHTML = HOME_FEATURED_CATEGORIES.map((cat) => {
      const catItems = state.items.filter((i) => i.category === cat.id);
      const units = catItems.reduce((sum, i) => sum + Number(i.qty || 0), 0);
      const alerts = catItems.filter((i) => getStockStatus(i) !== "in").length;
      const outCount = catItems.filter((i) => getStockStatus(i) === "out").length;
      const icon = CATEGORY_ICONS[cat.id] || CATEGORY_ICONS.All;

      let chipHtml = `<span class="sport-alert-chip status-in">All stocked</span>`;
      if (outCount > 0) {
        chipHtml = `<span class="sport-alert-chip status-out">${outCount} out of stock</span>`;
      } else if (alerts > 0) {
        chipHtml = `<span class="sport-alert-chip status-low">${alerts} low stock</span>`;
      }

      return `
        <button class="sport-card" type="button" data-open-category="${escapeHtml(cat.id)}">
          <div class="sport-card-top">
            <span class="sport-icon-box" aria-hidden="true">${icon}</span>
            <span class="sport-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </span>
          </div>
          <div>
            <h3 class="sport-card-title">${escapeHtml(cat.title)}</h3>
            <p class="sport-card-desc">${escapeHtml(cat.desc)}</p>
          </div>
          ${chipHtml}
          <div class="sport-card-metrics">
            <div class="sport-units">${units}<span>units</span></div>
            <span class="sport-skus">${catItems.length} SKU${catItems.length === 1 ? "" : "s"}</span>
          </div>
        </button>
      `;
    }).join("");

    // Secondary categories strip
    const featuredIds = new Set(HOME_FEATURED_CATEGORIES.map((c) => c.id));
    const secondaryCats = CATEGORIES.filter((c) => c.id !== "All" && !featuredIds.has(c.id));
    el.homeOtherCategories.innerHTML =
      `<span>More categories:</span>` +
      secondaryCats
        .map((c) => {
          const count = state.items.filter((i) => i.category === c.id).length;
          const icon = CATEGORY_ICONS[c.id] || CATEGORY_ICONS.All;
          return `
            <button class="other-cat-chip" type="button" data-open-category="${escapeHtml(c.id)}">
              ${icon}
              <span>${escapeHtml(c.label)} (${count})</span>
            </button>
          `;
        })
        .join("");

    // Render full catalog (20 items) on Home
    el.homeCatalogCount.textContent = `${state.items.length} item${state.items.length === 1 ? "" : "s"}`;
    el.homeCatalogGrid.innerHTML = state.items.map(renderCardHtml).join("");

    // Alerts preview (out of stock first, then low stock)
    const urgent = [...outItems, ...lowItems].slice(0, 4);
    if (!urgent.length) {
      el.homeAlertsGrid.innerHTML = `
        <div class="alert-mini-card" style="grid-column: 1 / -1; text-align: center; padding: 26px;">
          <p class="alert-mini-title" style="color: #4ade80;">All equipment is healthy and stocked!</p>
          <span class="alert-mini-meta">No low-stock or out-of-stock alerts right now.</span>
        </div>
      `;
    } else {
      el.homeAlertsGrid.innerHTML = urgent
        .map((item) => {
          const status = getStockStatus(item);
          const meta = getStatusMeta(status);
          return `
            <div class="alert-mini-card alert-mini-${status}">
              <div class="card-head">
                <span class="sku-tag">${escapeHtml(getCategoryLabel(item.category))}</span>
                <span class="status-badge ${meta.badge}">${meta.label}</span>
              </div>
              <div>
                <h3 class="alert-mini-title">${escapeHtml(item.name)}</h3>
                <div class="alert-mini-meta">${escapeHtml(item.location)}</div>
              </div>
              <div class="alert-mini-foot">
                <span class="alert-qty-text">${item.qty} <span style="font-size:0.74rem;font-weight:500;color:var(--text-muted);">/ min ${item.min}</span></span>
                <div class="card-action-btns">
                  <button class="mini-btn" type="button" data-action="inc" data-id="${escapeHtml(item.id)}" title="Add 1 unit">+1</button>
                  <button class="mini-btn mini-btn-accent" type="button" data-action="inspect" data-id="${escapeHtml(item.id)}">Check</button>
                </div>
              </div>
            </div>
          `;
        })
        .join("");
    }
  }

  function renderAll() {
    renderHome();
    renderKPIs();
    renderCategoryTabs();
    renderInventory();
    if (state.activeDrawerItemId) {
      const current = state.items.find((i) => i.id === state.activeDrawerItemId);
      if (current) populateDrawer(current);
      else closeDetailDrawer();
    }
  }

  // Stock Adjustment
  function adjustStock(itemId, delta, reason) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item) return;

    const nextQty = Math.max(0, item.qty + delta);
    const actualDelta = nextQty - item.qty;
    if (actualDelta === 0) return;

    item.qty = nextQty;
    item.updatedAt = Date.now();

    const msg =
      reason ||
      (actualDelta > 0
        ? `Added ${actualDelta} unit${Math.abs(actualDelta) === 1 ? "" : "s"} to stock`
        : `Checked out ${Math.abs(actualDelta)} unit${Math.abs(actualDelta) === 1 ? "" : "s"}`);

    addHistory(item.id, item.name, msg, actualDelta);
    saveState();
    renderAll();

    const sign = actualDelta > 0 ? `+${actualDelta}` : `${actualDelta}`;
    showToast(`${item.name}: ${sign} (now ${item.qty} in stock)`);
  }

  // Detail Drawer
  function populateDrawer(item) {
    const status = getStockStatus(item);
    const meta = getStatusMeta(status);
    const maxCap = Math.max(1, Number(item.max) || Math.max(item.min * 2, item.qty, 10));
    const pct = Math.min(100, Math.round((item.qty / maxCap) * 100));
    const icon = CATEGORY_ICONS[item.category] || CATEGORY_ICONS.All;

    el.drawerCategoryBadge.innerHTML = `${icon}<span>${escapeHtml(getCategoryLabel(item.category))}</span>`;
    el.drawerStatusBadge.className = `status-badge ${meta.badge}`;
    el.drawerStatusBadge.textContent = meta.label;
    el.drawerPhotoWrap.innerHTML = window.GearoraPhotos ? window.GearoraPhotos.getPhotoHtml(item) : "";
    el.drawerItemName.textContent = item.name;
    el.drawerMeta.textContent = `${item.sku}${item.brand ? ` • ${item.brand}` : ""}`;
    el.drawerQty.textContent = item.qty;
    el.drawerMinLabel.textContent = `${item.min} units`;
    el.drawerMaxLabel.textContent = `${maxCap} units`;
    el.drawerBarFill.className = `stock-bar-fill ${meta.fill}`;
    el.drawerBarFill.style.width = `${pct}%`;

    el.drawerSku.textContent = item.sku;
    el.drawerBrand.textContent = item.brand || "—";
    el.drawerLocation.textContent = item.location;
    el.drawerCondition.textContent = item.condition || "Good";
    el.drawerPrice.textContent = formatPrice(item.price);
    el.drawerUpdated.textContent = formatRelativeTime(item.updatedAt || Date.now());
    el.drawerNotes.textContent = item.notes?.trim() || "No notes recorded for this item.";

    const itemHistory = state.history.filter((h) => h.itemId === item.id).slice(0, 6);
    renderHistoryList(el.drawerHistoryList, itemHistory);
  }

  function openDetailDrawer(itemId) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item) return;
    state.activeDrawerItemId = itemId;
    populateDrawer(item);
    el.detailDrawerBackdrop.classList.remove("hidden");
  }

  function closeDetailDrawer() {
    state.activeDrawerItemId = null;
    el.detailDrawerBackdrop.classList.add("hidden");
  }

  // History Drawer
  function openHistoryDrawer() {
    renderHistoryList(el.globalHistoryList, state.history);
    el.historyDrawerBackdrop.classList.remove("hidden");
  }

  function closeHistoryDrawer() {
    el.historyDrawerBackdrop.classList.add("hidden");
  }

  // Add / Edit Modal
  function openAddModal() {
    state.deleteArmedId = null;
    el.itemModalTitle.textContent = "Add New Equipment";
    el.editItemId.value = "";
    el.itemForm.reset();
    el.fieldQty.value = "10";
    el.fieldMin.value = "5";
    el.fieldMax.value = "30";
    el.fieldCondition.value = "New";
    if (state.category !== "All") el.fieldCategory.value = state.category;
    el.formError.classList.add("hidden");
    el.deleteItemBtn.classList.add("hidden");
    el.deleteItemBtn.textContent = "Delete Item";
    el.itemModalBackdrop.classList.remove("hidden");
    setTimeout(() => el.fieldName.focus(), 40);
  }

  function openEditModal(itemId) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item) return;
    state.deleteArmedId = null;
    el.itemModalTitle.textContent = "Edit Equipment";
    el.editItemId.value = item.id;
    el.fieldName.value = item.name;
    el.fieldSku.value = item.sku;
    el.fieldBrand.value = item.brand || "";
    el.fieldCategory.value = item.category;
    el.fieldCondition.value = item.condition || "Good";
    el.fieldQty.value = item.qty;
    el.fieldMin.value = item.min;
    el.fieldMax.value = item.max || 30;
    el.fieldPrice.value = item.price > 0 ? item.price : "";
    el.fieldLocation.value = item.location;
    el.fieldNotes.value = item.notes || "";
    el.formError.classList.add("hidden");
    el.deleteItemBtn.classList.remove("hidden");
    el.deleteItemBtn.textContent = "Delete Item";
    el.itemModalBackdrop.classList.remove("hidden");
    setTimeout(() => el.fieldName.focus(), 40);
  }

  function closeItemModal() {
    state.deleteArmedId = null;
    el.itemModalBackdrop.classList.add("hidden");
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    const id = el.editItemId.value.trim();
    const name = el.fieldName.value.trim();
    const sku = el.fieldSku.value.trim().toUpperCase();
    const brand = el.fieldBrand.value.trim();
    const category = el.fieldCategory.value;
    const condition = el.fieldCondition.value;
    const qty = Math.max(0, Math.floor(Number(el.fieldQty.value)));
    const min = Math.max(0, Math.floor(Number(el.fieldMin.value)));
    const maxRaw = Math.floor(Number(el.fieldMax.value));
    const max = maxRaw > 0 ? Math.max(maxRaw, qty, 1) : Math.max(qty, min * 2, 10);
    const price = el.fieldPrice.value ? Math.max(0, Number(el.fieldPrice.value)) : 0;
    const location = el.fieldLocation.value.trim();
    const notes = el.fieldNotes.value.trim();

    if (!name || !sku || !location || !category) {
      el.formError.textContent = "Please fill in Equipment Name, SKU Code, Category, and Storage Location.";
      el.formError.classList.remove("hidden");
      return;
    }

    if (!Number.isFinite(qty) || !Number.isFinite(min)) {
      el.formError.textContent = "Quantity and Low-Stock Alert threshold must be valid numbers.";
      el.formError.classList.remove("hidden");
      return;
    }

    const duplicate = state.items.find((i) => i.sku.toUpperCase() === sku && i.id !== id);
    if (duplicate) {
      el.formError.textContent = `SKU "${sku}" is already assigned to "${duplicate.name}".`;
      el.formError.classList.remove("hidden");
      return;
    }

    if (id) {
      const existing = state.items.find((i) => i.id === id);
      if (existing) {
        const diff = qty - existing.qty;
        Object.assign(existing, {
          name,
          sku,
          brand,
          category,
          condition,
          qty,
          min,
          max,
          price,
          location,
          notes,
          updatedAt: Date.now(),
        });
        addHistory(existing.id, existing.name, diff !== 0 ? "Updated details & stock level" : "Updated equipment details", diff);
        showToast(`Saved changes to ${name}`);
      }
    } else {
      const newItem = {
        id: `eq-${Date.now()}`,
        name,
        sku,
        brand,
        category,
        condition,
        qty,
        min,
        max,
        price,
        location,
        notes,
        updatedAt: Date.now(),
      };
      state.items.unshift(newItem);
      addHistory(newItem.id, newItem.name, `Added new item (${qty} in stock)`, qty);
      showToast(`Added ${name} to Gearora`);
    }

    saveState();
    closeItemModal();
    renderAll();
  }

  function handleDeleteClick() {
    const id = el.editItemId.value.trim();
    if (!id) return;
    if (state.deleteArmedId !== id) {
      state.deleteArmedId = id;
      el.deleteItemBtn.textContent = "Click Again to Delete";
      return;
    }

    const idx = state.items.findIndex((i) => i.id === id);
    if (idx !== -1) {
      const removed = state.items[idx];
      state.items.splice(idx, 1);
      addHistory(removed.id, removed.name, "Removed from inventory", -removed.qty);
      saveState();
      if (state.activeDrawerItemId === id) closeDetailDrawer();
      closeItemModal();
      renderAll();
      showToast(`Deleted ${removed.name}`);
    }
  }

  // Export CSV
  function exportFilteredCsv() {
    const items = getFilteredItems();
    if (!items.length) {
      showToast("No items to export");
      return;
    }
    const headers = ["Name", "SKU", "Brand", "Category", "Status", "Quantity", "Min Threshold", "Max Capacity", "Location", "Condition", "Unit Price"];
    const rows = items.map((i) => [
      i.name,
      i.sku,
      i.brand || "",
      getCategoryLabel(i.category),
      getStatusMeta(getStockStatus(i)).label,
      i.qty,
      i.min,
      i.max || "",
      i.location,
      i.condition || "Good",
      i.price > 0 ? i.price.toFixed(2) : "",
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gearora-stock-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Exported ${items.length} item${items.length === 1 ? "" : "s"} to CSV`);
  }

  function resetFilters() {
    state.search = "";
    state.category = "All";
    state.status = "all";
    el.searchInput.value = "";
    renderAll();
  }

  // Event Wiring
  function bindEvents() {
    // Navigation between Home and Inventory
    el.brandHomeLink.addEventListener("click", (e) => {
      e.preventDefault();
      setPage("home");
    });
    el.navHomeBtn.addEventListener("click", () => setPage("home"));
    el.navInventoryBtn.addEventListener("click", () => setPage("inventory"));
    el.heroBrowseBtn.addEventListener("click", () => setPage("inventory", { category: "All", status: "all" }));
    el.heroAddBtn.addEventListener("click", openAddModal);
    el.viewAllCategoriesBtn.addEventListener("click", () => setPage("inventory", { category: "All", status: "all" }));
    el.homeOpenInventoryBtn.addEventListener("click", () => setPage("inventory", { category: "All", status: "all" }));
    el.viewAlertsBtn.addEventListener("click", () => setPage("inventory", { category: "All", status: "low" }));

    el.homeStatTiles.forEach((tile) => {
      tile.addEventListener("click", () => {
        setPage("inventory", { category: "All", status: tile.dataset.homeStatus });
      });
    });

    const handleOpenCategory = (e) => {
      const btn = e.target.closest("[data-open-category]");
      if (!btn) return;
      setPage("inventory", { category: btn.dataset.openCategory, status: "all" });
    };
    el.homeCategoryGrid.addEventListener("click", handleOpenCategory);
    el.homeOtherCategories.addEventListener("click", handleOpenCategory);

    el.searchInput.addEventListener("input", () => {
      state.search = el.searchInput.value;
      if (state.page === "home" && state.search.trim().length > 0) {
        setPage("inventory", { category: "All", status: "all", scrollTop: false });
      } else {
        renderInventory();
      }
    });

    el.clearSearchBtn.addEventListener("click", () => {
      state.search = "";
      el.searchInput.value = "";
      el.searchInput.focus();
      renderInventory();
    });

    // Keyboard shortcuts: "/" focuses search, "Escape" closes modals/drawers
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        el.searchInput.focus();
      } else if (e.key === "Escape") {
        if (!el.itemModalBackdrop.classList.contains("hidden")) closeItemModal();
        else if (!el.detailDrawerBackdrop.classList.contains("hidden")) closeDetailDrawer();
        else if (!el.historyDrawerBackdrop.classList.contains("hidden")) closeHistoryDrawer();
      }
    });

    // Category tabs
    el.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.dataset.category;
      renderAll();
    });

    // KPI filter clicks
    el.kpiCards.forEach((card) => {
      card.addEventListener("click", () => {
        const next = card.dataset.statusFilter;
        state.status = state.status === next ? "all" : next;
        renderAll();
      });
    });

    // Status pills
    el.statusPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.status = pill.dataset.status;
        renderAll();
      });
    });

    // Sort
    el.sortSelect.addEventListener("change", () => {
      state.sort = el.sortSelect.value;
      renderInventory();
    });

    // View toggle
    el.gridViewBtn.addEventListener("click", () => {
      state.view = "grid";
      el.gridViewBtn.classList.add("active");
      el.gridViewBtn.setAttribute("aria-pressed", "true");
      el.tableViewBtn.classList.remove("active");
      el.tableViewBtn.setAttribute("aria-pressed", "false");
      renderInventory();
    });

    el.tableViewBtn.addEventListener("click", () => {
      state.view = "table";
      el.tableViewBtn.classList.add("active");
      el.tableViewBtn.setAttribute("aria-pressed", "true");
      el.gridViewBtn.classList.remove("active");
      el.gridViewBtn.setAttribute("aria-pressed", "false");
      renderInventory();
    });

    // Delegated card/table actions
    const handleInventoryClick = (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const { action, id } = target.dataset;
      if (action === "inc") adjustStock(id, 1);
      else if (action === "dec") adjustStock(id, -1);
      else if (action === "edit") openEditModal(id);
      else if (action === "inspect") openDetailDrawer(id);
    };

    el.inventoryGrid.addEventListener("click", handleInventoryClick);
    el.inventoryTableBody.addEventListener("click", handleInventoryClick);
    el.homeCatalogGrid.addEventListener("click", handleInventoryClick);
    el.homeAlertsGrid.addEventListener("click", handleInventoryClick);

    // Filter resets
    el.resetFiltersBtn.addEventListener("click", resetFilters);
    el.emptyResetBtn.addEventListener("click", resetFilters);

    // Export & Add
    el.exportCsvBtn.addEventListener("click", exportFilteredCsv);
    el.openAddModalBtn.addEventListener("click", openAddModal);

    // Modal controls
    el.closeItemModalBtn.addEventListener("click", closeItemModal);
    el.cancelItemModalBtn.addEventListener("click", closeItemModal);
    el.itemModalBackdrop.addEventListener("click", (e) => {
      if (e.target === el.itemModalBackdrop) closeItemModal();
    });
    el.itemForm.addEventListener("submit", handleFormSubmit);
    el.deleteItemBtn.addEventListener("click", handleDeleteClick);

    // Detail drawer controls
    el.closeDrawerBtn.addEventListener("click", closeDetailDrawer);
    el.detailDrawerBackdrop.addEventListener("click", (e) => {
      if (e.target === el.detailDrawerBackdrop) closeDetailDrawer();
    });
    el.adjustBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.activeDrawerItemId) return;
        const delta = Number(btn.dataset.adjust);
        adjustStock(state.activeDrawerItemId, delta);
      });
    });
    el.drawerEditBtn.addEventListener("click", () => {
      const id = state.activeDrawerItemId;
      if (!id) return;
      closeDetailDrawer();
      openEditModal(id);
    });

    // History drawer
    el.openHistoryBtn.addEventListener("click", openHistoryDrawer);
    el.closeHistoryDrawerBtn.addEventListener("click", closeHistoryDrawer);
    el.historyDrawerBackdrop.addEventListener("click", (e) => {
      if (e.target === el.historyDrawerBackdrop) closeHistoryDrawer();
    });
    el.clearHistoryBtn.addEventListener("click", () => {
      state.history = [];
      saveState();
      renderHistoryList(el.globalHistoryList, state.history);
      showToast("Activity log cleared");
    });

    // Restore demo data
    el.resetDemoBtn.addEventListener("click", () => {
      state.items = structuredClone(DEFAULT_ITEMS);
      state.history = structuredClone(DEFAULT_HISTORY);
      saveState();
      resetFilters();
      showToast("Demo inventory restored");
    });
  }

  // Boot
  populateCategorySelect();
  bindEvents();
  renderAll();
})();
