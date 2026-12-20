(() => {
  "use strict";

  const form = document.getElementById("eventForm");
  if (!form) return;

  const $ = (selector) => form.querySelector(selector);
  const listingRadios = [...form.querySelectorAll('input[name="listingType"]')];
  const freeInfo = $("#freeInfo");
  const paidFields = $("#paidFields");
  const paymentSection = $("#paymentSection");
  const paidMediaNote = $("#paidMediaNote");
  const packageRadios = [...form.querySelectorAll('input[name="package"]')];
  const paymentTerms = $("#paymentTerms");
  const message = $("#formMessage");
  const description = $("#description");
  const descriptionCount = $("#descriptionCount");
  const startDate = $("#startDate");
  const endDate = $("#endDate");
  const dateTbc = $("#dateTbc");
  const poster = $("#poster");

  function selectedListingType() {
    return listingRadios.find((radio) => radio.checked)?.value || "free";
  }

  function updateListingFields() {
    const isPaid = selectedListingType() === "paid";
    freeInfo.hidden = isPaid;
    paidFields.hidden = !isPaid;
    paymentSection.hidden = !isPaid;
    paidMediaNote.hidden = !isPaid;

    packageRadios.forEach((radio) => {
      radio.required = isPaid;
      if (!isPaid) radio.checked = false;
    });
    paymentTerms.required = isPaid;
    if (!isPaid) paymentTerms.checked = false;
  }

  function updateDateFields() {
    const tbc = dateTbc.checked;
    startDate.required = !tbc;
    endDate.required = false;
    startDate.disabled = tbc;
    endDate.disabled = tbc;
    form.querySelector("#startTime").disabled = tbc;
    form.querySelector("#endTime").disabled = tbc;
    if (tbc) {
      startDate.value = "";
      endDate.value = "";
      form.querySelector("#startTime").value = "";
      form.querySelector("#endTime").value = "";
    }
  }

  function updateDescriptionCount() {
    descriptionCount.textContent = `${description.value.length} / 3000`;
  }

  function validateDates() {
    if (dateTbc.checked) return true;
    if (startDate.value && endDate.value && endDate.value < startDate.value) {
      endDate.setCustomValidity("The end date cannot be earlier than the start date.");
      return false;
    }
    endDate.setCustomValidity("");
    return true;
  }

  function validatePoster() {
    if (!poster.files.length) {
      poster.setCustomValidity("");
      return true;
    }
    const file = poster.files[0];
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      poster.setCustomValidity("Please choose a JPG, PNG or WebP image.");
      return false;
    }
    if (file.size > 5 * 1024 * 1024) {
      poster.setCustomValidity("The image must be 5 MB or smaller.");
      return false;
    }
    poster.setCustomValidity("");
    return true;
  }

  listingRadios.forEach((radio) => radio.addEventListener("change", updateListingFields));
  dateTbc.addEventListener("change", updateDateFields);
  description.addEventListener("input", updateDescriptionCount);
  startDate.addEventListener("change", validateDates);
  endDate.addEventListener("change", validateDates);
  poster.addEventListener("change", validatePoster);

  form.addEventListener("reset", () => {
    window.setTimeout(() => {
      message.textContent = "";
      message.className = "form-message";
      updateListingFields();
      updateDateFields();
      updateDescriptionCount();
    }, 0);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    message.textContent = "";
    message.className = "form-message";

    validateDates();
    validatePoster();

    if (!form.reportValidity()) {
      message.textContent = "Please check the highlighted fields and complete the required information.";
      message.classList.add("error");
      return;
    }

    const isPaid = selectedListingType() === "paid";
    const selectedPackage = packageRadios.find((radio) => radio.checked)?.value || null;

    // Prototype only: connect this point to a server-side API.
    // Do not trust client-side validation for security, payment or file handling.
    const submission = {
      listingType: isPaid ? "paid_promotion" : "free_community",
      package: selectedPackage,
      eventName: $("#eventName").value.trim(),
      category: $("#category").value,
      startDate: dateTbc.checked ? null : startDate.value,
      endDate: dateTbc.checked ? null : endDate.value || null,
      dateToBeConfirmed: dateTbc.checked,
      organiser: $("#organiserName").value.trim(),
      contactEmail: $("#email").value.trim(),
      submittedAt: new Date().toISOString()
    };

    console.info("Event form prototype submission:", submission);
    message.textContent = isPaid
      ? "Your paid-promotion request is ready for backend integration. No payment has been taken."
      : "Your free community listing is ready for backend integration. No submission has been sent yet.";
    message.classList.add("success");
  });

  updateListingFields();
  updateDateFields();
  updateDescriptionCount();
})();
