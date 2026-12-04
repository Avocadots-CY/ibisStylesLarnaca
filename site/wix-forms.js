import { createFormStore, FORM_ERROR } from "/js/wix/form-store.js";

const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[char]));

const labelText = (value) => {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  const parts = [];
  const visit = (node) => {
    if (!node || typeof node !== "object") return;
    if (typeof node.text === "string") parts.push(node.text);
    if (Array.isArray(node.nodes)) node.nodes.forEach(visit);
  };
  visit(value);
  return parts.join("");
};

function inputType(control) {
  return ({
    email: "email",
    phone: "tel",
    url: "url",
    password: "password",
    number: "number",
    date: "date",
    time: "time",
    datetime: "datetime-local"
  })[control] || "text";
}

function choiceControl(field, value) {
  const target = esc(field.target);
  const isRadio = field.control === "radio";
  const type = isRadio ? "radio" : "checkbox";
  const inputKind = isRadio ? "radio" : "checkboxGroup";
  const selected = Array.isArray(value) ? value : [];
  return (field.choices || []).map((choice, index) => {
    const checked = type === "radio"
      ? value === choice.value
      : selected.includes(choice.value);
    return '<label class="wix-choice"><input type="' + type + '" name="' + target +
      '" value="' + esc(choice.value) + '" data-wix-target="' + target +
      '" data-wix-control="' + inputKind + '" id="' + target + '-' + index +
      '"' + (checked ? " checked" : "") + '><span>' + esc(choice.label) + "</span></label>";
  }).join("");
}

function renderField(field, value, isNewsletter) {
  const target = esc(field.target);
  const label = labelText(field.label);
  const safeLabel = esc(label);
  const id = "wix-field-" + target;
  const srOnly = field.showLabel === false ? " wix-sr-only" : "";
  const required = field.required ? " required" : "";
  let control = "";
  let wrapper = "wix-field";

  if (field.control === "checkbox") {
    wrapper = isNewsletter ? "newsletter-consent" : "check-row";
    let checkboxLabel = isNewsletter ? "I agree to receive occasional hotel news and updates. *" : safeLabel;
    if (/privacy policy/i.test(label)) {
      checkboxLabel = esc(label).replace(/Privacy Policy/i, '<a href="#/privacy-policy">Privacy Policy</a>');
    }
    control = '<label class="' + wrapper + '"><input id="' + id + '" name="' + target +
      '" type="checkbox" data-wix-target="' + target + '" data-wix-control="checkbox"' +
      (value === true ? " checked" : "") + required + '><span>' + checkboxLabel +
      '</span><span class="wix-form-error" data-wix-error="' + target + '" role="alert" hidden></span></label>';
    return control;
  }

  if (field.control === "select") {
    const options = (field.choices || []).map((choice) =>
      '<option value="' + esc(choice.value) + '"' + (value === choice.value ? " selected" : "") +
      ">" + esc(choice.label) + "</option>"
    ).join("");
    control = '<select id="' + id + '" name="' + target + '" data-wix-target="' + target +
      '" data-wix-control="select"' + required + '><option value="">Choose an option</option>' +
      options + "</select>";
  } else if (field.control === "radio" || field.control === "checkboxGroup" || field.control === "tags") {
    control = '<div class="wix-choice-list" role="group" aria-label="' + safeLabel + '">' +
      choiceControl(field, value) + "</div>";
  } else if (field.control === "textarea") {
    control = '<textarea id="' + id + '" name="' + target + '" data-wix-target="' + target +
      '" data-wix-control="textarea" rows="5"' + required + ">" + esc(value) + "</textarea>";
  } else if (field.control === "file" || field.control === "signature") {
    const accept = field.validation?.accept ? ' accept="' + esc(field.validation.accept) + '"' : "";
    control = '<input id="' + id + '" name="' + target + '" type="file" data-wix-target="' +
      target + '" data-wix-control="file"' + accept + required + ">";
  } else if (field.control === "address") {
    control = '<p class="wix-form-note">Address fields are not available in this form.</p>';
  } else if (field.control === "payment" || field.control === "appointment" || field.control === "unknown") {
    control = '<p class="wix-form-note">This field is not available on this form.</p>';
  } else {
    const placeholder = field.placeholder || (isNewsletter && field.control === "email" ? "Your email address" : "");
    control = '<input id="' + id + '" name="' + target + '" type="' + inputType(field.control) +
      '" value="' + esc(value) + '" data-wix-target="' + target + '" data-wix-control="' +
      esc(field.control) + '" placeholder="' + esc(placeholder) + '"' + required + ">";
  }

  const full = field.control === "textarea" || field.control === "select";
  const fieldClass = "field" + (full ? " full" : "") + srOnly;
  return '<label class="' + fieldClass + '" for="' + id + '"><span>' + safeLabel +
    (field.required ? " *" : "") + "</span>" + control +
    (field.description ? '<small class="wix-form-description">' + esc(field.description) + "</small>" : "") +
    '<span class="wix-form-error" data-wix-error="' + target + '" role="alert" hidden></span></label>';
}

