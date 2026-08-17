// One-off generator: builds the full 307-variant catalog data + markdown
// docs for the native Claude Design project update. Run with `node`.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("design-system-output/_gen-out");
fs.mkdirSync(OUT, { recursive: true });

const BASE_URL = "https://shadcndashboard.dev/components";

// component: [category, [names...]]  — index = variant number (01-based)
const COMPONENTS = {
  "area-chart": ["visualization", ["Default","Composed","Series Markers","Settlements","Linear","Step","Stacked"]],
  "bar-chart": ["visualization", ["Default","Negative","Negative Values","Stacked","Active","Horizontal","Multiple"]],
  "line-chart": ["visualization", ["Markers","Forecast","Area","Language Trends"]],
  "pie-chart": ["visualization", ["Multi Ring","Gradients","Separator None","Simple","Half Donut"]],
  "radar-chart": ["visualization", ["Basic","Triangle","No Stroke","Circle Grid","With Marker","Glow"]],
  "radial-chart": ["visualization", ["Default","Semi","Gradient","KPI Rings","Gauge"]],

  "accordion": ["ui", ["Default","Multi-level","Numbered FAQ","Card","Media","Filled Trigger","Motion Services"]],
  "avatar": ["ui", ["Default","Group","Badge","Border","Counter","Fallback","Selectable Avatar","Avatar Stack"]],
  "animated-list": ["ui", ["Default","Setup Steps","Expandable Stack"]],
  "animated-text": ["ui", ["Shiny Text","Gradient Text","Typing","Rolling Text","Shimmer Text"]],
  "badge": ["ui", ["Default","Count","Outline","With Icon","Link","Error","Success","Pending","Failed"]],
  "calendar": ["ui", ["Standard","Style","Time","Dialog","Month/Year Select","Disable Weekends","Variable Size","Event List","Custom Range","Right Navigation","Left Navigation","Today Button","Date Input","Range Selection","Pricing"]],
  "tooltip": ["ui", ["Hover Blog Card","Content Tooltip","Animated Tooltip","Rounded Tooltip","Tooltip Position","Avatar Tooltip","Error Tooltip"]],
  "tabs": ["ui", ["Animated","Transition","With Icon","With Count","Underline","Vertical","Icon & Description"]],
  "shine-border": ["ui", ["Card","Security Card","Feature Card","Stats Card"]],
  "number-ticker": ["ui", ["Default","Currency","Countdown","Trend","Labeled"]],
  "carousel": ["ui", ["Custom Dots","Custom Navigation","Index","Cards"]],
  "alert": ["ui", ["Password Detail","User Detail","Social Alert","Indicator Destructive","Dark Alert","Gradient Alert"]],
  "breadcrumb": ["ui", ["Pill Outline","Slash Separator","Dot Separator with Back Nav","Folder Dropdown","Badges & Dropdown","Ellipsis Dropdown"]],
  "dialog": ["ui", ["Slide from Top","Slide from Bottom","Slide from Left","Slide from Right","Zoom In","Zoom Out"]],
  "popover": ["ui", ["About","Profile Card","Notification","Volume","Download","Location"]],
  "skeleton": ["ui", ["Default","Card","Profile with Stats","Table with Avatars","List with Icons"]],
  "spinner": ["ui", ["Default","Throbber","Pinwheel","Circle Filled","Ellipsis","Bars","Orbital Spinner"]],
  "sonner": ["ui", ["Upload Toast","Warning Toast","Success Toast","Custom PR Merge","Custom Sync Status","Success Payout","Failed Payout"]],
  "pagination": ["ui", ["Default","With Ellipsis","Hash"]],
  "scroll-area": ["ui", ["File List","Profile Cards","Vertical Gallery"]],
  "collapsible": ["ui", ["Release Changelog","Dashboard Sidebar","API Keys Manager"]],
  "progress": ["ui", ["Simple Upload","Onboarding Stepper","Skills Dashboard","Shimmer Status Progress"]],
  "context-menu": ["ui", ["Animated Actions","Radial Bubble"]],
  "code-block": ["ui", ["Default","Scrollable","Custom Background","Highlighted Line","Multi File","Language Tabs","Install Command"]],
  "dropdown-menu": ["ui", ["User Profile","Notifications"]],
  "kbd": ["ui", ["KBD in Button","KBD Group","KBD in Tooltip","KBD in Search Input","KBD Generator"]],
  "label": ["ui", ["With Checkbox","With Input","With Badge","With Textarea","With Switch","Floating Label"]],

  "button": ["input", ["With Icon","Shiny Text","Shine Hover","Heartbeat Effect","Get Figma File","Animated Border","Social","Social Icon","Outline With Icon","Save","Cancel","Default","Size XS","Size SM","Size LG","Ripple Spotlight","Blob Fill","Promo Code Copy","Interactive Hover"]],
  "button-group": ["input", ["Default","Vertical","Pagination","With Separator","With Select","Vercel Style"]],
  "input": ["input", ["Date","Time","Currency","Real-time Validation","Start Select","Character Counter","Controls","Add-ons","Floating Label","Clear Button","End Inline Button","End Button","File","Error","Required","Standard","With Label","Disabled","Animated Checkmark"]],
  "input-mask": ["input", ["Card Number","Card Expiry","MAC Address"]],
  "textarea": ["input", ["Feedback","With Icon","Required","With Button","Auto Growing","Characters Left","Floating Label","Helper Text","Disabled"]],
  "select": ["input", ["Required","With Icon","With Status","Timezone","Overlapping Label","Multiple Options","Avatars","Leading Text","Separator"]],
  "combobox": ["input", ["With Icons","Multi-select","With Add Button","Timezone","Users","With Flag"]],
  "checkbox": ["input", ["Sizes","Vertical Group","Colors","Todo List","List Group","Form","Custom Icons","Dashed Border","Tree"]],
  "radio-group": ["input", ["Motion Radio","Default","With Icon","Card","Horizontal","With Badge"]],
  "switch": ["input", ["Active Effect","With Icon","Toggle Theme","With Description","With Label","Custom Colors"]],
  "slider": ["input", ["Volume","Emoji Rating","Temperature","Modern Volume"]],
  "date-picker": ["input", ["Date & Time Picker","Date Range"]],
  "file-upload": ["input", ["Dropzone"]],
  "autocomplete": ["input", ["Default","Size Variants","Vanish Animation","Team Member Search","Async Search","With Icon"]],
  "command": ["input", ["Shortcut Menu","Scrollable","Palette","Team Member Search","Developer Actions","Search Files","Filter Search"]],
  "input-otp": ["input", ["Default","Digits Only","With Separator","Disabled","Controlled","Invalid","Four Digits","Alphanumeric","Animated"]],
};

