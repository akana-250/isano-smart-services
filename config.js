/* ISANO SMART SERVICES. Aya makuru ya Supabase ni aya rusange (publishable). */
const SUPABASE_URL = "https://kizwkadpbfhukdncnssw.supabase.co";
const SUPABASE_KEY = "sb_publishable_iONGyy3GnR782461g6QMTQ_Gg8H2gOK";
const db = SUPABASE_URL && window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const I = name => ({ name, text: "", price: "", image: "" });
const C = (name, items, hidden) => ({ name, hidden: !!hidden, items: items.map(I) });
const G = (id, type, icon, title, text, categories) => ({ id, type, icon, title, text, image: "", categories });
const DEFAULTS = {
  name: "ISANO SMART SERVICES", slogan: "Papeteri, printing na serivisi z'ikoranabuhanga ahantu hamwe.",
  phones: "", whatsapp: "", email: "", address: "", hours: "", logo: "",
  theme: { bg: "#ffffff", text: "#14213d", header: "#0b2545", button: "#0f9d58", buttonText: "#ffffff" },
  groups: [
    G("iduka", "shop", "🛒", "Papeteri", "Ibikoresho byo kwandika, iby'ibiro n'iby'abanyeshuri", [
      C("Ibyo kwandikaho no kwandikisha", ["Amakayi (Exercise books)", "Amakaramu n'amakaramu y'igiti", "Markers na Highlighters", "Gomes na Sharpeners"]),
      C("Gushushanya no gupima", ["Ruler, Compass na Protractor", "Amakaramu y'amabara", "Imikasi na Kole", "Impapuro zo gushushanyaho"]),
      C("Ibikoresho byo mu biro", ["Stapler, Staples na Paper Clips", "Folders na Files", "A4 Paper na Envelopes", "Tape na Sticky Notes"]),
      C("Ikoranabuhanga", ["Calculator", "USB Flash Disk", "Ink na Toner za printer", "Keyboard, Mouse na Headphones"]),
      C("Iby'abanyeshuri", ["Amashakoshi y'ishuri", "Lunch Box na Water Bottle", "Pencil Case", "Ibitwikisho by'ibitabo"])]),
    G("printing", "service", "🖨️", "Printing", "Gucapa, gufotora no gutunganya inyandiko", [
      C("Serivisi zo gucapa", ["Printing na Photocopy", "Scanning", "Lamination", "Binding (guteranya impapuro)", "Passport photos", "Business cards", "Receipt books na Invoice books", "Stamps na Ink za stamps", "Certificates na File covers"])]),
    G("serivisi", "service", "🏛️", "Serivisi z'ikoranabuhanga", "Tugufasha gusaba no kwishyura serivisi kuri internet", [
      C("Irembo", ["Gusaba ibyangombwa bitandukanye", "Icyemezo cy'amavuko", "Ibyangombwa by'ubutaka", "Ibyangombwa byo gutwara ibinyabiziga", "Indangamuntu cyangwa iyisimbura", "Kuzuza applications"]),
      C("RRA (imisoro)", ["Imisoro y'ibinyabiziga", "Kumenyekanisha imisoro", "Gusaba TIN", "Umusoro ku nyungu", "Amakuru y'umusoro n'ibihano"]),
      C("RURA", ["Amakuru ya serivisi za RURA", "Kuzuza applications za RURA", "Gukurikirana ubusabe"]),
      C("Amashuri", ["Kwishyura amafaranga y'ishuri", "Gusaba kwiga muri kaminuza", "Gusaba buruse", "Kwiyandikisha mu bizamini", "Gusaba transcripts", "Kohereza applications"]),
      C("Ibinyabiziga", ["Uruhushya rwo gutwara", "Kwiyandikisha mu bizamini byo gutwara", "Gukurikirana ibyangombwa by'imodoka", "Amakuru ya contrôle technique"]),
      C("Izindi serivisi", ["Serivisi za RSSB", "Kwishyura amazi (WASAC)", "Kwishyura umuriro (REG)", "Gusaba akazi no kohereza CV", "Gusaba visa", "Kwishyura serivisi z'itumanaho"]),
      C("Mobile Money na Banki", ["Kubitsa no kubikuza", "Kohereza no kwakira amafaranga", "Kwishyura fagitire"], true)])
  ]
};

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}
const isUrl = v => /^https?:\/\//i.test(v || "");
const money = n => Number(n).toLocaleString("en-US") + " RWF";
function paint(theme) {
  Object.entries({ bg: "--bg", text: "--text", header: "--header", button: "--btn", buttonText: "--btnText" })
    .forEach(([k, v]) => { if (/^#[0-9a-f]{6}$/i.test(theme[k])) document.documentElement.style.setProperty(v, theme[k]); });
}
async function loadContent() {
  const base = JSON.parse(JSON.stringify(DEFAULTS));
  if (!db) return { data: base, error: { message: "Supabase ntirashyirwamo (config.js)." } };
  const { data, error } = await db.from("content").select("data").eq("id", 1).maybeSingle();
  return { data: data && data.data.groups ? data.data : base, error };
}
