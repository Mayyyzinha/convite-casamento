// =========================================================
// CONEXÃO COM O FIREBASE REALTIME DATABASE
// =========================================================
const firebaseConfig = {
  apiKey: "AIzaSyDxyNp0x8gQDizadyhCYEDPMXo2YvfvGRo",
  authDomain: "convite-casamento-28a7c.firebaseapp.com",
  databaseURL: "https://convite-casamento-28a7c-default-rtdb.firebaseio.com",
  projectId: "convite-casamento-28a7c",
  storageBucket: "convite-casamento-28a7c.firebasestorage.app",
  messagingSenderId: "285427497126",
  appId: "1:285427497126:web:08914ce7d9e48e01b8dc67"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

document.addEventListener("DOMContentLoaded", () => {
  const ROLE_LABELS = {
    convidado: "Convidado",
    padrinho: "Padrinho / Madrinha",
    pais: "Pai / Mãe",
    daminha: "Daminha / Pajem",
    alianca: "Entrada das Alianças"
  };

  const ROLE_CONTENT = {
    padrinho: {
      badge: "Padrinhos & Madrinhas",
      title: "Seu Papel no Grande Dia",
      intro: "Vocês são parte essencial da nossa história. Preparamos essa referência visual para harmonizarmos as cores do altar.",
      showPhoto: true,
      image: "assets/images/madrinha-e-padrinho.jpeg",
      swatches: [
        { color: "#7a1626", label: "Madrinhas", name: "Marsala" },
        { color: "#4a4a4f", label: "Padrinhos", name: "Cinza-chumbo" },
        { color: "#c47a84", label: "Gravata", name: "Rosé" }
      ],
      cards: [
        { title: "Madrinhas", text: "Vestido longo na cor marsala, com acessórios discretos em dourado ou rosé." },
        { title: "Padrinhos", text: "Terno cinza-chumbo, camisa branca, sapato preto e gravata rosé." }
      ]
    },
    pais: {
      badge: "Pais & Mães",
      title: "Nossa Maior Referência",
      intro: "Com todo o nosso amor, preparamos a paleta especial para vocês brilharem ao nosso lado no altar.",
      showPhoto: true,
      image: "assets/images/mae-e-pai.jpeg",
      swatches: [
        { color: "#c47a84", label: "Mães", name: "Rosé" },
        { color: "#263047", label: "Pais", name: "Azul-marinho" },
        { color: "#7a1626", label: "Gravata", name: "Marsala" }
      ],
      cards: [
        { title: "Mães", text: "Vestido longo em tom rosé (com renda ou brilho suave, conforme sua preferência)." },
        { title: "Pais", text: "Terno azul-marinho, camisa branca, sapato social e gravata marsala." }
      ]
    },
    daminha: {
      badge: "Daminhas & Pajens",
      title: "Um Momento Especial",
      intro: "Obrigado por deixarem a nossa cerimônia ainda mais doce e inesquecível!",
      showPhoto: true,
      image: "assets/images/daminhas.jpeg",
      swatches: [
        { color: "#fffaf8", label: "Vestido", name: "Branco / Off-white" },
        { color: "#c47a84", label: "Faixa / Detalhes", name: "Rosé" }
      ],
      cards: [
        { title: "Traje & Conforto", text: "Vestidinho rodado branco com faixa rosé, sempre priorizando o conforto da criança." },
        { title: "Horário de Chegada", text: "Pedimos chegar 30 minutos antes do início para organizarmos a entrada com calma." }
      ]
    },
    alianca: {
      badge: "Entrada das Alianças",
      title: "Nossa Missão Mais Especial",
      intro: "Você terá a honra de levar o símbolo do nosso amor até o altar!",
      showPhoto: true,
      image: "assets/images/entrada-aliancas.jpeg",
      swatches: [
        { color: "#e6d8c3", label: "Terno", name: "Bege / Champanhe" },
        { color: "#7a1626", label: "Gravata", name: "Marsala" }
      ],
      cards: [
        { title: "Traje", text: "Terninho bege/champanhe claro com camisa branca e gravata marsala, combinando com o noivo." },
        { title: "Ensaio Rápido", text: "Chegar 30 minutos antes da cerimônia para alinhar a entrada das alianças com a cerimonialista." }
      ]
    }
  };

  const DEFAULT_EVENT = {
    dateIso: "2027-11-25T18:00",
    dateText: "25 de Novembro de 2027",
    time: "18h00",
    location: "Cristal Garden - Estrada da Cachamorra, 1964, Rio de Janeiro, RJ, 23040-150",
    guidance: "Traje: Esporte fino / Social. Pedimos pontualidade para aproveitarmos cada momento juntos."
  };

  const DEFAULT_GUESTS = [
    { id: 1, name: "Mariana Silva", role: "padrinho", rsvp: "confirmado" },
    { id: 2, name: "Lucas Oliveira", role: "convidado", rsvp: "pendente" },
    { id: 3, name: "Dona Ana", role: "pais", rsvp: "confirmado" }
  ];

  const DEFAULT_GIFTS = [
    { id: 1, title: "Batedeira", brand: "Preta ou rosa", image: "assets/images/batedeira.jpeg", maxReservations: 1, reservations: [] },
    { id: 2, title: "Liquidificador", brand: "Preto ou rosa", image: "assets/images/liquidificador.png", maxReservations: 1, reservations: [] },
    { id: 3, title: "Multiprocessador", brand: "Preto ou rosa", image: "assets/images/multiprocessador.jpeg", maxReservations: 1, reservations: [] },
    { id: 4, title: "Panela de Pressão", brand: "Preta ou rosa", image: "assets/images/panela-de-pressao.jpeg", maxReservations: 1, reservations: [] },
    { id: 5, title: "Forma de Pudim", brand: "Preta, rosa ou cinza", image: "assets/images/forma-de-pudim.jpeg", maxReservations: 1, reservations: [] },
    { id: 6, title: "Tabuleiro / Assadeira", brand: "Preto, rosa ou cinza", image: "assets/images/tabuleiro.jpeg", maxReservations: 1, reservations: [] },
    { id: 7, title: "Smart TV", brand: "", image: "assets/images/smart-tv.jpeg", maxReservations: 1, reservations: [] },
    { id: 8, title: "Ventilador", brand: "Preto ou cinza", image: "assets/images/ventilador.jpeg", maxReservations: 1, reservations: [] },
    { id: 9, title: "Colcha", brand: "Preta, rosa ou cinza", image: "assets/images/colcha.jpeg", maxReservations: 1, reservations: [] },
    { id: 10, title: "Jogo de Lençol", brand: "Preto, rosa ou cinza", image: "assets/images/jogo-lencol.jpeg", maxReservations: 1, reservations: [] },
    { id: 11, title: "Jogo de Toalhas", brand: "Preto, rosa ou cinza", image: "assets/images/jogo-de-toalhas.jpeg", maxReservations: 1, reservations: [] }
  ];

  let eventInfo = { ...DEFAULT_EVENT };
  let guests = [...DEFAULT_GUESTS];
  let gifts = DEFAULT_GIFTS.map(g => ({ ...g, reservations: [] }));
  let hasConfirmedPresence = false;

  function normalizeGifts(rawGifts) {
    if (!rawGifts) return DEFAULT_GIFTS.map(g => ({ ...g, reservations: [] }));
    const list = Array.isArray(rawGifts) ? rawGifts : Object.values(rawGifts);
    return list.filter(Boolean).map(g => ({
      ...g,
      maxReservations: Number(g.maxReservations) || 1,
      reservations: g.reservations
        ? Array.isArray(g.reservations)
          ? g.reservations.filter(Boolean)
          : Object.values(g.reservations).filter(Boolean)
        : []
    }));
  }

  function normalizeGuests(rawGuests) {
    if (!rawGuests) return [];
    const list = Array.isArray(rawGuests) ? rawGuests : Object.values(rawGuests);
    return list.filter(Boolean);
  }

  function saveEvent() {
    db.ref("casamento/eventInfo").set(eventInfo);
  }

  function saveGuests() {
    db.ref("casamento/guests").set(guests);
  }

  function saveGifts() {
    db.ref("casamento/gifts").set(gifts);
  }

  const envelopeScreen = document.getElementById("envelope-screen");
  const inviteScreen = document.getElementById("invite-screen");
  const adminScreen = document.getElementById("admin-screen");
  const roleSection = document.getElementById("role-section");
  const giftsSection = document.getElementById("gifts-section");

  const rsvpModal = document.getElementById("rsvp-modal");
  const rsvpModalText = document.getElementById("rsvp-modal-text");
  const rsvpModalClose = document.getElementById("rsvp-modal-close");

  const envelope = document.getElementById("envelope");
  const openBtn = document.getElementById("open-btn");
  const openSealBtn = document.getElementById("open-seal-btn");
  const backToCover = document.getElementById("back-to-cover");
  const openAdminLink = document.getElementById("open-admin-link");
  const adminBackInvite = document.getElementById("admin-back-invite");
  const guestGreeting = document.getElementById("guest-greeting");
  const rsvpNameInput = document.getElementById("rsvp-name");

  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");

  function showRsvpModal(messageHtml) {
    if (messageHtml && rsvpModalText) {
      rsvpModalText.innerHTML = messageHtml;
    }
    if (rsvpModal) rsvpModal.classList.remove("hidden");
  }

  if (rsvpModalClose) {
    rsvpModalClose.addEventListener("click", () => {
      rsvpModal.classList.add("hidden");
    });
  }

  function updateGiftsVisibility() {
    if (!giftsSection) return;
    if (hasConfirmedPresence) {
      giftsSection.classList.remove("hidden");
    } else {
      giftsSection.classList.add("hidden");
    }
  }

  function applyEventInfo() {
    document.getElementById("display-date").textContent = eventInfo.dateText;
    document.getElementById("display-time").textContent = eventInfo.time;
    document.getElementById("display-location").textContent = eventInfo.location;
    document.getElementById("display-guidance").textContent = eventInfo.guidance;

    document.getElementById("display-map-link").href =
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(eventInfo.location)}`;
    document.getElementById("display-waze-link").href =
      `https://waze.com/ul?q=${encodeURIComponent(eventInfo.location)}&navigate=yes`;

    document.getElementById("cfg-date-iso").value = eventInfo.dateIso;
    document.getElementById("cfg-date-text").value = eventInfo.dateText;
    document.getElementById("cfg-time").value = eventInfo.time;
    document.getElementById("cfg-location").value = eventInfo.location;
    document.getElementById("cfg-guidance").value = eventInfo.guidance;
  }
  applyEventInfo();

  function applyRoleSection(role) {
    const content = ROLE_CONTENT[role];
    if (!content) {
      roleSection.classList.add("hidden");
      return;
    }

    document.getElementById("role-badge").textContent = content.badge;
    document.getElementById("role-title").textContent = content.title;
    document.getElementById("role-intro").textContent = content.intro;

    const rolePhotoWrap = document.getElementById("role-photo-wrap");
    const rolePhotoImg = rolePhotoWrap.querySelector("img");
    if (content.showPhoto && content.image) {
      rolePhotoImg.src = content.image;
      rolePhotoImg.alt = `Referência de traje - ${content.badge}`;
      rolePhotoWrap.classList.remove("hidden");
    } else {
      rolePhotoWrap.classList.add("hidden");
    }

    document.getElementById("role-palette").innerHTML = content.swatches
      .map(
        s => `
        <div class="swatch-item">
          <span class="swatch" style="background:${s.color};"></span>
          <small>${s.label}<br /><strong>${s.name}</strong></small>
        </div>`
      )
      .join("");

    document.getElementById("role-details").innerHTML = content.cards
      .map(
        c => `
        <div class="attire-col">
          <h4>${c.title}</h4>
          <p>${c.text}</p>
        </div>`
      )
      .join("");

    roleSection.classList.remove("hidden");
  }

  function showScreen(target) {
    envelopeScreen.classList.add("hidden");
    inviteScreen.classList.add("hidden");
    adminScreen.classList.add("hidden");
    target.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Leitura da URL exclusiva (?convidado=PrimeiroNome&papel=padrinho) ou ?admin=1
  const params = new URLSearchParams(window.location.search);
  const urlGuest = params.get("convidado") ? params.get("convidado").trim() : "";
  let currentRole = params.get("papel") || "convidado";
  if (!ROLE_LABELS[currentRole]) currentRole = "convidado";

  if (urlGuest) {
    guestGreeting.textContent = `Olá, ${urlGuest}! Você é nosso convidado especial.`;
    rsvpNameInput.value = urlGuest;
  }
  applyRoleSection(currentRole);

  if (params.get("admin") === "1") {
    showScreen(adminScreen);
  }

  // Envelope & música
  function openInvitation() {
    envelope.classList.add("open");
    bgMusic.play().catch(() => {});
    setTimeout(() => showScreen(inviteScreen), 850);
  }

  openBtn.addEventListener("click", openInvitation);
  openSealBtn.addEventListener("click", openInvitation);
  backToCover.addEventListener("click", () => {
    envelope.classList.remove("open");
    showScreen(envelopeScreen);
  });
  openAdminLink.addEventListener("click", () => showScreen(adminScreen));
  adminBackInvite.addEventListener("click", () => showScreen(inviteScreen));

  musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
      bgMusic.play().catch(() => {});
      musicToggle.textContent = "🔊";
    } else {
      bgMusic.pause();
      musicToggle.textContent = "🔇";
    }
  });

  // Contagem regressiva
  function updateCountdown() {
    const diff = new Date(eventInfo.dateIso).getTime() - Date.now();
    if (isNaN(diff) || diff <= 0) {
      ["cd-days", "cd-hours", "cd-mins", "cd-secs"].forEach(id => {
        document.getElementById(id).textContent = "00";
      });
      return;
    }
    document.getElementById("cd-days").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
    document.getElementById("cd-secs").textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // RSVP individual (atualiza pré-cadastro pelo primeiro nome -> nome completo)
  const rsvpFeedback = document.getElementById("rsvp-feedback");

  function findMatchingGuest(fullName) {
    const lowerFull = fullName.toLowerCase();
    // 1. Procura pelo nome completo exato
    let match = guests.find(g => g.name.toLowerCase() === lowerFull);
    if (match) return match;

    // 2. Se veio por link com pré-cadastro (ex.: "Mariana"), procura e atualiza esse registro
    if (urlGuest) {
      const lowerUrl = urlGuest.toLowerCase();
      match = guests.find(g => g.name.toLowerCase() === lowerUrl);
      if (match) return match;
    }

    return null;
  }

  function registerRsvp(status) {
    const name = rsvpNameInput.value.trim();
    if (!name) {
      rsvpFeedback.textContent = "Por favor, informe seu nome completo.";
      rsvpFeedback.classList.add("error");
      showRsvpModal(
        "Por favor, preencha seu <strong>nome completo</strong> antes de confirmar.<br /><br />Caso não possa comparecer, avise <strong>até no máximo dia 30 de junho</strong>."
      );
      return;
    }

    const existing = findMatchingGuest(name);
    if (existing) {
      existing.name = name; // Atualiza o pré-cadastro (primeiro nome) para o nome completo
      existing.rsvp = status;
    } else {
      guests.push({ id: Date.now(), name, role: currentRole, rsvp: status });
    }

    saveGuests();

    if (status === "confirmado") {
      hasConfirmedPresence = true;
      updateGiftsVisibility();
      rsvpFeedback.classList.remove("error");
      rsvpFeedback.textContent = `Obrigado, ${name}! Sua presença está confirmada e a lista de presentes foi liberada abaixo.`;
      if (giftsSection) {
        setTimeout(() => giftsSection.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
      }
    } else {
      hasConfirmedPresence = false;
      updateGiftsVisibility();
      rsvpFeedback.classList.remove("error");
      rsvpFeedback.textContent = `Sentiremos sua falta, ${name}. Obrigado por avisar!`;
      showRsvpModal(
        `Sentiremos sua falta, <strong>${name}</strong>!<br /><br />Obrigado por nos avisar. Lembramos que qualquer alteração ou aviso de ausência deve ser feito <strong>até no máximo dia 30 de junho</strong>.`
      );
    }
  }

  document.getElementById("btn-confirm-yes").addEventListener("click", () => registerRsvp("confirmado"));
  document.getElementById("btn-confirm-no").addEventListener("click", () => registerRsvp("recusado"));

  // Lista de Presentes com imagens + opção de cancelar a própria reserva
  const giftsListEl = document.getElementById("gifts-list");

  function renderGiftsForGuests() {
    giftsListEl.innerHTML = "";
    const currentGuestName = (rsvpNameInput.value.trim() || urlGuest || "").toLowerCase();

    gifts.forEach(gift => {
      const card = document.createElement("div");
      card.className = "gift-card";
      const reservations = gift.reservations || [];
      const limit = Number(gift.maxReservations) || 1;
      const remaining = Math.max(0, limit - reservations.length);
      const isFull = remaining === 0;

      const myReservationIndex = currentGuestName
        ? reservations.findIndex(person => person.toLowerCase() === currentGuestName)
        : -1;
      const reservedByMe = myReservationIndex !== -1;

      const statusText = reservedByMe
        ? "Reservado por você"
        : isFull
        ? "Já reservado"
        : limit > 1
        ? `Disponível (${remaining} de ${limit} vagas)`
        : "Disponível";

      let actionHtml = "";
      if (reservedByMe) {
        actionHtml = `<button class="secondary-btn small-btn" data-cancel-gift-id="${gift.id}" type="button">Cancelar reserva</button>`;
      } else if (isFull) {
        actionHtml = `<small class="gift-note">Indisponível para nova reserva</small>`;
      } else {
        actionHtml = `<button class="cta-btn small-btn" data-gift-id="${gift.id}" type="button">Reservar</button>`;
      }

      card.innerHTML = `
        <div>
          ${gift.image ? `<img src="${gift.image}" alt="${gift.title}" class="gift-thumb" />` : ""}
          <h4>${gift.title}</h4>
          ${gift.brand ? `<p class="gift-brand">${gift.brand}</p>` : ""}
          <span class="gift-status ${isFull && !reservedByMe ? "status-reserved" : "status-available"}">${statusText}</span>
        </div>
        ${actionHtml}
      `;
      giftsListEl.appendChild(card);
    });

    giftsListEl.querySelectorAll("[data-gift-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!hasConfirmedPresence) {
          showRsvpModal(
            "Para reservar um presente, primeiro <strong>confirme sua presença</strong> com seu nome completo.<br /><br />Caso não possa comparecer, avise <strong>até no máximo dia 30 de junho</strong>."
          );
          return;
        }

        const targetGift = gifts.find(g => g.id === Number(btn.dataset.giftId));
        if (!targetGift || targetGift.reservations.length >= targetGift.maxReservations) return;

        const who = rsvpNameInput.value.trim();
        if (!who) return;

        targetGift.reservations.push(who);
        saveGifts();
      });
    });

    giftsListEl.querySelectorAll("[data-cancel-gift-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetGift = gifts.find(g => g.id === Number(btn.dataset.cancelGiftId));
        if (!targetGift) return;

        const who = (rsvpNameInput.value.trim() || urlGuest || "").toLowerCase();
        const idx = targetGift.reservations.findIndex(person => person.toLowerCase() === who);
        if (idx === -1) return;

        targetGift.reservations.splice(idx, 1);
        saveGifts();
      });
    });
  }

  rsvpNameInput.addEventListener("input", renderGiftsForGuests);

  // Área dos Noivos
  const adminLoginBox = document.getElementById("admin-login-box");
  const adminDashboard = document.getElementById("admin-dashboard");
  const adminPasswordInput = document.getElementById("admin-password");
  const adminLoginError = document.getElementById("admin-login-error");

  document.getElementById("admin-login-form").addEventListener("submit", e => {
    e.preventDefault();
    if (adminPasswordInput.value.trim() === "noivos2026") {
      if (adminLoginError) adminLoginError.textContent = "";
      adminLoginBox.classList.add("hidden");
      adminDashboard.classList.remove("hidden");
      adminDashboard.style.display = "flex";
      renderAdminDashboard();
    } else {
      if (adminLoginError) {
        adminLoginError.textContent = "Senha incorreta.";
      }
      adminPasswordInput.value = "";
      adminPasswordInput.focus();
    }
  });

  document.getElementById("admin-logout").addEventListener("click", () => {
    adminPasswordInput.value = "";
    adminDashboard.classList.add("hidden");
    adminDashboard.style.display = "none";
    adminLoginBox.classList.remove("hidden");
  });

  document.getElementById("event-settings-form").addEventListener("submit", e => {
    e.preventDefault();
    eventInfo = {
      dateIso: document.getElementById("cfg-date-iso").value,
      dateText: document.getElementById("cfg-date-text").value.trim(),
      time: document.getElementById("cfg-time").value.trim(),
      location: document.getElementById("cfg-location").value.trim(),
      guidance: document.getElementById("cfg-guidance").value.trim()
    };
    saveEvent();

    const fb = document.getElementById("settings-feedback");
    fb.textContent = "Informações atualizadas!";
    setTimeout(() => (fb.textContent = ""), 3000);
  });

  document.getElementById("add-guest-form").addEventListener("submit", e => {
    e.preventDefault();
    const nameEl = document.getElementById("new-guest-name");
    const roleEl = document.getElementById("new-guest-role");
    const name = nameEl.value.trim();
    if (!name) return;

    guests.push({ id: Date.now(), name, role: roleEl.value, rsvp: "pendente" });
    saveGuests();
    nameEl.value = "";
    roleEl.value = "convidado";
  });

  function renderAdminDashboard() {
    document.getElementById("stat-total").textContent = guests.length;
    document.getElementById("stat-yes").textContent = guests.filter(g => g.rsvp === "confirmado").length;
    document.getElementById("stat-no").textContent = guests.filter(g => g.rsvp === "recusado").length;
    document.getElementById("stat-gifts").textContent = gifts.reduce(
      (acc, g) => acc + (g.reservations?.length || 0),
      0
    );

    const guestsTbody = document.getElementById("admin-guests-tbody");
    guestsTbody.innerHTML = "";
    guests.forEach(guest => {
      const tr = document.createElement("tr");
      const statusLabel =
        guest.rsvp === "confirmado" ? "Confirmado" : guest.rsvp === "recusado" ? "Não comparecerá" : "Pendente";
      const baseUrl = window.location.origin + window.location.pathname;
      const roleParam = guest.role && guest.role !== "convidado" ? `&papel=${guest.role}` : "";
      const personalLink = `${baseUrl}?convidado=${encodeURIComponent(guest.name)}${roleParam}`;

      tr.innerHTML = `
        <td>${guest.name}</td>
        <td>${ROLE_LABELS[guest.role] || "Convidado"}</td>
        <td>${statusLabel}</td>
        <td>
          <button class="action-link" data-copy="${personalLink}" type="button">Copiar link</button>
          <button class="action-link action-delete" data-remove-id="${guest.id}" type="button">Remover</button>
        </td>
      `;
      guestsTbody.appendChild(tr);
    });

    guestsTbody.querySelectorAll("[data-copy]").forEach(btn => {
      btn.addEventListener("click", () => {
        navigator.clipboard?.writeText(btn.dataset.copy);
        btn.textContent = "Copiado!";
        setTimeout(() => (btn.textContent = "Copiar link"), 1500);
      });
    });

    guestsTbody.querySelectorAll("[data-remove-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        guests = guests.filter(g => g.id !== Number(btn.dataset.removeId));
        saveGuests();
      });
    });

    const giftsTbody = document.getElementById("admin-gifts-tbody");
    giftsTbody.innerHTML = "";
    gifts.forEach(gift => {
      const reservations = gift.reservations || [];
      const tr = document.createElement("tr");
      const resHtml =
        reservations.length === 0
          ? "—"
          : reservations
              .map(
                (person, idx) => `
                  <span class="reservation-chip">
                    ${person}
                    <button type="button" class="chip-remove" data-gift-id="${gift.id}" data-res-index="${idx}" title="Remover reserva">×</button>
                  </span>`
              )
              .join("");

      tr.innerHTML = `
        <td>${gift.title}</td>
        <td><input type="number" min="1" max="50" class="limit-input" value="${gift.maxReservations}" data-limit-gift-id="${gift.id}" /></td>
        <td>${reservations.length} / ${gift.maxReservations}</td>
        <td>${resHtml}</td>
      `;
      giftsTbody.appendChild(tr);
    });

    giftsTbody.querySelectorAll("[data-limit-gift-id]").forEach(input => {
      input.addEventListener("change", () => {
        const gift = gifts.find(g => g.id === Number(input.dataset.limitGiftId));
        if (!gift) return;
        gift.maxReservations = Math.max(1, parseInt(input.value, 10) || 1);
        saveGifts();
      });
    });

    giftsTbody.querySelectorAll("[data-res-index]").forEach(btn => {
      btn.addEventListener("click", () => {
        const gift = gifts.find(g => g.id === Number(btn.dataset.giftId));
        if (!gift) return;
        gift.reservations.splice(Number(btn.dataset.resIndex), 1);
        saveGifts();
      });
    });
  }

  // Escuta em tempo real do Firebase
  db.ref("casamento").on("value", snapshot => {
    const data = snapshot.val();
    if (!data) {
      db.ref("casamento").set({
        eventInfo: DEFAULT_EVENT,
        guests: DEFAULT_GUESTS,
        gifts: DEFAULT_GIFTS
      });
      return;
    }

    if (data.eventInfo) {
      eventInfo = data.eventInfo;
      applyEventInfo();
      updateCountdown();
    }

    guests = normalizeGuests(data.guests);
    gifts = normalizeGifts(data.gifts);

    // Se o convidado do link já estiver confirmado no Firebase, libera a lista de presentes automaticamente
    if (urlGuest) {
      const preGuest = guests.find(g => g.name.toLowerCase() === urlGuest.toLowerCase());
      if (preGuest && preGuest.rsvp === "confirmado") {
        hasConfirmedPresence = true;
      }
    }

    updateGiftsVisibility();
    renderGiftsForGuests();
    renderAdminDashboard();
  });
});