const PRO_IDS = new Set([
  "bar-chart-05","bar-chart-06","bar-chart-07",
  "line-chart-03","line-chart-04",
  "pie-chart-04","pie-chart-05",
]);

const ADAPTED_IDS = new Set([
  "button-01","badge-01","input-16","select-01","checkbox-01","tabs-03","dialog-01",
  "popover-01","tooltip-02","calendar-01","pagination-01","area-chart-01","bar-chart-05",
  "line-chart-03","pie-chart-04","radar-chart-01","radial-chart-01","accordion-01","alert-01",
  "carousel-01","progress-01","skeleton-02","spinner-01","sonner-03","radio-group-03",
  "combobox-01","date-picker-01","input-mask-01","input-otp-01","file-upload-01",
]);

// missing-dependency ids: registry code resolves but a primitive/dep is not
// installed in this repo yet (see DEPENDENCY-MATRIX.md / COLLECTION-STATUS.md)
const BLOCKED_DEP = {
  "alert-03": "canvas-confetti (not installed)",
  "select-06": "@/components/ui/multi-select (not published in base registry)",
  "autocomplete-01": "@/components/ui/autocomplete (not published in base registry)",
  "autocomplete-02": "@/components/ui/autocomplete (not published in base registry)",
  "autocomplete-03": "@/components/ui/autocomplete (not published in base registry)",
  "autocomplete-04": "@/components/ui/autocomplete (not published in base registry)",
  "autocomplete-05": "@/components/ui/autocomplete (not published in base registry)",
  "autocomplete-06": "@/components/ui/autocomplete (not published in base registry)",
  "code-block-01": "shiki + @/components/ui/code-block (not installed/published)",
  "code-block-02": "shiki + @/components/ui/code-block (not installed/published)",
  "code-block-03": "shiki + @/components/ui/code-block (not installed/published)",
  "code-block-04": "shiki + @/components/ui/code-block (not installed/published)",
  "code-block-05": "shiki + @/components/ui/code-block (not installed/published)",
  "code-block-06": "shiki + @/components/ui/code-block (not installed/published)",
  "code-block-07": "shiki + @/components/ui/code-block (not installed/published)",
};

const rows = [];
for (const [slug, [category, names]] of Object.entries(COMPONENTS)) {
  names.forEach((name, i) => {
    const num = String(i + 1).padStart(2, "0");
    const id = `${slug}-${num}`;
    const license = PRO_IDS.has(id) ? "Pro" : "Free";
    let status = "observed";
    if (ADAPTED_IDS.has(id)) status = "adapted";
    const blocked = BLOCKED_DEP[id] || null;
    rows.push({
      id, name, component: slug, category, license, status,
      blockedDependency: blocked,
      sourceUrl: `${BASE_URL}/${slug}`,
      file: `src/components/shadcn-dashboard-library/variants/${slug}/${id}.tsx`,
    });
  });
}

fs.writeFileSync(path.join(OUT, "catalog.json"), JSON.stringify(rows, null, 2));

// --- summary per component group, for index.md ---
const groups = {};
for (const r of rows) {
  groups[r.component] ??= { category: r.category, items: [] };
  groups[r.component].items.push(r);
}

console.log("components:", Object.keys(groups).length);
console.log("variants:", rows.length);
console.log("free:", rows.filter(r => r.license === "Free").length);
console.log("pro:", rows.filter(r => r.license === "Pro").length);
console.log("adapted:", rows.filter(r => r.status === "adapted").length);
console.log("blocked:", rows.filter(r => r.blockedDependency).length);

fs.writeFileSync(path.join(OUT, "groups.json"), JSON.stringify(groups, null, 2));
