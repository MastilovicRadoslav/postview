# 📝 Pannonians Blog – Nuxt blog aplikacija

Ovo je jednostavna blog aplikacija napravljena u **Vue 3 / Nuxt 4** kao deo zadatka za poziciju **JS Vue (NuxtJS) developera** u firmi.

Aplikacija koristi REST API servis [JSONPlaceholder](https://jsonplaceholder.typicode.com/) za prikaz blog postova. Omogućava prikaz najnovijih postova, pojedinačnih blog članaka, navigaciju između stranica i izolovano testiranje komponenti uz pomoć Storybook-a.

🎥 **Demo**: [YouTube Demo](https://www.youtube.com/watch?v=ipr_v7qktC4&ab_channel=%D0%A0%D0%B0%D0%B4%D0%BE%D1%81%D0%BB%D0%B0%D0%B2%D0%9C%D0%B0%D1%81%D1%82%D0%B8%D0%BB%D0%BE%D0%B2%D0%B8%D1%9B)

---

## 🚀 Funkcionalnosti

- ✅ Korišćenje **Nuxt 4**, **Vue 3**, **Vite**
- ✅ **Pinia** za upravljanje stanjem (state management)
- ✅ Dohvata **20 najnovijih postova** sa JSONPlaceholder API-ja
- ✅ Početna stranica prikazuje naslov i prvih 30 karaktera sadržaja posta + “read more” link
- ✅ “Read more” vodi na posebnu stranicu sa celim člankom
- ✅ Pojedinačna stranica omogućava direktan pristup putem URL-a (SSR podržan)
- ✅ Dugme/link za povratak na početnu stranicu
- ✅ Stilizacija pomoću običnog CSS-a (bez SCSS-a)
- ✅ (Opciono) **Storybook** za izolovano testiranje komponenti sa mock podacima

---

## 🧱 Korišćene tehnologije

- [Nuxt 4](https://nuxt.com/)
- [Vue 3](https://vuejs.org/)
- [Pinia](https://pinia.vuejs.org/)
- [Vite](https://vitejs.dev/)
- [Vue Router](https://router.vuejs.org/)
- [Storybook](https://storybook.js.org/)
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com/)

---

## 📁 Struktura projekta

```
├ app/
├── components/       # Komponente (PostCard, FullPost, FullPost.stories, PostCard.stories)
├── pages/            # Stranice (index.vue, posts/[id].vue)
├── stores/           # Pinia store za postove (posts)
├── styles/           # Glavni CSS fajl
├── app.vue           # Glavni vue fajl
├ .storybook/       # Konfiguracija za Storybook (main, preview)
```
---

## 📦 Pokretanje aplikacije lokalno

```bash
# Instalacija zavisnosti
npm install

# Pokretanje Nuxt aplikacije
npm run dev
```

📖 Pokretanje Storybook-a (opciono)

```bash
npm run storybook
```

Testirane komponente u Storybook-u:

- **PostCard** – prikaz skraćenog posta (excerpt)
- **FullPost** – prikaz celog posta (details)

---

## 🌐 API koji se koristi

**JSONPlaceholder** – fiktivni REST API za testiranje

---

## 📄 Napomena

- Podaci se keširaju uz pomoć **Pinia** – postovi se fetchuju samo prilikom prvog učitavanja
- Komponente su testabilne i organizovane u skladu sa Nuxt konvencijama
- Aplikacija je rađena prema zadatim uputstvima konkursa

---

## 👤 Autor

**Radoslav**  
Zadatak za konkursnu poziciju u firmi **Pannonians DOO**

---

## 📎 Licenca

Projekat je izrađen u edukativne i evaluacione svrhe.
