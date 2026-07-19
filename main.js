const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const navLinks = Array.from(document.querySelectorAll("[data-section-link]"));
let lastFocusedBeforeMenu = null;

function setHeaderState() {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
}

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

function getFocusable(container) {
  return Array.from(container.querySelectorAll("a, button, input, textarea, select, [tabindex]:not([tabindex='-1'])"))
    .filter((el) => !el.hasAttribute("disabled") && !el.getAttribute("aria-hidden"));
}

function setMenuOpen(open) {
  if (!menuButton || !mobileMenu) return;
  menuButton.setAttribute("aria-expanded", String(open));
  mobileMenu.hidden = !open;
  document.body.classList.toggle("menu-open", open);

  if (open) {
    lastFocusedBeforeMenu = document.activeElement;
    getFocusable(mobileMenu)[0]?.focus();
  } else {
    lastFocusedBeforeMenu?.focus?.();
  }
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

mobileMenu?.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
    return;
  }

  if (event.key !== "Tab") return;
  const focusables = getFocusable(mobileMenu);
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    if (menuButton?.getAttribute("aria-expanded") === "true") setMenuOpen(false);
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px" });

document.querySelectorAll(".reveal").forEach((el) => {
  if (prefersReducedMotion) {
    el.classList.add("is-visible");
  } else {
    revealObserver.observe(el);
  }
});

const activeSectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const activeId = entry.target.id;
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
    });
  });
}, { threshold: 0.34, rootMargin: "-22% 0px -58% 0px" });

["bridge", "problem", "hospitals", "architecture"].forEach((id) => {
  const section = document.getElementById(id);
  if (section) activeSectionObserver.observe(section);
});

const networkStage = document.querySelector("[data-network-stage]");
const nodeCaption = document.querySelector("[data-node-caption]");
const nodeCopy = {
  "orchestrator": "Celato turns research intent into a governed query plan with policy and audit steps.",
  "hospital-a": "Raw clinical records remain contained inside the hospital data environment.",
  "hospital-b": "Custodian approval checkpoints stay in the workflow before execution can proceed.",
  "hospital-c": "Only governed result packets return to Celato for traceable output assembly.",
  "audit-output": "Auditable outputs combine approved result packets without exposing patient-level records."
};

document.querySelectorAll("[data-node]").forEach((node) => {
  const showNode = () => {
    const key = node.dataset.node;
    networkStage?.classList.add("is-paused");
    node.classList.add("is-hovered");
    if (nodeCaption && nodeCopy[key]) nodeCaption.textContent = nodeCopy[key];
  };
  const hideNode = () => {
    networkStage?.classList.remove("is-paused");
    node.classList.remove("is-hovered");
    if (nodeCaption) nodeCaption.textContent = "Computation moves into approved environments. Patient-level records remain contained.";
  };

  node.addEventListener("mouseenter", showNode);
  node.addEventListener("focus", showNode);
  node.addEventListener("mouseleave", hideNode);
  node.addEventListener("blur", hideNode);
});

if (networkStage && canHover && !prefersReducedMotion) {
  let networkFrame = 0;
  networkStage.addEventListener("pointermove", (event) => {
    if (networkFrame) return;
    networkFrame = requestAnimationFrame(() => {
      const rect = networkStage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      networkStage.style.setProperty("--texture-x", `${x * 10}px`);
      networkStage.style.setProperty("--texture-y", `${y * 10}px`);
      networkFrame = 0;
    });
  }, { passive: true });

  networkStage.addEventListener("pointerleave", () => {
    networkStage.style.setProperty("--texture-x", "0px");
    networkStage.style.setProperty("--texture-y", "0px");
  });
}

if (networkStage) {
  const networkVisibilityObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-out-of-view", !entry.isIntersecting);
    });
  }, { threshold: 0.08 });
  networkVisibilityObserver.observe(networkStage);
}

