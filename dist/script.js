"use strict";

document.documentElement.classList.add("js");

const menu = document.querySelector(".menu");
const menuSummary = menu.querySelector("summary");
const menuCurrent = menu.querySelector(".menu-current");
const progress = document.querySelector(".progress span");
const cover = document.querySelector(".cover");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const locations = [...document.querySelectorAll("[data-location]")];
const chapterLinks = [...document.querySelectorAll("[data-chapter-link]")];
const sectionLinks = [...document.querySelectorAll("[data-section-link]")];
let currentLocation;
let scrollFrame = null;

function updatePosition() {
  scrollFrame = null;
  const scrollLimit = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollLimit > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollLimit)) : 0;
  const threshold = window.innerHeight * 0.33;
  const nearest = locations.findLast((location) => location.getBoundingClientRect().top <= threshold) ?? locations[0];
  progress.style.transform = `scaleX(${ratio})`;
  if (!motionPreference.matches && window.scrollY < window.innerHeight) {
    cover.style.setProperty("--cover-shift", Math.min(42, Math.max(0, window.scrollY) * 0.08));
  }

  if (currentLocation === nearest) return;
  currentLocation = nearest;
  const chapterId = nearest.dataset.chapter;
  const chapterLink = chapterLinks.find((link) => link.dataset.chapterLink === chapterId);
  const sectionLink = sectionLinks.find((link) => link.dataset.sectionLink === nearest.id);
  menuCurrent.textContent = sectionLink?.textContent.trim() ?? chapterLink?.dataset.title
    ?? (nearest.id === "indice" ? "Índice do guia" : "Introdução");

  for (const link of chapterLinks) {
    if (link.dataset.chapterLink === chapterId) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  for (const link of sectionLinks) {
    if (link.dataset.sectionLink === nearest.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function requestPosition() {
  if (scrollFrame === null) scrollFrame = requestAnimationFrame(updatePosition);
}

window.addEventListener("scroll", requestPosition, { passive: true });
window.addEventListener("resize", requestPosition);
window.addEventListener("load", requestPosition);
window.addEventListener("hashchange", requestPosition);
updatePosition();

menu.addEventListener("click", (event) => {
  const link = event.target.closest("nav a");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(link.hash.slice(1));
  const heading = target?.querySelector("h1, h2, h3");
  menu.open = false;
  if (heading) {
    heading.tabIndex = -1;
    requestAnimationFrame(() => heading.focus({ preventScroll: true }));
  }
});
document.addEventListener("click", (event) => {
  if (menu.open && !menu.contains(event.target)) menu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menuSummary.focus();
  }
});

if (!motionPreference.matches && "IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.replace("waiting", "shown");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.06 });

  document.documentElement.classList.add("motion");
  for (const element of document.querySelectorAll("[data-reveal]")) {
    if (element.getBoundingClientRect().top <= window.innerHeight) continue;
    element.classList.add("waiting");
    reveal.observe(element);
  }
}

const markPath = "assets/marca/";
const variants = [
  { label: "principal", logo: "logo-principal", mark: "monograma-principal", surface: "paper" },
  { label: "02, em branco suave", logo: "logo-02", mark: "monograma-02", surface: "blue" },
  { label: "03, em verde sálvia", logo: "logo-03", mark: "monograma-03", surface: "paper" },
  { label: "04, em branco suave", logo: "logo-04", mark: "monograma-04", surface: "sage" },
  { label: "branca", logo: "logo-branca", mark: "monograma-branco", surface: "black" },
  { label: "preta", logo: "logo-preta", mark: "monograma-preto", surface: "white" }
];
const variantPreview = document.querySelector("#variation-preview");
const [variantLogo, variantMark] = variantPreview.querySelectorAll("img");
const downloadLogo = document.querySelector("#download-logo");
const downloadMark = document.querySelector("#download-mark");

function renderVariant(value) {
  const variant = variants[Number(value)];
  variantPreview.dataset.surface = variant.surface;
  variantLogo.src = `${markPath}${variant.logo}.svg`;
  variantMark.src = `${markPath}${variant.mark}.svg`;
  variantLogo.alt = `Assinatura na versão ${variant.label}`;
  variantMark.alt = `Monograma na versão ${variant.label}`;
  downloadLogo.href = variantLogo.getAttribute("src");
  downloadMark.href = variantMark.getAttribute("src");
}

document.querySelector(".variation-controls").addEventListener("change", (event) => renderVariant(event.target.value));
renderVariant(document.querySelector("input[name='variant']:checked").value);

const copyStatus = document.querySelector("#copy-status");
let copyTimer;

function copyWithSelection(text, button) {
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    button.focus({ preventScroll: true });
  }
}

for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    let copied = false;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(value);
        copied = true;
      } else {
        copied = copyWithSelection(value, button);
      }
    } catch {
      try { copied = copyWithSelection(value, button); } catch { copied = false; }
    }
    clearTimeout(copyTimer);
    copyStatus.textContent = copied ? `${value} copiado.` : `Código da cor ${value}.`;
    copyTimer = setTimeout(() => { copyStatus.textContent = ""; }, 3800);
  });
}