function mount(formEl) {
  if (formEl.dataset.wixFormMounted === "true") return;
  const formId = formEl.dataset.wixFormId;
  if (!formId) return;
  formEl.dataset.wixFormMounted = "true";
  const isNewsletter = formEl.matches(".newsletter") || formEl.closest(".footer-newsletter") !== null;
  const originalHeading = formEl.querySelector("h3")?.textContent?.trim() ||
    formEl.querySelector("label")?.textContent?.trim() || "";
  const store = createFormStore({ formId });
  let renderedSignature = "";
  let lastOutcomeId = "";

  formEl.addEventListener("input", (event) => {
    const control = event.target;
    if (!control?.dataset?.wixTarget) return;
    const target = control.dataset.wixTarget;
    const kind = control.dataset.wixControl;
    if (kind === "checkbox") store.setValue(target, control.checked);
    else if (kind === "radio") store.setValue(target, control.value);
    else if (kind === "checkboxGroup") {
      store.setValue(target, Array.from(formEl.querySelectorAll('[data-wix-control="checkboxGroup"][data-wix-target="' + CSS.escape(target) + '"]:checked')).map((node) => node.value));
    } else if (kind !== "file") store.setValue(target, control.value);
  });

  formEl.addEventListener("change", (event) => {
    const control = event.target;
    if (!control?.dataset?.wixTarget) return;
    const target = control.dataset.wixTarget;
    const kind = control.dataset.wixControl;
    if (kind === "file") store.setValue(target, Array.from(control.files || []));
    if (kind === "checkboxGroup" || kind === "tags") {
      store.setValue(target, Array.from(formEl.querySelectorAll('[data-wix-target="' + CSS.escape(target) + '"]:checked')).map((node) => node.value));
    }
  });

  formEl.addEventListener("focusout", (event) => {
    const control = event.target;
    if (control?.name) store.validate(control.name);
  });

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const state = store.getState();
    if (state.form && state.step < state.form.steps.length - 1) store.next(event);
    else store.submit(event);
  });

  formEl.addEventListener("click", (event) => {
    if (event.target.closest("[data-wix-previous]")) {
      event.preventDefault();
      store.previous();
    }
  });

  function render(state) {
    const form = state.form;
    if (state.outcome) {
      const outcomeId = state.outcome.submission?.id || state.outcome.message || "submitted";
      if (state.outcome.url) {
        window.location.assign(state.outcome.url);
        return;
      }
      if (lastOutcomeId !== outcomeId) {
        lastOutcomeId = outcomeId;
        const message = state.outcome.message || "Thank you. Your message has been received.";
        formEl.innerHTML = (originalHeading ? "<h3>" + esc(originalHeading) + "</h3>" : "") +
          '<p class="wix-form-success" role="status" aria-live="polite">' + esc(message).replace(/\n/g, "<br>") + "</p>";
      }
      return;
    }

    if (!form) {
      const message = state.errors[FORM_ERROR] || (state.loading ? "Loading…" : "This form could not be loaded. Please try again later.");
      formEl.innerHTML = (originalHeading ? "<h3>" + esc(originalHeading) + "</h3>" : "") +
        '<p class="wix-form-status" role="status" aria-live="polite">' + esc(message) + "</p>";
      return;
    }

    if (state.closed) {
      formEl.innerHTML = (originalHeading ? "<h3>" + esc(originalHeading) + "</h3>" : "") +
        '<p class="wix-form-status" role="status">' + esc(form.disabledMessage || "This form is currently unavailable.") + "</p>";
      return;
    }

    const fields = form.fields || [];
    const signature = fields.map((field) => field.target).join("|");
    if (signature !== renderedSignature) {
      renderedSignature = signature;
      const fieldHtml = fields.map((field) => renderField(field, state.values[field.target], isNewsletter));
      const controls = isNewsletter
        ? '<div class="newsletter-input-row">' + fieldHtml.filter((_, index) => fields[index].control !== "checkbox").join("") + '</div>' +
          fieldHtml.filter((_, index) => fields[index].control === "checkbox").join("")
        : '<div class="form-grid">' + fieldHtml.filter((_, index) => fields[index].control !== "checkbox").join("") + "</div>" +
          fieldHtml.filter((_, index) => fields[index].control === "checkbox").join("");
      const progress = form.steps.length > 1
        ? '<p class="wix-form-progress" aria-live="polite"></p>'
        : "";
      const actions = '<div class="wix-form-actions">' +
        '<button type="button" class="wix-form-previous" data-wix-previous hidden></button>' +
        '<button type="submit" class="' + (isNewsletter ? "" : "button yellow") + '" data-wix-submit></button>' +
        "</div>";
      formEl.innerHTML = (originalHeading ? "<h3>" + esc(originalHeading) + "</h3>" : "") +
        '<p class="wix-form-status" role="status" aria-live="polite"></p>' + progress +
        controls + '<p class="wix-form-error-summary" role="alert" hidden></p>' + actions;
    }

    const activeStep = form.steps[state.step];
    const activeTargets = new Set(activeStep?.targets || fields.map((field) => field.target));
    formEl.querySelectorAll("[data-wix-target]").forEach((control) => {
      const target = control.dataset.wixTarget;
      const field = fields.find((entry) => entry.target === target);
      const wrap = control.closest(".field, .check-row, .newsletter-consent, .wix-choice");
      if (wrap && field) {
        const visible = activeTargets.has(target);
        wrap.hidden = !visible;
      }
      const value = state.values[target];
      if (control.type === "checkbox") control.checked = value === true ||
        (Array.isArray(value) && value.includes(control.value));
      else if (control.type === "radio") control.checked = value === control.value;
      else if (control.type !== "file" && value !== undefined && control.value !== String(value)) control.value = String(value);
      const error = state.errors[target];
      if (control.getAttribute("aria-invalid") !== String(!!error)) control.setAttribute("aria-invalid", String(!!error));
      const errorEl = formEl.querySelector('[data-wix-error="' + CSS.escape(target) + '"]');
      if (errorEl) {
        const hideNewsletterConsentError = isNewsletter && control.type === "checkbox";
        errorEl.textContent = hideNewsletterConsentError ? "" : (error || "");
        errorEl.hidden = hideNewsletterConsentError || !error;
      }
    });

    const summary = formEl.querySelector(".wix-form-error-summary");
    if (summary) {
      const message = state.errors[FORM_ERROR] || "";
      summary.textContent = message;
      summary.hidden = !message;
    }
    const status = formEl.querySelector(".wix-form-status");
    if (status) status.textContent = "";
    const progress = formEl.querySelector(".wix-form-progress");
    if (progress) progress.textContent = "Step " + (state.step + 1) + " of " + form.steps.length;
    const previous = formEl.querySelector("[data-wix-previous]");
    if (previous) {
      previous.hidden = state.step === 0;
      previous.textContent = form.previousText || "Back";
    }
    const submit = formEl.querySelector("[data-wix-submit]");
    if (submit) {
      submit.textContent = state.step < form.steps.length - 1 ? (form.nextText || "Continue") : (form.submitText || "Submit");
      submit.disabled = state.loading;
      submit.setAttribute("aria-busy", String(state.loading));
    }
  }

  store.subscribe(render);
  render(store.getState());
  store.start();
}

function findForms(node) {
  if (node instanceof HTMLFormElement && node.hasAttribute("data-wix-form-id")) mount(node);
  node.querySelectorAll?.("form[data-wix-form-id]").forEach(mount);
}

findForms(document);
new MutationObserver((records) => {
  records.forEach((record) => record.addedNodes.forEach((node) => {
    if (node.nodeType === Node.ELEMENT_NODE) findForms(node);
  }));
}).observe(document.documentElement, { childList: true, subtree: true });