const bridgeCopy = {
  privacy: {
    target: "data",
    text: "Computation is routed to the approved environment so sensitive records remain inside the hospital boundary."
  },
  audit: {
    target: "governance",
    text: "Query logic, policy checks, approvals, and returned outputs are recorded as a reproducible trace."
  },
  standard: {
    target: "data",
    text: "Structured tables, notes, and reports become a reusable analytics layer that compounds over time."
  },
  compose: {
    target: "intent",
    text: "Research-question templates and query plans can be reused across future studies without rebuilding the workflow."
  },
  approval: {
    target: "governance",
    text: "Custodians approve scope and policy conditions before any local execution begins."
  }
};

function setBridgeAnnotation(key) {
  document.querySelector("[data-bridge]")?.setAttribute("data-mode", key);
  const detail = document.querySelector("[data-annotation-detail]");
  const selected = bridgeCopy[key] || bridgeCopy.privacy;
  document.querySelectorAll("[data-annotation]").forEach((button) => {
    const active = button.dataset.annotation === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll("[data-bridge-target]").forEach((layer) => {
    layer.classList.toggle("is-highlighted", layer.dataset.bridgeTarget === selected.target);
  });
  if (detail) detail.textContent = selected.text;
}

document.querySelectorAll("[data-annotation]").forEach((button) => {
  button.addEventListener("mouseenter", () => setBridgeAnnotation(button.dataset.annotation));
  button.addEventListener("focus", () => setBridgeAnnotation(button.dataset.annotation));
  button.addEventListener("click", () => setBridgeAnnotation(button.dataset.annotation));
});

setBridgeAnnotation("privacy");

const problemVisual = document.querySelector("[data-problem-visual]");
const problemObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const state = entry.target.dataset.problemScene;
    problemVisual?.setAttribute("data-state", state);
    document.querySelectorAll("[data-problem-scene]").forEach((scene) => {
      scene.classList.toggle("is-active", scene === entry.target);
    });
  });
}, { threshold: 0.58, rootMargin: "-18% 0px -30% 0px" });

document.querySelectorAll("[data-problem-scene]").forEach((scene) => problemObserver.observe(scene));

const hospitalDescriptions = {
  structured: "Harmonize tables, codes, and definitions into a consistent analytics layer without copying raw records out of the custodian environment.",
  unstructured: "Turn notes, reports, and documents into governed research-ready signals alongside structured fields.",
  questions: "Create reusable question templates that compile into auditable query plans, approval checkpoints, and research-ready outputs."
};

let currentHospitalState = "structured";

function setupCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(320, Math.round(rect.width));
  const isHospital = canvas.hasAttribute("data-hospital-canvas");
  const mobile = width < 640;
  const aspect = isHospital ? (mobile ? 0.75 : 0.4375) : (mobile ? 0.72 : 0.375);
  const height = Math.max(isHospital ? 300 : 220, Math.round(width * aspect));
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function roundRect(ctx, x, y, width, height, radius = 8) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function drawCard(ctx, x, y, width, height, label, active = false) {
  roundRect(ctx, x, y, width, height, 8);
  ctx.fillStyle = active ? "#dff1ef" : "#ffffff";
  ctx.strokeStyle = active ? "#1f9d69" : "#d8e0df";
  ctx.lineWidth = active ? 2 : 1;
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = active ? "#083f46" : "#344054";
  ctx.font = "700 13px Inter, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + width / 2, y + height / 2);
}

