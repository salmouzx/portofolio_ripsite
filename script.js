/* ================================================================
   SCRIPT.JS — Portfolio Alex Revan
   Daftar fitur di file ini:
   1. Navbar Scroll Effect
   2. Active Navbar Link (highlight saat section terlihat)
   3. Hamburger Menu Mobile
   4. Typing Effect pada Hero
   5. Scroll Reveal Animation (IntersectionObserver)
   6. Skill Bar Animation
   7. Contact Form Handler
   8. Smooth Close Menu saat link diklik
================================================================ */


/* ================================================================
   HELPER: Tunggu DOM siap sebelum menjalankan semua JS
   DOMContentLoaded = HTML sudah terparsing, tapi gambar belum tentu
================================================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ——————————————————————————————————————————————————
     1. NAVBAR SCROLL EFFECT
     Menambahkan class .scrolled ke navbar saat halaman
     di-scroll lebih dari 50px → memunculkan efek blur/shadow
  —————————————————————————————————————————————————— */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Jalankan sekali saat load (kalau halaman di-refresh di tengah)
  handleNavbarScroll();

  // Jalankan setiap kali user scroll
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });


  /* ——————————————————————————————————————————————————
     2. ACTIVE NAVBAR LINK
     Secara otomatis meng-highlight nav link berdasarkan
     section yang sedang terlihat di viewport
  —————————————————————————————————————————————————— */
  const navLinks   = document.querySelectorAll('.nav-link');
  const sections   = document.querySelectorAll('section[id]');

  // IntersectionObserver: dipanggil saat section masuk/keluar viewport
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Hapus .active dari semua link
          navLinks.forEach(link => link.classList.remove('active'));

          // Cari link yang href-nya cocok dengan id section
          const activeLink = document.querySelector(
            `.nav-link[href="#${entry.target.id}"]`
          );
          if (activeLink) activeLink.classList.add('active');
        }
      });
    },
    {
      // Section dianggap "aktif" saat 30% dari tingginya terlihat
      threshold: 0.3,
      // Offset atas untuk kompensasi tinggi navbar
      rootMargin: '-70px 0px -30% 0px'
    }
  );

  sections.forEach(section => sectionObserver.observe(section));


  /* ——————————————————————————————————————————————————
     3. HAMBURGER MENU MOBILE
     Toggle class .open pada hamburger dan menu
     untuk membuka/menutup panel nav di mobile
  —————————————————————————————————————————————————— */
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');

  function toggleMenu() {
    const isOpen = hamburger.classList.toggle('open');
    navMenu.classList.toggle('open', isOpen);

    // Accessibility: ubah aria-expanded
    hamburger.setAttribute('aria-expanded', isOpen);

    // Kunci/buka scroll body saat menu terbuka
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  hamburger.addEventListener('click', toggleMenu);

  // Tutup menu saat salah satu nav link diklik (di mobile)
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Tutup menu saat area di luar menu diklik
  document.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });


  /* ——————————————————————————————————————————————————
     4. TYPING EFFECT
     Mengetik teks secara bergantian di hero section.
     Daftar teks bisa kamu ubah di array 'phrases' di bawah.
  —————————————————————————————————————————————————— */
  const typingEl = document.getElementById('typingText');

  // ← Ganti teks di sini sesuai keahlian/peran kamu
  const phrases = [
    'Full-Stack Developer',
    'UI / UX Enthusiast',
    'React & Node.js Builder',
    'Problem Solver 🚀',
  ];

  let phraseIndex  = 0;  // indeks teks yang sedang ditampilkan
  let charIndex    = 0;  // posisi karakter yang sedang diketik
  let isDeleting   = false;

  // Kecepatan (dalam milidetik)
  const SPEED_TYPE   = 80;   // kecepatan mengetik
  const SPEED_DELETE = 45;   // kecepatan menghapus
  const PAUSE_FULL   = 2000; // jeda setelah teks penuh
  const PAUSE_EMPTY  = 400;  // jeda setelah teks kosong

  function typeWriter() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      // Mode hapus: kurangi satu karakter
      charIndex--;
      typingEl.textContent = currentPhrase.substring(0, charIndex);

      if (charIndex === 0) {
        // Sudah kosong → pindah ke teks berikutnya
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeWriter, PAUSE_EMPTY);
        return;
      }
      setTimeout(typeWriter, SPEED_DELETE);

    } else {
      // Mode ketik: tambah satu karakter
      charIndex++;
      typingEl.textContent = currentPhrase.substring(0, charIndex);

      if (charIndex === currentPhrase.length) {
        // Teks penuh → mulai hapus setelah jeda
        isDeleting = true;
        setTimeout(typeWriter, PAUSE_FULL);
        return;
      }
      setTimeout(typeWriter, SPEED_TYPE);
    }
  }

  // Mulai setelah sedikit delay agar animasi hero selesai dulu
  setTimeout(typeWriter, 800);


  /* ——————————————————————————————————————————————————
     5. SCROLL REVEAL ANIMATION
     Elemen dengan class reveal-* tersembunyi di awal.
     IntersectionObserver menambahkan class .revealed
     saat elemen mulai masuk viewport.
  —————————————————————————————————————————————————— */
  const revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .reveal-scale'
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Setelah muncul, hentikan pengamatan (efisiensi)
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      // Elemen mulai ditampilkan saat 10% terlihat
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }
  );

  revealEls.forEach(el => revealObserver.observe(el));


  /* ——————————————————————————————————————————————————
     6. SKILL BAR ANIMATION
     Bar progres skill akan mengisi sampai lebar yang
     ditentukan di data-level (mis. 85 = 85%) saat
     section skills masuk ke viewport.
  —————————————————————————————————————————————————— */
  const skillFills  = document.querySelectorAll('.skill-card__fill');
  const skillsSection = document.getElementById('skills');

  // Observer khusus untuk section skills
  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Animasikan semua bar dengan sedikit delay bertahap
          skillFills.forEach((fill, index) => {
            const level = fill.getAttribute('data-level') || 0;
            setTimeout(() => {
              fill.style.width = level + '%';
            }, index * 120); // delay 120ms antar bar
          });
          // Hentikan observasi setelah dijalankan sekali
          skillsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }


  /* ——————————————————————————————————————————————————
     7. CONTACT FORM HANDLER
     Mencegah reload halaman saat form disubmit,
     simulasi pengiriman pesan, lalu tampilkan pesan sukses.

     CATATAN PENGEMBANG:
     Untuk form yang benar-benar berfungsi, ganti bagian
     simulasi ini dengan fetch() ke backend/API (mis. EmailJS,
     Formspree, atau endpoint Node.js kamu sendiri).
  —————————————————————————————————————————————————— */
  const contactForm   = document.getElementById('contactForm');
  const formSuccess   = document.getElementById('formSuccess');
  const submitBtn     = contactForm ? contactForm.querySelector('[type="submit"]') : null;

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault(); // Cegah reload halaman

      // Ambil data form
      const name    = contactForm.name.value.trim();
      const email   = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      // Validasi sederhana
      if (!name || !email || !message) {
        alert('Mohon isi semua field terlebih dahulu.');
        return;
      }

      // Ubah tombol saat loading
      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = 'Mengirim...';

      /* — Simulasi delay pengiriman (ganti dengan fetch API asli) —
         Contoh integrasi EmailJS:
         await emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', contactForm);
      */
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Reset form
      contactForm.reset();

      // Tampilkan pesan sukses
      formSuccess.classList.add('visible');

      // Kembalikan tombol
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = 'Kirim Pesan';

      // Sembunyikan pesan sukses setelah 5 detik
      setTimeout(() => {
        formSuccess.classList.remove('visible');
      }, 5000);
    });
  }


  /* ——————————————————————————————————————————————————
     8. TAMBAHAN: Hover efek pada project card
     Efek glow warna berubah-ubah saat hover
     (opsional, murni JS untuk efek premium)
  —————————————————————————————————————————————————— */
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      // Hitung posisi mouse relatif terhadap kartu
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const centerX = rect.width  / 2;
      const centerY = rect.height / 2;

      // Hitung sudut tilt (-8 sampai 8 derajat)
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) *  5;

      card.style.transform = `
        translateY(-6px)
        perspective(600px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
      `;
    });

    // Reset saat mouse keluar
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      // Transisi balik smooth
      card.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
      setTimeout(() => {
        card.style.transition = '';
      }, 500);
    });
  });


  /* ——————————————————————————————————————————————————
     SELESAI
     Semua fitur sudah diinisialisasi.
     Konsol log sebagai konfirmasi (bisa dihapus di produksi)
  —————————————————————————————————————————————————— */
  console.log('%c Portfolio loaded ✅', 'color: #3b82f6; font-weight: bold; font-size: 14px;');

}); // akhir DOMContentLoaded