const container = document.createElement("div");
document.body.append(container);

container.className =
  "w-screen h-screen bg-center bg-cover bg-no-repeat flex justify-center items-center bg-[url('https://i.pinimg.com/1200x/f3/2e/3f/f32e3f8d1c01eb2838fc961ea0cfe346.jpg')] bg-slate-900/60 bg-blend-overlay";

function showFirstCard() {
  container.innerHTML = "";

  const firstCard = document.createElement("div");
  firstCard.className =
    "bg-[#3F4B59]/15 p-6 backdrop-blur-md border border-white/20 w-[400px] min-h-[350px] flex flex-col justify-between items-center rounded-[15px]";

  const header = document.createElement("h1");
  header.textContent = "Select the registration type";
  header.className = "text-white text-xl font-bold mb-4";

  const inputContainer = document.createElement("div");
  inputContainer.className = "flex flex-col gap-4 w-full";

  const label1 = document.createElement("label");
  label1.className =
    "flex items-center gap-2 text-white text-lg px-4 py-2 rounded-lg border border-white/20 bg-white/10 hover:border-[#2C3448] hover:bg-white/20 transition-all w-full cursor-pointer";

  const input1 = document.createElement("input");
  input1.type = "radio";
  input1.name = "category";
  input1.value = "Travel";

  const text1 = document.createElement("span");
  text1.textContent = "Travel";
  label1.append(input1, text1);

  const label2 = document.createElement("label");
  label2.className =
    "flex items-center gap-2 text-white text-lg px-4 py-2 rounded-lg border border-white/20 bg-white/10 hover:border-[#2C3448] hover:bg-white/20 transition-all w-full cursor-pointer";

  const input2 = document.createElement("input");
  input2.type = "radio";
  input2.name = "category";
  input2.value = "Books";

  const text2 = document.createElement("span");
  text2.textContent = "Books";
  label2.append(input2, text2);

  inputContainer.append(label1, label2);

  const nextBtn = document.createElement("button");
  nextBtn.textContent = "Next ➔";
  nextBtn.className =
    "text-white bg-[#46506A] px-5 py-2 rounded-[10px] hover:bg-[#3F4B59] transition-all ml-auto mt-6";

  nextBtn.addEventListener("click", () => {
    const selectedRadio = document.querySelector(
      'input[name="category"]:checked',
    );
    if (!selectedRadio) {
      alert("Zəhmət olmasa seçim edin!");
      return;
    }
    container.innerHTML = "";
    showSecondCard(selectedRadio.value);
  });

  firstCard.append(header, inputContainer, nextBtn);
  container.append(firstCard);
}