function drawLine(ctx, x1, y1, x2, y2, color = "#3b91a3", dashed = false) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.setLineDash(dashed ? [7, 7] : []);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function drawHospitalCanvas() {
  const canvas = document.querySelector("[data-hospital-canvas]");
  if (!canvas) return;
  const { ctx, width, height } = setupCanvas(canvas);
  const mobile = width < 640;
  const gutter = mobile ? 18 : 28;
  const mid = mobile ? height * 0.48 : width / 2;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#d8e0df";
  ctx.lineWidth = 1;
  if (mobile) {
    drawLine(ctx, gutter, mid, width - gutter, mid, "#d8e0df");
  } else {
    drawLine(ctx, mid, gutter, mid, height - gutter, "#d8e0df");
  }

  ctx.fillStyle = "#083f46";
  ctx.font = "800 14px Inter, Arial, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("Before Celato", gutter, gutter);
  ctx.fillText("After Celato", mobile ? gutter : mid + gutter, mobile ? mid + gutter : gutter);

  const activeStructured = currentHospitalState === "structured";
  const activeUnstructured = currentHospitalState === "unstructured";
  const activeQuestions = currentHospitalState === "questions";

  if (mobile) {
    const topY = gutter + 42;
    drawCard(ctx, gutter, topY, 112, 42, "Tables", activeStructured);
    drawCard(ctx, width - gutter - 112, topY + 24, 112, 42, "Codes", activeStructured);
    drawCard(ctx, gutter + 22, topY + 94, 128, 42, "Notes", activeUnstructured);
    drawCard(ctx, width - gutter - 136, topY + 122, 136, 42, "Requests", activeQuestions);
    drawLine(ctx, gutter + 112, topY + 21, width - gutter - 112, topY + 45, "#3b91a3", true);
    drawLine(ctx, gutter + 150, topY + 115, width - gutter - 136, topY + 143, "#3b91a3", true);

    const afterY = mid + gutter + 42;
    drawCard(ctx, width / 2 - 84, afterY + 28, 168, 58, "Research-ready layer", true);
    drawCard(ctx, gutter, afterY + 126, 96, 38, "Policy", activeQuestions);
    drawCard(ctx, width / 2 - 48, afterY + 126, 96, 38, "Query", activeQuestions);
    drawCard(ctx, width - gutter - 96, afterY + 126, 96, 38, "Output", activeQuestions);
    drawLine(ctx, width / 2, afterY + 86, gutter + 48, afterY + 126, "#1f9d69");
    drawLine(ctx, width / 2, afterY + 86, width / 2, afterY + 126, "#1f9d69");
    drawLine(ctx, width / 2, afterY + 86, width - gutter - 48, afterY + 126, "#1f9d69");
    return;
  }

  const leftX = gutter;
  const rightX = mid + gutter;
  drawCard(ctx, leftX + 10, 76, 118, 46, "Tables", activeStructured);
  drawCard(ctx, leftX + 210, 106, 118, 46, "Codes", activeStructured);
  drawCard(ctx, leftX + 56, height - 140, 132, 46, "Notes", activeUnstructured);
  drawCard(ctx, leftX + 252, height - 96, 136, 46, "Requests", activeQuestions);
  drawLine(ctx, leftX + 128, 99, leftX + 210, 129, "#3b91a3", true);
  drawLine(ctx, leftX + 188, height - 117, leftX + 252, height - 73, "#3b91a3", true);

  drawCard(ctx, rightX + 118, height * 0.34, 190, 70, "Research-ready layer", true);
  drawLine(ctx, rightX + 213, height * 0.34 + 70, rightX + 70, height - 86, "#1f9d69");
  drawLine(ctx, rightX + 213, height * 0.34 + 70, rightX + 213, height - 86, "#1f9d69");
  drawLine(ctx, rightX + 213, height * 0.34 + 70, rightX + 354, height - 86, "#1f9d69");
  drawCard(ctx, rightX + 24, height - 86, 92, 42, "Policy", activeQuestions);
  drawCard(ctx, rightX + 166, height - 86, 92, 42, "Query", activeQuestions);
  drawCard(ctx, rightX + 306, height - 86, 100, 42, "Output", activeQuestions);

  ctx.fillStyle = "#1f9d69";
  [rightX + 84, rightX + 336, rightX + 172].forEach((x, index) => {
    ctx.beginPath();
    ctx.arc(x, 108 + index * 34, 6, 0, Math.PI * 2);
    ctx.fill();
  });
}