const formats = {
  convite: {
    title: "Celebre com a gente",
    kicker: "Convite de casamento",
    detail: "Jeremias & Yasmin",
    mark: "monograma-principal",
    note: "Monograma e uma mensagem breve, em uma peça vertical."
  },
  reserve: {
    title: "Reserve a data",
    kicker: "Nosso casamento",
    detail: "Jeremias & Yasmin",
    mark: "monograma-principal",
    note: "A data ganha destaque sobre o azul névoa, com o monograma como ponto de reconhecimento."
  },
  mensagem: {
    title: "Anote na agenda",
    kicker: "Nosso casamento",
    detail: "O convite com os detalhes vem em seguida.",
    mark: "monograma-principal",
    app: "WhatsApp",
    note: "Texto curto e lettering legível mesmo no espaço de uma conversa."
  },
  publicacao: {
    title: "Uma data para guardar",
    kicker: "Nosso casamento",
    detail: "Jeremias & Yasmin",
    mark: "monograma-02",
    app: "Publicação",
    note: "Composição quadrada com o monograma claro sobre um fundo azul escuro."
  },
  site: {
    title: "Boas-vindas",
    kicker: "Nosso casamento",
    detail: "Cerimônia  ·  Confirmação de presença",
    mark: "logo-preta",
    app: "Jeremias & Yasmin",
    note: "A assinatura identifica a página. Os próximos passos ficam perto da data."
  }
};
const device = document.querySelector("#device");
const deviceApp = document.querySelector("#device-app");
const digitalTitle = document.querySelector("#digital-title");
const digitalKicker = document.querySelector("#digital-kicker");
const digitalDetail = document.querySelector("#digital-detail");
const digitalMark = document.querySelector("#digital-mark");
const digitalNote = document.querySelector("#digital-note");

function renderFormat(key) {
  const format = formats[key];
  device.dataset.format = key;
  deviceApp.hidden = !format.app;
  deviceApp.textContent = format.app ?? "";
  digitalTitle.textContent = format.title;
  digitalKicker.textContent = format.kicker;
  digitalDetail.textContent = format.detail;
  digitalMark.src = `${markPath}${format.mark}.svg`;
  digitalNote.textContent = format.note;
}

document.querySelector(".digital-choices").addEventListener("change", (event) => renderFormat(event.target.value));
renderFormat(document.querySelector("input[name='digital-format']:checked").value);

const storyDialog = document.querySelector("#story-dialog");
const storyForm = document.querySelector("#story-form");
const storyStatus = document.querySelector("#story-status");
const storyText = [...document.querySelectorAll("[data-story-text]")];
const draftKey = "jeremias-yasmin-historia-v1";
const defaultStory = Object.fromEntries(storyText.map((element) => [element.dataset.storyText, element.textContent]));
let draft = {};

try {
  const savedDraft = JSON.parse(localStorage.getItem(draftKey) ?? "{}");
  for (const key of Object.keys(defaultStory)) {
    if (typeof savedDraft?.[key] === "string") draft[key] = savedDraft[key].slice(0, 600);
  }
} catch {
  // A história continua disponível quando o navegador bloqueia o armazenamento.
}

function renderStory() {
  for (const element of storyText) {
    const key = element.dataset.storyText;
    element.textContent = draft[key] || defaultStory[key];
  }
}

document.querySelector("[data-edit-story]").addEventListener("click", () => {
  for (const [key, placeholder] of Object.entries(defaultStory)) {
    const field = storyForm.elements.namedItem(key);
    field.value = draft[key] ?? "";
    field.placeholder = placeholder;
  }
  storyDialog.showModal();
});

storyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  draft = Object.fromEntries([...new FormData(storyForm)].map(([key, value]) => [key, value.trim()]));
  try {
    localStorage.setItem(draftKey, JSON.stringify(draft));
    storyStatus.textContent = "Rascunho salvo neste navegador.";
  } catch {
    storyStatus.textContent = "Rascunho atualizado nesta sessão.";
  }
  renderStory();
  storyDialog.close();
});

renderStory();

const photoDialog = document.querySelector("#photo-dialog");
const photoDialogContent = document.querySelector("#photo-dialog-content");
for (const photo of document.querySelectorAll("[data-photo]")) {
  photo.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const sheet = document.createElement("figure");
    sheet.className = "photo-sheet";

    const imageFrame = document.createElement("div");
    imageFrame.className = photo.className;
    for (const child of photo.children) {
      if (!child.classList.contains("expand-icon")) imageFrame.append(child.cloneNode(true));
    }
    sheet.append(imageFrame, photo.parentElement.querySelector("figcaption").cloneNode(true));
    photoDialog.classList.toggle("photo-dialog--square", !photo.classList.contains("photo-link--landscape"));
    photoDialogContent.replaceChildren(sheet);
    photoDialog.showModal();
  });
}

for (const dialog of document.querySelectorAll("dialog")) {
  for (const button of dialog.querySelectorAll("[data-close]")) {
    button.addEventListener("click", () => dialog.close());
  }
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      dialog.close();
    }
  });
}