function showSecondCard(e) {
  container.innerHTML = "";

  const secondCard = document.createElement("div");
  secondCard.className =
    "bg-[#3F4B59]/15 p-6 backdrop-blur-md border border-white/20 w-[400px] min-h-[350px] h-auto flex flex-col justify-between items-center rounded-[15px] transition-all";

  const header = document.createElement("h1");
  header.textContent = `Your choice: ${e}`;
  header.className = "text-white text-xl font-bold mb-4";

  let list = [];
  if (e === "Travel") {
    list = ["Finland", "Estonia", "Norway", "Italy"];
  } else if (e === "Books") {
    list = [
      "Cosmos",
      "Martin Eden",
      "The Little Prince",
      "The Laws of Human Nature",
      "Never Split the Difference",
    ];
  }

  const inputContainer = document.createElement("div");
  inputContainer.className = "flex flex-col gap-3 w-full my-4";

  const infoDiv = document.createElement("div");
  infoDiv.className =
    "hidden bg-white/10 border-l-4 border-[#0092E4] p-3 rounded-r-lg text-white w-full text-sm";

  const pageLinks = {
    Finland: "/country/finland.html",
    Estonia: "/country/estonia.html",
    Norway: "/country/norway.html",
    Italy: "/country/italy.html",
    Cosmos: "/books/cosmos.html",
    "Martin Eden": "/books/martin-eden.html",
    "The Little Prince": "/books/little-prince.html",
    "The Laws of Human Nature": "/books/laws-of-human.html",
    "Never Split the Difference": "/books/never-split.html",
  };

  list.forEach((elm) => {
    const label = document.createElement("label");
    label.className =
      "flex items-center gap-3 text-white text-base px-4 py-2 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 transition-all w-full cursor-pointer";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "subCategory";
    radio.value = elm;

    radio.addEventListener("change", () => {
      infoDiv.classList.remove("hidden");
      const filePage = pageLinks[elm] || "#";
      infoDiv.innerHTML = `
        <h3 class="font-bold text-base mb-1">${elm}</h3>
        <a href="${filePage}" target="_blank" class="text-[#38BDF8] underline inline-block mt-2 font-semibold">
          📖 Read more
        </a>
      `;
    });

    const span = document.createElement("span");
    span.textContent = elm;

    label.append(radio, span);
    inputContainer.append(label);
  });

  const btns = document.createElement("div");
  btns.className = "w-full flex justify-between mt-auto pt-4";

  const prevBtn = document.createElement("button");
  prevBtn.textContent = "Prev";
  prevBtn.className =
    "text-white bg-[#46506A] px-5 py-2 rounded-[10px] hover:bg-[#3F4B59] transition-all flex items-center gap-1";

  prevBtn.addEventListener("click", () => {
    showFirstCard();
  });

  const nextBtn = document.createElement("button");
  nextBtn.textContent = "Registration";
  nextBtn.className =
    "text-white bg-[#46506A] px-5 py-2 rounded-[10px] hover:bg-[#3F4B59] transition-all";

  nextBtn.addEventListener("click", () => {
    const selected = document.querySelector(
      'input[name="subCategory"]:checked',
    );

    if (!selected) {
      alert("Zəhmət olmasa seçim edin!");
      return;
    }

    container.innerHTML = "";
    showThirdCard(e, selected.value);
  });

  btns.append(prevBtn, nextBtn);
  secondCard.append(header, inputContainer, infoDiv, btns);
  container.append(secondCard);
}
function showThirdCard(category, subCategory) {
  const thirdCard = document.createElement("div");
  thirdCard.className =
    "bg-[#3F4B59]/15 p-4 backdrop-blur-md border border-white/20 w-[420px] min-h-[380px] flex flex-col justify-between rounded-[15px] transition-all";

  const header = document.createElement("h1");
  header.textContent = "Registration";
  header.className =
    "text-white text-2xl font-bold mb-4 flex justify-center items-center";

  const form = document.createElement("form");
  form.className = "flex flex-col gap-3 w-full";

  const name = document.createElement("label");
  name.className = "text-white text-sm flex flex-col gap-1";
  name.textContent = "Name";
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "Enter your name";
  nameInput.className =
    "bg-white/10 border border-white/20 rounded-lg p-2 text-white placeholder-white/40 focus:outline-none focus:border-[#0092E4]";
  const nameError = document.createElement("span");
  nameError.textContent = "Please enter your name";
  nameError.className = "text-red-500 text-xs mt-1 hidden";
  name.append(nameInput, nameError);

  const surname = document.createElement("label");
  surname.className = "text-white text-sm flex flex-col gap-1";
  surname.textContent = "Surname";
  const surnameInput = document.createElement("input");
  surnameInput.type = "text";
  surnameInput.placeholder = "Enter your surname";
  surnameInput.className =
    "bg-white/10 border border-white/20 rounded-lg p-2 text-white placeholder-white/40 focus:outline-none focus:border-[#0092E4]";
  const surnameError = document.createElement("span");
  surnameError.textContent = "Please enter your surname";
  surnameError.className = "text-red-500 text-xs mt-1 hidden";
  surname.append(surnameInput, surnameError);

  const email = document.createElement("label");
  email.className = "text-white text-sm flex flex-col gap-1";
  email.textContent = "Email";
  const emailInput = document.createElement("input");
  emailInput.type = "email";
  emailInput.placeholder = "Enter your email";
  emailInput.className =
    "bg-white/10 border border-white/20 rounded-lg p-2 text-white placeholder-white/40 focus:outline-none focus:border-[#0092E4]";
  const emailError = document.createElement("span");
  emailError.textContent = "Please enter a valid email address";
  emailError.className = "text-red-500 text-xs mt-1 hidden";
  email.append(emailInput, emailError);

  const phoneNumber = document.createElement("label");
  phoneNumber.className = "text-white text-sm flex flex-col gap-1";
  phoneNumber.textContent = "Phone Number";
  const phoneInput = document.createElement("input");
  phoneInput.type = "tel";
  phoneInput.placeholder = "Enter your phone number";
  phoneInput.className =
    "bg-white/10 border border-white/20 rounded-lg p-2 text-white placeholder-white/40 focus:outline-none focus:border-[#0092E4]";
  const phoneError = document.createElement("span");
  phoneError.textContent = "Please enter a valid phone number";
  phoneError.className = "text-red-500 text-xs mt-1 hidden";
  phoneNumber.append(phoneInput, phoneError);

  form.append(name, surname, email, phoneNumber);

  const btns = document.createElement("div");
  btns.className = "w-full flex justify-between items-center mt-6 pt-2";

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.textContent = "Prev";
  prevBtn.className =
    "text-white bg-[#46506A] px-5 py-2 rounded-[10px] hover:bg-[#3F4B59] transition-all flex items-center gap-1";

  prevBtn.addEventListener("click", () => {
    container.innerHTML = "";
    showSecondCard(category);
  });

  const nextBtn = document.createElement("button");
  nextBtn.type = "submit";
  nextBtn.textContent = "Confirmation";
  nextBtn.className =
    "text-white bg-[#46506A] px-5 py-2 rounded-[10px] hover:bg-[#3F4B59] transition-all flex items-center gap-1";

  btns.append(prevBtn, nextBtn);
  form.append(btns);

  const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const regexPhone = /^\+?[0-9]{9,15}$/;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;

    if (!nameInput.value.trim()) {
      nameError.classList.remove("hidden");
      isValid = false;
    } else {
      nameError.classList.add("hidden");
    }

    if (!surnameInput.value.trim()) {
      surnameError.classList.remove("hidden");
      isValid = false;
    } else {
      surnameError.classList.add("hidden");
    }

    if (!regexEmail.test(emailInput.value.trim())) {
      emailError.classList.remove("hidden");
      isValid = false;
    } else {
      emailError.classList.add("hidden");
    }

    if (!regexPhone.test(phoneInput.value.trim())) {
      phoneError.classList.remove("hidden");
      isValid = false;
    } else {
      phoneError.classList.add("hidden");
    }

    if (!isValid) return;

    container.innerHTML = "";
    showFourthCard({
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      selection: subCategory,
    });
  });

  thirdCard.append(header, form);
  container.append(thirdCard);
}