function setHospitalStep(key) {
  const workspace = document.querySelector(".data-workspace");
  const description = document.querySelector("[data-hospital-description]");
  currentHospitalState = key;
  workspace?.setAttribute("data-workspace-state", key);
  if (description) description.textContent = hospitalDescriptions[key];
  document.querySelectorAll("[data-hospital-step]").forEach((button) => {
    const active = button.dataset.hospitalStep === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
  drawHospitalCanvas();
}

document.querySelectorAll("[data-hospital-step]").forEach((button) => {
  button.addEventListener("mouseenter", () => setHospitalStep(button.dataset.hospitalStep));
  button.addEventListener("focus", () => setHospitalStep(button.dataset.hospitalStep));
  button.addEventListener("click", () => setHospitalStep(button.dataset.hospitalStep));
});

drawHospitalCanvas();

const productStates = {
  criteria: {
    estimate: "Coverage validating",
    statusA: "Policy review",
    statusB: "Approved",
    statusC: "Pending scope",
    audit: "Criteria versioned",
    plan: ["Validate coverage metadata", "Assemble cohort criteria", "Preview custodian eligibility", "Record query-plan version"]
  },
  approval: {
    estimate: "Governance check active",
    statusA: "Approved",
    statusB: "Approved",
    statusC: "Scope narrowed",
    audit: "Approval checkpoint recorded",
    plan: ["Check policy scope", "Route custodian approvals", "Lock approved criteria", "Prepare local execution package"]
  },
  execution: {
    estimate: "Governed output ready",
    statusA: "Local execution complete",
    statusB: "Local execution complete",
    statusC: "Excluded from run",
    audit: "Governed aggregate returned",
    plan: ["Run computation locally", "Keep records in place", "Return aggregate output", "Attach trace record"]
  }
};

const productShell = document.querySelector("[data-product]");
let currentProductState = "criteria";

function appendAudit(text) {
  const feed = document.querySelector("[data-audit-feed]");
  if (!feed || !text) return;
  const existing = Array.from(feed.children).some((item) => item.textContent === text);
  if (existing) return;
  const item = document.createElement("span");
  item.textContent = text;
  item.className = "is-new";
  feed.append(item);
  while (feed.children.length > 4) feed.firstElementChild.remove();
}

function setProductStep(key) {
  const state = productStates[key] || productStates.criteria;
  currentProductState = key;
  productShell?.setAttribute("data-product-mode", key);
  document.querySelector("[data-estimate]").textContent = state.estimate;
  document.querySelector("[data-status-a]").textContent = state.statusA;
  document.querySelector("[data-status-b]").textContent = state.statusB;
  document.querySelector("[data-status-c]").textContent = state.statusC;
  document.querySelectorAll(".query-list li").forEach((item, index) => {
    if (state.plan[index]) item.textContent = state.plan[index];
  });
  appendAudit(state.audit);

  document.querySelectorAll("[data-product-step]").forEach((button) => {
    const active = button.dataset.productStep === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
  drawProductCanvas();
}

function drawProductCanvas() {
  const canvas = document.querySelector("[data-product-canvas]");
  if (!canvas) return;
  const { ctx, width, height } = setupCanvas(canvas);
  const mobile = width < 560;
  const active = currentProductState;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(17, 106, 115, 0.08)";
  for (let x = 0; x < width; x += 26) drawLine(ctx, x, 0, x, height, "rgba(17,106,115,0.06)");
  for (let y = 0; y < height; y += 26) drawLine(ctx, 0, y, width, y, "rgba(17,106,115,0.06)");

  const nodes = mobile
    ? [
        ["Question", width * 0.5 - 58, 24, "criteria"],
        ["Policy", width * 0.5 - 58, height * 0.32, "approval"],
        ["Sites", width * 0.5 - 58, height * 0.57, "execution"],
        ["Output", width * 0.5 - 58, height - 68, "execution"]
      ]
    : [
        ["Question", 26, 34, "criteria"],
        ["Policy", width * 0.38, 34, "approval"],
        ["Sites", width * 0.22, height - 80, "criteria"],
        ["Output", width - 140, height - 90, "execution"]
      ];

  const centers = nodes.map(([, x, y]) => [x + 58, y + 23]);
  drawLine(ctx, centers[0][0], centers[0][1], centers[1][0], centers[1][1], active === "approval" ? "#1f9d69" : "#3b91a3");
  drawLine(ctx, centers[1][0], centers[1][1], centers[2][0], centers[2][1], active === "execution" ? "#1f9d69" : "#3b91a3");
  drawLine(ctx, centers[2][0], centers[2][1], centers[3][0], centers[3][1], active === "execution" ? "#1f9d69" : "#3b91a3");

  nodes.forEach(([label, x, y, state]) => {
    drawCard(ctx, x, y, 116, 46, label, active === state || (active === "criteria" && label === "Sites"));
  });

  const statusText = {
    criteria: "Cohort logic is being assembled",
    approval: "Policy gates are active",
    execution: "Governed result is ready"
  }[active];
  roundRect(ctx, mobile ? 18 : width * 0.52, mobile ? height * 0.42 : height * 0.28, mobile ? width - 36 : width * 0.38, 54, 8);
  ctx.fillStyle = "#dff1ef";
  ctx.strokeStyle = "#1f9d69";
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#083f46";
  ctx.font = "800 13px Inter, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(statusText, mobile ? width / 2 : width * 0.71, mobile ? height * 0.42 + 27 : height * 0.28 + 27);
}

document.querySelectorAll("[data-product-step]").forEach((button) => {
  button.addEventListener("click", () => setProductStep(button.dataset.productStep));
  button.addEventListener("focus", () => setProductStep(button.dataset.productStep));
});

productShell?.setAttribute("data-product-mode", "criteria");
drawProductCanvas();

document.querySelectorAll(".criterion").forEach((criterion) => {
  criterion.addEventListener("click", () => {
    document.querySelectorAll(".criterion").forEach((node) => node.classList.remove("is-active"));
    criterion.classList.add("is-active");
    document.querySelector("[data-estimate]").textContent = "Criteria changed";
    appendAudit("Cohort condition updated");
  });
});

if (productShell && canHover && !prefersReducedMotion) {
  let productFrame = 0;
  productShell.addEventListener("pointermove", (event) => {
    if (productFrame) return;
    productFrame = requestAnimationFrame(() => {
      const rect = productShell.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      productShell.style.setProperty("--mock-rotate-y", `${x * 2.5}deg`);
      productShell.style.setProperty("--mock-rotate-x", `${y * -2}deg`);
      productFrame = 0;
    });
  }, { passive: true });

  productShell.addEventListener("pointerleave", () => {
    productShell.style.setProperty("--mock-rotate-y", "0deg");
    productShell.style.setProperty("--mock-rotate-x", "0deg");
  });
}

const canvasTargets = [
  document.querySelector(".data-workspace"),
  document.querySelector(".product-state-visual")
].filter(Boolean);

if ("ResizeObserver" in window) {
  const canvasResizeObserver = new ResizeObserver(() => {
    drawHospitalCanvas();
    drawProductCanvas();
  });
  canvasTargets.forEach((target) => canvasResizeObserver.observe(target));
} else {
  window.addEventListener("resize", () => {
    drawHospitalCanvas();
    drawProductCanvas();
  }, { passive: true });
}

document.fonts?.ready?.then(() => {
  drawHospitalCanvas();
  drawProductCanvas();
});

const architectureCopy = {
  intent: {
    title: "Research question and intent",
    copy: "Define the question, population, endpoint, and analysis intent before any execution begins."
  },
  planning: {
    title: "Federated query planning",
    copy: "Translate intent into reproducible logic that can run across heterogeneous custodial environments."
  },
  policy: {
    title: "Governance and policy enforcement",
    copy: "Apply custodian-controlled approvals, guardrails, and explainability checks before computation runs."
  },
  execution: {
    title: "Local execution and standardized outputs",
    copy: "Move computation to the data and return approved aggregates, features, and trace records."
  }
};

function setArchitectureLayer(key) {
  const item = architectureCopy[key] || architectureCopy.intent;
  document.querySelector("[data-arch-title]").textContent = item.title;
  document.querySelector("[data-arch-copy]").textContent = item.copy;
  document.querySelectorAll("[data-arch-layer]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.archLayer === key);
  });
}

document.querySelectorAll("[data-arch-layer]").forEach((button) => {
  button.addEventListener("mouseenter", () => setArchitectureLayer(button.dataset.archLayer));
  button.addEventListener("focus", () => setArchitectureLayer(button.dataset.archLayer));
  button.addEventListener("click", () => setArchitectureLayer(button.dataset.archLayer));
});

document.querySelector("[data-trace-query]")?.addEventListener("click", () => {
  const layers = Array.from(document.querySelectorAll("[data-arch-layer]"));
  layers.forEach((layer) => layer.classList.remove("is-tracing"));
  layers.forEach((layer, index) => {
    window.setTimeout(() => {
      layers.forEach((item) => item.classList.remove("is-tracing"));
      layer.classList.add("is-tracing");
      setArchitectureLayer(layer.dataset.archLayer);
    }, prefersReducedMotion ? 0 : index * 620);
  });
});

document.querySelectorAll("[data-audience-contact]").forEach((link) => {
  link.addEventListener("click", () => {
    const value = link.dataset.audienceContact;
    const radio = document.querySelector(`input[name="audience"][value="${value}"]`);
    if (radio) {
      radio.checked = true;
      updateFormAudience(value);
    }
  });
});

const formHelpers = {
  "Life sciences": {
    helper: "Share the evidence workflow, cohort challenge, or multi-site analysis you want to explore.",
    placeholder: "We want to evaluate governed cohort iteration across multiple hospital data environments."
  },
  "Data custodian": {
    helper: "Share what you need to standardize, govern, or make reusable for research access.",
    placeholder: "We want to standardize structured and unstructured data in place while keeping approval control."
  }
};

function updateFormAudience(value) {
  const selected = formHelpers[value] || formHelpers["Life sciences"];
  const helper = document.querySelector("[data-form-helper]");
  const message = document.querySelector("[data-message]");
  if (helper) helper.textContent = selected.helper;
  if (message) message.placeholder = selected.placeholder;
}

document.querySelectorAll("[data-audience-radio]").forEach((radio) => {
  radio.addEventListener("change", () => updateFormAudience(radio.value));
});

const demoForm = document.getElementById("demoForm");
const formStatus = document.getElementById("formStatus");
const submitButton = document.querySelector("[data-submit-button]");

function setFieldError(name, message) {
  const input = demoForm?.elements[name];
  const field = input?.closest?.(".field");
  const error = document.querySelector(`[data-error-for="${name}"]`);
  field?.classList.toggle("is-invalid", Boolean(message));
  if (error) error.textContent = message || "";
}

function validateForm() {
  if (!demoForm) return false;
  const name = demoForm.elements.name.value.trim();
  const email = demoForm.elements.email.value.trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  let ok = true;

  setFieldError("name", "");
  setFieldError("email", "");

  if (!name) {
    setFieldError("name", "Please enter your name.");
    ok = false;
  }

  if (!email) {
    setFieldError("email", "Please enter your work email.");
    ok = false;
  } else if (!validEmail) {
    setFieldError("email", "Please enter a valid email address.");
    ok = false;
  }

  return ok;
}

demoForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.className = "form-status";
  formStatus.textContent = "";

  if (!validateForm()) {
    formStatus.classList.add("is-error");
    formStatus.textContent = "Please fix the highlighted fields.";
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  try {
    const response = await fetch(demoForm.action, {
      method: demoForm.method,
      body: new FormData(demoForm),
      headers: { Accept: "application/json" }
    });

    if (!response.ok) throw new Error("Form submission failed");

    formStatus.classList.add("is-success");
    formStatus.textContent = "Thanks. We’ll be in touch shortly.";
    demoForm.reset();
    updateFormAudience("Life sciences");
  } catch (error) {
    formStatus.classList.add("is-error");
    formStatus.textContent = "Something went wrong. Please try again or email the Celato team directly.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Request a demo <span aria-hidden="true">&rarr;</span>';
  }
});

document.addEventListener("visibilitychange", () => {
  document.documentElement.classList.toggle("is-hidden-tab", document.hidden);
});

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