function showFourthCard(data) {
  const fourthCard = document.createElement("div");
  fourthCard.className =
    "bg-[#3F4B59]/15 p-8 backdrop-blur-md border border-white/20 w-[450px] min-h-[300px] flex flex-col justify-center items-center rounded-[20px] text-center transition-all";

  const icon = document.createElement("div");
  icon.textContent = "🎉";
  icon.className = "text-3xl mb-3";

  const title = document.createElement("h1");
  title.textContent = "Qeydiyyat Uğurla Tamamlandı!";
  title.className = "text-white text-2xl font-bold mb-6";

  const messageBox = document.createElement("div");
  messageBox.className = "text-white/90 text-lg leading-relaxed space-y-2 mb-6";

  messageBox.innerHTML = `
    <p>Hörmətli: ${data.name}</p>
    <p>Seçiminiz: ${data.selection}</p>
    <p class="text-base text-white/80">
      Məlumatlar ${data.email} <br>
      ünvanina gönderildi.
    </p>
  `;

  const restartBtn = document.createElement("button");
  restartBtn.textContent = "Restart";
  restartBtn.className =
    "text-white bg-[#46506A] px-5 py-2 rounded-[10px] hover:bg-[#3F4B59] transition-all flex items-center gap-1";

  restartBtn.addEventListener("click", () => {
    container.innerHTML = "";
    showFirstCard();
  });

  fourthCard.append(icon, title, messageBox, restartBtn);
  container.append(fourthCard);
}
showFirstCard();
